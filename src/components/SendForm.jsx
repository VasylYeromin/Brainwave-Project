
import React, { useState } from "react";
import {
    FaEnvelope,
    FaUser,
    FaPaperPlane,
    FaCheckCircle,
    FaExclamationCircle,
    FaHeadset,
    FaClock,
    FaMapMarkerAlt,
    FaPhone,
    FaArrowRight,
    FaShieldAlt,
    FaBolt,
    FaCommentDots,
    FaLifeRing,
} from "react-icons/fa";

const INITIAL_FORM = {
    name: "",
    email: "",
    topic: "General question",
    priority: "Normal",
    message: "",
};

const TOPICS = [
    "General question",
    "Technical support",
    "Collaboration",
    "Business",
    "Feedback",
];

const PRIORITIES = ["Low", "Normal", "High", "Critical"];

const CONTACT_DETAILS = [
    {
        icon: FaEnvelope,
        title: "General inquiries",
        value: "contact@example.com",
        description: "Questions, ideas and feedback",
        href: "mailto:contact@example.com",
        color: "pink",
    },
    {
        icon: FaHeadset,
        title: "Technical support",
        value: "support@example.com",
        description: "Technical assistance and troubleshooting",
        href: "mailto:support@example.com",
        color: "cyan",
    },
    {
        icon: FaPhone,
        title: "Phone support",
        value: "+1 (555) 123-4567",
        description: "Available during business hours",
        href: "tel:+15551234567",
        color: "purple",
    },
    {
        icon: FaMapMarkerAlt,
        title: "Headquarters",
        value: "New York, USA",
        description: "Brainwave global headquarters",
        color: "blue",
    },
];

const SendForm = () => {
    const [form, setForm] = useState(INITIAL_FORM);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setSuccess(false);
        setError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const trimmedName = form.name.trim();
        const trimmedEmail = form.email.trim();
        const trimmedMessage = form.message.trim();

        if (!trimmedName || !trimmedEmail || !trimmedMessage) {
            setError("Please complete all required fields.");
            return;
        }

        if (trimmedMessage.length < 10) {
            setError("Your message must contain at least 10 characters.");
            return;
        }

        if (trimmedMessage.length > 1000) {
            setError("Your message cannot exceed 1000 characters.");
            return;
        }

        setLoading(true);
        setSuccess(false);
        setError("");

        try {
            const response = await fetch("/api/tickets", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: trimmedName,
                    email: trimmedEmail,
                    subject: form.topic,
                    message: trimmedMessage,
                    priority: form.priority,
                }),
            });

            if (!response.ok) {
                throw new Error(
                    "We couldn't submit your request. Please try again."
                );
            }

            setSuccess(true);
            setForm({ ...INITIAL_FORM });
        } catch (err) {
            setError(
                err.message ||
                "Unable to connect to the server. Please try again later."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="send-form" aria-labelledby="contact-heading" className="relative isolate overflow-hidden bg-[#080912] px-4 py-24 text-white sm:px-6 lg:px-8 lg:py-32">

            <div className="pointer-events-none absolute -left-48 top-20 -z-10 h-[500px] w-[500px] rounded-full bg-purple-600/[0.12] blur-[150px]" />

            <div className="pointer-events-none absolute -right-48 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.10] blur-[150px]" />

            <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-purple-400/40 to-transparent" />

            <div className="mx-auto max-w-7xl">

                <div className="mb-16 grid items-end gap-8 lg:grid-cols-[1fr_0.65fr] lg:mb-20">

                    <div>
                        <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-purple-400/20 bg-purple-400/[0.07] px-4 py-2">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-70" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                            </span>

                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-200">
                                Brainwave Support Center
                            </span>
                        </div>

                        <h2
                            id="contact-heading"
                            className="max-w-4xl text-4xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
                        >
                            Let's build something{" "}
                            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
                                together.
                            </span>
                        </h2>

                        <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                            Every great idea starts with a conversation.
                            Reach out to our team, share your thoughts,
                            and let us help you find the right solution.
                        </p>
                    </div>

                    <div className="hidden lg:block">
                        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#151326] to-[#0d1420] p-7">
                            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-purple-500/15 blur-3xl" />

                            <div className="relative">
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-xl text-cyan-300">
                                        <FaLifeRing />
                                    </div>

                                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                                        Support portal
                                    </span>
                                </div>

                                <h3 className="mt-7 text-2xl font-black">
                                    We're on your side.
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-400">
                                    Our support team is ready to help with
                                    questions, technical issues and new
                                    opportunities.
                                </p>

                                <div className="mt-7 flex items-center gap-3 border-t border-white/[0.08] pt-5">
                                    <div className="flex -space-x-2">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#121526] bg-purple-500 text-xs font-bold">
                                            B
                                        </div>
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#121526] bg-pink-500 text-xs font-bold">
                                            W
                                        </div>
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#121526] bg-cyan-500 text-xs font-bold">
                                            +
                                        </div>
                                    </div>

                                    <p className="text-xs text-slate-400">
                                        Brainwave support team
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid items-start gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">

                    <aside className="space-y-6">

                        <div className="mb-8">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                                Contact information
                            </p>

                            <h3 className="mt-4 text-2xl font-black sm:text-3xl">
                                Find the right connection.
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-slate-400">
                                Select a contact channel that matches your
                                needs. We're always interested in hearing
                                from our community.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                            {CONTACT_DETAILS.map((contact) => (
                                <ContactCard
                                    key={contact.title}
                                    {...contact}
                                />
                            ))}
                        </div>

                        <div className="relative overflow-hidden rounded-2xl border border-purple-400/15 bg-gradient-to-br from-purple-500/[0.10] to-cyan-500/[0.04] p-6">
                            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-500/10 blur-3xl" />

                            <div className="relative flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-400/10 text-lg text-purple-300">
                                    <FaClock />
                                </div>

                                <div>
                                    <h4 className="font-bold text-white">
                                        Response time
                                    </h4>

                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        We aim to respond within 24–48
                                        business hours. Actual response
                                        times may vary.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 px-1">
                            <FaShieldAlt className="mt-1 shrink-0 text-cyan-400" />

                            <p className="text-xs leading-6 text-slate-500">
                                Your contact information is used to
                                process and respond to your request.
                            </p>
                        </div>
                    </aside>

                    <div className="relative">

                        <div className="absolute -inset-px rounded-[28px] bg-gradient-to-br from-purple-500/30 via-transparent to-cyan-400/30 blur-sm" />

                        <form onSubmit={handleSubmit} className="relative overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#0d101b]/95 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8 lg:p-10">

                            <div className="mb-9 flex items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-purple-300">
                                        <FaCommentDots />
                                        New conversation
                                    </div>

                                    <h3 className="mt-4 text-2xl font-black sm:text-3xl">
                                        Send a message.
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-slate-400">
                                        Fill out the form below and our team
                                        will get back to you.
                                    </p>
                                </div>

                                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.08] text-xl text-cyan-300 sm:flex">
                                    <FaPaperPlane />
                                </div>
                            </div>

                            <div className="mb-8 flex items-center gap-2 text-xs text-slate-500">
                                <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                                Required fields are marked with an asterisk.
                            </div>

                            <div className="space-y-6">

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <FormField
                                        label="Full name"
                                        required
                                        icon={FaUser}
                                        htmlFor="contact-name"
                                    >
                                        <input
                                            id="contact-name"
                                            type="text"
                                            name="name"
                                            autoComplete="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                            maxLength={100}
                                            placeholder="Your full name"
                                            className={inputClass}
                                        />
                                    </FormField>

                                    <FormField
                                        label="Email address"
                                        required
                                        icon={FaEnvelope}
                                        htmlFor="contact-email"
                                    >
                                        <input
                                            id="contact-email"
                                            type="email"
                                            name="email"
                                            autoComplete="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                            maxLength={254}
                                            placeholder="you@example.com"
                                            className={inputClass}
                                        />
                                    </FormField>
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <FormField
                                        label="Request topic"
                                        htmlFor="contact-topic"
                                    >
                                        <select
                                            id="contact-topic"
                                            name="topic"
                                            value={form.topic}
                                            onChange={handleChange}
                                            className={selectClass}
                                        >
                                            {TOPICS.map((topic) => (
                                                <option key={topic} value={topic}>
                                                    {topic}
                                                </option>
                                            ))}
                                        </select>
                                    </FormField>

                                    <FormField
                                        label="Priority level"
                                        htmlFor="contact-priority"
                                    >
                                        <select
                                            id="contact-priority"
                                            name="priority"
                                            value={form.priority}
                                            onChange={handleChange}
                                            className={selectClass}
                                        >
                                            {PRIORITIES.map((priority) => (
                                                <option
                                                    key={priority}
                                                    value={priority}
                                                >
                                                    {priority}
                                                </option>
                                            ))}
                                        </select>
                                    </FormField>
                                </div>

                                <div>
                                    <div className="mb-3 flex items-center justify-between gap-3">
                                        <label
                                            htmlFor="contact-message"
                                            className="text-sm font-semibold text-slate-300"
                                        >
                                            Your message{" "}
                                            <span className="text-pink-400">*</span>
                                        </label>

                                        <span
                                            className={`text-xs tabular-nums ${
                                                form.message.length >= 900
                                                    ? "text-pink-300"
                                                    : "text-slate-500"
                                            }`}
                                        >
                                            {form.message.length}/1000
                                        </span>
                                    </div>

                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        required
                                        minLength={10}
                                        maxLength={1000}
                                        rows={7}
                                        placeholder="Describe your question, idea or technical issue..."
                                        className={`${inputClass} min-h-[180px] resize-y p-4 leading-7`}
                                    />

                                    <p className="mt-2 text-xs text-slate-500">
                                        Please provide enough information
                                        for our team to understand your request.
                                    </p>
                                </div>
                            </div>

                            {error && (
                                <div
                                    role="alert"
                                    className="mt-6 flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm text-red-300"
                                >
                                    <FaExclamationCircle className="mt-0.5 shrink-0" />
                                    <p>{error}</p>
                                </div>
                            )}

                            {success && (
                                <div
                                    role="status"
                                    aria-live="polite"
                                    className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-4"
                                >
                                    <FaCheckCircle className="mt-0.5 shrink-0 text-emerald-300" />

                                    <div>
                                        <p className="font-bold text-emerald-300">
                                            Message successfully submitted!
                                        </p>

                                        <p className="mt-1 text-sm leading-6 text-emerald-200/70">
                                            Your request has been received
                                            by the server.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="group mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-cyan-500 px-6 py-4 font-bold text-white shadow-lg shadow-purple-500/15 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/15 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#0d101b] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                            >
                                {loading ? (
                                    <>
                                        <span
                                            aria-hidden="true"
                                            className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"
                                        />
                                        Sending your request...
                                    </>
                                ) : (
                                    <>
                                        <FaPaperPlane />
                                        Send message
                                        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                                    </>
                                )}
                            </button>

                            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-center text-xs text-slate-500">
                                <FaBolt className="text-cyan-400" />
                                <span>
                                    Please verify your email before submitting.
                                </span>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="mt-20 border-t border-white/[0.07] pt-8">
                    <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-400/10 text-purple-300">
                                <FaUser />
                            </div>

                            <div>
                                <p className="text-sm font-bold text-white">
                                    Your next conversation starts here.
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Brainwave — Administration System
                                </p>
                            </div>
                        </div>

                        <p className="text-xs text-slate-600">
                            We're looking forward to hearing from you.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const inputClass = "w-full rounded-xl border border-white/10 bg-[#080b14] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-purple-400/70 focus:ring-2 focus:ring-purple-400/10";

const selectClass = "w-full cursor-pointer appearance-none rounded-xl border border-white/10 bg-[#080b14] px-4 py-3.5 text-sm text-slate-200 outline-none transition hover:border-white/20 focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/10";

const FormField = ({ label, required, icon: Icon, htmlFor, children }) => {
    return (
        <div>
            <label
                htmlFor={htmlFor}
                className="mb-3 block text-sm font-semibold text-slate-300"
            >
                {label}
                {required && (
                    <span className="ml-1 text-pink-400">*</span>
                )}
            </label>

            <div className="relative">
                {Icon && (
                    <Icon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                )}

                {Icon
                    ? React.cloneElement(children, {
                        className: `${inputClass} pl-11`,
                    })
                    : children}
            </div>
        </div>
    );
};

const ContactCard = ({icon: Icon, title, value, description, href, color = "cyan"}) => {
    const colors = {
        pink: {
            icon: "text-pink-300 group-hover:bg-pink-400/15",
            border: "hover:border-pink-400/30",
        },
        cyan: {
            icon: "text-cyan-300 group-hover:bg-cyan-400/15",
            border: "hover:border-cyan-400/30",
        },
        purple: {
            icon: "text-purple-300 group-hover:bg-purple-400/15",
            border: "hover:border-purple-400/30",
        },
        blue: {
            icon: "text-blue-300 group-hover:bg-blue-400/15",
            border: "hover:border-blue-400/30",
        },
    };

    const theme = colors[color] || colors.cyan;

    const content = (
        <div
            className={`group flex h-full items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.05] ${theme.border}`}
        >
            <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.04] text-lg transition ${theme.icon}`}
            >
                <Icon aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                    {title}
                </p>

                <p className="mt-2 break-words text-sm font-bold text-slate-100">
                    {value}
                </p>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                    {description}
                </p>

                {href && (
                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-cyan-300">
                        Contact us
                        <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                    </span>
                )}
            </div>
        </div>
    );

    return href ? (
        <a
            href={href}
            className="block rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-300"
        >
            {content}
        </a>
    ) : (
        content
    );
};

export default SendForm;