"use client";

import { useState } from "react";
import { toSquarePhoto } from "../../lib/photo";
import { SUPABASE_KEY, SUPABASE_URL } from "../../lib/supabase";
import { FORMSPREE_ID } from "./formspree";

// Emails me that a note is waiting. The note is already saved, so a failure
// here must not worry the person who wrote it.
function notify(note) {
  return fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: `Portfolio: ${note.name} left a note to approve`,
      name: note.name,
      ...(note.email && { email: note.email }),
      message: note.message,
      approve: `${window.location.origin}/admin`,
    }),
  }).catch(() => {});
}

export default function TestimonialForm() {
  const [status, setStatus] = useState("ready");
  const [error, setError] = useState("");
  const [wantsPhoto, setWantsPhoto] = useState(false);
  const [photo, setPhoto] = useState(null);

  async function choosePhoto(event) {
    const file = event.target.files[0];
    setError("");
    setPhoto(null);
    if (!file) return;
    try {
      setPhoto(await toSquarePhoto(file));
    } catch {
      event.target.value = "";
      setError("That picture could not be opened. Please choose a JPG or PNG file.");
    }
  }

  async function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (key) => data.get(key).trim();
    if (data.get("website")) return setStatus("sent"); // Filled in only by bots.
    if (!text("name") || !text("message")) return setError("Please fill in your name and your words.");
    if (wantsPhoto && !photo) return setError("Please choose a photo, or select “No, use my initials”.");

    const note = {
      name: text("name"),
      email: text("email") || null,
      relation: data.get("relation"),
      role: text("role") || null,
      company: text("company") || null,
      message: text("message"),
      photo: wantsPhoto ? photo : null,
      consent: true,
    };
    setStatus("sending");
    setError("");
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/testimonials`, {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify(note),
      });
      if (!response.ok) throw new Error();
      await notify(note);
      setStatus("sent");
    } catch {
      setStatus("ready");
      setError("Your note could not be sent. Nothing you typed is lost, so please try again in a few minutes.");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="card self-start p-7 text-xl font-semibold">
        Thank you. Your note has been sent to me, and it will appear on my
        portfolio once I approve it.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="card p-6 sm:p-8">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="font-semibold">
          Your name
          <input className="field font-normal" name="name" autoComplete="name" required maxLength={80} />
        </label>
        <label className="font-semibold">
          Email (optional)
          <input className="field font-normal" type="email" name="email" autoComplete="email" maxLength={254} />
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
      </label>

      <fieldset className="mt-5">
        <legend className="font-semibold">Can I show your photo?</legend>
        <div className="mt-1 flex flex-wrap gap-x-8">
          <label className="flex min-h-[44px] items-center gap-3">
            <input type="radio" name="showPhoto" checked={!wantsPhoto} onChange={() => { setWantsPhoto(false); setPhoto(null); setError(""); }} className="h-5 w-5 accent-amber" />
            No, use my initials
          </label>
          <label className="flex min-h-[44px] items-center gap-3">
            <input type="radio" name="showPhoto" checked={wantsPhoto} onChange={() => setWantsPhoto(true)} className="h-5 w-5 accent-amber" />
            Yes, I will add one
          </label>
        </div>
        {wantsPhoto && (
          <div className="mt-3 flex items-center gap-4">
            {photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo} alt="How your photo will look" width={64} height={64} className="h-16 w-16 shrink-0 rounded-full" />
            )}
            <label className="min-w-0 flex-1">
              <span className="text-soft">Choose a clear photo of your face</span>
              <input type="file" accept="image/*" onChange={choosePhoto} className="mt-2 block w-full text-soft file:mr-4 file:min-h-[44px] file:cursor-pointer file:rounded-xl file:border file:border-solid file:border-edge file:bg-raised file:px-4 file:font-semibold file:text-white" />
            </label>
          </div>
        )}
      </fieldset>

      <label className="mt-4 flex items-start gap-3">
        <input type="checkbox" name="consent" required className="mt-0.5 h-5 w-5 shrink-0 accent-amber" />
        You can publish my name, role, company and words on this site, and my photo if I add one.
      </label>

      {error && <p role="alert" className="mt-4 text-red-300">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="btn btn-main mt-6 w-full disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Send your words"}
      </button>
    </form>
  );
}
