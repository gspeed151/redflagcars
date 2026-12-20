import { MONEY } from "@/lib/site";

/** Shows only once an email provider's form URL is set in Vercel. */
export function EmailSignup({ context }: { context?: string }) {
  if (!MONEY.newsletterAction) return null;
  return (
    <section className="no-print mt-10 rounded-xl border border-stone-200 bg-white p-5" aria-labelledby="signup-h">
      <h2 id="signup-h" className="text-lg font-semibold">Get new recalls and red flags by email</h2>
      <p className="mt-1 text-sm text-stone-600">
        One short email a month{context ? ` with updates on the ${context} and other popular used cars` : ""}. Free, unsubscribe any time.
      </p>
      <form action={MONEY.newsletterAction} method="post" target="_blank" data-track="signup" className="mt-3 flex flex-col gap-2 sm:flex-row">
        <label htmlFor="signup-email" className="sr-only">Email address</label>
        <input
          id="signup-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full rounded-lg border border-stone-300 px-4 py-2.5 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200"
        />
        <button type="submit" className="rounded-lg bg-stone-900 px-5 py-2.5 font-semibold text-white hover:bg-stone-700">
          Sign up
        </button>
      </form>
    </section>
  );
}
