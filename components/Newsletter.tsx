"use client";

import { useId, useState, type FormEvent } from "react";

/** A form service that takes a cross-origin POST and answers 2xx, such as Formspree. Public: never put a secret key in it. */
const ENDPOINT = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT?.trim() ?? "";
const open = ENDPOINT.startsWith("https://");

export function Newsletter() {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const email = form.elements.namedItem("email") as HTMLInputElement;
    if (!email.checkValidity()) {
      setError("Please enter a full email address, such as name@example.com.");
      email.focus();
      return;
    }
    const data = new FormData(form);
    // only a bot fills the hidden field: thank it and send nothing
    if (data.get("_gotcha")) return setState("sent");
    setError("");
    setState("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok) throw new Error(`Newsletter endpoint answered ${response.status}`);
      setState("sent");
    } catch {
      setError("Your sign-up did not go through. Please try again in a moment.");
      setState("idle");
    }
  };

  return (
    <div>
      <h2 className="text-xl">Letters from the loom</h2>
      <p className="mt-3 text-sm leading-relaxed text-silk/75">New pieces and workshop news, a few times a year.</p>
      {!open && <p className="mt-4 border-t border-gold/30 pt-4 text-sm">Our mailing list opens soon.</p>}
      <div role="status">{state === "sent" && <p className="mt-4 text-sm leading-relaxed">Thank you for signing up.</p>}</div>
      {open && state !== "sent" && (
        // action and method cover a submit made before the page's JavaScript has loaded
        <form className="mt-4" action={ENDPOINT} method="post" noValidate onSubmit={submit}>
          <div className="flex border-b border-gold">
            <input
              type="email"
              name="email"
              required
              maxLength={254}
              pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
              autoComplete="email"
              aria-label="Email address"
              aria-invalid={error ? true : undefined}
              aria-describedby={`${id}error ${id}privacy`}
              placeholder="Email address"
              className="min-h-11 min-w-0 flex-1 bg-transparent text-base placeholder:text-silk/70"
              onChange={() => setError("")}
            />
            <button type="submit" aria-disabled={state === "sending"} className="min-h-11 pl-4 text-sm hover:underline">
              {state === "sending" ? "Sending…" : "Sign up"}
            </button>
          </div>
          <div aria-hidden="true" className="sr-only">
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
          </div>
          <p id={`${id}error`} role="alert" className="text-sm leading-relaxed not-empty:mt-2">
            {error}
          </p>
          <p id={`${id}privacy`} className="mt-2 text-xs leading-relaxed text-silk/75">
            By signing up, you agree to us using your email address only to send you these letters, in line with Malaysia&rsquo;s
            Personal Data Protection Act 2010 (PDPA). To withdraw at any time, reply to any letter.
          </p>
        </form>
      )}
    </div>
  );
}
