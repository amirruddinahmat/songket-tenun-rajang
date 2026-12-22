"use client";

import { useState } from "react";

/** No mailing service is connected yet: wire the submit handler to one before launch. */
export function Newsletter() {
  const [sent, setSent] = useState(false);
  return (
    <div>
      <h2 className="text-xl">Letters from the loom</h2>
      <p className="mt-3 text-sm leading-relaxed text-silk/75">New pieces and workshop news, a few times a year.</p>
      <div role="status">
        {sent && <p className="mt-4 text-sm leading-relaxed">Thank you. Our mailing list opens soon, so your address has not been stored yet.</p>}
      </div>
      {!sent && (
        <form
          className="mt-4 flex border-b border-gold"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <input
            type="email"
            required
            autoComplete="email"
            aria-label="Email address"
            placeholder="Email address"
            className="min-h-11 min-w-0 flex-1 bg-transparent text-base placeholder:text-silk/70"
          />
          <button type="submit" className="min-h-11 pl-3 text-sm hover:underline">
            Sign up
          </button>
        </form>
      )}
    </div>
  );
}
