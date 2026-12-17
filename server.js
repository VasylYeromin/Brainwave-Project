
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/Brainwave";

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

mongoose.set("strictQuery", true);

const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 120
        },
        content: {
            type: String,
            required: true,
            trim: true,
            minlength: 10,
            maxlength: 5000
        },
        category: {
            type: String,
            enum: [
                "Technology",
                "Education",
                "Development",
                "Design",
                "Artificial Intelligence",
                "General"
            ],
            default: "General"
        },
        author: {
            type: String,
            trim: true,
            maxlength: 60,
            default: "Brainwave Administrator"
        },
        status: {
            type: String,
            enum: ["Published", "Draft"],
            default: "Draft"
        },
        views: {
            type: Number,
            min: 0,
            default: 0
        }
    },
    { timestamps: true }
);

const ticketSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            maxlength: 150
        },
        subject: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150
        },
        message: {
            type: String,
            required: true,
            trim: true,
            maxlength: 5000
        },
        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium"
        },
        status: {
            type: String,
            enum: ["Open", "In Progress", "Closed"],
            default: "Open"
        }
    },
    { timestamps: true }
);

const Post = mongoose.model("Post", postSchema);
const Ticket = mongoose.model("Ticket", ticketSchema);

const asyncHandler = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

const validId = (id) => mongoose.Types.ObjectId.isValid(id);

const sendError = (res, status, message) =>
    res.status(status).json({
        success: false,
        message
    });

const cleanString = (value) =>
    typeof value === "string" ? value.trim() : "";

const postCategories = [
    "Technology",
    "Education",
    "Development",
    "Design",
    "Artificial Intelligence",
    "General"
];

const postStatuses = ["Published", "Draft"];
const ticketStatuses = ["Open", "In Progress", "Closed"];
const priorities = ["Low", "Medium", "High"];

function validatePost(data) {
    const title = cleanString(data.title);
    const content = cleanString(data.content);
    const author = cleanString(data.author) || "Brainwave Administrator";
    const category = data.category || "General";
    const status = data.status || "Draft";

    if (title.length < 3 || title.length > 120) {
        return { error: "Title must contain 3–120 characters." };
    }

    if (content.length < 10 || content.length > 5000) {
        return { error: "Content must contain 10–5000 characters." };
    }

    if (!postCategories.includes(category)) {
        return { error: "Invalid publication category." };
    }

    if (!postStatuses.includes(status)) {
        return { error: "Invalid publication status." };
    }

    if (author.length > 60) {
        return { error: "Author name is too long." };
    }

    return {
        value: { title, content, author, category, status }
    };
}

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        server: "online",
        database: mongoose.connection.readyState === 1
            ? "connected"
            : "disconnected",
        uptime: Math.floor(process.uptime())
    });
});

app.get(
    "/api/dashboard",
    asyncHandler(async (req, res) => {
        const [
            posts,
            published,
            drafts,
            tickets,
            openTickets,
            viewsResult,
            recentPosts,
            ticketStatuses
        ] = await Promise.all([
            Post.countDocuments(),
            Post.countDocuments({ status: "Published" }),
            Post.countDocuments({ status: "Draft" }),
            Ticket.countDocuments(),
            Ticket.countDocuments({ status: "Open" }),
            Post.aggregate([
                {
                    $group: {
                        _id: null,
                        total: { $sum: "$views" }
                    }
                }
            ]),
            Post.find()
                .sort({ createdAt: -1 })
                .limit(5)
                .lean(),
            Ticket.aggregate([
                {
                    $group: {
                        _id: "$status",
                        count: { $sum: 1 }
                    }
                }
            ])
        ]);

        const statusSummary = {
            Open: 0,
            "In Progress": 0,
            Closed: 0
        };

        ticketStatuses.forEach((item) => {
            statusSummary[item._id] = item.count;
        });

        res.json({
            success: true,
            data: {
                posts,
                published,
                drafts,
                tickets,
                openTickets,
                views: viewsResult[0]?.total || 0,
                recentPosts,
                ticketStatuses: statusSummary
            }
        });
    })
);

app.get(
    "/api/posts",
    asyncHandler(async (req, res) => {
        const filter = {};
        const search = cleanString(req.query.search);
        const status = cleanString(req.query.status);
        const category = cleanString(req.query.category);

        if (status && postStatuses.includes(status)) {
            filter.status = status;
        }

        if (category && postCategories.includes(category)) {
            filter.category = category;
        }

        if (search) {
            const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            filter.$or = [
                { title: { $regex: safeSearch, $options: "i" } },
                { content: { $regex: safeSearch, $options: "i" } },
                { author: { $regex: safeSearch, $options: "i" } }
            ];
        }

        const posts = await Post.find(filter)
            .sort({ createdAt: -1 })
            .lean();

        res.json({ success: true, data: posts });
    })
);

app.get(
    "/api/posts/:id",
    asyncHandler(async (req, res) => {
        if (!validId(req.params.id)) {
            return sendError(res, 400, "Invalid publication ID.");
        }

        const post = await Post.findById(req.params.id);

        if (!post) {
            return sendError(res, 404, "Publication not found.");
        }

        res.json({ success: true, data: post });
    })
);

app.post(
    "/api/posts",
    asyncHandler(async (req, res) => {
        const result = validatePost(req.body);

        if (result.error) {
            return sendError(res, 400, result.error);
        }

        const post = await Post.create(result.value);

        res.status(201).json({
            success: true,
            message: "Publication created successfully.",
            data: post
        });
    })
);

app.put(
    "/api/posts/:id",
    asyncHandler(async (req, res) => {
        if (!validId(req.params.id)) {
            return sendError(res, 400, "Invalid publication ID.");
        }

        const existing = await Post.findById(req.params.id);

        if (!existing) {
            return sendError(res, 404, "Publication not found.");
        }

        const updatedData = {
            title: req.body.title ?? existing.title,
            content: req.body.content ?? existing.content,
            category: req.body.category ?? existing.category,
            author: req.body.author ?? existing.author,
            status: req.body.status ?? existing.status
        };

        const result = validatePost(updatedData);

        if (result.error) {
            return sendError(res, 400, result.error);
        }

        const post = await Post.findByIdAndUpdate(
            req.params.id,
            result.value,
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            message: "Publication updated successfully.",
            data: post
        });
    })
);

app.delete(
    "/api/posts/:id",
    asyncHandler(async (req, res) => {
        if (!validId(req.params.id)) {
            return sendError(res, 400, "Invalid publication ID.");
        }

        const post = await Post.findByIdAndDelete(req.params.id);

        if (!post) {
            return sendError(res, 404, "Publication not found.");
        }

        res.json({
            success: true,
            message: "Publication deleted successfully."
        });
    })
);

app.get(
    "/api/tickets",
    asyncHandler(async (req, res) => {
        const filter = {};
        const search = cleanString(req.query.search);
        const status = cleanString(req.query.status);
        const priority = cleanString(req.query.priority);

        if (status && ticketStatuses.includes(status)) {
            filter.status = status;
        }

        if (priority && priorities.includes(priority)) {
            filter.priority = priority;
        }

        if (search) {
            const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            filter.$or = [
                { name: { $regex: safeSearch, $options: "i" } },
                { email: { $regex: safeSearch, $options: "i" } },
                { subject: { $regex: safeSearch, $options: "i" } },
                { message: { $regex: safeSearch, $options: "i" } }
            ];
        }

        const tickets = await Ticket.find(filter)
            .sort({ createdAt: -1 })
            .lean();

        res.json({ success: true, data: tickets });
    })
);

app.get(
    "/api/tickets/:id",
    asyncHandler(async (req, res) => {
        if (!validId(req.params.id)) {
            return sendError(res, 400, "Invalid ticket ID.");
        }

        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return sendError(res, 404, "Ticket not found.");
        }

        res.json({ success: true, data: ticket });
    })
);

app.post(
    "/api/tickets",
    asyncHandler(async (req, res) => {
        const name = cleanString(req.body.name);
        const email = cleanString(req.body.email).toLowerCase();
        const subject = cleanString(req.body.subject);
        const message = cleanString(req.body.message);
        const priority = req.body.priority || "Medium";

        if (!name || !email || !subject || !message) {
            return sendError(res, 400, "Please complete all required fields.");
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return sendError(res, 400, "Please enter a valid email address.");
        }

        if (
            name.length > 100 ||
            email.length > 150 ||
            subject.length > 150 ||
            message.length > 5000
        ) {
            return sendError(res, 400, "One or more fields exceed the allowed length.");
        }

        if (!priorities.includes(priority)) {
            return sendError(res, 400, "Invalid ticket priority.");
        }

        const ticket = await Ticket.create({
            name,
            email,
            subject,
            message,
            priority
        });

        res.status(201).json({
            success: true,
            message: "Support ticket created successfully.",
            data: ticket
        });
    })
);

app.put(
    "/api/tickets/:id",
    asyncHandler(async (req, res) => {
        if (!validId(req.params.id)) {
            return sendError(res, 400, "Invalid ticket ID.");
        }

        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return sendError(res, 404, "Ticket not found.");
        }

        const updates = {};

        if (req.body.status !== undefined) {
            if (!ticketStatuses.includes(req.body.status)) {
                return sendError(res, 400, "Invalid ticket status.");
            }

            updates.status = req.body.status;
        }

        if (req.body.priority !== undefined) {
            if (!priorities.includes(req.body.priority)) {
                return sendError(res, 400, "Invalid ticket priority.");
            }

            updates.priority = req.body.priority;
        }

        const updated = await Ticket.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            message: "Ticket updated successfully.",
            data: updated
        });
    })
);

app.delete(
    "/api/tickets/:id",
    asyncHandler(async (req, res) => {
        if (!validId(req.params.id)) {
            return sendError(res, 400, "Invalid ticket ID.");
        }

        const ticket = await Ticket.findByIdAndDelete(req.params.id);

        if (!ticket) {
            return sendError(res, 404, "Ticket not found.");
        }

        res.json({
            success: true,
            message: "Ticket deleted successfully."
        });
    })
);

app.get("/", (req, res) => {
    res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#0b0d16">
<title>Brainwave — Admin Console</title>

<style>
:root {
    --bg: #0b0d16;
    --surface: #111522;
    --surface-2: #171c2c;
    --surface-3: #20263a;
    --border: rgba(255,255,255,.075);
    --text: #f1f3fa;
    --muted: #858da5;
    --purple: #8b7cff;
    --purple-2: #6e5cff;
    --cyan: #5ce1e6;
    --green: #47d7a0;
    --red: #ff7185;
    --yellow: #f5c66a;
    --radius: 16px;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
    min-height: 100vh;
    background: var(--bg);
    color: var(--text);
    font-family: Inter, "Segoe UI", Arial, sans-serif;
    font-size: 14px;
}

button, input, textarea, select { font: inherit; }
button { cursor: pointer; }

.layout { min-height: 100vh; }

.sidebar {
    position: fixed;
    inset: 0 auto 0 0;
    width: 245px;
    padding: 25px 17px;
    background: #0e111d;
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    z-index: 20;
}

.brand {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 5px 9px 35px;
}

.brand-mark {
    width: 39px;
    height: 39px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    color: white;
    font-size: 19px;
    font-weight: 900;
    background: linear-gradient(135deg, #7967ff, #b06cff);
    box-shadow: 0 7px 25px rgba(123,99,255,.3);
}

.brand-name { font-size: 20px; font-weight: 800; letter-spacing: -.7px; }
.brand-name span { color: var(--purple); }

.nav-label {
    padding: 0 12px;
    margin: 12px 0 10px;
    color: #626c85;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.5px;
    text-transform: uppercase;
}

.nav { display: grid; gap: 6px; }

.nav button {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 13px;
    padding: 12px 13px;
    border: 1px solid transparent;
    border-radius: 11px;
    background: transparent;
    color: #939bb1;
    text-align: left;
    transition: .2s;
}

.nav button:hover { background: rgba(255,255,255,.045); color: white; }

.nav button.active {
    color: white;
    background: linear-gradient(100deg, rgba(139,124,255,.19), rgba(139,124,255,.055));
    border-color: rgba(139,124,255,.16);
}

.nav-icon { width: 20px; text-align: center; color: var(--purple); font-size: 17px; }

.sidebar-bottom { margin-top: auto; }

.system-card {
    padding: 14px;
    border: 1px solid var(--border);
    border-radius: 13px;
    background: rgba(255,255,255,.025);
}

.system-card strong { display: block; font-size: 12px; margin-bottom: 9px; }

.connection {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--muted);
    font-size: 11px;
}

.dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 10px rgba(71,215,160,.7);
}

.main { margin-left: 245px; padding: 30px 36px 20px; }

.topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-bottom: 29px;
}

.heading h1 { font-size: 25px; letter-spacing: -.8px; font-weight: 750; }
.heading p { margin-top: 6px; color: var(--muted); font-size: 12px; }

.top-actions { display: flex; align-items: center; gap: 13px; }

.icon-button {
    width: 39px;
    height: 39px;
    border: 1px solid var(--border);
    border-radius: 11px;
    background: var(--surface);
    color: #b8bfd1;
}

.icon-button:hover { border-color: rgba(139,124,255,.5); color: white; }

.admin-profile { display: flex; align-items: center; gap: 10px; }
.avatar {
    width: 39px;
    height: 39px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    color: white;
    font-weight: 800;
    background: linear-gradient(135deg, #7967ff, #bd69e9);
}
.profile-name { font-weight: 700; font-size: 12px; }
.profile-role { margin-top: 4px; color: var(--muted); font-size: 10px; }

.section { display: none; animation: appear .25s ease; }
.section.active { display: block; }

@keyframes appear {
    from { opacity: 0; transform: translateY(5px); }
    to { opacity: 1; transform: translateY(0); }
}

.welcome {
    position: relative;
    overflow: hidden;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    padding: 25px 27px;
    margin-bottom: 20px;
    border: 1px solid rgba(139,124,255,.18);
    border-radius: var(--radius);
    background:
        radial-gradient(circle at 85% 20%, rgba(111,93,255,.22), transparent 32%),
        linear-gradient(110deg, #17182e, #171c2b);
}

.welcome small { color: var(--cyan); font-size: 10px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; }
.welcome h2 { margin-top: 10px; font-size: 21px; letter-spacing: -.5px; }
.welcome p { margin-top: 7px; color: #9ba4bc; font-size: 12px; line-height: 1.6; }
.welcome-mark { font-size: 65px; color: rgba(160,145,255,.25); font-weight: 900; padding: 0 20px; }

.stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0,1fr));
    gap: 15px;
    margin-bottom: 19px;
}

.stat, .panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
}

.stat { padding: 18px; transition: .2s; }
.stat:hover { transform: translateY(-2px); border-color: rgba(139,124,255,.25); }

.stat-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.stat-label { color: var(--muted); font-size: 11px; font-weight: 600; }
.stat-icon {
    width: 34px;
    height: 34px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    color: var(--purple);
    background: rgba(139,124,255,.12);
    font-size: 16px;
}
.stat-value { margin-top: 15px; font-size: 27px; font-weight: 800; letter-spacing: -.8px; }
.stat-note { margin-top: 5px; color: #6f7890; font-size: 10px; }

.dashboard-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 17px; }

.panel { padding: 20px; min-width: 0; }

.panel-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 17px;
}

.panel-title { font-size: 14px; font-weight: 750; }
.panel-subtitle { margin-top: 5px; color: var(--muted); font-size: 10px; }

.text-button {
    border: 0;
    background: transparent;
    color: var(--purple);
    font-size: 11px;
    font-weight: 700;
}
.text-button:hover { color: var(--cyan); }

.post-row, .ticket-row {
    padding: 14px 0;
    border-bottom: 1px solid var(--border);
}
.post-row:last-child, .ticket-row:last-child { border-bottom: 0; }

.post-row-top, .ticket-row-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
}

.post-name, .ticket-name { font-size: 12px; font-weight: 700; line-height: 1.5; }
.post-meta, .ticket-meta { margin-top: 6px; color: var(--muted); font-size: 10px; line-height: 1.6; }

.badge {
    display: inline-flex;
    align-items: center;
    padding: 5px 8px;
    border-radius: 7px;
    font-size: 9px;
    font-weight: 800;
    white-space: nowrap;
}
.badge.published, .badge.closed { color: #66dfad; background: rgba(71,215,160,.11); }
.badge.draft, .badge.medium { color: var(--yellow); background: rgba(245,198,106,.1); }
.badge.open, .badge.high { color: var(--red); background: rgba(255,113,133,.1); }
.badge.progress, .badge.low { color: #8caaff; background: rgba(117,151,255,.12); }

.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.field { min-width: 0; }
.field.full { grid-column: 1 / -1; }
.field label { display: block; margin-bottom: 7px; color: #aab2c6; font-size: 10px; font-weight: 700; }
.control {
    width: 100%;
    min-height: 39px;
    padding: 10px 12px;
    border: 1px solid var(--border);
    border-radius: 9px;
    outline: none;
    color: var(--text);
    background: #0e1220;
    font-size: 11px;
    transition: .2s;
}
.control:focus { border-color: var(--purple); box-shadow: 0 0 0 3px rgba(139,124,255,.1); }
.control::placeholder { color: #59627a; }
select.control option { background: #171c2c; }
textarea.control { min-height: 120px; resize: vertical; line-height: 1.6; }
.field-hint { margin-top: 6px; color: #68728a; font-size: 9px; }

.actions { display: flex; gap: 9px; margin-top: 16px; }

.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 37px;
    padding: 9px 13px;
    border: 1px solid transparent;
    border-radius: 9px;
    font-size: 10px;
    font-weight: 750;
    transition: .2s;
}
.btn-primary { color: white; background: linear-gradient(120deg, #7868ff, #9274ff); }
.btn-primary:hover { box-shadow: 0 6px 20px rgba(123,99,255,.25); transform: translateY(-1px); }
.btn-secondary { color: #b9c0d2; background: #20263a; border-color: var(--border); }
.btn-secondary:hover { background: #292f46; }
.btn-danger { color: var(--red); background: rgba(255,113,133,.09); border-color: rgba(255,113,133,.12); }
.btn-small { min-height: 29px; padding: 6px 9px; font-size: 9px; }
.btn:disabled { opacity: .5; cursor: not-allowed; }

.toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; margin-bottom: 16px; }
.search { flex: 1; min-width: 180px; position: relative; }
.search input { padding-left: 34px; }
.search span { position: absolute; left: 12px; top: 10px; color: #778099; }
.toolbar .control { width: auto; min-width: 135px; }

.table-wrap { width: 100%; overflow-x: auto; }
table { width: 100%; border-collapse: collapse; text-align: left; min-width: 650px; }
th { padding: 12px 10px; color: #778099; font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: .7px; border-bottom: 1px solid var(--border); }
td { padding: 14px 10px; color: #c3c9d8; font-size: 10px; border-bottom: 1px solid var(--border); vertical-align: middle; }
tbody tr:hover { background: rgba(255,255,255,.018); }
td strong { color: var(--text); font-size: 11px; }
.table-actions { display: flex; gap: 6px; }
.table-actions .btn { min-height: 27px; }

.ticket-message { margin-top: 10px; color: #9aa3b9; font-size: 11px; line-height: 1.7; overflow-wrap: anywhere; }
.ticket-bottom { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 12px; }
.ticket-bottom .control { width: auto; min-width: 125px; min-height: 32px; padding: 6px 9px; }

.analytics-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-bottom: 17px; }
.metric { padding: 17px; background: var(--surface-2); border: 1px solid var(--border); border-radius: 13px; }
.metric-label { color: var(--muted); font-size: 10px; }
.metric-value { margin-top: 9px; font-size: 23px; font-weight: 800; }
.progress-track { height: 6px; margin-top: 13px; border-radius: 10px; background: #282e40; overflow: hidden; }
.progress-fill { height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--purple), var(--cyan)); }
.metric-note { margin-top: 7px; color: var(--muted); font-size: 9px; }

.info-list { display: grid; }
.info-row { display: flex; justify-content: space-between; gap: 15px; padding: 14px 0; border-bottom: 1px solid var(--border); font-size: 11px; }
.info-row:last-child { border-bottom: 0; }
.info-row span { color: var(--muted); }
.info-row strong { text-align: right; font-weight: 650; }

.empty { padding: 35px 15px; color: var(--muted); text-align: center; font-size: 11px; }
.empty-icon { display: block; margin-bottom: 9px; color: var(--purple); font-size: 25px; }

.loading { padding: 25px; text-align: center; color: var(--muted); font-size: 11px; }

.footer {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-top: 28px;
    padding: 17px 0 5px;
    border-top: 1px solid var(--border);
    color: #69728a;
    font-size: 10px;
}
.footer strong { color: var(--purple); }

.toast-area { position: fixed; right: 22px; bottom: 22px; z-index: 100; display: grid; gap: 8px; }
.toast {
    min-width: 230px;
    max-width: 360px;
    padding: 13px 16px;
    border: 1px solid var(--border);
    border-radius: 11px;
    color: white;
    background: #20263a;
    box-shadow: 0 12px 35px rgba(0,0,0,.35);
    font-size: 11px;
    animation: appear .2s ease;
}
.toast.success { border-left: 3px solid var(--green); }
.toast.error { border-left: 3px solid var(--red); }
.toast.info { border-left: 3px solid var(--purple); }

.mobile-menu { display: none; }

@media (max-width: 1150px) {
    .stats { grid-template-columns: repeat(2,1fr); }
    .dashboard-grid { grid-template-columns: 1fr; }
}

@media (max-width: 760px) {
    .sidebar { width: 66px; padding: 20px 8px; }
    .brand { justify-content: center; padding: 0 0 30px; }
    .brand-name, .nav-label, .nav-text, .system-card { display: none; }
    .nav button { justify-content: center; padding: 13px 5px; }
    .nav-icon { font-size: 18px; }
    .main { margin-left: 66px; padding: 22px 17px; }
    .topbar { align-items: flex-start; }
    .heading h1 { font-size: 21px; }
    .profile-info { display: none; }
    .welcome { padding: 20px; }
    .welcome-mark { font-size: 42px; padding: 0; }
}

@media (max-width: 520px) {
    .main { padding: 18px 12px; }
    .stats { gap: 9px; }
    .stat { padding: 13px; }
    .stat-value { font-size: 22px; }
    .stat-label { font-size: 9px; }
    .stat-icon { width: 29px; height: 29px; }
    .welcome-mark { display: none; }
    .form-grid { grid-template-columns: 1fr; }
    .field.full { grid-column: auto; }
    .analytics-grid { grid-template-columns: 1fr; }
    .footer { flex-direction: column; }
    .toolbar .control { flex: 1; min-width: 0; }
}
</style>
</head>

<body>
<div class="layout">

<aside class="sidebar">
    <div class="brand">
        <div class="brand-mark">B</div>
        <div class="brand-name">Brain<span>wave</span></div>
    </div>

    <div class="nav-label">Workspace</div>

    <nav class="nav">
        <button class="active" data-page="dashboard">
            <span class="nav-icon">◈</span><span class="nav-text">Dashboard</span>
        </button>
        <button data-page="posts">
            <span class="nav-icon">▤</span><span class="nav-text">Publications</span>
        </button>
        <button data-page="tickets">
            <span class="nav-icon">◇</span><span class="nav-text">Support center</span>
        </button>
        <button data-page="analytics">
            <span class="nav-icon">▥</span><span class="nav-text">Analytics</span>
        </button>
        <button data-page="settings">
            <span class="nav-icon">⚙</span><span class="nav-text">Settings</span>
        </button>
    </nav>

    <div class="sidebar-bottom">
        <div class="system-card">
            <strong>System status</strong>
            <div class="connection"><span class="dot" id="sideDot"></span><span id="sideStatus">Connecting...</span></div>
        </div>
    </div>
</aside>

<main class="main">
    <header class="topbar">
        <div class="heading">
            <h1 id="pageTitle">Dashboard</h1>
            <p id="pageDescription">Your platform overview and recent activity.</p>
        </div>

        <div class="top-actions">
            <button class="icon-button" id="refreshButton" title="Refresh data">↻</button>
            <div class="admin-profile">
                <div class="avatar">BW</div>
                <div class="profile-info">
                    <div class="profile-name">Brainwave Admin</div>
                    <div class="profile-role">System administrator</div>
                </div>
            </div>
        </div>
    </header>

    <section class="section active" id="dashboard">
        <div class="welcome">
            <div>
                <small>Administration workspace</small>
                <h2>Welcome to Brainwave.</h2>
                <p>Manage your content, review support requests and monitor platform activity from one place.</p>
            </div>
            <div class="welcome-mark">B.</div>
        </div>

        <div class="stats">
            <div class="stat">
                <div class="stat-top"><span class="stat-label">Total publications</span><span class="stat-icon">▤</span></div>
                <div class="stat-value" id="postsCount">—</div>
                <div class="stat-note">All stored publications</div>
            </div>
            <div class="stat">
                <div class="stat-top"><span class="stat-label">Published content</span><span class="stat-icon">✓</span></div>
                <div class="stat-value" id="publishedCount">—</div>
                <div class="stat-note">Currently published</div>
            </div>
            <div class="stat">
                <div class="stat-top"><span class="stat-label">Total views</span><span class="stat-icon">◉</span></div>
                <div class="stat-value" id="viewsCount">—</div>
                <div class="stat-note">Recorded publication views</div>
            </div>
            <div class="stat">
                <div class="stat-top"><span class="stat-label">Open tickets</span><span class="stat-icon">◇</span></div>
                <div class="stat-value" id="ticketsCount">—</div>
                <div class="stat-note">Requests awaiting attention</div>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="panel">
                <div class="panel-head">
                    <div><div class="panel-title">Recent publications</div><div class="panel-subtitle">The latest content in your system</div></div>
                    <button class="text-button" data-go="posts">View all →</button>
                </div>
                <div id="recentPosts"><div class="loading">Loading publications...</div></div>
            </div>

            <div class="panel">
                <div class="panel-head">
                    <div><div class="panel-title" id="formHeading">Create publication</div><div class="panel-subtitle">Add content to Brainwave</div></div>
                </div>

                <form id="postForm">
                    <div class="form-grid">
                        <div class="field full">
                            <label for="postTitle">TITLE</label>
                            <input class="control" id="postTitle" maxlength="120" minlength="3" placeholder="Enter publication title" required>
                        </div>
                        <div class="field">
                            <label for="postCategory">CATEGORY</label>
                            <select class="control" id="postCategory">
                                <option>Technology</option>
                                <option>Education</option>
                                <option>Development</option>
                                <option>Design</option>
                                <option>Artificial Intelligence</option>
                                <option>General</option>
                            </select>
                        </div>
                        <div class="field">
                            <label for="postStatus">STATUS</label>
                            <select class="control" id="postStatus">
                                <option value="Draft">Draft</option>
                                <option value="Published">Published</option>
                            </select>
                        </div>
                        <div class="field full">
                            <label for="postAuthor">AUTHOR</label>
                            <input class="control" id="postAuthor" maxlength="60" value="Brainwave Administrator">
                        </div>
                        <div class="field full">
                            <label for="postContent">CONTENT</label>
                            <textarea class="control" id="postContent" minlength="10" maxlength="5000" placeholder="Write your publication..." required></textarea>
                            <div class="field-hint"><span id="charCount">0</span> / 5000 characters</div>
                        </div>
                    </div>
                    <div class="actions">
                        <button class="btn btn-secondary" type="button" id="clearPost">Clear</button>
                        <button class="btn btn-primary" type="submit" id="savePost">＋ Create publication</button>
                    </div>
                </form>
            </div>
        </div>
    </section>

    <section class="section" id="posts">
        <div class="panel">
            <div class="panel-head">
                <div><div class="panel-title">Publication management</div><div class="panel-subtitle">Search, edit and manage your content</div></div>
                <button class="btn btn-primary" data-go="dashboard">＋ New publication</button>
            </div>

            <div class="toolbar">
                <div class="search"><span>⌕</span><input class="control" id="postSearch" placeholder="Search publications..."></div>
                <select class="control" id="postFilter">
                    <option value="">All statuses</option>
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                </select>
                <button class="btn btn-secondary" id="reloadPosts">↻ Refresh</button>
            </div>

            <div class="table-wrap">
                <table>
                    <thead><tr><th>Publication</th><th>Category</th><th>Author</th><th>Views</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody id="postsTable"><tr><td colspan="6" class="loading">Loading...</td></tr></tbody>
                </table>
            </div>
        </div>
    </section>

    <section class="section" id="tickets">
        <div class="panel">
            <div class="panel-head">
                <div><div class="panel-title">Support center</div><div class="panel-subtitle">Review and manage incoming user requests</div></div>
                <button class="btn btn-secondary" id="reloadTickets">↻ Refresh</button>
            </div>

            <div class="toolbar">
                <div class="search"><span>⌕</span><input class="control" id="ticketSearch" placeholder="Search by subject, name or email..."></div>
                <select class="control" id="ticketFilter">
                    <option value="">All statuses</option>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Closed">Closed</option>
                </select>
            </div>

            <div id="ticketList"><div class="loading">Loading support requests...</div></div>
        </div>
    </section>

    <section class="section" id="analytics">
        <div class="analytics-grid">
            <div class="metric">
                <div class="metric-label">Published ratio</div>
                <div class="metric-value" id="publishedRatio">—</div>
                <div class="progress-track"><div class="progress-fill" id="publishedBar" style="width:0%"></div></div>
                <div class="metric-note">Published publications compared to all posts</div>
            </div>
            <div class="metric">
                <div class="metric-label">Draft publications</div>
                <div class="metric-value" id="draftMetric">—</div>
                <div class="metric-note">Content that has not been published</div>
            </div>
            <div class="metric">
                <div class="metric-label">Total support requests</div>
                <div class="metric-value" id="ticketMetric">—</div>
                <div class="metric-note">All recorded support tickets</div>
            </div>
        </div>

        <div class="panel">
            <div class="panel-head">
                <div><div class="panel-title">Platform overview</div><div class="panel-subtitle">Statistics calculated from MongoDB records</div></div>
            </div>
            <div class="info-list">
                <div class="info-row"><span>Total publications</span><strong id="aPosts">—</strong></div>
                <div class="info-row"><span>Published publications</span><strong id="aPublished">—</strong></div>
                <div class="info-row"><span>Draft publications</span><strong id="aDrafts">—</strong></div>
                <div class="info-row"><span>Total views</span><strong id="aViews">—</strong></div>
                <div class="info-row"><span>All support tickets</span><strong id="aTickets">—</strong></div>
                <div class="info-row"><span>Open support tickets</span><strong id="aOpen">—</strong></div>
                <div class="info-row"><span>In progress</span><strong id="aProgress">—</strong></div>
                <div class="info-row"><span>Closed tickets</span><strong id="aClosed">—</strong></div>
            </div>
        </div>
    </section>

    <section class="section" id="settings">
        <div class="panel">
            <div class="panel-head">
                <div><div class="panel-title">System configuration</div><div class="panel-subtitle">Application information and service status</div></div>
            </div>
            <div class="info-list">
                <div class="info-row"><span>Application</span><strong>Brainwave Administration</strong></div>
                <div class="info-row"><span>Version</span><strong>3.0.0</strong></div>
                <div class="info-row"><span>Backend</span><strong>Node.js + Express</strong></div>
                <div class="info-row"><span>Database</span><strong>MongoDB + Mongoose</strong></div>
                <div class="info-row"><span>Database name</span><strong>Brainwave</strong></div>
                <div class="info-row"><span>Server port</span><strong>${PORT}</strong></div>
                <div class="info-row"><span>API status</span><strong id="apiStatus">Checking...</strong></div>
                <div class="info-row"><span>Database status</span><strong id="databaseStatus">Checking...</strong></div>
                <div class="info-row"><span>Server uptime</span><strong id="serverUptime">—</strong></div>
            </div>
        </div>
    </section>

    <footer class="footer">
        <span>© 2026 <strong>Brainwave</strong> Administration System</span>
        <span>Admin Console · v3.0.0</span>
    </footer>
</main>
</div>

<div class="toast-area" id="toastArea"></div>

<script>
const pages = {
    dashboard: ["Dashboard", "Your platform overview and recent activity."],
    posts: ["Publications", "Search, edit and manage your content."],
    tickets: ["Support center", "Review and manage incoming user requests."],
    analytics: ["Analytics", "Platform statistics calculated from your database."],
    settings: ["Settings", "Application configuration and service status."]
};

let editingPostId = null;
let postsCache = [];
let ticketsCache = [];
let postSearchTimer;
let ticketSearchTimer;

const $ = (id) => document.getElementById(id);

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function formatDate(value) {
    if (!value) return "—";
    return new Date(value).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
    });
}

function formatNumber(value) {
    return Number(value || 0).toLocaleString("en-US");
}

function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = "toast " + type;
    toast.textContent = message;
    $("toastArea").appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}

async function api(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            ...(options.body ? { "Content-Type": "application/json" } : {}),
            ...(options.headers || {})
        }
    });

    let data;
    try {
        data = await response.json();
    } catch {
        throw new Error("The server returned an invalid response.");
    }

    if (!response.ok || data.success === false) {
        throw new Error(data.message || "Request failed.");
    }

    return data;
}

function navigate(page) {
    if (!pages[page]) return;

    document.querySelectorAll(".section").forEach((section) => {
        section.classList.toggle("active", section.id === page);
    });

    document.querySelectorAll(".nav button").forEach((button) => {
        button.classList.toggle("active", button.dataset.page === page);
    });

    $("pageTitle").textContent = pages[page][0];
    $("pageDescription").textContent = pages[page][1];

    if (page === "dashboard") refreshDashboard();
    if (page === "posts") loadPosts();
    if (page === "tickets") loadTickets();
    if (page === "analytics") loadAnalytics();
    if (page === "settings") loadHealth();
}

document.querySelectorAll(".nav button").forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.page));
});

document.querySelectorAll("[data-go]").forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.go));
});

$("refreshButton").addEventListener("click", async () => {
    const active = document.querySelector(".section.active");
    if (active) navigate(active.id);
    showToast("Data refreshed.", "success");
});

async function loadDashboard() {
    const result = await api("/api/dashboard");
    const data = result.data;

    $("postsCount").textContent = formatNumber(data.posts);
    $("publishedCount").textContent = formatNumber(data.published);
    $("viewsCount").textContent = formatNumber(data.views);
    $("ticketsCount").textContent = formatNumber(data.openTickets);

    return data;
}

function postPreviewHTML(post) {
    const status = post.status === "Published" ? "published" : "draft";

    return '<div class="post-row">' +
        '<div class="post-row-top">' +
            '<div>' +
                '<div class="post-name">' + escapeHTML(post.title) + '</div>' +
                '<div class="post-meta">' +
                    escapeHTML(post.category) + ' · ' +
                    escapeHTML(post.author) + ' · ' +
                    formatDate(post.createdAt) +
                '</div>' +
            '</div>' +
            '<span class="badge ' + status + '">' + escapeHTML(post.status) + '</span>' +
        '</div>' +
    '</div>';
}

async function loadRecentPosts() {
    const result = await api("/api/posts");
    const posts = result.data.slice(0, 5);

    $("recentPosts").innerHTML = posts.length
        ? posts.map(postPreviewHTML).join("")
        : '<div class="empty"><span class="empty-icon">▤</span>No publications yet.</div>';
}

async function refreshDashboard() {
    try {
        await Promise.all([loadDashboard(), loadRecentPosts()]);
    } catch (error) {
        showToast(error.message, "error");
    }
}

function renderPosts() {
    const search = $("postSearch").value.toLowerCase().trim();
    const status = $("postFilter").value;

    const filtered = postsCache.filter((post) => {
        const matchesSearch =
            (post.title || "").toLowerCase().includes(search) ||
            (post.author || "").toLowerCase().includes(search) ||
            (post.category || "").toLowerCase().includes(search);

        return matchesSearch && (!status || post.status === status);
    });

    if (!filtered.length) {
        $("postsTable").innerHTML =
            '<tr><td colspan="6"><div class="empty">No matching publications found.</div></td></tr>';
        return;
    }

    $("postsTable").innerHTML = filtered.map((post) => {
        const status = post.status === "Published" ? "published" : "draft";

        return '<tr>' +
            '<td><strong>' + escapeHTML(post.title) + '</strong><div class="post-meta">' + formatDate(post.createdAt) + '</div></td>' +
            '<td>' + escapeHTML(post.category) + '</td>' +
            '<td>' + escapeHTML(post.author) + '</td>' +
            '<td>' + formatNumber(post.views) + '</td>' +
            '<td><span class="badge ' + status + '">' + escapeHTML(post.status) + '</span></td>' +
            '<td><div class="table-actions">' +
                '<button class="btn btn-secondary" data-edit-post="' + escapeHTML(post._id) + '">Edit</button>' +
                '<button class="btn btn-danger" data-delete-post="' + escapeHTML(post._id) + '">Delete</button>' +
            '</div></td>' +
        '</tr>';
    }).join("");

    document.querySelectorAll("[data-edit-post]").forEach((button) => {
        button.addEventListener("click", () => editPost(button.dataset.editPost));
    });

    document.querySelectorAll("[data-delete-post]").forEach((button) => {
        button.addEventListener("click", () => deletePost(button.dataset.deletePost));
    });
}

async function loadPosts() {
    $("postsTable").innerHTML = '<tr><td colspan="6" class="loading">Loading publications...</td></tr>';

    try {
        const result = await api("/api/posts");
        postsCache = result.data;
        renderPosts();
    } catch (error) {
        $("postsTable").innerHTML = '<tr><td colspan="6" class="empty">Could not load publications.</td></tr>';
        showToast(error.message, "error");
    }
}

$("postSearch").addEventListener("input", () => {
    clearTimeout(postSearchTimer);
    postSearchTimer = setTimeout(renderPosts, 180);
});

$("postFilter").addEventListener("change", renderPosts);
$("reloadPosts").addEventListener("click", loadPosts);

// ============================================================
// CREATE / EDIT PUBLICATION
// ============================================================

function resetPostForm() {
    editingPostId = null;
    $("postForm").reset();
    $("postAuthor").value = "Brainwave Administrator";
    $("postStatus").value = "Draft";
    $("formHeading").textContent = "Create publication";
    $("savePost").textContent = "＋ Create publication";
    $("charCount").textContent = "0";
}

$("postContent").addEventListener("input", () => {
    $("charCount").textContent = $("postContent").value.length;
});

$("clearPost").addEventListener("click", resetPostForm);

$("postForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    const publication = {
        title: $("postTitle").value.trim(),
        content: $("postContent").value.trim(),
        category: $("postCategory").value,
        status: $("postStatus").value,
        author: $("postAuthor").value.trim()
    };

    if (publication.title.length < 3) {
        showToast("Title must contain at least 3 characters.", "error");
        return;
    }

    if (publication.content.length < 10) {
        showToast("Content must contain at least 10 characters.", "error");
        return;
    }

    const button = $("savePost");
    button.disabled = true;
    button.textContent = editingPostId ? "Updating..." : "Creating...";

    try {
        const url = editingPostId
            ? "/api/posts/" + encodeURIComponent(editingPostId)
            : "/api/posts";

        await api(url, {
            method: editingPostId ? "PUT" : "POST",
            body: JSON.stringify(publication)
        });

        showToast(
            editingPostId ? "Publication updated." : "Publication created.",
            "success"
        );

        resetPostForm();
        await Promise.all([refreshDashboard(), loadPosts()]);
    } catch (error) {
        showToast(error.message, "error");
    } finally {
        button.disabled = false;
        button.textContent = editingPostId ? "Update publication" : "＋ Create publication";
    }
});

async function editPost(id) {
    try {
        const result = await api("/api/posts/" + encodeURIComponent(id));
        const post = result.data;

        editingPostId = post._id;
        $("postTitle").value = post.title;
        $("postContent").value = post.content;
        $("postCategory").value = post.category;
        $("postStatus").value = post.status;
        $("postAuthor").value = post.author;
        $("charCount").textContent = post.content.length;

        $("formHeading").textContent = "Edit publication";
        $("savePost").textContent = "Save changes";

        navigate("dashboard");
        window.scrollTo({ top: 0, behavior: "smooth" });
        showToast("Publication loaded for editing.", "info");
    } catch (error) {
        showToast(error.message, "error");
    }
}

async function deletePost(id) {
    if (!confirm("Delete this publication permanently?")) return;

    try {
        await api("/api/posts/" + encodeURIComponent(id), {
            method: "DELETE"
        });

        showToast("Publication deleted.", "success");
        await Promise.all([loadPosts(), refreshDashboard()]);
    } catch (error) {
        showToast(error.message, "error");
    }
}

function renderTickets() {
    const search = $("ticketSearch").value.toLowerCase().trim();
    const statusFilter = $("ticketFilter").value;

    const filtered = ticketsCache.filter((ticket) => {
        const text = [
            ticket.name,
            ticket.email,
            ticket.subject,
            ticket.message
        ].join(" ").toLowerCase();

        return text.includes(search) &&
            (!statusFilter || ticket.status === statusFilter);
    });

    if (!filtered.length) {
        $("ticketList").innerHTML =
            '<div class="empty"><span class="empty-icon">◇</span>No support requests found.</div>';
        return;
    }

    $("ticketList").innerHTML = filtered.map((ticket) => {
        const statusClass = ticket.status === "In Progress"
            ? "progress"
            : ticket.status.toLowerCase().replace(" ", "-");

        const priorityClass = ticket.priority.toLowerCase();

        return '<div class="ticket-row">' +
            '<div class="ticket-row-top">' +
                '<div>' +
                    '<div class="ticket-name">' + escapeHTML(ticket.subject) + '</div>' +
                    '<div class="ticket-meta">' +
                        escapeHTML(ticket.name) + ' · ' +
                        escapeHTML(ticket.email) + ' · ' +
                        formatDate(ticket.createdAt) +
                    '</div>' +
                '</div>' +
                '<span class="badge ' + statusClass + '">' + escapeHTML(ticket.status) + '</span>' +
            '</div>' +
            '<div class="ticket-message">' + escapeHTML(ticket.message) + '</div>' +
            '<div class="ticket-bottom">' +
                '<span class="badge ' + priorityClass + '">' + escapeHTML(ticket.priority) + ' priority</span>' +
                '<div style="display:flex;gap:7px;align-items:center">' +
                    '<select class="control" data-ticket-status="' + escapeHTML(ticket._id) + '">' +
                        '<option value="Open" ' + (ticket.status === "Open" ? "selected" : "") + '>Open</option>' +
                        '<option value="In Progress" ' + (ticket.status === "In Progress" ? "selected" : "") + '>In Progress</option>' +
                        '<option value="Closed" ' + (ticket.status === "Closed" ? "selected" : "") + '>Closed</option>' +
                    '</select>' +
                    '<button class="btn btn-danger btn-small" data-delete-ticket="' + escapeHTML(ticket._id) + '">Delete</button>' +
                '</div>' +
            '</div>' +
        '</div>';
    }).join("");

    document.querySelectorAll("[data-ticket-status]").forEach((select) => {
        select.addEventListener("change", () => {
            updateTicketStatus(select.dataset.ticketStatus, select.value);
        });
    });

    document.querySelectorAll("[data-delete-ticket]").forEach((button) => {
        button.addEventListener("click", () => deleteTicket(button.dataset.deleteTicket));
    });
}

async function loadTickets() {
    $("ticketList").innerHTML = '<div class="loading">Loading support requests...</div>';

    try {
        const result = await api("/api/tickets");
        ticketsCache = result.data;
        renderTickets();
    } catch (error) {
        $("ticketList").innerHTML = '<div class="empty">Could not load support requests.</div>';
        showToast(error.message, "error");
    }
}

$("ticketSearch").addEventListener("input", () => {
    clearTimeout(ticketSearchTimer);
    ticketSearchTimer = setTimeout(renderTickets, 180);
});

$("ticketFilter").addEventListener("change", renderTickets);
$("reloadTickets").addEventListener("click", loadTickets);

async function updateTicketStatus(id, status) {
    try {
        await api("/api/tickets/" + encodeURIComponent(id), {
            method: "PUT",
            body: JSON.stringify({ status })
        });

        showToast("Ticket status updated.", "success");
        await Promise.all([loadTickets(), loadDashboard()]);
    } catch (error) {
        showToast(error.message, "error");
        loadTickets();
    }
}

async function deleteTicket(id) {
    if (!confirm("Delete this support ticket permanently?")) return;

    try {
        await api("/api/tickets/" + encodeURIComponent(id), {
            method: "DELETE"
        });

        showToast("Ticket deleted.", "success");
        await Promise.all([loadTickets(), loadDashboard()]);
    } catch (error) {
        showToast(error.message, "error");
    }
}

async function loadAnalytics() {
    try {
        const result = await api("/api/dashboard");
        const data = result.data;

        const ratio = data.posts
            ? Math.round((data.published / data.posts) * 100)
            : 0;

        $("publishedRatio").textContent = ratio + "%";
        $("publishedBar").style.width = ratio + "%";
        $("draftMetric").textContent = formatNumber(data.drafts);
        $("ticketMetric").textContent = formatNumber(data.tickets);

        $("aPosts").textContent = formatNumber(data.posts);
        $("aPublished").textContent = formatNumber(data.published);
        $("aDrafts").textContent = formatNumber(data.drafts);
        $("aViews").textContent = formatNumber(data.views);
        $("aTickets").textContent = formatNumber(data.tickets);
        $("aOpen").textContent = formatNumber(data.ticketStatuses.Open);
        $("aProgress").textContent = formatNumber(data.ticketStatuses["In Progress"]);
        $("aClosed").textContent = formatNumber(data.ticketStatuses.Closed);
    } catch (error) {
        showToast(error.message, "error");
    }
}

async function loadHealth() {
    try {
        const result = await api("/api/health");
        const data = result;

        $("apiStatus").textContent = "Online";
        $("databaseStatus").textContent = data.database;
        $("serverUptime").textContent = Math.floor(data.uptime / 60) + " min";
        $("sideStatus").textContent = data.database === "connected"
            ? "All systems operational"
            : "Database disconnected";

        $("sideDot").style.background =
            data.database === "connected" ? "var(--green)" : "var(--red)";
    } catch (error) {
        $("apiStatus").textContent = "Unavailable";
        $("databaseStatus").textContent = "Unknown";
        $("sideStatus").textContent = "Connection unavailable";
        $("sideDot").style.background = "var(--red)";
    }
}

async function initialize() {
    await loadHealth();
    await refreshDashboard();
}

initialize();
setInterval(loadHealth, 30000);
</script>
</body>
</html>`);
});

app.use("/api", (req, res) => {
    sendError(res, 404, "API endpoint not found.");
});

app.use((error, req, res, next) => {
    console.error("Server error:", error);

    if (res.headersSent) {
        return next(error);
    }

    if (error.name === "ValidationError") {
        return sendError(res, 400, error.message);
    }

    if (error.name === "CastError") {
        return sendError(res, 400, "Invalid resource ID.");
    }

    sendError(res, 500, "Internal server error.");
});

async function startServer() {
    try {
        await mongoose.connect(MONGO_URI);

        console.log("MongoDB connected successfully.");

        app.listen(PORT, () => {
            console.log("");
            console.log("========================================");
            console.log("       BRAINWAVE ADMIN CONSOLE");
            console.log("========================================");
            console.log("Server:   http://localhost:" + PORT);
            console.log("Database: Brainwave");
            console.log("Version:  3.0.0");
            console.log("Status:   ONLINE");
            console.log("========================================");
            console.log("");
        });
    } catch (error) {
        console.error("Failed to start application:", error.message);
        process.exit(1);
    }
}

startServer();