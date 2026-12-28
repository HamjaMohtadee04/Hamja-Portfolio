"use client";

import { useForm, ValidationError } from "@formspree/react";
import { FORMSPREE_ID } from "./formspree";

export default function ContactForm() {
  const [state, handleSubmit] = useForm(FORMSPREE_ID);

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!data.get("email")) data.delete("email");
    return handleSubmit(data);
  }

  if (state.succeeded) {
    return (
      <p role="status" className="self-start card p-7 text-xl font-semibold">
        Message sent. If you left your email, I will reply there.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="card space-y-5 p-6 sm:p-8">
      <input type="hidden" name="_subject" value="Portfolio: new message" />
      <input type="hidden" name="form" value="Contact" />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="block font-semibold">
        Your email (optional, so I can reply)
        <input className="field font-normal" type="email" name="email" autoComplete="email" />
        <ValidationError field="email" prefix="Email" errors={state.errors} className="mt-1 text-sm text-red-300" />
      </label>
      <label className="block font-semibold">
        Message
        <textarea className="field font-normal" name="message" rows={5} required />
        <ValidationError field="message" prefix="Message" errors={state.errors} className="mt-1 text-sm text-red-300" />
      </label>
      <button type="submit" disabled={state.submitting} className="btn btn-main w-full disabled:opacity-60 sm:w-auto">
        {state.submitting ? "Sending…" : "Send message"}
      </button>
      <ValidationError errors={state.errors} className="text-red-300" />
    </form>
  );
}
