"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import { siteConfig } from "@/config/site";

interface FormValues {
  studentName: string;
  parentName: string;
  mobile: string;
  email: string;
  classSeeking: string;
  currentSchool: string;
  hostelRequired: "Yes" | "No";
  transportRequired: "Yes" | "No";
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  studentName: "",
  parentName: "",
  mobile: "",
  email: "",
  classSeeking: "",
  currentSchool: "",
  hostelRequired: "No",
  transportRequired: "No",
  message: "",
  consent: false,
};

const classOptions = [
  "Nursery / Pre-Primary",
  "Primary (Classes I – V)",
  "Upper Primary (Classes VI – VII)",
  "Secondary (Classes VIII – X)",
  "IIT-JEE Foundation Track",
  "Junior College (Intermediate)",
];

export function AdmissionEnquiryForm({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isWhatsAppConfigured = Boolean(siteConfig.contact.whatsappNumber);

  const normalizeIndianMobile = (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) {
      return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith("0")) {
      return digits.slice(1);
    }
    return digits;
  };

  const validate = (v: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!v.studentName.trim() || v.studentName.trim().length < 2) {
      nextErrors.studentName = "Please enter the student's full name.";
    }
    if (!v.parentName.trim() || v.parentName.trim().length < 2) {
      nextErrors.parentName = "Please enter the parent or guardian's name.";
    }

    const normalizedMobile = normalizeIndianMobile(v.mobile);
    if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      nextErrors.mobile =
        "Please enter a valid 10-digit Indian mobile number.";
    }

    if (v.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(v.email.trim())) {
        nextErrors.email = "Please enter a valid email address.";
      }
    }

    if (!v.classSeeking) {
      nextErrors.classSeeking =
        "Please select the class or programme seeking admission.";
    }

    if (!v.consent) {
      nextErrors.consent =
        "Parent or guardian consent is required to prepare an enquiry.";
    }

    return nextErrors;
  };

  const buildWhatsAppText = (v: FormValues) => {
    const lines = [
      `Admission Enquiry — ${siteConfig.institutionName}`,
      `Student Name: ${v.studentName.trim()}`,
      `Parent / Guardian Name: ${v.parentName.trim()}`,
      `Mobile Number: ${normalizeIndianMobile(v.mobile)}`,
      ...(v.email.trim() ? [`Email: ${v.email.trim()}`] : []),
      `Class Seeking Admission: ${v.classSeeking}`,
      ...(v.currentSchool.trim()
        ? [`Current School: ${v.currentSchool.trim()}`]
        : []),
      `Hostel Required: ${v.hostelRequired}`,
      `Transportation Required: ${v.transportRequired}`,
      ...(v.message.trim() ? [`Additional Message: ${v.message.trim()}`] : []),
    ];
    return lines.join("\n");
  };

  const submitToWhatsApp = (targetNumber: string | null) => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setCopied(false);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedMessage(null);
      return;
    }

    const text = buildWhatsAppText(values);
    setPreparedMessage(text);

    if (targetNumber) {
      const url = `https://wa.me/${targetNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitToWhatsApp(
      isWhatsAppConfigured ? siteConfig.contact.whatsappNumber : null
    );
  };

  const handleCopyPreview = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const updateField = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${
        compact ? "p-6 sm:p-8" : "p-6 sm:p-10"
      }`}
    >
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-royal-600 uppercase">
          Admission Enquiry Form
        </p>
        <h3 className="mt-1.5 font-serif text-2xl font-bold text-navy-900">
          Enquire About Admissions
        </h3>
        <p className="mt-1.5 text-sm text-slate-500">
          Complete the details below to prepare a structured admission enquiry
          for Jnana Bharathi Institutions.
        </p>
      </div>

      {!isWhatsAppConfigured && (
        <div
          role="note"
          className="mb-6 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 sm:text-sm"
        >
          <ShieldAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">
              Official WhatsApp Destination Pending Configuration
            </p>
            <p className="mt-0.5 text-amber-900">
              Direct WhatsApp submission will be enabled once the school
              confirms its official WhatsApp number. You can validate and
              preview your enquiry details below or visit the campus office on
              Dodagatta Road, Kalyandurg.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Student Name */}
        <div>
          <label
            htmlFor="studentName"
            className="block text-sm font-medium text-navy-900"
          >
            Student Name <span className="text-red-600">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            required
            value={values.studentName}
            onChange={(e) => updateField("studentName", e.target.value)}
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={
              errors.studentName ? "studentName-error" : undefined
            }
            placeholder="Enter student's full name"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-slate-400 focus:border-royal-600 focus:outline-none"
          />
          {errors.studentName && (
            <p
              id="studentName-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.studentName}
            </p>
          )}
        </div>

        {/* Parent / Guardian Name */}
        <div>
          <label
            htmlFor="parentName"
            className="block text-sm font-medium text-navy-900"
          >
            Parent / Guardian Name <span className="text-red-600">*</span>
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            required
            value={values.parentName}
            onChange={(e) => updateField("parentName", e.target.value)}
            aria-invalid={Boolean(errors.parentName)}
            aria-describedby={
              errors.parentName ? "parentName-error" : undefined
            }
            placeholder="Enter parent or guardian name"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-slate-400 focus:border-royal-600 focus:outline-none"
          />
          {errors.parentName && (
            <p
              id="parentName-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.parentName}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label
            htmlFor="mobile"
            className="block text-sm font-medium text-navy-900"
          >
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            required
            value={values.mobile}
            onChange={(e) => updateField("mobile", e.target.value)}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? "mobile-error" : undefined}
            placeholder="10-digit mobile number"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-slate-400 focus:border-royal-600 focus:outline-none"
          />
          {errors.mobile && (
            <p
              id="mobile-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.mobile}
            </p>
          )}
        </div>

        {/* Email Address (Optional) */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-navy-900"
          >
            Email Address{" "}
            <span className="text-xs font-normal text-slate-500">
              (Optional)
            </span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="parent@example.com"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-slate-400 focus:border-royal-600 focus:outline-none"
          />
          {errors.email && (
            <p
              id="email-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Class Seeking Admission */}
        <div>
          <label
            htmlFor="classSeeking"
            className="block text-sm font-medium text-navy-900"
          >
            Class Seeking Admission <span className="text-red-600">*</span>
          </label>
          <select
            id="classSeeking"
            name="classSeeking"
            required
            value={values.classSeeking}
            onChange={(e) => updateField("classSeeking", e.target.value)}
            aria-invalid={Boolean(errors.classSeeking)}
            aria-describedby={
              errors.classSeeking ? "classSeeking-error" : undefined
            }
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-royal-600 focus:outline-none"
          >
            <option value="">Select class / programme</option>
            {classOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.classSeeking && (
            <p
              id="classSeeking-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.classSeeking}
            </p>
          )}
        </div>

        {/* Current School (Optional) */}
        <div>
          <label
            htmlFor="currentSchool"
            className="block text-sm font-medium text-navy-900"
          >
            Current School{" "}
            <span className="text-xs font-normal text-slate-500">
              (Optional)
            </span>
          </label>
          <input
            id="currentSchool"
            name="currentSchool"
            type="text"
            value={values.currentSchool}
            onChange={(e) => updateField("currentSchool", e.target.value)}
            placeholder="Name of current school"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-slate-400 focus:border-royal-600 focus:outline-none"
          />
        </div>

        {/* Hostel Required */}
        <fieldset>
          <legend className="block text-sm font-medium text-navy-900">
            Hostel Required <span className="text-red-600">*</span>
          </legend>
          <div className="mt-2 flex gap-4">
            {(["Yes", "No"] as const).map((choice) => (
              <label
                key={choice}
                className={`inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  values.hostelRequired === choice
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-slate-300 bg-white text-charcoal-900 hover:bg-ice-50"
                }`}
              >
                <input
                  type="radio"
                  name="hostelRequired"
                  value={choice}
                  checked={values.hostelRequired === choice}
                  onChange={() => updateField("hostelRequired", choice)}
                  className="sr-only"
                />
                <span>{choice}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Transportation Required */}
        <fieldset>
          <legend className="block text-sm font-medium text-navy-900">
            Transportation Required <span className="text-red-600">*</span>
          </legend>
          <div className="mt-2 flex gap-4">
            {(["Yes", "No"] as const).map((choice) => (
              <label
                key={choice}
                className={`inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  values.transportRequired === choice
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-slate-300 bg-white text-charcoal-900 hover:bg-ice-50"
                }`}
              >
                <input
                  type="radio"
                  name="transportRequired"
                  value={choice}
                  checked={values.transportRequired === choice}
                  onChange={() => updateField("transportRequired", choice)}
                  className="sr-only"
                />
                <span>{choice}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Additional Message */}
      <div className="mt-5">
        <label
          htmlFor="message"
          className="block text-sm font-medium text-navy-900"
        >
          Additional Message{" "}
          <span className="text-xs font-normal text-slate-500">(Optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Any specific questions regarding academics, IIT-JEE foundation, hostel or transportation..."
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-slate-400 focus:border-royal-600 focus:outline-none"
        />
      </div>

      {/* Parent / Guardian Consent */}
      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(e) => updateField("consent", e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-navy-900 focus:ring-gold-500"
          />
          <span className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            I confirm that I am the parent or guardian of the student and
            consent to preparing this enquiry for {siteConfig.institutionName}{" "}
            without storing personal information in any third-party database.{" "}
            <span className="text-red-600">*</span>
          </span>
        </label>
        {errors.consent && (
          <p
            id="consent-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.consent}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {isWhatsAppConfigured ? (
          <>
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-gold-500 px-4 py-3 text-center text-xs font-semibold text-navy-950 shadow-sm transition-all duration-200 hover:bg-gold-400 sm:px-6 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Submit via WhatsApp ({siteConfig.contact.phoneDisplay ?? ""})
              </span>
            </button>
            {siteConfig.contact.secondaryWhatsappNumber && (
              <button
                type="button"
                onClick={() =>
                  submitToWhatsApp(siteConfig.contact.secondaryWhatsappNumber)
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-emerald-600 bg-emerald-50 px-4 py-3 text-center text-xs font-semibold text-emerald-950 transition-all duration-200 hover:bg-emerald-100 sm:px-5 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>
                  WhatsApp ({siteConfig.contact.secondaryPhoneDisplay ?? ""})
                </span>
              </button>
            )}
          </>
        ) : (
          <>
            <button
              type="button"
              disabled
              title="Official school WhatsApp number must be configured before direct submission"
              className="inline-flex min-h-[48px] cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-slate-200 px-6 py-3 text-sm font-semibold text-slate-500"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Submission Pending Configuration</span>
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-navy-900 px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-ice-50"
            >
              Validate & Preview Enquiry Summary
            </button>
          </>
        )}
      </div>

      {/* Prepared Message Preview (Static Safe Output) */}
      {preparedMessage && (
        <div
          role="region"
          aria-live="polite"
          className="mt-6 rounded-xl border border-navy-900/15 bg-ice-50 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-wider text-navy-900 uppercase">
              Prepared WhatsApp Enquiry Summary
            </p>
            <button
              type="button"
              onClick={handleCopyPreview}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-navy-900 transition-colors hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>
          <pre className="mt-2.5 overflow-x-auto whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-charcoal-900">
            {preparedMessage}
          </pre>
        </div>
      )}
    </form>
  );
}
