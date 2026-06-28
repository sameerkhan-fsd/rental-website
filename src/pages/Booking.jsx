import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import properties from "../data/properties";
import { addBooking, hasBookedProperty, isPropertyBookedByOther } from "../utils/storage";

const bookingSteps = [
  {
    title: "Find the perfect home",
    description: "Browse verified listings with detailed photos, amenities, and neighborhood insight.",
  },
  {
    title: "Choose your move-in date",
    description: "Select the date that works for your schedule and start planning your transition.",
  },
  {
    title: "Confirm instantly",
    description: "Submit your booking request and get quick confirmation from our support team.",
  },
];

const benefits = [
  {
    title: "Verified Listings",
    description: "Trust each home with verified owner details and honest pricing.",
  },
  {
    title: "Dedicated Support",
    description: "A local agent is ready to answer questions and help you book.",
  },
  {
    title: "Flexible Scheduling",
    description: "Choose property tours and move-in dates without the hassle.",
  },
];

function Booking({ authUser }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const selectedProperty = useMemo(() => {
    return properties.find((property) => property.id === Number(id));
  }, [id]);

  const [formData, setFormData] = useState({
    name: authUser?.name || "",
    email: authUser?.email || "",
    moveInDate: "",
    note: "",
    city: selectedProperty?.location || "",
  });
  const [status, setStatus] = useState(null);

  const alreadyBookedByOther = authUser ? isPropertyBookedByOther(authUser.email, id) : false;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedProperty) return;

    if (alreadyBookedByOther) {
      setStatus({ type: "error", message: "This property is already booked by another user." });
      return;
    }

    if (hasBookedProperty(authUser.email, id)) {
      setStatus({ type: "warning", message: "You already booked this property." });
      return;
    }

    addBooking({
      userEmail: authUser.email,
      userName: authUser.name,
      propertyId: selectedProperty.id,
      propertyTitle: selectedProperty.title,
      location: selectedProperty.location,
      moveInDate: formData.moveInDate,
      note: formData.note,
      status: "Pending",
      bookedAt: new Date().toISOString(),
      price: selectedProperty.price,
    });

    setStatus({ type: "success", message: "Booking request saved. Check your booking status page." });
    navigate("/booking-status", { replace: true });
  };

  return (
    <div className="mt-20 bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 opacity-90" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-8">
              <p className="inline-flex rounded-full bg-amber-500/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-amber-200">
                Fast booking experience
              </p>
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
                Book your ideal property with a premium, professional flow.
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-300">
                A modern booking page crafted for serious renters and landlords, delivering clarity, trust, and conversion across every device.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#booking-form"
                  className="inline-flex items-center justify-center rounded-full bg-amber-500 px-8 py-4 text-base font-semibold text-slate-950 transition hover:bg-amber-400"
                >
                  Start Booking
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white transition hover:border-white/40"
                >
                  See How It Works
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center text-sm text-slate-200 sm:max-w-md">
                <div className="rounded-3xl bg-white/5 px-4 py-5">
                  <p className="text-2xl font-semibold text-white">24/7</p>
                  <p>Support</p>
                </div>
                <div className="rounded-3xl bg-white/5 px-4 py-5">
                  <p className="text-2xl font-semibold text-white">98%</p>
                  <p>Approval Rate</p>
                </div>
                <div className="rounded-3xl bg-white/5 px-4 py-5">
                  <p className="text-2xl font-semibold text-white">30+</p>
                  <p>Cities</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
                <img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
                  alt="Booking hero"
                  className="h-[520px] w-full rounded-[1.75rem] object-cover"
                />
              </div>
              <div className="absolute -bottom-8 left-6 right-6 rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
                <h2 className="text-xl font-semibold text-white">Your booking is only a few steps away.</h2>
                <p className="mt-3 text-slate-300">Choose your dates, review the property, and confirm with confidence.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="space-y-24 px-6 py-20 lg:px-8">
        <section id="how-it-works" className="max-w-7xl mx-auto">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-500">How it works</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                A smooth booking process for every renter.
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                From discovery to confirmation, our guided booking page helps visitors move quickly while staying informed.
              </p>
            </div>
            <div className="grid gap-6">
              {bookingSteps.map((step) => (
                <div key={step.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm hover:shadow-xl transition">
                  <h3 className="text-2xl font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-4 text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50">
          <div className="lg:flex lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-500">Book now</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Reserve your next home in minutes.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Fill in your booking details below and our team will confirm your reservation quickly.
              </p>
            </div>
            <div className="mt-10 lg:mt-0 lg:w-1/2 rounded-[2rem] bg-slate-50 p-8 shadow-inner shadow-slate-200/50">
              {selectedProperty && (
                <div className="mb-6 rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-500">Selected property</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-900">{selectedProperty.title}</h3>
                  <p className="mt-2 text-slate-600">📍 {selectedProperty.location}</p>
                  <p className="mt-2 text-slate-600">🛏️ {selectedProperty.bedrooms} Bedrooms</p>
                  <p className="mt-2 text-slate-600">✨ {selectedProperty.amenities.slice(0, 3).join(" • ")}</p>
                  <p className="mt-3 text-lg font-semibold text-slate-900">₹{selectedProperty.price.toLocaleString()} / month</p>
                </div>
              )}

              <form id="booking-form" className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-amber-500"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-amber-500"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Booking Note</label>
                  <textarea
                    name="note"
                    value={formData.note}
                    onChange={handleChange}
                    placeholder="Tell us about your preferred move-in timeline or special request"
                    rows="3"
                    className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-amber-500"
                  />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700">City</label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-amber-500"
                    >
                      <option>Chennai</option>
                      <option>Bangalore</option>
                      <option>Hyderabad</option>
                      <option>Mumbai</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700">Move-in Date</label>
                    <input
                      type="date"
                      name="moveInDate"
                      value={formData.moveInDate}
                      onChange={handleChange}
                      className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-amber-500"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Property</label>
                  <input
                    type="text"
                    value={selectedProperty ? selectedProperty.title : "Select a property"}
                    readOnly
                    className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-100 px-5 py-4 text-slate-900 outline-none"
                  />
                </div>
                {status && (
                  <p className={`text-sm font-medium ${status.type === "success" ? "text-green-600" : status.type === "error" ? "text-red-600" : "text-amber-600"}`}>
                    {status.message}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={alreadyBookedByOther}
                  className={`w-full rounded-full px-6 py-4 text-base font-semibold text-white transition ${alreadyBookedByOther ? "bg-slate-400 cursor-not-allowed" : "bg-slate-900 hover:bg-slate-800"}`}
                >
                  {alreadyBookedByOther ? "Unavailable" : "Confirm Booking"}
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto">
          <div className="grid gap-8 lg:grid-cols-3">
            {benefits.map((item) => (
              <div key={item.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm hover:shadow-xl transition">
                <h3 className="text-2xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-4 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Booking;
