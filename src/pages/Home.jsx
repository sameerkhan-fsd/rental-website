import React from "react";
import Footer from "../components/Footer";

function Home() {
  const categories = [
    "Apartments",
    "Villas",
    "Townhouses",
    "Rental Rooms",
  ];

  const amenities = [
    "Swimming Pool",
    "Gym",
    "Parking",
    "24/7 Security",
    "Power Backup",
    "Garden",
    "WiFi",
    "Lift",
  ];

  const cities = [
    "Chennai",
    "Madurai",
    "Coimbatore",
    "Bangalore",
    "Hyderabad",
    "Mumbai",
  ];

  const properties = [
    {
      id: 1,
      title: "Luxury Villa",
      location: "Chennai",
      price: "₹25,000/month",
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    },
    {
      id: 2,
      title: "Modern Apartment",
      location: "Bangalore",
      price: "₹18,000/month",
      image:
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    },
    {
      id: 3,
      title: "Green Residency",
      location: "Coimbatore",
      price: "₹22,000/month",
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    },
  ];

  return (
    <div className="bg-slate-50">
      {/* HERO SECTION */}
      <section
        className="h-screen bg-cover bg-center relative mt-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-white text-5xl md:text-7xl font-bold mb-6">
            Find a Place You'll Love
          </h1>

          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-8">
            Discover apartments, villas, and rental homes in your
            favorite locations.
          </p>

          <div className="bg-white p-3 rounded-xl flex flex-col md:flex-row gap-3 w-full max-w-3xl shadow-xl">
            <input
              type="text"
              placeholder="Search by city..."
              className="flex-1 border rounded-lg px-4 py-3 outline-none"
            />

            <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold">
              Search
            </button>
          </div>

          <div className="flex gap-10 mt-12 text-white">
            <div>
              <h2 className="text-3xl font-bold">15K+</h2>
              <p>Properties</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">8K+</h2>
              <p>Families</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">50+</h2>
              <p>Cities</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY TYPES */}
      <section className="max-w-7xl mx-auto py-20 px-5">
        <h2 className="text-4xl font-bold text-center mb-12">
          Browse by Property Type
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition cursor-pointer text-center"
            >
              <h3 className="text-xl font-semibold">{category}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-4xl font-bold text-center mb-12">
            Featured Properties
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {properties.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
              >
                <img
                  src={property.image}
                  alt={property.title}
                  className="h-64 w-full object-cover hover:scale-105 transition duration-300"
                />

                <div className="p-5">
                  <h3 className="text-2xl font-semibold">
                    {property.title}
                  </h3>

                  <p className="text-gray-600 mt-2">
                    📍 {property.location}
                  </p>

                  <p className="text-amber-500 font-bold mt-3">
                    {property.price}
                  </p>

                  <button className="w-full mt-5 bg-slate-900 text-white py-3 rounded-lg hover:bg-slate-800">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-4xl font-bold text-center mb-12">
            Premium Amenities
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {amenities.map((amenity) => (
              <div
                key={amenity}
                className="bg-white rounded-xl p-6 text-center shadow hover:shadow-lg transition"
              >
                <h3 className="font-semibold">{amenity}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR CITIES */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-4xl font-bold text-center mb-12">
            Popular Cities
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {cities.map((city) => (
              <button
                key={city}
                className="bg-white shadow px-6 py-3 rounded-full hover:bg-amber-500 hover:text-white transition"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING PROCESS */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-4xl font-bold text-center mb-12">
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-bold">Search</h3>
              <p>Find properties in your city.</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🏠</div>
              <h3 className="font-bold">Explore</h3>
              <p>View amenities and details.</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">📅</div>
              <h3 className="font-bold">Book Visit</h3>
              <p>Schedule your property visit.</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="font-bold">Confirm</h3>
              <p>Complete your booking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-5">
          <h2 className="text-4xl font-bold text-center mb-12">
            What Our Customers Say
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800 p-6 rounded-xl">
              <p>
                "Found my dream apartment within two days.
                The process was smooth and simple."
              </p>

              <h4 className="mt-4 font-bold">
                - Rahul Kumar
              </h4>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl">
              <p>
                "Amazing experience. Easy booking and
                verified properties."
              </p>

              <h4 className="mt-4 font-bold">
                - Priya Sharma
              </h4>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center bg-amber-500 text-white">
        <h2 className="text-4xl font-bold mb-5">
          Ready to Find Your Next Home?
        </h2>

        <p className="mb-8 text-lg">
          Browse thousands of verified properties today.
        </p>

        <button className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:scale-105 transition">
          Explore Properties
        </button>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default Home;