import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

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

/**
 * Sends an inquiry to the owner's inbox. Returns true only when the provider accepted the message.
 *
 * Production: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL (a sender on a domain verified in Resend).
 * Testing without a provider: `next dev`, or any build with CONTACT_OUTBOX=1, writes the inquiry to .outbox/ instead.
 * A deployed build without configuration reports failure, so visitors are never shown a false confirmation.
 */
export async function deliverInquiry(inquiry: Inquiry): Promise<boolean> {
	const { subject, textBody, htmlBody } = format(inquiry);
	const apiKey = process.env.RESEND_API_KEY;
	const to = process.env.CONTACT_TO_EMAIL;
	const from = process.env.CONTACT_FROM_EMAIL;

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

	console.error("[inquiry] Email delivery is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
	return false;
}
