import type { Metadata } from "next";
import CallButton, { PHONE_DISPLAY } from "./CallButton";

export const metadata: Metadata = {
  title: "Mobile Jump Start in North Jersey | The Road Rescue Team",
  description:
    "Dead battery or car won't start? A local technician comes to you for a jump start. Serving Essex, Passaic, Bergen, Hudson, Union and Morris counties.",
};

const STEPS = [
  {
    n: "1",
    title: "Call and tell us where you are",
    body: "Tell us your street, cross streets or landmark and the car you're sitting in.",
  },
  {
    n: "2",
    title: "Get a price on the phone",
    body: "You hear the price before anyone is sent to you.",
  },
  {
    n: "3",
    title: "A local technician comes to your car",
    body: "The technician brings jump start equipment to your car and gets it started.",
  },
];

const SIGNS = [
  "The car clicks but won't start.",
  "The dashboard lights are dim.",
  "Lights were left on overnight.",
  "The car sat unused in the cold.",
];

const COUNTIES = ["Essex", "Passaic", "Bergen", "Hudson", "Union", "Morris"];

const TOWNS = [
  "Newark",
  "Paterson",
  "Clifton",
  "Jersey City",
  "Hackensack",
  "Elizabeth",
  "Woodland Park",
  "Bayonne",
  "Passaic",
  "Montclair",
];

const FAQ = [
  {
    q: "Do I need a roadside membership?",
    a: "No. Just call. There is no membership to sign up for.",
  },
  {
    q: "How much does it cost?",
    a: "You get the price on the phone before anyone is sent to you.",
  },
  {
    q: "What if my battery is dead for good?",
    a: "The technician can tell you whether it needs replacing.",
  },
];

export default function JumpStartPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#1a3a5c] px-4 py-3 text-white shadow-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <span className="text-base font-bold leading-tight sm:text-xl">
            The Road Rescue Team
          </span>
          <CallButton
            position="header"
            className="shrink-0 rounded-full bg-yellow-400 px-4 py-3 text-sm font-extrabold text-[#1a3a5c]"
          >
            Call {PHONE_DISPLAY}
          </CallButton>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#1a3a5c] to-[#12304d] px-4 pb-10 pt-8 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
            Dead Battery? We Come to You
          </h1>
          <p className="mt-3 text-lg text-blue-100 sm:text-xl">
            Mobile jump starts across North Jersey. Call and a local technician
            comes to your car.
          </p>
          <CallButton
            position="hero"
            className="mt-6 flex w-full items-center justify-center rounded-2xl bg-yellow-400 px-6 py-5 text-2xl font-extrabold text-[#1a3a5c] shadow-lg active:bg-yellow-300 sm:inline-flex sm:w-auto sm:px-10"
          >
            Call {PHONE_DISPLAY}
          </CallButton>
          <p className="mt-3 text-sm text-blue-200">
            A local technician answers and takes the details of your location.
          </p>
        </div>
      </section>

      <main className="pb-24">
        {/* How it works */}
        <section className="px-4 py-12">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-[#1a3a5c] sm:text-3xl">
              How it works
            </h2>
            <ol className="mt-6 space-y-4">
              {STEPS.map((s) => (
                <li
                  key={s.n}
                  className="flex gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1a3a5c] text-lg font-bold text-white"
                  >
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1a3a5c]">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-gray-600">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Signs */}
        <section className="bg-gray-50 px-4 py-12">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-[#1a3a5c] sm:text-3xl">
              Signs you need a jump start
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {SIGNS.map((sign) => (
                <li
                  key={sign}
                  className="rounded-xl border border-gray-200 bg-white p-4 text-lg text-gray-800"
                >
                  {sign}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Where we help */}
        <section className="px-4 py-12">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-[#1a3a5c] sm:text-3xl">
              Where we help
            </h2>

            <h3 className="mt-6 text-lg font-semibold text-[#1a3a5c]">
              Counties
            </h3>
            <p className="mt-2 text-lg text-gray-700">{COUNTIES.join(", ")}</p>

            <h3 className="mt-6 text-lg font-semibold text-[#1a3a5c]">Towns</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {TOWNS.map((town) => (
                <li
                  key={town}
                  className="rounded-full border border-gray-300 bg-gray-50 px-3 py-2 text-gray-800"
                >
                  {town}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-gray-50 px-4 py-12">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-[#1a3a5c] sm:text-3xl">FAQ</h2>
            <dl className="mt-6 space-y-5">
              {FAQ.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-gray-200 bg-white p-4"
                >
                  <dt className="text-lg font-semibold text-[#1a3a5c]">
                    {item.q}
                  </dt>
                  <dd className="mt-1 text-gray-700">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Final call button */}
        <section className="bg-[#1a3a5c] px-4 py-12 text-center text-white">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Car won&apos;t start? Call now.
            </h2>
            <CallButton
              position="footer_cta"
              className="mt-6 flex w-full items-center justify-center rounded-2xl bg-yellow-400 px-6 py-5 text-2xl font-extrabold text-[#1a3a5c] shadow-lg active:bg-yellow-300 sm:inline-flex sm:w-auto sm:px-10"
            >
              Call {PHONE_DISPLAY}
            </CallButton>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0f2240] px-4 pb-24 pt-8 text-sm text-gray-300 md:pb-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-base font-bold text-white">The Road Rescue Team</p>
          <p className="mt-2">
            Mobile jump starts in Essex, Passaic, Bergen, Hudson, Union and
            Morris counties, New Jersey.
          </p>
          <p className="mt-3">
            <a href="/privacy" className="underline hover:text-white">
              Privacy Policy
            </a>{" "}
            &middot;{" "}
            <a href="/terms" className="underline hover:text-white">
              Terms of Service
            </a>
          </p>
          <p className="mt-3 text-gray-400">
            &copy; 2026 The Road Rescue Team. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Sticky mobile call bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-yellow-300 bg-[#1a3a5c] p-3 md:hidden">
        <CallButton
          position="sticky_bar"
          className="flex w-full items-center justify-center rounded-2xl bg-yellow-400 px-4 py-4 text-xl font-extrabold text-[#1a3a5c] active:bg-yellow-300"
        >
          Call now {PHONE_DISPLAY}
        </CallButton>
      </div>
    </div>
  );
}
