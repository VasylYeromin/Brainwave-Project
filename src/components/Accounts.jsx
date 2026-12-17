
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaPhone,
    FaGlobe,
    FaImage,
    FaShieldAlt,
    FaEye,
    FaEyeSlash,
    FaTimes,
    FaUserPlus,
    FaInfoCircle,
    FaArrowRight,
    FaCamera,
    FaCheckCircle,
    FaExclamationCircle,
    FaFingerprint,
    FaBolt,
    FaUsers,
    FaCloud,
    FaStar,
    FaChevronDown,
    FaCircle,
} from "react-icons/fa";
import Section from "./Section";

const countries = [
    "Australia",
    "Canada",
    "France",
    "Germany",
    "Italy",
    "Japan",
    "Netherlands",
    "Norway",
    "Poland",
    "South Korea",
    "Spain",
    "Sweden",
    "Ukraine",
    "United Kingdom",
    "United States",
];

const initialForm = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    country: "",
    bio: "",
};

const MAX_AVATAR_SIZE = 5 * 1024 * 1024;

const Account = () => {
    const fileInputRef = useRef(null);

    const [form, setForm] = useState(initialForm);
    const [avatar, setAvatar] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [attemptedSubmit, setAttemptedSubmit] = useState(false);

    useEffect(() => {
        return () => {
            if (avatar) {
                URL.revokeObjectURL(avatar);
            }
        };
    }, [avatar]);

    const requiredFields = [
        form.firstName,
        form.lastName,
        form.email,
        form.phone,
        form.password,
        form.confirmPassword,
        form.country,
    ];

    const filledFields = requiredFields.filter(
        (value) => String(value).trim() !== ""
    ).length;

    const completion = Math.round((filledFields / 7) * 100);

    const fullName =
        `${form.firstName} ${form.lastName}`.trim() || "Your name";

    const initials =
        `${form.firstName.charAt(0)}${form.lastName.charAt(0)}`.toUpperCase() ||
        "BW";

    const passwordStrength = useMemo(() => {
        const password = form.password;

        if (!password) {
            return {
                score: 0,
                label: "Not entered",
                color: "bg-white/10",
                textColor: "text-neutral-500",
            };
        }

        let score = 0;

        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
        if (/\d/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        if (score <= 1) {
            return {
                score,
                label: "Weak",
                color: "bg-red-400",
                textColor: "text-red-400",
            };
        }

        if (score === 2) {
            return {
                score,
                label: "Fair",
                color: "bg-orange-400",
                textColor: "text-orange-400",
            };
        }

        if (score === 3) {
            return {
                score,
                label: "Good",
                color: "bg-yellow-400",
                textColor: "text-yellow-400",
            };
        }

        if (score === 4) {
            return {
                score,
                label: "Strong",
                color: "bg-cyan-400",
                textColor: "text-cyan-400",
            };
        }

        return {
            score,
            label: "Very strong",
            color: "bg-emerald-400",
            textColor: "text-emerald-400",
        };
    }, [form.password]);

    const passwordRequirements = [
        {
            label: "At least 8 characters",
            valid: form.password.length >= 8,
        },
        {
            label: "Uppercase and lowercase letters",
            valid:
                /[A-Z]/.test(form.password) &&
                /[a-z]/.test(form.password),
        },
        {
            label: "At least one number",
            valid: /\d/.test(form.password),
        },
        {
            label: "At least one special character",
            valid: /[^A-Za-z0-9]/.test(form.password),
        },
    ];

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: "",
        }));

        setSubmitted(false);

        if (name === "password") {
            setErrors((previous) => ({
                ...previous,
                password: "",
                confirmPassword:
                    form.confirmPassword && value !== form.confirmPassword
                        ? "Passwords do not match."
                        : "",
            }));
        }

        if (name === "confirmPassword") {
            setErrors((previous) => ({
                ...previous,
                confirmPassword:
                    value !== form.password
                        ? "Passwords do not match."
                        : "",
            }));
        }
    };

    const handleAvatar = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setErrors((previous) => ({
                ...previous,
                avatar: "Please choose a valid image file.",
            }));

            event.target.value = "";
            return;
        }

        if (file.size > MAX_AVATAR_SIZE) {
            setErrors((previous) => ({
                ...previous,
                avatar: "The image must be smaller than 5 MB.",
            }));

            event.target.value = "";
            return;
        }

        setAvatar(URL.createObjectURL(file));

        setErrors((previous) => ({
            ...previous,
            avatar: "",
        }));

        setSubmitted(false);
        event.target.value = "";
    };

    const validate = () => {
        const newErrors = {};

        if (!form.firstName.trim()) {
            newErrors.firstName = "Enter your first name.";
        } else if (form.firstName.trim().length < 2) {
            newErrors.firstName = "Use at least 2 characters.";
        }

        if (!form.lastName.trim()) {
            newErrors.lastName = "Enter your last name.";
        } else if (form.lastName.trim().length < 2) {
            newErrors.lastName = "Use at least 2 characters.";
        }

        if (!form.email.trim()) {
            newErrors.email = "Enter your email address.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
        ) {
            newErrors.email = "Enter a valid email address.";
        }

        if (!form.phone.trim()) {
            newErrors.phone = "Enter your phone number.";
        } else if (
            !/^[+()\d\s-]{7,25}$/.test(form.phone.trim()) ||
            form.phone.replace(/\D/g, "").length < 7
        ) {
            newErrors.phone = "Enter a valid phone number.";
        }

        if (form.password.length < 8) {
            newErrors.password = "Use at least 8 characters.";
        } else if (
            !/[A-Z]/.test(form.password) ||
            !/[a-z]/.test(form.password) ||
            !/\d/.test(form.password) ||
            !/[^A-Za-z0-9]/.test(form.password)
        ) {
            newErrors.password =
                "Include uppercase, lowercase, a number and a special character.";
        }

        if (!form.confirmPassword) {
            newErrors.confirmPassword = "Confirm your password.";
        } else if (form.password !== form.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match.";
        }

        if (!form.country) {
            newErrors.country = "Select your country.";
        }

        return newErrors;
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setAttemptedSubmit(true);

        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setSubmitted(false);

            const firstInvalidField = Object.keys(validationErrors)[0];

            document.getElementById(firstInvalidField)?.focus();
            return;
        }

        setErrors({});
        setSubmitted(true);

        console.log("Validated registration data:", {
            firstName: form.firstName.trim(),
            lastName: form.lastName.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            country: form.country,
            bio: form.bio.trim(),
            hasAvatar: Boolean(avatar),
        });
    };

    const resetForm = () => {
        setForm(initialForm);
        setAvatar(null);
        setErrors({});
        setSubmitted(false);
        setAttemptedSubmit(false);
        setShowPassword(false);
        setShowConfirmPassword(false);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <Section
            id="account"
            className="relative min-h-screen overflow-hidden bg-[#080910] px-4 pb-20 pt-28 text-white sm:px-6 lg:px-10"
        >

            <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-purple-600/[0.09] blur-[150px]" aria-hidden="true" />

            <div  className="pointer-events-none absolute -right-40 top-[35%] h-[500px] w-[500px] rounded-full bg-cyan-500/[0.07] blur-[150px]"  aria-hidden="true" />

            <div className="pointer-events-none absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-pink-500/[0.05] blur-[140px]" aria-hidden="true"/>

            <div className="relative mx-auto max-w-[1450px]">

                <div className="mb-10 flex flex-col gap-5 border-b border-white/[0.07] pb-7 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 text-lg shadow-lg shadow-purple-500/20">
                            <FaBolt />
                        </div>

                        <div>
                            <h1 className="text-lg font-black tracking-tight">
                                Brainwave
                            </h1>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                                Identity Center
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.05] px-4 py-2">
                            <FaCircle className="text-[7px] text-emerald-400" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                                Registration portal
                            </span>
                        </div>

                        <div className="rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                            New account
                        </div>
                    </div>
                </div>

                <div className="mb-10 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-end">
                    <div>
                        <div className="mb-5 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-purple-300">
                            <FaFingerprint />
                            Personal identity setup
                        </div>

                        <h2 className="max-w-3xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                            Create your
                            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
                                digital identity.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-2xl text-sm leading-7 text-neutral-400 sm:text-base">
                            Set up your Brainwave profile, personalize your
                            workspace and get ready to connect with your
                            projects, tools and community.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-white/[0.08] bg-[#10121d]/80 p-5">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold text-neutral-200">
                                    Setup progress
                                </p>
                                <p className="mt-1 text-[10px] text-neutral-500">
                                    Complete your required fields
                                </p>
                            </div>

                            <span className="text-2xl font-black tabular-nums text-cyan-300">
                                {completion}%
                            </span>
                        </div>

                        <div
                            className="h-2 overflow-hidden rounded-full bg-white/[0.07]"
                            role="progressbar"
                            aria-label="Profile completion"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={completion}
                        >
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-400 to-cyan-300 transition-all duration-500"
                                style={{ width: `${completion}%` }}
                            />
                        </div>

                        <p className="mt-3 text-[10px] text-neutral-500">
                            {filledFields} of 7 required fields completed
                        </p>
                    </div>
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">

                    <main className="min-w-0 rounded-3xl border border-white/[0.08] bg-[#10121c]/90 p-5 shadow-2xl shadow-black/30 sm:p-8 lg:p-10">

                        <div className="mb-9 flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-7 sm:flex-row sm:items-center">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-300">
                                    Account registration
                                </p>

                                <h3 className="mt-2 text-2xl font-black tracking-tight">
                                    Let's get you started
                                </h3>

                                <p className="mt-2 text-xs leading-6 text-neutral-500">
                                    Fields marked with * are required.
                                </p>
                            </div>

                            <div className="flex items-center gap-2 self-start rounded-xl border border-cyan-400/10 bg-cyan-400/[0.04] px-4 py-3">
                                <FaShieldAlt className="text-cyan-300" />
                                <span className="text-[10px] font-bold text-neutral-300">
                                    Secure registration
                                </span>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} noValidate>

                            <FormHeading
                                number="01"
                                title="Personal details"
                                description="Tell us who you are."
                            />

                            <div className="grid gap-5 sm:grid-cols-2">
                                <Input
                                    icon={<FaUser />}
                                    label="First name"
                                    name="firstName"
                                    placeholder="e.g. John"
                                    value={form.firstName}
                                    onChange={handleChange}
                                    error={errors.firstName}
                                    required
                                />

                                <Input
                                    icon={<FaUser />}
                                    label="Last name"
                                    name="lastName"
                                    placeholder="e.g. Doe"
                                    value={form.lastName}
                                    onChange={handleChange}
                                    error={errors.lastName}
                                    required
                                />

                                <Input
                                    icon={<FaEnvelope />}
                                    label="Email address"
                                    name="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    error={errors.email}
                                    required
                                />

                                <Input
                                    icon={<FaPhone />}
                                    label="Phone number"
                                    name="phone"
                                    type="tel"
                                    placeholder="+380 XX XXX XX XX"
                                    value={form.phone}
                                    onChange={handleChange}
                                    error={errors.phone}
                                    required
                                />

                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="country"
                                        className="mb-2 block text-xs font-bold text-neutral-300"
                                    >
                                        Country
                                        <Required />
                                    </label>

                                    <div className="relative">
                                        <FaGlobe className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-purple-300/70" />

                                        <select
                                            id="country"
                                            name="country"
                                            value={form.country}
                                            onChange={handleChange}
                                            aria-invalid={Boolean(errors.country)}
                                            className={`w-full appearance-none rounded-xl border bg-[#090b14] py-3.5 pl-11 pr-11 text-sm text-white outline-none transition focus:ring-2 focus:ring-purple-500/20 ${
                                                errors.country
                                                    ? "border-red-400/70"
                                                    : "border-white/10 focus:border-purple-400/70"
                                            }`}
                                        >
                                            <option value="">
                                                Select your country
                                            </option>

                                            {countries.map((country) => (
                                                <option
                                                    key={country}
                                                    value={country}
                                                >
                                                    {country}
                                                </option>
                                            ))}
                                        </select>

                                        <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-neutral-500" />
                                    </div>

                                    {errors.country && (
                                        <ErrorMessage
                                            message={errors.country}
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="my-10 border-t border-white/[0.07] pt-9">
                                <FormHeading
                                    number="02"
                                    title="Account security"
                                    description="Create a password to protect your account."
                                />
                            </div>

                            <div className="grid gap-7 sm:grid-cols-2">

                                <div>
                                    <label htmlFor="password" className="mb-2 block text-xs font-bold text-neutral-300">
                                        Password
                                        <Required />
                                    </label>

                                    <div className="relative">
                                        <FaLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-purple-300/70" />

                                        <input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            value={form.password}
                                            onChange={handleChange}
                                            placeholder="Create a password"
                                            autoComplete="new-password"
                                            aria-invalid={Boolean(errors.password)}
                                            className={`w-full rounded-xl border bg-[#090b14] py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:ring-2 focus:ring-purple-500/20 ${
                                                errors.password
                                                    ? "border-red-400/70"
                                                    : "border-white/10 focus:border-purple-400/70"
                                            }`}
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword((value) => !value)
                                            }
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-neutral-500 transition hover:text-cyan-300"
                                        >
                                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                                        </button>
                                    </div>

                                    <div className="mt-4">
                                        <div className="mb-2 flex items-center justify-between">
                                            <span className="text-[10px] font-semibold text-neutral-500">
                                                Password strength
                                            </span>

                                            <span
                                                className={`text-[10px] font-black ${passwordStrength.textColor}`}
                                            >
                                                {passwordStrength.label}
                                            </span>
                                        </div>

                                        <div className="flex gap-1.5">
                                            {[1, 2, 3, 4, 5].map((item) => (
                                                <div
                                                    key={item}
                                                    className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.07]"
                                                >
                                                    <div
                                                        className={`h-full rounded-full transition-all ${passwordStrength.color}`}
                                                        style={{
                                                            width:
                                                                passwordStrength.score >= item
                                                                    ? "100%"
                                                                    : "0%",
                                                        }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mt-4 space-y-2">
                                        {passwordRequirements.map((item) => (
                                            <div
                                                key={item.label}
                                                className={`flex items-center gap-2 text-[10px] ${
                                                    item.valid
                                                        ? "text-emerald-400"
                                                        : "text-neutral-500"
                                                }`}
                                            >
                                                {item.valid ? (
                                                    <FaCheckCircle />
                                                ) : (
                                                    <span className="h-2 w-2 rounded-full border border-neutral-600" />
                                                )}
                                                {item.label}
                                            </div>
                                        ))}
                                    </div>

                                    {errors.password && (
                                        <ErrorMessage message={errors.password} />
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="confirmPassword"
                                        className="mb-2 block text-xs font-bold text-neutral-300"
                                    >
                                        Confirm password
                                        <Required />
                                    </label>

                                    <div className="relative">
                                        <FaLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-purple-300/70" />

                                        <input
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            type={
                                                showConfirmPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            value={form.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="Repeat your password"
                                            autoComplete="new-password"
                                            aria-invalid={Boolean(
                                                errors.confirmPassword
                                            )}
                                            className={`w-full rounded-xl border bg-[#090b14] py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:ring-2 focus:ring-purple-500/20 ${
                                                errors.confirmPassword
                                                    ? "border-red-400/70"
                                                    : "border-white/10 focus:border-purple-400/70"
                                            }`}
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    (value) => !value
                                                )
                                            }
                                            aria-label={
                                                showConfirmPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-neutral-500 transition hover:text-cyan-300"
                                        >
                                            {showConfirmPassword ? (
                                                <FaEyeSlash />
                                            ) : (
                                                <FaEye />
                                            )}
                                        </button>
                                    </div>

                                    {errors.confirmPassword && (
                                        <ErrorMessage
                                            message={errors.confirmPassword}
                                        />
                                    )}

                                    {!errors.confirmPassword &&
                                        form.confirmPassword &&
                                        form.password === form.confirmPassword && (
                                            <p className="mt-3 flex items-center gap-2 text-[11px] text-emerald-400">
                                                <FaCheckCircle />
                                                Passwords match
                                            </p>
                                        )}

                                    <div className="mt-5 rounded-xl border border-purple-400/10 bg-purple-400/[0.04] p-4">
                                        <div className="flex items-start gap-3">
                                            <FaInfoCircle className="mt-0.5 shrink-0 text-purple-300" />
                                            <p className="text-[10px] leading-5 text-neutral-500">
                                                Use a unique password that you
                                                do not use on other websites.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="my-10 border-t border-white/[0.07] pt-9">
                                <FormHeading
                                    number="03"
                                    title="Profile customization"
                                    description="Give your Brainwave identity a personal touch."
                                />
                            </div>

                            <div className="rounded-2xl border border-white/[0.07] bg-[#0b0d17] p-5">
                                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                                    <div className="relative mx-auto h-20 w-20 shrink-0 sm:mx-0">
                                        <div className="h-full w-full rounded-full bg-gradient-to-br from-purple-500 via-pink-400 to-cyan-400 p-[2px]">
                                            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#111321]">
                                                {avatar ? (
                                                    <img
                                                        src={avatar}
                                                        alt="Profile preview"
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <span className="text-xl font-black text-purple-300">
                                                        {initials}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            aria-label="Upload profile image"
                                            className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0b0d17] bg-cyan-400 text-[#080910] transition hover:bg-cyan-300"
                                        >
                                            <FaCamera className="text-[10px]" />
                                        </button>

                                        {avatar && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setAvatar(null);
                                                    setErrors((previous) => ({
                                                        ...previous,
                                                        avatar: "",
                                                    }));
                                                }}
                                                aria-label="Remove profile image"
                                                className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white transition hover:bg-red-400"
                                            >
                                                <FaTimes className="text-[10px]" />
                                            </button>
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1 text-center sm:text-left">
                                        <h4 className="text-sm font-bold text-white">
                                            Profile picture
                                            <span className="ml-2 text-[9px] font-bold uppercase tracking-wider text-neutral-600">
                                                Optional
                                            </span>
                                        </h4>

                                        <p className="mt-2 text-[11px] leading-5 text-neutral-500">
                                            Upload an image to personalize
                                            your account. Maximum file size: 5 MB.
                                        </p>

                                        <input
                                            ref={fileInputRef}
                                            id="avatar"
                                            type="file"
                                            accept="image/*"
                                            onChange={handleAvatar}
                                            className="sr-only"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            className="mt-3 inline-flex items-center gap-2 rounded-lg border border-purple-400/20 bg-purple-400/[0.07] px-4 py-2 text-[10px] font-bold text-purple-200 transition hover:bg-purple-400/[0.14]"
                                        >
                                            <FaImage />
                                            {avatar ? "Change image" : "Upload image"}
                                        </button>

                                        {errors.avatar && (
                                            <p className="mt-2 text-xs text-red-400">
                                                {errors.avatar}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6">
                                <div className="mb-2 flex items-center justify-between">
                                    <label
                                        htmlFor="bio"
                                        className="text-xs font-bold text-neutral-300"
                                    >
                                        About you
                                        <span className="ml-2 text-[9px] font-semibold uppercase tracking-wider text-neutral-600">
                                            Optional
                                        </span>
                                    </label>

                                    <span className="text-[10px] tabular-nums text-neutral-500">
                                        {form.bio.length}/500
                                    </span>
                                </div>

                                <textarea
                                    id="bio"
                                    name="bio"
                                    value={form.bio}
                                    onChange={handleChange}
                                    maxLength={500}
                                    rows={4}
                                    placeholder="Write a short description about yourself, your interests or your projects..."
                                    className="w-full resize-y rounded-xl border border-white/10 bg-[#090b14] p-4 text-sm leading-6 text-white outline-none transition placeholder:text-neutral-600 focus:border-purple-400/70 focus:ring-2 focus:ring-purple-500/20"
                                />
                            </div>

                            <div className="mt-7 flex gap-3 rounded-xl border border-cyan-400/10 bg-cyan-400/[0.035] p-4">
                                <FaShieldAlt className="mt-0.5 shrink-0 text-cyan-300" />

                                <p className="text-[10px] leading-5 text-neutral-400">
                                    Avoid adding passwords, financial details
                                    or other sensitive information to your
                                    public profile description.
                                </p>
                            </div>

                            {attemptedSubmit &&
                                Object.keys(errors).length > 0 && (
                                    <div
                                        role="alert"
                                        className="mt-6 flex gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.06] p-4"
                                    >
                                        <FaExclamationCircle className="mt-0.5 shrink-0 text-red-400" />

                                        <div>
                                            <p className="text-xs font-bold text-red-300">
                                                Some information needs attention
                                            </p>

                                            <p className="mt-1 text-[10px] text-neutral-400">
                                                Please review the highlighted
                                                fields before continuing.
                                            </p>
                                        </div>
                                    </div>
                                )}

                            {submitted && (
                                <div
                                    role="status"
                                    className="mt-6 flex gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-5"
                                >
                                    <FaCheckCircle className="mt-0.5 shrink-0 text-emerald-400" />

                                    <div>
                                        <p className="text-sm font-bold text-emerald-300">
                                            Validation completed
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-neutral-400">
                                            Your information passed the
                                            client-side checks. No account
                                            has been created yet because a
                                            registration API is not connected.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className="mt-9 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-6 py-4 text-xs font-bold text-neutral-400 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                                >
                                    <FaTimes />
                                    Reset form
                                </button>

                                <button
                                    type="submit"
                                    className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-cyan-500 px-7 py-4 text-xs font-black text-white shadow-lg shadow-purple-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-500/30"
                                >
                                    <FaUserPlus />
                                    Validate and continue
                                    <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                                </button>
                            </div>

                            <p className="mt-5 text-center text-[10px] leading-5 text-neutral-600">
                                By continuing, you acknowledge that your
                                information will be processed according to
                                the platform's privacy policy.
                            </p>
                        </form>
                    </main>

                    <aside className="space-y-5 lg:sticky lg:top-28">

                        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#10121c]/90">
                            <div className="relative overflow-hidden bg-gradient-to-br from-[#21143b] via-[#17172d] to-[#10252c] p-6">
                                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/[0.08]" />
                                <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-white/[0.08]" />

                                <div className="relative flex items-center justify-between">
                                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-cyan-300">
                                        Live preview
                                    </span>

                                    <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[8px] font-bold uppercase tracking-wider text-emerald-300">
                                        Preview
                                    </span>
                                </div>

                                <div className="relative mt-8 flex flex-col items-center text-center">
                                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-cyan-300 p-[2px] shadow-xl shadow-purple-500/20">
                                        <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#10121c]">
                                            {avatar ? (
                                                <img
                                                    src={avatar}
                                                    alt="Profile avatar preview"
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <span className="text-2xl font-black text-purple-300">
                                                    {initials}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <h3 className="mt-5 text-lg font-black text-white">
                                        {fullName}
                                    </h3>

                                    <p className="mt-1 text-[11px] text-neutral-400">
                                        {form.email || "Your email address"}
                                    </p>

                                    <div className="mt-4 flex items-center gap-2 rounded-full border border-purple-300/15 bg-purple-300/[0.07] px-3 py-1.5">
                                        <FaStar className="text-[9px] text-purple-300" />
                                        <span className="text-[9px] font-bold text-purple-200">
                                            Brainwave Member
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 p-5">
                                <PreviewItem
                                    icon={<FaGlobe />}
                                    label="Location"
                                    value={form.country || "Not specified"}
                                />

                                <PreviewItem
                                    icon={<FaPhone />}
                                    label="Phone"
                                    value={form.phone || "Not specified"}
                                />

                                <PreviewItem
                                    icon={<FaInfoCircle />}
                                    label="About"
                                    value={form.bio || "Your profile description will appear here."}
                                />
                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/[0.08] bg-[#10121c]/90 p-6">
                            <div className="mb-6">
                                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-purple-300">
                                    The ecosystem
                                </p>

                                <h3 className="mt-2 text-lg font-black">
                                    One identity.
                                    <span className="block text-neutral-500">
                                        More possibilities.
                                    </span>
                                </h3>
                            </div>

                            <div className="space-y-5">
                                <SideFeature
                                    icon={<FaFingerprint />}
                                    title="Personal identity"
                                    description="Your profile and account information."
                                    color="text-pink-300"
                                    bg="bg-pink-400/10"
                                />

                                <SideFeature
                                    icon={<FaUsers />}
                                    title="Collaboration"
                                    description="Connect with people and projects."
                                    color="text-cyan-300"
                                    bg="bg-cyan-400/10"
                                />

                                <SideFeature
                                    icon={<FaCloud />}
                                    title="Connected workspace"
                                    description="A starting point for your Brainwave tools."
                                    color="text-purple-300"
                                    bg="bg-purple-400/10"
                                />
                            </div>
                        </div>

                        <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.035] p-5">
                            <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                                    <FaShieldAlt />
                                </div>

                                <div>
                                    <h4 className="text-xs font-bold text-emerald-300">
                                        Account security
                                    </h4>

                                    <p className="mt-2 text-[10px] leading-5 text-neutral-500">
                                        Create a unique password and keep
                                        your account credentials private.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>

                <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-7 text-center sm:flex-row sm:text-left">
                    <div>
                        <p className="text-xs font-black tracking-wide text-neutral-300">
                            Brainwave
                            <span className="text-purple-400">.</span>
                        </p>

                        <p className="mt-1 text-[9px] text-neutral-600">
                            Identity Center · Account Management
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] text-neutral-600">
                        <FaShieldAlt className="text-emerald-400" />
                        Build your digital workspace
                    </div>
                </footer>
            </div>
        </Section>
    );
};

function Required() {
    return <span className="ml-1 text-pink-400">*</span>;
}

function FormHeading({ number, title, description }) {
    return (
        <div className="mb-6 flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-400/[0.08] text-xs font-black text-purple-300">
                {number}
            </div>

            <div>
                <h3 className="text-base font-black text-white">
                    {title}
                </h3>

                <p className="mt-1 text-[11px] leading-5 text-neutral-500">
                    {description}
                </p>
            </div>
        </div>
    );
}

function Input({icon, label, name, value, onChange, placeholder, type = "text", required = false, error}) {
    const autoComplete =
        name === "firstName"
            ? "given-name"
            : name === "lastName"
                ? "family-name"
                : name === "email"
                    ? "email"
                    : name === "phone"
                        ? "tel"
                        : undefined;

    return (
        <div className="min-w-0">
            <label
                htmlFor={name}
                className="mb-2 block text-xs font-bold text-neutral-300"
            >
                {label}
                {required && <Required />}
            </label>

            <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-purple-300/70">
                    {icon}
                </span>

                <input
                    id={name}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${name}-error` : undefined}
                    className={`w-full rounded-xl border bg-[#090b14] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:ring-2 focus:ring-purple-500/20 ${
                        error
                            ? "border-red-400/70 focus:border-red-400"
                            : "border-white/10 focus:border-purple-400/70"
                    }`}
                />
            </div>

            {error && (
                <ErrorMessage
                    id={`${name}-error`}
                    message={error}
                />
            )}
        </div>
    );
}

function ErrorMessage({ id, message }) {
    return (
        <p
            id={id}
            role="alert"
            className="mt-2 flex items-start gap-2 text-[10px] leading-5 text-red-400"
        >
            <FaExclamationCircle className="mt-0.5 shrink-0" />
            {message}
        </p>
    );
}

function PreviewItem({ icon, label, value }) {
    return (
        <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-xs text-purple-300">
                {icon}
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold uppercase tracking-wider text-neutral-600">
                    {label}
                </p>

                <p className="mt-1 break-words text-[11px] leading-5 text-neutral-300">
                    {value}
                </p>
            </div>
        </div>
    );
}

function SideFeature({ icon, title, description, color, bg }) {
    return (
        <div className="flex items-start gap-3">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${bg} ${color}`}>
                {icon}
            </div>

            <div>
                <h4 className="text-xs font-bold text-neutral-200">
                    {title}
                </h4>

                <p className="mt-1 text-[10px] leading-5 text-neutral-500">
                    {description}
                </p>
            </div>
        </div>
    );
}

export default Account;