import React, { useEffect, useMemo, useRef, useState } from "react";
import {
    FiUser,
    FiUsers,
    FiMail,
    FiPhone,
    FiGlobe,
    FiLock,
    FiEye,
    FiEyeOff,
    FiCamera,
    FiShield,
    FiCheck,
    FiCheckCircle,
    FiAlertCircle,
    FiArrowRight,
    FiArrowLeft,
    FiRefreshCw,
    FiChevronDown,
    FiActivity,
    FiLayers,
    FiCpu,
    FiZap,
    FiX,
    FiBriefcase,
    FiFileText,
    FiKey,
} from "react-icons/fi";

import Section from "./Section";
import {FaPerson} from "react-icons/fa6";

const COUNTRIES = [
    "Ukraine",
    "Poland",
    "Germany",
    "France",
    "United Kingdom",
    "United States",
    "Canada",
    "Australia",
    "Italy",
    "Spain",
    "Norway",
    "Sweden",
    "Netherlands",
    "Japan",
    "South Korea",
];

const PROFILE_ROLES = ["User", "Moderator", "Admin"];

const MAX_AVATAR_SIZE = 5 * 1024 * 1024;

const INITIAL_FORM = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    password: "",
    confirmPassword: "",
    role: "User",
    bio: "",
};

const STEPS = [
    {
        title: "Personal details",
        description: "Identity information",
        icon: FiUser,
    },
    {
        title: "Account security",
        description: "Credentials and password",
        icon: FiShield,
    },
    {
        title: "Profile settings",
        description: "Avatar and preferences",
        icon: FiLayers,
    },
];

const STEP_FIELDS = [
    ["firstName", "lastName", "email", "phone", "country"],
    ["password", "confirmPassword"],
    ["role", "bio"],
];

const FIELD_CLASS =
    "w-full rounded-xl border bg-[#0b0d18] px-4 py-3.5 " +
    "text-sm text-white outline-none transition-all duration-200 " +
    "placeholder:text-slate-600 focus:border-violet-400 " +
    "focus:ring-2 focus:ring-violet-500/15";

const Accounts = () => {
    const [form, setForm] = useState({ ...INITIAL_FORM });
    const [step, setStep] = useState(0);
    const [errors, setErrors] = useState({});
    const [avatar, setAvatar] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [validated, setValidated] = useState(false);

    const avatarInputRef = useRef(null);
    const formRef = useRef(null);

    useEffect(() => {
        return () => {
            if (avatar) {
                URL.revokeObjectURL(avatar);
            }
        };
    }, [avatar]);

    const fullName =
        `${form.firstName} ${form.lastName}`.trim() || "New Brainwave User";

    const initials =
        `${form.firstName.trim().charAt(0)}${form.lastName.trim().charAt(0)}`.toUpperCase() || "BW";

    const passwordChecks = useMemo(
        () => [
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
                valid: /[^A-Za-z0-9\s]/.test(form.password),
            },
        ],
        [form.password]
    );

    const passwordScore = passwordChecks.filter((item) => item.valid).length;

    const strength = [
        { label: "Not entered", color: "bg-slate-700", text: "text-slate-500" },
        { label: "Weak", color: "bg-red-400", text: "text-red-400" },
        { label: "Fair", color: "bg-orange-400", text: "text-orange-400" },
        { label: "Good", color: "bg-cyan-400", text: "text-cyan-400" },
        { label: "Strong", color: "bg-emerald-400", text: "text-emerald-400" },
    ][passwordScore];

    const validate = (currentForm) => {
        const result = {};

        if (currentForm.firstName.trim().length < 2) {
            result.firstName = "Enter a first name with at least 2 characters.";
        }

        if (currentForm.lastName.trim().length < 2) {
            result.lastName = "Enter a last name with at least 2 characters.";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentForm.email.trim())) {
            result.email = "Enter a valid email address.";
        }

        const phoneDigits = currentForm.phone.replace(/\D/g, "");

        if (!/^\+?[\d\s()-]+$/.test(currentForm.phone.trim()) || phoneDigits.length < 7 || phoneDigits.length > 15) {
            result.phone = "Enter a valid phone number.";
        }

        if (!COUNTRIES.includes(currentForm.country)) {
            result.country = "Select your country.";
        }

        if (currentForm.password.length < 8 || !/[A-Z]/.test(currentForm.password) || !/[a-z]/.test(currentForm.password) || !/\d/.test(currentForm.password) || !/[^A-Za-z0-9\s]/.test(currentForm.password)) {
            result.password = "Complete all password requirements.";
        }

        if (!currentForm.confirmPassword || currentForm.password !== currentForm.confirmPassword) {
            result.confirmPassword = "Passwords must match.";
        }

        if (!PROFILE_ROLES.includes(currentForm.role)) {
            result.role = "Select a profile role.";
        }

        return result;
    };

    const validation = validate(form);

    const requiredFields = [
        "firstName",
        "lastName",
        "email",
        "phone",
        "country",
        "password",
        "confirmPassword",
    ];

    const completedFields = requiredFields.filter((name) => !validation[name]).length;

    const progress = Math.round((completedFields / requiredFields.length) * 100);

    const stepComplete = (index) => STEP_FIELDS[index].every((name) => !validation[name]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => {
            const next = { ...previous };
            delete next[name];

            if (name === "password" || name === "confirmPassword") {
                delete next.confirmPassword;
            }

            return next;
        });

        setValidated(false);
    };

    const handleAvatar = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        event.target.value = "";

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setErrors((previous) => ({
                ...previous,
                avatar: "Choose a PNG, JPEG or WebP image.",
            }));
            return;
        }

        if (file.size > MAX_AVATAR_SIZE) {
            setErrors((previous) => ({
                ...previous,
                avatar: "The image must not exceed 5 MB.",
            }));
            return;
        }

        setAvatar(URL.createObjectURL(file));

        setErrors((previous) => ({
            ...previous,
            avatar: "",
        }));

        setValidated(false);
    };

    const focusField = (name) => {
        requestAnimationFrame(() => {
            formRef.current?.querySelector(`[name="${name}"]`)?.focus();
        });
    };

    const handleNext = () => {
        const currentErrors = {};

        STEP_FIELDS[step].forEach((name) => {
            if (validation[name]) {
                currentErrors[name] = validation[name];
            }
        });

        if (Object.keys(currentErrors).length > 0) {
            setErrors((previous) => ({
                ...previous,
                ...currentErrors,
            }));

            focusField(Object.keys(currentErrors)[0]);
            return;
        }

        setErrors((previous) => {
            const next = { ...previous };

            STEP_FIELDS[step].forEach((name) => {
                delete next[name];
            });

            return next;
        });

        setStep((previous) => Math.min(previous + 1, STEPS.length - 1));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (step < STEPS.length - 1) {
            handleNext();
            return;
        }

        const allErrors = { ...validation };

        if (errors.avatar) {
            allErrors.avatar = errors.avatar;
        }

        if (Object.keys(allErrors).length > 0) {
            setErrors(allErrors);
            setValidated(false);

            const firstInvalidStep = STEP_FIELDS.findIndex(
                (fields) => fields.some((name) => allErrors[name])
            );

            if (firstInvalidStep >= 0) {
                setStep(firstInvalidStep);
                const firstField = STEP_FIELDS[firstInvalidStep].find(
                    (name) => allErrors[name]
                );
                focusField(firstField);
            }

            return;
        }

        setErrors({});
        setValidated(true);
        setShowPassword(false);
        setShowConfirm(false);
    };

    const goToStep = (index) => {
        if (index <= step) {
            setStep(index);
            return;
        }

        const firstIncomplete = STEP_FIELDS.findIndex(
            (fields, fieldIndex) => fieldIndex < index && fields.some((name) => validation[name])
        );

        if (firstIncomplete !== -1) {
            setStep(firstIncomplete);

            const currentErrors = {};

            STEP_FIELDS[firstIncomplete].forEach((name) => {
                if (validation[name]) {
                    currentErrors[name] = validation[name];
                }
            });

            setErrors((previous) => ({
                ...previous,
                ...currentErrors,
            }));

            focusField(Object.keys(currentErrors)[0]);
            return;
        }

        setStep(index);
    };

    const resetForm = () => {
        setForm({ ...INITIAL_FORM });
        setAvatar("");
        setStep(0);
        setErrors({});
        setValidated(false);
        setShowPassword(false);
        setShowConfirm(false);

        if (avatarInputRef.current) {
            avatarInputRef.current.value = "";
        }
    };

    return (
        <Section id="account" className="relative isolate overflow-hidden bg-[#080910] px-4 pb-20 pt-28 text-white sm:px-6 lg:px-10">

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-violet-600/10 blur-[140px]" />
                <div className="absolute -right-40 top-48 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.08] blur-[150px]" />
                <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-pink-500/[0.06] blur-[120px]" />
                <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:40px_40px]" />
            </div>

            <div className="relative mx-auto max-w-[1450px]">

                <header className="mb-9">
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">
                            <FaPerson className="text-sm" />
                            Identity management
                        </span>

                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] font-semibold text-slate-400">
                            <span className="h-2 w-2 rounded-full bg-cyan-400" />
                            Profile setup
                        </span>
                    </div>

                    <h2 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                        Account
                        <span className="ml-3 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                            Center
                        </span>
                    </h2>

                    <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">
                        Configure your Brainwave identity, personal information
                        and account credentials through a unified profile
                        management interface.
                    </p>
                </header>

                <div className="mb-6 rounded-2xl border border-white/[0.08] bg-[#111320]/90 p-5 sm:p-6">
                    <div className="mb-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-xl text-violet-300">
                                <FiActivity />
                            </div>

                            <div>
                                <h3 className="text-sm font-bold">
                                    Identity setup progress
                                </h3>
                                <p className="mt-1 text-xs text-slate-500">
                                    {completedFields} of 7 required fields valid
                                </p>
                            </div>
                        </div>

                        <span className="text-3xl font-black tabular-nums text-cyan-300">
                            {progress}%
                        </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]" role="progressbar" aria-label="Account setup progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-400 to-cyan-400 transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                <nav aria-label="Account setup steps" className="mb-6 grid gap-3 sm:grid-cols-3">
                    {STEPS.map((item, index) => {
                        const Icon = item.icon;
                        const active = step === index;
                        const complete = stepComplete(index);

                        return (
                            <button
                                key={item.title}
                                type="button"
                                onClick={() => goToStep(index)}
                                aria-current={active ? "step" : undefined}
                                className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                                    active ? "border-violet-400/50 bg-violet-500/10" : "border-white/[0.08] bg-[#10121c] hover:border-violet-400/30"
                                }`}
                            >
                                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${
                                        active ? "bg-violet-500 text-white" : complete ? "bg-emerald-400/10 text-emerald-300" : "bg-white/[0.04] text-slate-500"
                                    }`}
                                >
                                    {complete && !active ? <FiCheck /> : <Icon />}
                                </span>

                                <span>
                                    <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-500">
                                        Step 0{index + 1}
                                    </span>
                                    <span className="mt-1 block text-sm font-bold">
                                        {item.title}
                                    </span>
                                    <span className="mt-1 hidden text-xs text-slate-500 xl:block">
                                        {item.description}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </nav>

                <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">

                    <div className="min-w-0 rounded-3xl border border-white/[0.09] bg-[#10121e]/95 p-5 shadow-2xl shadow-black/20 sm:p-8">
                        <div className="mb-8 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-violet-300">
                                    Identity workspace / 0{step + 1}
                                </p>

                                <h3 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
                                    {STEPS[step].title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-400">
                                    {step === 0 && "Enter your personal and contact information."}
                                    {step === 1 && "Configure credentials for your account."}
                                    {step === 2 && "Personalize your profile and review your identity."}
                                </p>
                            </div>

                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/10 text-xl text-violet-300">
                                {step === 0 && <FiUser />}
                                {step === 1 && <FiShield />}
                                {step === 2 && <FiLayers />}
                            </div>
                        </div>

                        <form ref={formRef} onSubmit={handleSubmit} noValidate>

                            {step === 0 && (

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <AccountInput
                                        label="First name"
                                        name="firstName"
                                        icon={FiUser}
                                        placeholder="Enter first name"
                                        value={form.firstName}
                                        onChange={handleChange}
                                        error={errors.firstName}
                                        autoComplete="given-name"
                                    />

                                    <AccountInput
                                        label="Last name"
                                        name="lastName"
                                        icon={FiUser}
                                        placeholder="Enter last name"
                                        value={form.lastName}
                                        onChange={handleChange}
                                        error={errors.lastName}
                                        autoComplete="family-name"
                                    />

                                    <AccountInput
                                        label="Email address"
                                        name="email"
                                        icon={FiMail}
                                        type="email"
                                        placeholder="user@example.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        error={errors.email}
                                        autoComplete="email"
                                    />

                                    <AccountInput
                                        label="Phone number"
                                        name="phone"
                                        icon={FiPhone}
                                        type="tel"
                                        placeholder="+380 XX XXX XX XX"
                                        value={form.phone}
                                        onChange={handleChange}
                                        error={errors.phone}
                                        autoComplete="tel"
                                    />

                                    <div className="sm:col-span-2">
                                        <label
                                            htmlFor="country"
                                            className="mb-2 block text-xs font-bold text-slate-300"
                                        >
                                            Country <span className="text-violet-400">*</span>
                                        </label>

                                        <div className="relative">
                                            <FiGlobe className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-300" />

                                            <select
                                                id="country"
                                                name="country"
                                                value={form.country}
                                                onChange={handleChange}
                                                autoComplete="country-name"
                                                aria-invalid={Boolean(errors.country)}
                                                className={`${FIELD_CLASS} appearance-none pl-11 pr-10 ${
                                                    errors.country ? "border-red-400/60" : "border-white/10"
                                                }`}
                                            >
                                                <option value="">Select country</option>

                                                {COUNTRIES.map((country) => (
                                                    <option key={country} value={country}>
                                                        {country}
                                                    </option>
                                                ))}
                                            </select>

                                            <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                        </div>

                                        <FieldError message={errors.country} />
                                    </div>
                                </div>
                            )}

                            {step === 1 && (
                                <div className="space-y-6">
                                    <AccountInput
                                        label="Password"
                                        name="password"
                                        icon={FiLock}
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Create a strong password"
                                        value={form.password}
                                        onChange={handleChange}
                                        error={errors.password}
                                        autoComplete="new-password"
                                        toggle={() => setShowPassword(!showPassword)}
                                        visible={showPassword}
                                    />

                                    <div className="rounded-2xl border border-white/[0.08] bg-[#0b0d17] p-5">
                                        <div className="mb-3 flex items-center justify-between">
                                            <span className="text-xs font-bold text-slate-300">
                                                Password strength
                                            </span>

                                            <span className={`text-xs font-bold ${strength.text}`}>
                                                {strength.label}
                                            </span>
                                        </div>

                                        <div className="mb-5 flex gap-2">
                                            {[1, 2, 3, 4].map((index) => (
                                                <div
                                                    key={index}
                                                    className={`h-2 flex-1 rounded-full transition-colors ${
                                                        passwordScore >= index
                                                            ? strength.color
                                                            : "bg-white/[0.07]"
                                                    }`}
                                                />
                                            ))}
                                        </div>

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            {passwordChecks.map((item) => (
                                                <div key={item.label} className={`flex items-center gap-2 text-xs ${
                                                        item.valid ? "text-emerald-300" : "text-slate-500"
                                                    }`}
                                                >
                                                    {item.valid ? (
                                                        <FiCheckCircle className="shrink-0" />
                                                    ) : (
                                                        <span className="h-3 w-3 shrink-0 rounded-full border border-slate-600" />
                                                    )}
                                                    {item.label}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <AccountInput
                                        label="Confirm password"
                                        name="confirmPassword"
                                        icon={FiKey}
                                        type={showConfirm ? "text" : "password"}
                                        placeholder="Repeat your password"
                                        value={form.confirmPassword}
                                        onChange={handleChange}
                                        error={errors.confirmPassword}
                                        autoComplete="new-password"
                                        toggle={() => setShowConfirm(!showConfirm)}
                                        visible={showConfirm}
                                    />

                                    {form.confirmPassword &&
                                        form.password === form.confirmPassword && (
                                            <p className="flex items-center gap-2 text-xs text-emerald-300">
                                                <FiCheckCircle />
                                                Passwords match
                                            </p>
                                        )}

                                    <div className="flex items-start gap-3 rounded-xl border border-cyan-400/15 bg-cyan-400/[0.04] p-4">
                                        <FiShield className="mt-0.5 shrink-0 text-cyan-300" />
                                        <p className="text-xs leading-6 text-slate-400">
                                            Use a unique password. Passwords must
                                            be validated and securely hashed on
                                            the server before storage.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-6">
                                    <div className="rounded-2xl border border-white/[0.08] bg-[#0b0d17] p-5">
                                        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                                            <Avatar
                                                avatar={avatar}
                                                initials={initials}
                                                size="h-20 w-20"
                                            />

                                            <div className="flex-1">
                                                <h4 className="text-sm font-bold">
                                                    Profile image
                                                </h4>

                                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                                    PNG, JPEG or WebP. Maximum 5 MB.
                                                </p>

                                                <div className="mt-3 flex flex-wrap gap-2">
                                                    <button type="button" onClick={() => avatarInputRef.current?.click()} className="inline-flex items-center gap-2 rounded-lg border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs font-bold text-violet-300 hover:bg-violet-500/20">
                                                        <FiCamera />
                                                        {avatar ? "Change image" : "Upload image"}
                                                    </button>

                                                    {avatar && (
                                                        <button type="button" onClick={() => {
                                                                setAvatar("");
                                                                setErrors((previous) => ({
                                                                    ...previous,
                                                                    avatar: "",
                                                                }));
                                                                setValidated(false);
                                                            }}
                                                            className="inline-flex items-center gap-2 rounded-lg border border-red-400/20 px-3 py-2 text-xs text-red-300">
                                                            <FiX />
                                                            Remove
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <input ref={avatarInputRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={handleAvatar} className="sr-only" aria-label="Upload profile image" />

                                        <FieldError message={errors.avatar} />
                                    </div>

                                    <div>
                                        <label htmlFor="role" className="mb-2 block text-xs font-bold text-slate-300">
                                            Profile role preview
                                        </label>

                                        <div className="relative">
                                            <FiBriefcase className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-300" />

                                            <select id="role" name="role" value={form.role} onChange={handleChange} className={`${FIELD_CLASS} appearance-none border-white/10 pl-11 pr-10`}>
                                                {PROFILE_ROLES.map((role) => (
                                                    <option key={role} value={role}>
                                                        {role}
                                                    </option>
                                                ))}
                                            </select>

                                            <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                        </div>

                                        <p className="mt-2 text-xs leading-5 text-slate-500">
                                            Demonstration only. Actual permissions
                                            must be assigned by the server.
                                        </p>
                                    </div>

                                    <div>
                                        <div className="mb-2 flex items-center justify-between">
                                            <label htmlFor="bio" className="text-xs font-bold text-slate-300">
                                                Profile description
                                            </label>

                                            <span className="text-xs tabular-nums text-slate-500">
                                                {form.bio.length}/500
                                            </span>
                                        </div>

                                        <textarea
                                            id="bio"
                                            name="bio"
                                            value={form.bio}
                                            onChange={handleChange}
                                            maxLength={500}
                                            rows={5}
                                            placeholder="Describe your interests, projects or professional activities..."
                                            className={`${FIELD_CLASS} resize-y border-white/10 leading-6`}
                                        />
                                    </div>
                                </div>
                            )}

                            {validated && (
                                <div role="status" className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] p-5">
                                    <FiCheckCircle className="mt-0.5 shrink-0 text-xl text-emerald-300" />

                                    <div>
                                        <h4 className="text-sm font-bold text-emerald-300">
                                            Profile validation completed
                                        </h4>
                                        <p className="mt-1 text-xs leading-6 text-slate-400">
                                            All required fields passed
                                            client-side validation. The
                                            profile is ready for submission
                                            once the registration API is connected.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
                                <button type="button" onClick={resetForm} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-bold text-slate-400 transition hover:border-white/20 hover:text-white">
                                    <FiRefreshCw />
                                    Reset
                                </button>

                                <div className="flex flex-wrap gap-3">
                                    {step > 0 && (
                                        <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-slate-300 hover:bg-white/[0.05]">
                                            <FiArrowLeft />
                                            Back
                                        </button>
                                    )}

                                    <button type="submit" className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 via-violet-500 to-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-500/15 transition hover:brightness-110">
                                        {step === 2 ? "Validate profile" : "Continue"}

                                        {step === 2 ? (
                                            <FiCheckCircle />
                                        ) : (
                                            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                                        )}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>

                    <aside className="space-y-5 lg:sticky lg:top-28">
                        <div className="overflow-hidden rounded-3xl border border-violet-400/20 bg-[#10121e]">
                            <div className="relative overflow-hidden bg-gradient-to-br from-[#32204f] via-[#1b1b35] to-[#12343d] px-6 pb-7 pt-5">
                                <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-white/10" />
                                <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full border border-white/10" />
                                <div className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />

                                <div className="relative flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-200">
                                        <FaPerson />
                                        Identity card
                                    </span>

                                    <span className="rounded-full border border-white/10 bg-black/15 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-300">
                                        Preview
                                    </span>
                                </div>

                                <div className="relative mt-8 flex flex-col items-center text-center">
                                    <Avatar
                                        avatar={avatar}
                                        initials={initials}
                                        size="h-24 w-24"
                                    />

                                    <h4 className="mt-4 break-words text-xl font-black">
                                        {fullName}
                                    </h4>

                                    <p className="mt-1 max-w-full break-all text-xs text-slate-300">
                                        {form.email || "Email not specified"}
                                    </p>

                                    <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/10 px-3 py-1.5 text-xs font-bold text-violet-200">
                                        <FiUser />
                                        {form.role}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-4 p-5">
                                <PreviewRow
                                    icon={FiGlobe}
                                    label="Country"
                                    value={form.country || "Not specified"}
                                />

                                <PreviewRow
                                    icon={FiPhone}
                                    label="Contact number"
                                    value={form.phone || "Not specified"}
                                />

                                <PreviewRow
                                    icon={FiFileText}
                                    label="About"
                                    value={form.bio || "No description added"}
                                />
                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/[0.08] bg-[#10121e] p-5">
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-lg text-cyan-300">
                                    <FiActivity />
                                </div>

                                <div>
                                    <h4 className="text-sm font-bold">
                                        Identity status
                                    </h4>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Setup diagnostics
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {STEPS.map((item, index) => {
                                    const complete = stepComplete(index);

                                    return (
                                        <div key={item.title} className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#0b0d17] px-3 py-3">
                                            <span className="text-xs text-slate-300">
                                                {item.title}
                                            </span>

                                            <span
                                                className={`flex items-center gap-1.5 text-[10px] font-bold ${
                                                    complete ? "text-emerald-300" : "text-slate-500"
                                                }`}>
                                                {complete ? (
                                                    <FiCheckCircle />
                                                ) : (
                                                    <span className="h-2 w-2 rounded-full bg-slate-600" />
                                                )}
                                                {complete ? "Complete" : "Pending"}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/[0.08] bg-[#10121e] p-5">
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-300">
                                Brainwave ecosystem
                            </p>

                            <h4 className="mt-2 text-lg font-black">
                                Connected workspace
                            </h4>

                            <div className="mt-5 space-y-4">
                                <FeatureItem
                                    icon={FiUsers}
                                    title="Collaboration"
                                    description="Team and project workspace."
                                    color="text-cyan-300"
                                />

                                <FeatureItem
                                    icon={FiCpu}
                                    title="Telemetry"
                                    description="System monitoring and analytics."
                                    color="text-violet-300"
                                />

                                <FeatureItem
                                    icon={FiZap}
                                    title="Information services"
                                    description="Access to the platform's tools."
                                    color="text-pink-300"
                                />
                            </div>
                        </div>
                    </aside>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
                    <span className="text-xs font-bold text-slate-400">
                        Brainwave <span className="text-violet-400">/</span> Identity Center
                    </span>

                    <span className="inline-flex items-center gap-2 text-[10px] text-slate-500">
                        <FaPerson />
                        Account Management Module
                    </span>
                </div>
            </div>
        </Section>
    );
};

function AccountInput({label, name, icon: Icon, type = "text", placeholder, value, onChange, error, autoComplete, toggle, visible}) {
    return (
        <div className="min-w-0">
            <label htmlFor={name} className="mb-2 block text-xs font-bold text-slate-300">
                {label} <span className="text-violet-400">*</span>
            </label>

            <div className="relative">
                <Icon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-300/80" />

                <input id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} autoComplete={autoComplete} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} className={`${FIELD_CLASS} pl-11 ${
                        toggle ? "pr-12" : ""
                    } ${
                        error ? "border-red-400/60" : "border-white/10"
                    }`}
                />

                {toggle && (
                    <button type="button" onClick={toggle} aria-label={visible ? "Hide password" : "Show password"} aria-pressed={visible} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 transition hover:text-cyan-300">
                        {visible ? <FiEyeOff /> : <FiEye />}
                    </button>
                )}
            </div>

            <FieldError id={`${name}-error`} message={error} />
        </div>
    );
}

function FieldError({ id, message }) {
    if (!message) return null;

    return (
        <p id={id} role="alert" className="mt-2 flex items-start gap-2 text-xs leading-5 text-red-400">
            <FiAlertCircle className="mt-0.5 shrink-0" />
            {message}
        </p>
    );
}

function Avatar({ avatar, initials, size }) {
    return (
        <div className={`${size} shrink-0 rounded-full bg-gradient-to-br from-violet-400 via-fuchsia-400 to-cyan-300 p-[2px] shadow-lg shadow-violet-500/15`}>
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#17182a]">
                {avatar ? (
                    <img src={avatar} alt="Profile preview" className="h-full w-full object-cover" />
                ) : (
                    <span className="text-2xl font-black text-violet-300">
                        {initials}
                    </span>
                )}
            </div>
        </div>
    );
}

function PreviewRow({ icon: Icon, label, value }) {
    return (
        <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-cyan-300">
                <Icon />
            </div>

            <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {label}
                </p>
                <p className="mt-1 break-words text-xs leading-5 text-slate-300">
                    {value}
                </p>
            </div>
        </div>
    );
}

function FeatureItem({ icon: Icon, title, description, color }) {
    return (
        <div className="flex items-start gap-3">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] ${color}`}>
                <Icon />
            </div>

            <div>
                <h5 className="text-xs font-bold text-slate-200">
                    {title}
                </h5>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                    {description}
                </p>
            </div>
        </div>
    );
}

export default Accounts;