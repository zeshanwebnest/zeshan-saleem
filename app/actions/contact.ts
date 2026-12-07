"use server";

import { headers } from "next/headers";
import { budgetRanges, inquiryServices } from "@/lib/content";
import { deliverInquiry, type Inquiry } from "@/lib/inquiry-delivery";

export type FieldName = "name" | "email" | "brief" | "website" | "service" | "budget";

export interface ContactState {
	status: "idle" | "error" | "success";
	message?: string;
	fieldErrors?: Partial<Record<FieldName, string>>;
	/** Submitted values, returned on error so the form keeps what the visitor typed */
	values?: Partial<Record<FieldName, string>>;
	/** Service value of an accepted inquiry, for the analytics event (no personal data) */
	acceptedService?: string;
}

const LIMITS = { name: 100, email: 200, brief: 5000, website: 300 };
const MIN_BRIEF = 15;
// Submissions faster than this after the form rendered are almost always bots
const MIN_FILL_MS = 2500;

// Best-effort throttle: 5 accepted or attempted sends per IP per 10 minutes.
// In-memory, so it resets on each serverless instance; it slows down casual abuse, not a determined attacker.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const attempts = new Map<string, number[]>();

function throttled(key: string) {
	const now = Date.now();
	const recent = (attempts.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
	recent.push(now);
	attempts.set(key, recent);
	if (attempts.size > 5000) attempts.clear();
	return recent.length > MAX_PER_WINDOW;
}

const text = (formData: FormData, key: string) => {
	const value = formData.get(key);
	return typeof value === "string" ? value.trim() : "";
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function normaliseWebsite(raw: string): string | null {
	if (!raw) return "";
	const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
	try {
		const url = new URL(candidate);
		if (!url.hostname.includes(".")) return null;
		return url.toString();
	} catch {
		return null;
	}
}

export async function submitInquiry(_previous: ContactState, formData: FormData): Promise<ContactState> {
	const values = {
		name: text(formData, "name"),
		email: text(formData, "email"),
		brief: text(formData, "brief"),
		website: text(formData, "website"),
		service: text(formData, "service"),
		budget: text(formData, "budget"),
	};

	// Spam checks. Bots get a generic error and nothing is sent.
	const honeypot = text(formData, "company_url");
	const startedAt = Number(text(formData, "started_at"));
	if (honeypot || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
		return { status: "error", message: "Your message could not be sent. Please try again in a moment.", values };
	}

	const fieldErrors: ContactState["fieldErrors"] = {};
	if (!values.name) fieldErrors.name = "Please enter your name.";
	else if (values.name.length > LIMITS.name) fieldErrors.name = `Please keep your name under ${LIMITS.name} characters.`;

	if (!values.email) fieldErrors.email = "Please enter an email address I can reply to.";
	else if (values.email.length > LIMITS.email || !EMAIL_PATTERN.test(values.email)) fieldErrors.email = "Please check the email address, for example name@company.com.";

	if (!values.brief) fieldErrors.brief = "Please tell me a little about the project.";
	else if (values.brief.length < MIN_BRIEF) fieldErrors.brief = "Please add a little more detail, such as what you want to build or fix.";
	else if (values.brief.length > LIMITS.brief) fieldErrors.brief = `Please keep the brief under ${LIMITS.brief} characters.`;

	const website = normaliseWebsite(values.website);
	if (website === null || values.website.length > LIMITS.website) fieldErrors.website = "Please check the website address, for example yourstore.com.";

	if (values.service && !inquiryServices.some((option) => option.value === values.service)) fieldErrors.service = "Please choose a service from the list.";
	if (values.budget && !(budgetRanges as readonly string[]).includes(values.budget)) fieldErrors.budget = "Please choose a budget range from the list.";

	if (Object.keys(fieldErrors).length > 0) {
		return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
	}

	const requestHeaders = await headers();
	const ip = (requestHeaders.get("x-forwarded-for") ?? "").split(",")[0].trim() || requestHeaders.get("x-real-ip") || "unknown";
	if (throttled(ip)) {
		return { status: "error", message: "Too many messages from this connection. Please wait a few minutes, or email me directly.", values };
	}

	const inquiry: Inquiry = {
		name: values.name,
		email: values.email,
		brief: values.brief,
		website: website || undefined,
		service: inquiryServices.find((option) => option.value === values.service)?.label,
		budget: values.budget || undefined,
		sourcePage: text(formData, "source_page").slice(0, 200) || undefined,
	};

	const delivered = await deliverInquiry(inquiry);
	if (!delivered) {
		return { status: "error", message: "Your message could not be sent right now. Nothing was lost: please try again, or email me directly.", values };
	}

	return { status: "success", acceptedService: values.service || "unspecified" };
}
