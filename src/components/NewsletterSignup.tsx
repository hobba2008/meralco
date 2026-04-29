"use client";

import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) setDone(true);
  }

  return (
    <section className="bg-brand-gold py-12 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-brand-navy mb-2">Stay Up to Date</h2>
        <p className="text-brand-navy/70 mb-6">
          Receive the latest course additions, upcoming dates and training insights — delivered straight to your inbox.
        </p>
        {done ? (
          <p className="text-brand-navy font-semibold">Thank you — you are now subscribed.</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-brand-navy/30 text-gray-800"
            />
            <button
              type="submit"
              className="bg-brand-navy text-white font-bold px-6 py-3 rounded-lg hover:bg-brand-navy-dark transition-colors text-sm whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}
        <p className="text-brand-navy/50 text-xs mt-3">No spam. Unsubscribe at any time.</p>
      </div>
    </section>
  );
}
