
import React, { useState } from "react";
import {
    FaPaperPlane,
    FaHeadset,
    FaUser,
    FaEnvelope,
    FaCommentAlt,
    FaCode,
    FaHandshake,
    FaBriefcase,
    FaLightbulb,
    FaQuestionCircle,
    FaCheckCircle,
    FaExclamationCircle,
    FaArrowRight,
    FaClipboardList,
    FaRedoAlt,
    FaShieldAlt,
    FaServer,
    FaStream,
    FaFingerprint,
    FaInbox,
    FaBolt,
} from "react-icons/fa";

const INITIAL_FORM = {
    name: "",
    email: "",
    topic: "General question",
    priority: "Normal",
    message: "",
};

const MAX_MESSAGE_LENGTH = 1000;
const MIN_MESSAGE_LENGTH = 10;

const TOPICS = [
    {
        value: "General question",
        label: "General question",
        description: "Platform inquiries",
        icon: FaQuestionCircle,
        color: "text-purple-300",
        active: "border-purple-400/60 bg-purple-500/15",
        iconBg: "bg-purple-500/15",
    },
    {
        value: "Technical support",
        label: "Technical support",
        description: "Technical issues",
        icon: FaHeadset,
        color: "text-cyan-300",
        active: "border-cyan-400/60 bg-cyan-500/10",
        iconBg: "bg-cyan-500/15",
    },
    {
        value: "Collaboration",
        label: "Collaboration",
        description: "Project partnerships",
        icon: FaHandshake,
        color: "text-pink-300",
        active: "border-pink-400/60 bg-pink-500/10",
        iconBg: "bg-pink-500/15",
    },
    {
        value: "Business",
        label: "Business",
        description: "Business inquiries",
        icon: FaBriefcase,
        color: "text-blue-300",
        active: "border-blue-400/60 bg-blue-500/10",
        iconBg: "bg-blue-500/15",
    },
    {
        value: "Feedback",
        label: "Feedback",
        description: "Ideas and suggestions",
        icon: FaLightbulb,
        color: "text-amber-300",
        active: "border-amber-400/60 bg-amber-500/10",
        iconBg: "bg-amber-500/15",
    },
];

const PRIORITIES = [
    {
        value: "Low",
        color: "text-slate-300",
        dot: "bg-slate-400",
        active: "border-slate-400/50 bg-slate-400/10",
    },
    {
        value: "Normal",
        color: "text-cyan-300",
        dot: "bg-cyan-400",
        active: "border-cyan-400/50 bg-cyan-500/10",
    },
    {
        value: "High",
        color: "text-amber-300",
        dot: "bg-amber-400",
        active: "border-amber-400/50 bg-amber-500/10",
    },
    {
        value: "Critical",
        color: "text-red-300",
        dot: "bg-red-400",
        active: "border-red-400/50 bg-red-500/10",
    },
];

const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#090d19] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-purple-400/70 focus:ring-2 focus:ring-purple-500/10 disabled:opacity-60";

const FieldLabel = ({ htmlFor, children, required = false }) => (
    <label htmlFor={htmlFor} className="mb-2.5 block text-sm font-semibold text-slate-200">
        {children}
        {required && (
            <span className="ml-1 text-pink-400">*</span>
        )}
    </label>
);

const StepHeading = ({ number, title, description }) => (
    <div className="mb-5 flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 font-mono text-xs font-bold text-purple-300">
            {number}
        </div>

        <div>
            <h3 className="text-lg font-bold text-white">
                {title}
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-400">
                {description}
            </p>
        </div>
    </div>
);

const SendForm = () => {
    const [form, setForm] = useState({ ...INITIAL_FORM });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    const selectedTopic =
        TOPICS.find((topic) => topic.value === form.topic) ||
        TOPICS[0];

    const selectedPriority =
        PRIORITIES.find((priority) => priority.value === form.priority) || PRIORITIES[1];

    const SelectedTopicIcon = selectedTopic.icon;

    const validName = form.name.trim().length > 0;

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());

    const validMessage = form.message.trim().length >= MIN_MESSAGE_LENGTH && form.message.length <= MAX_MESSAGE_LENGTH;

    const completedFields = [
        validName,
        validEmail,
        validMessage,
    ].filter(Boolean).length;

    const readiness = Math.round(
        (completedFields / 3) * 100
    );

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setError("");
    };

    const selectTopic = (topic) => {
        setForm((previous) => ({
            ...previous,
            topic,
        }));

        setError("");
    };

    const selectPriority = (priority) => {
        setForm((previous) => ({
            ...previous,
            priority,
        }));

        setError("");
    };

    const resetForm = () => {
        setForm({ ...INITIAL_FORM });
        setError("");
        setSuccess(false);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (loading) {
            return;
        }

        setError("");

        if (!validName) {
            setError("Please enter your full name.");
            return;
        }

        if (!validEmail) {
            setError("Please enter a valid email address.");
            return;
        }

        if (!validMessage) {
            setError("Your message must contain between 10 and 1000 characters.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/api/tickets", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: form.name.trim(),
                    email: form.email.trim(),
                    subject: form.topic,
                    message: form.message.trim(),
                    priority: form.priority,
                }),
            });

            if (!response.ok) {
                throw new Error(
                    "The server could not accept your request. Please try again."
                );
            }

            setSuccess(true);
            setForm({ ...INITIAL_FORM });
        } catch (err) {
            setError(
                err.message ||
                "Unable to connect to the server."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="send-form" aria-labelledby="request-center-heading" className="relative isolate overflow-hidden bg-[#070912] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -left-52 top-0 h-[520px] w-[520px] rounded-full bg-purple-600/10 blur-[140px]" />

                <div className="absolute -right-48 top-[480px] h-[480px] w-[480px] rounded-full bg-cyan-500/[0.07] blur-[140px]" />

                <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]" />

                <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent" />
            </div>

            <div className="relative mx-auto max-w-7xl">

                <header className="mb-10 lg:mb-14">
                    <div className="mb-6 flex flex-wrap items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-xl text-purple-300">
                            <FaHeadset />
                        </div>

                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-300">
                                Brainwave / Support
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                Service request management
                            </p>
                        </div>
                    </div>

                    <h2 id="request-center-heading" className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                        Service Request{" "}
                        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
                            Center
                        </span>
                    </h2>

                    <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
                        Create and submit a structured request
                        to the Brainwave information system.
                        Select a request category, specify its
                        priority and provide the necessary details
                        for further processing.
                    </p>
                </header>

                <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-8">

                    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0e1220] shadow-2xl shadow-black/20">
                        <div className="h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400" />

                        {success ? (
                            <div role="status" className="flex min-h-[460px] flex-col items-center justify-center px-6 py-12 text-center">
                                <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-400/25 bg-emerald-500/10 text-4xl text-emerald-300">
                                    <FaCheckCircle />
                                </div>

                                <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                                    Submission successful
                                </p>

                                <h3 className="mt-3 text-3xl font-black">
                                    Request submitted
                                </h3>

                                <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
                                    Your request has been accepted
                                    by the server. You can create
                                    another request if necessary.
                                </p>

                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 px-6 py-3.5 text-sm font-bold transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-purple-300"
                                >
                                    <FaRedoAlt />
                                    Create another request
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="p-5 sm:p-8">

                                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10 text-xl text-purple-300">
                                            <FaClipboardList />
                                        </div>

                                        <div>
                                            <h3 className="text-xl font-black sm:text-2xl">
                                                New request
                                            </h3>

                                            <p className="mt-1 text-xs text-slate-400">
                                                Request composer
                                            </p>
                                        </div>
                                    </div>

                                    <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1.5 text-xs font-semibold text-purple-300">
                                        Draft
                                    </span>
                                </div>

                                <fieldset disabled={loading} className="min-w-0 space-y-8">

                                    <div>
                                        <StepHeading
                                            number="01"
                                            title="Request category"
                                            description="Choose the category that best matches your request."
                                        />

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            {TOPICS.map((topic) => {
                                                const Icon = topic.icon;

                                                const active = form.topic === topic.value;

                                                return (
                                                    <button
                                                        key={topic.value}
                                                        type="button"
                                                        aria-pressed={active}
                                                        onClick={() =>
                                                            selectTopic(topic.value)
                                                        }
                                                        className={`group flex items-center gap-3 rounded-2xl border p-4 text-left transition duration-200 focus:outline-none focus:ring-2 focus:ring-purple-400 ${
                                                            active ? topic.active : "border-white/[0.08] bg-[#090d19] hover:border-white/20"
                                                        }`}
                                                    >
                                                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${topic.iconBg} ${topic.color}`}>
                                                            <Icon />
                                                        </div>

                                                        <div className="min-w-0 flex-1">
                                                            <p className="text-sm font-bold text-white">
                                                                {topic.label}
                                                            </p>

                                                            <p className="mt-1 text-xs text-slate-400">
                                                                {topic.description}
                                                            </p>
                                                        </div>

                                                        {active && (
                                                            <FaCheckCircle className={`shrink-0 ${topic.color}`} />
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>


                                    <div className="border-t border-white/[0.08] pt-7">
                                        <StepHeading
                                            number="02"
                                            title="Sender information"
                                            description="Provide your contact details."
                                        />

                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div>
                                                <FieldLabel htmlFor="contact-name" required>
                                                    Full name
                                                </FieldLabel>

                                                <div className="relative">
                                                    <FaUser aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />

                                                    <input
                                                        id="contact-name"
                                                        name="name"
                                                        type="text"
                                                        autoComplete="name"
                                                        value={form.name}
                                                        onChange={handleChange}
                                                        placeholder="Enter your name"
                                                        maxLength={100}
                                                        required
                                                        className={`${inputClass} pl-11`}
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <FieldLabel htmlFor="contact-email" required>
                                                    Email address
                                                </FieldLabel>

                                                <div className="relative">
                                                    <FaEnvelope aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />

                                                    <input
                                                        id="contact-email"
                                                        name="email"
                                                        type="email"
                                                        autoComplete="email"
                                                        value={form.email}
                                                        onChange={handleChange}
                                                        placeholder="you@example.com"
                                                        maxLength={254}
                                                        required
                                                        className={`${inputClass} pl-11`}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="border-t border-white/[0.08] pt-7">

                                        <StepHeading number="03" title="Priority level" description="Specify the urgency of your request." />

                                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                            {PRIORITIES.map((priority) => {
                                                const active =
                                                    form.priority === priority.value;

                                                return (
                                                    <button
                                                        key={priority.value}
                                                        type="button"
                                                        aria-pressed={active}
                                                        onClick={() =>
                                                            selectPriority(priority.value)
                                                        }
                                                        className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-purple-400 ${
                                                            active ? `${priority.active} ${priority.color}` : "border-white/10 bg-[#090d19] text-slate-400 hover:border-white/25"
                                                        }`}
                                                    >
                                                        <span className={`h-2 w-2 rounded-full ${priority.dot}`} />

                                                        {priority.value}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="border-t border-white/[0.08] pt-7">
                                        <StepHeading
                                            number="04"
                                            title="Request description"
                                            description="Describe your question or issue in detail."
                                        />

                                        <div className="mb-2.5 flex items-center justify-between gap-3">
                                            <label htmlFor="contact-message" className="text-sm font-semibold text-slate-200">
                                                Message
                                                <span className="ml-1 text-pink-400">
                                                    *
                                                </span>
                                            </label>

                                            <span
                                                className={`font-mono text-xs tabular-nums ${
                                                    form.message.length >= 900 ? "text-pink-300" : "text-slate-500"
                                                }`}
                                            >
                                                {form.message.length}/{MAX_MESSAGE_LENGTH}
                                            </span>
                                        </div>

                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            placeholder="Describe your request, provide relevant details and explain the expected result..."
                                            required
                                            minLength={MIN_MESSAGE_LENGTH}
                                            maxLength={MAX_MESSAGE_LENGTH}
                                            rows={7}
                                            className={`${inputClass} min-h-[180px] resize-y leading-7`}
                                        />

                                        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-200"
                                                style={{
                                                    width: `${(form.message.length / MAX_MESSAGE_LENGTH) * 100}%`,
                                                }}
                                            />
                                        </div>

                                        <p className="mt-2 text-xs leading-5 text-slate-500">
                                            Minimum 10 characters.
                                            Do not include passwords
                                            or other sensitive information.
                                        </p>
                                    </div>
                                </fieldset>

                                {error && (
                                    <div role="alert" className="mt-6 flex items-start gap-3 rounded-xl border border-red-400/25 bg-red-500/10 p-4 text-sm text-red-300">
                                        <FaExclamationCircle className="mt-0.5 shrink-0" />
                                        <p>{error}</p>
                                    </div>
                                )}

                                <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row">
                                    <button type="submit" disabled={loading} className="group inline-flex flex-1 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-500 px-6 py-4 text-sm font-bold text-white transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-purple-300 disabled:cursor-not-allowed disabled:opacity-60">
                                        {loading ? (
                                            <>
                                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                                Submitting request...
                                            </>
                                        ) : (
                                            <>
                                                <FaPaperPlane />
                                                Submit request
                                                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                                            </>
                                        )}
                                    </button>

                                    <button type="button" onClick={resetForm} disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-semibold text-slate-300 transition hover:border-purple-400/30 hover:text-white disabled:opacity-50">
                                        <FaRedoAlt />
                                        Reset
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    <aside className="space-y-5">

                        <div className="relative overflow-hidden rounded-3xl border border-purple-400/20 bg-gradient-to-br from-[#19142d] to-[#0d1422] p-6">
                            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-purple-500/10 blur-3xl" />

                            <div className="relative">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-300">
                                        <FaStream />
                                    </div>

                                    <div>
                                        <h3 className="font-bold">
                                            Request preview
                                        </h3>

                                        <p className="mt-1 text-xs text-slate-400">
                                            Live form summary
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#090d19]/70 p-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${selectedTopic.iconBg} ${selectedTopic.color}`}>
                                            <SelectedTopicIcon />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs text-slate-500">
                                                Category
                                            </p>

                                            <p className="mt-1 text-sm font-bold text-white">
                                                {form.topic}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                                        <span className="text-xs text-slate-400">
                                            Priority
                                        </span>

                                        <span className={`inline-flex items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs font-bold ${selectedPriority.color}`}>
                                            <span className={`h-2 w-2 rounded-full ${selectedPriority.dot}`} />
                                            {form.priority}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-5 space-y-4">
                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Sender
                                        </p>

                                        <p className="mt-1 break-words text-sm font-semibold text-slate-200">
                                            {form.name.trim() || "Not provided"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Email
                                        </p>

                                        <p className="mt-1 break-all text-sm font-semibold text-slate-200">
                                            {form.email.trim() || "Not provided"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Message preview
                                        </p>

                                        <p className="mt-2 whitespace-pre-wrap break-words rounded-xl border border-white/[0.06] bg-black/20 p-3 text-xs leading-6 text-slate-400">
                                            {form.message.trim() || "Your message will appear here as you type."}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/[0.08] bg-[#0e1220] p-6">
                            <div className="flex items-center justify-between gap-3">
                                <h3 className="text-sm font-bold">
                                    Form readiness
                                </h3>

                                <span className="font-mono text-lg font-bold text-cyan-300">
                                    {readiness}%
                                </span>
                            </div>

                            <div role="progressbar" aria-label="Form readiness" aria-valuenow={readiness} aria-valuemin={0} aria-valuemax={100} className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-300"
                                    style={{ width: `${readiness}%` }}
                                />
                            </div>

                            <div className="mt-5 space-y-3">
                                {[
                                    { label: "Sender name", valid: validName },
                                    { label: "Email address", valid: validEmail },
                                    { label: "Request message", valid: validMessage },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-center gap-3 text-xs">
                                        {item.valid ? (
                                            <FaCheckCircle className="text-emerald-400" />
                                        ) : (
                                            <span className="h-3.5 w-3.5 rounded-full border border-slate-600" />
                                        )}

                                        <span className={item.valid ? "text-slate-200" : "text-slate-500"}>
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs text-slate-500">
                                {completedFields} of 3 required fields completed
                            </p>
                        </div>

                        <div className="rounded-3xl border border-white/[0.08] bg-[#0e1220] p-6">
                            <div className="flex items-center gap-3">
                                <FaBolt className="text-cyan-300" />

                                <h3 className="text-sm font-bold">
                                    Request workflow
                                </h3>
                            </div>

                            <div className="mt-6 space-y-5">
                                {[
                                    {
                                        icon: FaCommentAlt,
                                        title: "Compose request",
                                        text: "Enter request information.",
                                    },
                                    {
                                        icon: FaPaperPlane,
                                        title: "Submit to server",
                                        text: "Send data through the API.",
                                    },
                                    {
                                        icon: FaInbox,
                                        title: "Request processing",
                                        text: "Available for system management.",
                                    },
                                ].map((step, index) => {
                                    const Icon = step.icon;

                                    return (
                                        <div key={step.title} className="relative flex items-start gap-3">
                                            {index < 2 && (
                                                <div className="absolute left-[17px] top-9 h-6 w-px bg-purple-400/25" />
                                            )}

                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-400/15 bg-purple-500/10 text-purple-300">
                                                <Icon />
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold">
                                                    {step.title}
                                                </p>

                                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                                    {step.text}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex items-start gap-3 rounded-2xl border border-cyan-400/15 bg-cyan-500/[0.05] p-5">
                            <FaShieldAlt className="mt-0.5 shrink-0 text-lg text-cyan-300" />

                            <p className="text-xs leading-6 text-slate-400">
                                Contact details are included in
                                the submitted request. Only provide
                                information necessary to process
                                your inquiry.
                            </p>
                        </div>
                    </aside>
                </div>

                <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-300">
                            <FaFingerprint />
                        </div>

                        <div>
                            <p className="text-sm font-bold">
                                Brainwave
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                Service Request Management
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-2">
                            <FaCode className="text-purple-400" />
                            REST API
                        </span>

                        <span className="inline-flex items-center gap-2">
                            <FaServer className="text-cyan-400" />
                            Request processing
                        </span>
                    </div>
                </footer>
            </div>
        </section>
    );
};

export default SendForm;