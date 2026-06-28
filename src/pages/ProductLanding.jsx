import React from "react";
import { Link } from "react-router-dom";

const stats = [
  { label: "Trusted Listings", value: "12K+" },
  { label: "Cities Covered", value: "30+" },
  { label: "Verified Owners", value: "8K+" },
];

const features = [
  {
    title: "Premium Search Filters",
    description: "Find the perfect home using neighborhood, budget, size, and facility filters.",
  },
  {
    title: "Verified Properties",
    description: "Every listing is curated and verified for accurate photos, amenities, and pricing.",
  },
  {
    title: "Fast Booking Support",
    description: "Schedule tours, submit applications, and get support from our dedicated team.",
  },
];

const testimonials = [
  {
    quote: "The most professional real estate platform I've used. The search and booking experience was seamless.",
    name: "Aarti Menon",
    role: "Software Engineer",
  },
  {
    quote: "We found the perfect home in just a few clicks. The team helped us every step of the way.",
    name: "Vikram Singh",
    role: "Entrepreneur",
  },
];

function ProductLanding() {
  return (
    <div className="scroll-smooth bg-slate-50 text-slate-800">
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-slate-700 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.35),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.25),_transparent_25%)]" />
        <div className="relative max-w-7xl mx-auto px-6 py-28 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div className="space-y-8">
              <p className="inline-flex rounded-full bg-amber-500/15 px-4 py-2 text-sm font-semibold text-amber-200 ring-1 ring-amber-200/20">
                Launching your next home journey
              </p>
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
                Build trust, capture leads, and sell homes with confidence.
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-200">
                RentOnline is a professional landing experience for real estate brands. Showcase properties, inspire buyers, and convert visits into verified bookings faster.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  to="/properties"
                  className="inline-flex w-full items-center justify-center rounded-full bg-amber-500 px-8 py-4 text-base font-semibold text-slate-950 shadow-lg shadow-amber-500/30 transition hover:bg-amber-400 sm:w-auto"
                >
                  Explore Properties
                </Link>
                <a
                  href="#contact"
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white transition hover:border-white/40 sm:w-auto"
                >
                  Talk to Sales
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center text-sm text-slate-300 sm:max-w-md">
                {stats.map((item) => (
                  <div key={item.label} className="rounded-3xl bg-white/5 px-4 py-5">
                    <p className="text-2xl font-semibold text-white">{item.value}</p>
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative order-first lg:order-last">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
                <img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
                  alt="Modern home interior"
                  className="h-full w-full rounded-[1.75rem] object-cover"
                />
              </div>
              <div className="absolute -bottom-10 left-6 right-6 rounded-3xl border border-white/10 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl lg:left-auto lg:right-auto lg:w-[calc(100%-3rem)]">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Featured new collection</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Premium listings for modern living.</h2>
                <p className="mt-2 text-slate-300">Showcase curated real estate with beautiful visuals, trusted details, and seamless buyer engagement.</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="space-y-24 px-6 py-20 lg:px-8">
        <section id="features" className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-500">Why choose RentOnline</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                A product landing page designed to help real estate brands convert.
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Professional design, trusted messaging, and clear pathways for visitors to discover, evaluate, and book properties.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white px-8 py-6 shadow-lg shadow-slate-200/50">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-500">Instant access</p>
              <p className="mt-3 text-3xl font-bold text-slate-900">Launch your landing page in minutes.</p>
            </div>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-4 text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-950 text-white">
          <div className="max-w-7xl mx-auto px-6 py-20 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-6">
                <p className="text-amber-400 uppercase tracking-[0.24em]">Featured advantage</p>
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Showcase the best homes with elegant visuals.</h2>
                <p className="max-w-xl text-lg leading-8 text-slate-300">
                  Professionally styled sections, strong brand storytelling, and compelling CTAs keep visitors engaged across every device.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-900/80 p-6">
                    <p className="text-3xl font-bold">98%</p>
                    <p className="mt-2 text-slate-400">Customer satisfaction</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/80 p-6">
                    <p className="text-3xl font-bold">24/7</p>
                    <p className="mt-2 text-slate-400">Dedicated support</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-full rounded-[2rem] bg-white/5 p-4 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
                  <img
                    src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
                    alt="Property preview"
                    className="h-[420px] w-full rounded-[1.75rem] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto" id="testimonials">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-500">Success stories</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Trusted by teams and customers across the country.</h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <p className="text-lg leading-8 text-slate-600">“{item.quote}”</p>
                <div className="mt-6">
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white px-6 py-16 shadow-xl shadow-slate-200/40" id="pricing">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-500">Pricing</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Simple plans for every stage.</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Choose a plan built for new launches, growing portfolios, and enterprise real estate operations.
            </p>
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Starter</p>
              <p className="mt-6 text-5xl font-bold text-slate-900">Free</p>
              <p className="mt-4 text-slate-600">Basic listing tools and essential support.</p>
              <button className="mt-8 inline-flex w-full justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                Start Free
              </button>
            </div>
            <div className="rounded-[2rem] border border-amber-500 bg-amber-500/10 p-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-600">Pro</p>
              <p className="mt-6 text-5xl font-bold text-slate-900">₹19,999</p>
              <p className="mt-4 text-slate-600">Advanced listing, analytics, and premium placement.</p>
              <button className="mt-8 inline-flex w-full justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400">
                Start Pro
              </button>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Enterprise</p>
              <p className="mt-6 text-5xl font-bold text-slate-900">Custom</p>
              <p className="mt-4 text-slate-600">Tailored solutions for brokerages and large portfolios.</p>
              <button className="mt-8 inline-flex w-full justify-center rounded-full border border-slate-900 bg-transparent px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white">
                Contact Us
              </button>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto rounded-[2rem] border border-slate-200 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 px-8 py-16 text-white" id="contact">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Book a demo</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Launch your next property campaign with a modern landing page.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Our team can help you set up the page, import your listings, and optimize conversions from day one.
              </p>
            </div>
            <div className="space-y-4 rounded-[2rem] bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40">
              <div className="rounded-3xl bg-slate-900/90 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Start with a consultation</p>
                <p className="mt-3 text-xl font-semibold text-white">Schedule a call and review your launch strategy.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900/90 p-6">
                  <p className="text-2xl font-bold">1.2K</p>
                  <p className="mt-2 text-slate-400">Verified leads/mo</p>
                </div>
                <div className="rounded-3xl bg-slate-900/90 p-6">
                  <p className="text-2xl font-bold">4.9/5</p>
                  <p className="mt-2 text-slate-400">Average review score</p>
                </div>
              </div>
              <a
                href="mailto:sales@rentonline.com"
                className="inline-flex w-full items-center justify-center rounded-full bg-amber-500 px-6 py-4 text-base font-semibold text-slate-950 transition hover:bg-amber-400"
              >
                Email Sales
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ProductLanding;
