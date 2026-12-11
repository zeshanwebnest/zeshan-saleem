"use client";

import { useActionState, useEffect, useRef, useSyncExternalStore } from "react";
import { submitInquiry, type ContactState, type FieldName } from "@/app/actions/contact";
import { trackEvent } from "@/lib/analytics";
import { budgetRanges, inquiryAliases, inquiryServices, profile } from "@/lib/content";

const initialState: ContactState = { status: "idle" };
const serviceValues = inquiryServices.map((option) => option.value) as string[];
const noSubscribe = () => () => {};
// ?service= from service-page buttons. Empty on the server; read after hydration.
const useUrlService = () =>
	useSyncExternalStore(
		noSubscribe,
		() => {
			const raw = new URLSearchParams(window.location.search).get("service") ?? "";
			const value = inquiryAliases[raw] ?? raw;
			return serviceValues.includes(value) ? value : "";
		},
		() => "",
	);

/** mailto: link carrying everything the visitor typed, so a failed send never loses the inquiry */
function fallbackMailto(values: ContactState["values"] = {}) {
	const service = inquiryServices.find((option) => option.value === values.service)?.label;
	const lines = [
		values.brief ?? "",
		"",
		values.name ? `Name: ${values.name}` : "",
		values.website ? `Website: ${values.website}` : "",
		service ? `Service: ${service}` : "",
		values.budget ? `Budget: ${values.budget}` : "",
	].filter((line, index) => index < 2 || line);
	const subject = `Project inquiry${service ? `: ${service}` : ""}${values.name ? ` from ${values.name}` : ""}`;
	return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

interface Props {
	/** Preselected service, e.g. from a service page. A ?service= value in the URL takes precedence. */
	defaultService?: string;
	/** Where the form sits, for analytics (e.g. "home", "contact") */
	location: string;
	headingId?: string;
}

export default function ContactForm({ defaultService = "", location, headingId }: Props) {
	const [state, formAction, pending] = useActionState(submitInquiry, initialState);
	const urlService = useUrlService();
	// Uncontrolled select: the default comes from the last submission, then ?service=, then the prop.
	// Keying on it remounts the select when the default changes, and React's form reset keeps it.
	const serviceDefault = state.values?.service ?? (urlService || defaultService);
	const statusRef = useRef<HTMLDivElement>(null);
	const successRef = useRef<HTMLDivElement>(null);
	const startedAtRef = useRef<HTMLInputElement>(null);
	const sourcePageRef = useRef<HTMLInputElement>(null);

	// Record when the form became usable (spam timing check) and which page it was sent from
	useEffect(() => {
		if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
		if (sourcePageRef.current) sourcePageRef.current.value = window.location.pathname + window.location.search;
	}, []);

	useEffect(() => {
		if (state.status === "success") {
			trackEvent("generate_lead", { service: state.acceptedService, form_location: location });
			successRef.current?.focus();
		} else if (state.status === "error") {
			statusRef.current?.focus();
		}
	}, [state, location]);

	if (state.status === "success") {
		return (
			<div ref={successRef} tabIndex={-1} className="form-success" role="status">
				<h3>Thank you, your message has been sent.</h3>
				<p>
					I read every inquiry myself and will reply to the email address you gave. If it's urgent, you can also write to{" "}
					<a href={`mailto:${profile.email}`} data-location="form-success">
						{profile.email}
					</a>
					.
				</p>
			</div>
		);
	}

	const values = state.values ?? {};
	const errors = state.fieldErrors ?? {};
	const describedBy = (field: FieldName, hint?: boolean) =>
		[errors[field] ? `${field}-error` : null, hint ? `${field}-hint` : null].filter(Boolean).join(" ") || undefined;

	return (
		<form action={formAction} className="inquiry-form" noValidate aria-labelledby={headingId}>
			<div ref={statusRef} tabIndex={-1} aria-live="assertive" className={state.status === "error" ? "form-alert" : "visually-hidden"}>
				{state.status === "error" && (
					<>
						<strong>{state.message}</strong>
						{!state.fieldErrors && (
							<>
								{" "}
								<a href={`mailto:${profile.email}`} data-location="form-error">
									{profile.email}
								</a>
								<a href={fallbackMailto(state.values)} className="button button-small form-fallback" data-location="form-fallback">
									Send this message by email instead
								</a>
							</>
						)}
					</>
				)}
			</div>

			<div className="field-row">
				<div className="field">
					<label htmlFor={`${location}-name`}>
						Name <span className="req">(required)</span>
					</label>
					<input
						id={`${location}-name`}
						name="name"
						type="text"
						autoComplete="name"
						autoCapitalize="words"
						enterKeyHint="next"
						required
						maxLength={100}
						defaultValue={values.name}
						aria-invalid={errors.name ? true : undefined}
						aria-describedby={describedBy("name")}
					/>
					{errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
				</div>
				<div className="field">
					<label htmlFor={`${location}-email`}>
						Reply email <span className="req">(required)</span>
					</label>
					<input
						id={`${location}-email`}
						name="email"
						type="email"
						autoComplete="email"
						inputMode="email"
						autoCapitalize="off"
						spellCheck={false}
						enterKeyHint="next"
						required
						maxLength={200}
						defaultValue={values.email}
						aria-invalid={errors.email ? true : undefined}
						aria-describedby={describedBy("email")}
					/>
					{errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
				</div>
			</div>

			<div className="field">
				<label htmlFor={`${location}-brief`}>
					Project brief <span className="req">(required)</span>
				</label>
				<p id="brief-hint" className="field-hint">
					What do you want to build or improve, and is there a deadline?
				</p>
				<textarea
					id={`${location}-brief`}
					name="brief"
					rows={5}
					required
					maxLength={5000}
					defaultValue={values.brief}
					aria-invalid={errors.brief ? true : undefined}
					aria-describedby={describedBy("brief", true)}
				/>
				{errors.brief && <p id="brief-error" className="field-error">{errors.brief}</p>}
			</div>

			<fieldset className="optional-fields">
				<legend>Optional details</legend>
				<div className="field">
					<label htmlFor={`${location}-website`}>Current website</label>
					<input
						id={`${location}-website`}
						name="website"
						type="text"
						inputMode="url"
						autoComplete="url"
						autoCapitalize="off"
						spellCheck={false}
						placeholder="yourbusiness.com"
						maxLength={300}
						defaultValue={values.website}
						aria-invalid={errors.website ? true : undefined}
						aria-describedby={describedBy("website")}
					/>
					{errors.website && <p id="website-error" className="field-error">{errors.website}</p>}
				</div>
				<div className="field-row">
					<div className="field">
						<label htmlFor={`${location}-service`}>Service</label>
						<select
							id={`${location}-service`}
							name="service"
							key={`service-${serviceDefault}`}
							defaultValue={serviceDefault}
							aria-invalid={errors.service ? true : undefined}
							aria-describedby={describedBy("service")}
						>
							<option value="">Not sure yet</option>
							{inquiryServices.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
						{errors.service && <p id="service-error" className="field-error">{errors.service}</p>}
					</div>
					<div className="field">
						<label htmlFor={`${location}-budget`}>Budget range</label>
						<select
							id={`${location}-budget`}
							name="budget"
							defaultValue={values.budget ?? ""}
							key={`budget-${values.budget ?? ""}`}
							aria-invalid={errors.budget ? true : undefined}
							aria-describedby={describedBy("budget")}
						>
							<option value="">Prefer not to say</option>
							{budgetRanges.map((range) => (
								<option key={range} value={range}>
									{range}
								</option>
							))}
						</select>
						{errors.budget && <p id="budget-error" className="field-error">{errors.budget}</p>}
					</div>
				</div>
			</fieldset>

			{/* Spam protection: hidden from people, often filled in by bots */}
			<div className="hp" aria-hidden="true">
				<label htmlFor={`${location}-company-url`}>Leave this field empty</label>
				<input id={`${location}-company-url`} name="company_url" type="text" tabIndex={-1} autoComplete="off" />
			</div>
			<input ref={startedAtRef} type="hidden" name="started_at" defaultValue="" />
			<input ref={sourcePageRef} type="hidden" name="source_page" defaultValue="" />

			<div className="form-actions">
				<button type="submit" className="button button-primary" disabled={pending} aria-disabled={pending} aria-describedby={`${location}-reply-time`}>
					{pending ? "Sending…" : "Send project details"}
				</button>
				<p className="form-note">
					<span id={`${location}-reply-time`}>Usually replies within 24 hours (Mon-Sat).</span>
					<br />
					Prefer email? Write to{" "}
					<a href={`mailto:${profile.email}`} data-location={`form-${location}`}>
						{profile.email}
					</a>
				</p>
			</div>
		</form>
	);
}
