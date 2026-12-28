"use client";

import { createClient } from "@supabase/supabase-js";
import { useCallback, useEffect, useState } from "react";
import { SUPABASE_KEY, SUPABASE_URL } from "../../lib/supabase";
import TestimonialCard from "../components/TestimonialCard";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const groups = [
  ["waiting", "Waiting for you"],
  ["approved", "On your portfolio"],
  ["hidden", "Hidden"],
];

function Login() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({
      email: data.get("email"),
      password: data.get("password"),
    });
    if (error) {
      setError(error.message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="card mx-auto max-w-md space-y-5 p-6 sm:p-8">
      <h1 className="text-2xl font-bold">Log in to approve notes</h1>
      <label className="block font-semibold">
        Email
        <input className="field font-normal" type="email" name="email" autoComplete="username" required />
      </label>
      <label className="block font-semibold">
        Password
        <input className="field font-normal" type="password" name="password" autoComplete="current-password" required />
      </label>
      {error && <p role="alert" className="text-red-300">{error}</p>}
      <button disabled={busy} className="btn btn-main w-full disabled:opacity-60">{busy ? "Logging in…" : "Log in"}</button>
    </form>
  );
}

function Note({ note, onStatus, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const small = "btn min-h-[44px] px-4";

  return (
    <TestimonialCard note={note}>
      <div className="mt-6 border-t border-edge pt-5">
        <p className="break-words text-soft">
          {note.email || "No email given"} · {new Date(note.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {confirming ? (
            <>
              <button onClick={() => onDelete(note.id)} className={`${small} bg-[#C93B3B] text-white hover:bg-[#B02F2F]`}>Delete forever</button>
              <button onClick={() => setConfirming(false)} className={`${small} btn-quiet`}>Keep it</button>
            </>
          ) : (
            <>
              {note.status !== "approved" && <button onClick={() => onStatus(note.id, "approved")} className={`${small} btn-main`}>Approve</button>}
              {note.status !== "hidden" && <button onClick={() => onStatus(note.id, "hidden")} className={`${small} btn-quiet`}>Hide</button>}
              <button onClick={() => setConfirming(true)} className={`${small} btn-quiet`}>Delete</button>
            </>
          )}
        </div>
      </div>
    </TestimonialCard>
  );
}

function Notes({ email }) {
  const [state, setState] = useState({ loading: true });
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const [admin, list] = await Promise.all([
      supabase.rpc("is_admin"),
      supabase.from("testimonials").select("*").order("created_at", { ascending: false }),
    ]);
    const problem = admin.error || list.error;
    setState(problem ? { problem: problem.message } : { isAdmin: admin.data, notes: list.data });
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- loads from the network
    load();
  }, [load]);

  async function change(query) {
    setError("");
    const { data, error } = await query.select("id");
    if (error || data.length === 0) setError(error?.message || "Nothing was changed. Please log in again.");
    await load();
  }

  const onStatus = (id, status) => change(supabase.from("testimonials").update({ status }).eq("id", id));
  const onDelete = (id) => change(supabase.from("testimonials").delete().eq("id", id));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="section-title">Kind words</h1>
        <p className="flex flex-wrap items-center gap-4 text-soft">
          <span className="break-all">{email}</span>
          <button onClick={() => supabase.auth.signOut({ scope: "local" })} className="btn btn-quiet min-h-[44px] px-4 text-white">Log out</button>
        </p>
      </div>
      <p className="mt-3 text-soft">Changes appear on your portfolio within a minute or two.</p>
      {error && <p role="alert" className="mt-4 text-red-300">{error}</p>}
      {state.loading && <p className="mt-10">Loading…</p>}
      {state.problem && <p role="alert" className="mt-10 text-red-300">The notes could not be loaded: {state.problem}</p>}
      {state.isAdmin === false && <p role="alert" className="mt-10 text-red-300">This account is not allowed to approve notes.</p>}
      {state.isAdmin && groups.map(([status, title]) => {
        const notes = state.notes.filter((note) => note.status === status);
        if (status !== "waiting" && notes.length === 0) return null;
        return (
          <section key={status} className="mt-12">
            <h2 className="text-2xl font-bold">{title} ({notes.length})</h2>
            {notes.length === 0 ? (
              <p className="mt-3 text-soft">No new notes. Share your /kind-words link to get some.</p>
            ) : (
              <ul className="mt-5 grid gap-5 md:grid-cols-2">
                {notes.map((note) => (
                  <li key={note.id} className="min-w-0"><Note note={note} onStatus={onStatus} onDelete={onDelete} /></li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </>
  );
}

export default function AdminPanel() {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    // Also fires once at the start with the saved session, if any.
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  if (session === undefined) return <p>Loading…</p>;
  return session ? <Notes key={session.user.id} email={session.user.email} /> : <Login />;
}
