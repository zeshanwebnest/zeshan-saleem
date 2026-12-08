import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { profile } from "@/lib/content";

export interface Inquiry {
	name: string;
	email: string;
	brief: string;
	website?: string;
	service?: string;
	budget?: string;
	sourcePage?: string;
}

const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function format(inquiry: Inquiry) {
	const rows: [string, string | undefined][] = [
		["Name", inquiry.name],
		["Reply to", inquiry.email],
		["Service", inquiry.service],
		["Budget", inquiry.budget],
		["Website", inquiry.website],
		["Sent from", inquiry.sourcePage],
	];
	const filled = rows.filter((row): row is [string, string] => Boolean(row[1]));
	const subject = `New project inquiry${inquiry.service ? `: ${inquiry.service}` : ""} from ${inquiry.name}`.slice(0, 180);
	const textBody = `${filled.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nProject brief:\n${inquiry.brief}\n`;
	const htmlBody = `<table cellpadding="4">${filled.map(([label, value]) => `<tr><td><strong>${label}</strong></td><td>${escapeHtml(value)}</td></tr>`).join("")}</table><p><strong>Project brief</strong></p><p style="white-space:pre-wrap">${escapeHtml(inquiry.brief)}</p>`;
	return { subject, textBody, htmlBody };
}

// FormSubmit is the owner's chosen delivery service (set up on the live site in Dec 2026). It needs no API key:
// the first message to a new address triggers a one-time activation email to that inbox.
const FORMSUBMIT_DEFAULT_TO = profile.email;

async function sendWithFormSubmit(inquiry: Inquiry, subject: string): Promise<boolean> {
	const to = process.env.CONTACT_FORMSUBMIT_EMAIL || FORMSUBMIT_DEFAULT_TO;
	const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.zeshansaleem.com").replace(/\/+$/, "");
	try {
		const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
			method: "POST",
			// FormSubmit identifies the form by the page it was sent from
			headers: { "Content-Type": "application/json", Accept: "application/json", Origin: site, Referer: `${site}/` },
			body: JSON.stringify({
				_subject: subject,
				_template: "table",
				_replyto: inquiry.email,
				Name: inquiry.name,
				Email: inquiry.email,
				Service: inquiry.service ?? "",
				Budget: inquiry.budget ?? "",
				Website: inquiry.website ?? "",
				"Sent from": inquiry.sourcePage ?? "",
				"Project brief": inquiry.brief,
			}),
			signal: AbortSignal.timeout(15000),
		});
		const result = (await response.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
		// FormSubmit answers 200 even when it refuses (e.g. activation pending), so check the body as well
		if (!response.ok || String(result.success) !== "true") {
			console.error(`[inquiry] FormSubmit did not accept the message: ${response.status} ${result.message ?? ""}`);
			return false;
		}
		return true;
	} catch (error) {
		console.error("[inquiry] FormSubmit request failed", error);
		return false;
	}
}

/**
 * Sends an inquiry to the owner's inbox. Returns true only when the provider accepted the message.
 *
 * Order of providers:
 * 1. Resend, when RESEND_API_KEY is set (CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL are optional overrides).
 * 2. Testing: `next dev`, or any build with CONTACT_OUTBOX=1, writes the inquiry to .outbox/ instead of sending.
 * 3. FormSubmit in production builds (to CONTACT_FORMSUBMIT_EMAIL, or the owner's address). Set CONTACT_FORMSUBMIT=off to disable.
 * If nothing accepts the message, the visitor sees an error with the email address, never a false confirmation.
 */
export async function deliverInquiry(inquiry: Inquiry): Promise<boolean> {
	const { subject, textBody, htmlBody } = format(inquiry);
	const apiKey = process.env.RESEND_API_KEY;
	// Defaults: deliver to the portfolio owner, sent from Resend's shared sender (works without verifying a domain,
	// as long as the Resend account is registered with the same email address)
	const to = process.env.CONTACT_TO_EMAIL || profile.email;
	const from = process.env.CONTACT_FROM_EMAIL || "Portfolio inquiries <onboarding@resend.dev>";

	// Test hook for checking the failure path end to end. Never set it on a live deployment.
	if (process.env.CONTACT_FORCE_FAILURE === "1") return false;

	if (apiKey && to && from) {
		try {
			const response = await fetch("https://api.resend.com/emails", {
				method: "POST",
				headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
				body: JSON.stringify({ from, to: to.split(",").map((address) => address.trim()), reply_to: inquiry.email, subject, text: textBody, html: htmlBody }),
				signal: AbortSignal.timeout(10000),
			});
			if (!response.ok) {
				console.error(`[inquiry] Resend rejected the message: ${response.status} ${await response.text()}`);
				return false;
			}
			return true;
		} catch (error) {
			console.error("[inquiry] Resend request failed", error);
			return false;
		}
	}

	if (process.env.NODE_ENV !== "production" || process.env.CONTACT_OUTBOX === "1") {
		const folder = path.join(process.cwd(), ".outbox");
		await mkdir(folder, { recursive: true });
		const file = path.join(folder, `${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
		await writeFile(file, JSON.stringify({ subject, replyTo: inquiry.email, text: textBody }, null, 2));
		console.info(`[inquiry] Email delivery is not configured; saved to ${file}`);
		return true;
	}

	if (process.env.CONTACT_FORMSUBMIT !== "off") return sendWithFormSubmit(inquiry, subject);

	console.error("[inquiry] Email delivery is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
	return false;
}
