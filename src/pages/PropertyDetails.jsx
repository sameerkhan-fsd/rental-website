import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import properties from "../data/properties";
import { isPropertyBookedByOther, hasBookedProperty } from "../utils/storage";

function PropertyDetails({ isLoggedIn, authUser }) {
  const { id } = useParams();
  const property = properties.find((item) => item.id === Number(id));
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800">Property not found</h2>
          <p className="text-gray-600 mt-2">The requested property could not be found.</p>
        </div>
      </div>
    );
  }

  const bookedByOther = isPropertyBookedByOther(authUser?.email || "", property.id);
  const bookedByMe = authUser ? hasBookedProperty(authUser.email, property.id) : false;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-80 object-cover"
        />

        <div className="p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{property.title}</h1>
              <p className="text-gray-600 mt-2">
                {property.bedrooms} Beds • {property.amenities.length} Amenities • {property.location}
              </p>
            </div>
            <div className="text-right">
              <p className="text-blue-600 font-bold text-2xl">₹{property.price.toLocaleString()} / month</p>
            </div>
          </div>
          {bookedByOther && (
            <div className="mt-6 rounded-2xl bg-rose-50 border border-rose-200 p-5 text-rose-700">
              This property has already been booked by another user and is no longer available.
            </div>
          )}
          {bookedByMe && !bookedByOther && (
            <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-emerald-700">
              You have already booked this property. Visit your booking status page for details.
            </div>
          )}

          <p className="mt-6 text-gray-700 leading-relaxed">
            A beautiful property offering comfort, convenience, and premium amenities in a prime location.
            Ideal for families, professionals, or anyone looking for a relaxing and stylish stay.
          </p>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-800">Amenities</h3>
            <div className="flex flex-wrap gap-2 mt-3">
              {property.amenities.map((amenity, index) => (
                <span key={index} className="bg-gray-100 text-gray-700 px-3 py-2 rounded-full text-sm">
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Property Overview</h3>
              <p className="mt-3 text-gray-700 leading-relaxed">
                This thoughtfully designed home combines elegance and functionality with spacious interiors,
                modern facilities, and easy access to nearby schools, shopping centers, and transport.
              </p>
              {bookedByOther ? (
                <button
                  disabled
                  className="mt-6 inline-block rounded-full bg-slate-300 px-6 py-3 font-semibold text-slate-700"
                >
                  Unavailable
                </button>
              ) : isLoggedIn ? (
                <Link
                  to={`/booking/${property.id}`}
                  className="mt-6 inline-block rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                  Book Now
                </Link>
              ) : (
                <Link
                  to="/login"
                  state={{ from: `/booking/${property.id}` }}
                  className="mt-6 inline-block rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                  Login to Book
                </Link>
              )}
              {!isLoggedIn && !bookedByOther && (
                <p className="mt-3 text-sm text-gray-500">Please sign in to continue with a booking request.</p>
              )}
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-800">Contact Owner</h3>
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded p-2"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded p-2"
                  required
                />
                <textarea
                  name="message"
                  placeholder="Message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded p-2"
                  required
                />
                <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  Send Message
                </button>
                {submitted && (
                  <p className="text-sm font-semibold text-green-600">
                    Your message was sent successfully!
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetails;