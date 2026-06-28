import React from "react";

function Amenities() {
  const amenities = [
    "Swimming Pool",
    "Gym",
    "Parking",
    "24/7 Security",
    "Power Backup",
    "Garden",
    "WiFi",
    "Lift",
    "Pet Friendly",
    "Housekeeping",
    "Conference Room",
    "Rooftop Lounge",
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-28">
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <p className="text-amber-500 font-semibold uppercase tracking-[0.3em] mb-3">
            Amenities
          </p>
          <h1 className="text-5xl md:text-6xl font-bold">
            Discover Every Comfort
          </h1>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Explore the premium amenities available across our curated rental
            properties. From modern fitness centers to secure parking and
            round-the-clock support, everything is designed for effortless living.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {amenities.map((amenity) => (
            <div
              key={amenity}
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-semibold text-slate-900">
                {amenity}
              </h2>
              <p className="text-slate-500 mt-3">
                {amenity === "WiFi"
                  ? "High-speed internet included for work, streaming, and connecting with family."
                  : amenity === "Gym"
                  ? "State-of-the-art equipment for cardio, strength, and wellness routines."
                  : amenity === "Swimming Pool"
                  ? "Relax in a sparkling pool with lounge seating and beautiful views."
                  : amenity === "24/7 Security"
                  ? "Secure access and monitoring so you always feel safe at home."
                  : amenity === "Parking"
                  ? "Reserved parking spaces ensure convenience for every resident."
                  : amenity === "Power Backup"
                  ? "Reliable backup power keeps your home comfortable even during outages."
                  : amenity === "Garden"
                  ? "Lush green spaces create a peaceful place to walk and unwind."
                  : amenity === "Lift"
                  ? "Elevators provide easy access across each building floor."
                  : amenity === "Pet Friendly"
                  ? "Welcoming homes for you and your furry family members."
                  : amenity === "Housekeeping"
                  ? "Optional housekeeping support to keep your space fresh and tidy."
                  : amenity === "Conference Room"
                  ? "Private meeting spaces for remote work and small gatherings."
                  : "A premium feature that adds comfort and convenience to every stay."}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Amenities;
