"use client";

import { useForm, ValidationError } from "@formspree/react";
import { FORMSPREE_ID } from "./formspree";

export default function TestimonialForm() {
  const [state, handleSubmit] = useForm(FORMSPREE_ID);

  if (state.succeeded) {
    return (
      <p role="status" className="self-start card p-7 text-xl font-semibold">
        Thank you. Your note has been sent to me, and I will email you if I have
        a question or need your photo.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
      <input type="hidden" name="_subject" value="Portfolio: new testimonial" />
      <input type="hidden" name="form" value="Testimonial" />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="font-semibold">
          Your name
          <input className="field font-normal" name="name" autoComplete="name" required maxLength={80} />
        </label>
        <label className="font-semibold">
          Email
          <input className="field font-normal" type="email" name="email" autoComplete="email" required />
          <ValidationError field="email" prefix="Email" errors={state.errors} className="mt-1 text-sm text-red-300" />
        </label>
        <label className="font-semibold">
          How you know me
          <select className="field font-normal" name="relation" defaultValue="Colleague">
            <option>Colleague</option>
            <option>Manager or team lead</option>
            <option>Classmate</option>
            <option>Friend</option>
          </select>
        </label>
        <label className="font-semibold">
          Your role (optional)
          <input className="field font-normal" name="role" autoComplete="organization-title" maxLength={80} />
        </label>
        <label className="font-semibold sm:col-span-2">
          Your company (optional)
          <input className="field font-normal" name="company" autoComplete="organization" maxLength={80} />
        </label>
      </div>

      <label className="mt-5 block font-semibold">
        Your words
        <textarea className="field font-normal" name="message" rows={5} required maxLength={800} />
        <ValidationError field="message" prefix="Message" errors={state.errors} className="mt-1 text-sm text-red-300" />
      </label>

      <fieldset className="mt-5">
        <legend className="font-semibold">Can I show your photo?</legend>
        <div className="mt-1 flex flex-wrap gap-x-8">
          <label className="flex min-h-[44px] items-center gap-3">
            <input type="radio" name="photo" value="No, initials only" defaultChecked className="h-5 w-5 accent-amber" />
            No, use my initials
          </label>
          <label className="flex min-h-[44px] items-center gap-3">
            <input type="radio" name="photo" value="Yes, ask me for one" className="h-5 w-5 accent-amber" />
            Yes, email me for one
          </label>
        </div>
      </fieldset>

      <label className="mt-3 flex items-start gap-3">
        <input type="checkbox" name="consent" value="Yes" required className="mt-0.5 h-5 w-5 shrink-0 accent-amber" />
        You can publish my name, role, company and words on this site.
      </label>

      <button type="submit" disabled={state.submitting} className="btn btn-main mt-6 w-full disabled:opacity-60 sm:w-auto">
        {state.submitting ? "Sending…" : "Send your words"}
      </button>
      <ValidationError errors={state.errors} className="mt-3 text-red-300" />
    </form>
  );
}
