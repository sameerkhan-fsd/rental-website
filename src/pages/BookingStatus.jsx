import { useMemo } from "react";
import { FaCheckCircle, FaClock, FaTimesCircle } from "react-icons/fa";
import { getBookingsByUser } from "../utils/storage";

function BookingStatus({ authUser }) {
  const bookings = useMemo(() => {
    return authUser ? getBookingsByUser(authUser.email) : [];
  }, [authUser]);

  const getStatusIcon = (status) => {
    switch (status) {
      case "Approved":
        return <FaCheckCircle className="text-green-500" size={24} />;
      case "Pending":
        return <FaClock className="text-amber-500" size={24} />;
      case "Rejected":
        return <FaTimesCircle className="text-red-500" size={24} />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-50 border-green-200 text-green-700";
      case "Pending":
        return "bg-amber-50 border-amber-200 text-amber-700";
      case "Rejected":
        return "bg-red-50 border-red-200 text-red-700";
      default:
        return "bg-gray-50 border-gray-200 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">My Bookings</h1>
          <p className="mt-4 text-lg text-slate-600">Track the status of your property reservations</p>
        </div>

        {/* Bookings List */}
        <div className="space-y-6">
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition duration-300 overflow-hidden border border-slate-100"
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    {/* Left Section */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="mt-1">
                          {getStatusIcon(booking.status)}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-slate-900">{booking.property}</h3>
                          <p className="text-slate-600 mt-1">📍 {booking.location}</p>
                          <p className="text-slate-500 text-sm mt-2">Booked on: {booking.date}</p>
                        </div>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${getStatusColor(booking.status)} font-semibold text-sm`}>
                      {booking.status}
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
                    <div>
                      <p className="text-slate-500 text-sm font-semibold uppercase tracking-wide">Move-in Date</p>
                      <p className="mt-2 text-lg font-bold text-slate-900">{booking.moveInDate}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-sm font-semibold uppercase tracking-wide">Monthly Rent</p>
                      <p className="mt-2 text-lg font-bold text-blue-600">{booking.price}</p>
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <p className="text-slate-500 text-sm font-semibold uppercase tracking-wide">Booking ID</p>
                      <p className="mt-2 text-lg font-mono text-slate-600">#{booking.id.toString().padStart(4, "0")}</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {booking.status === "Approved" && (
                    <div className="mt-6 flex gap-3">
                      <button className="flex-1 md:flex-none bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                        View Details
                      </button>
                      <button className="flex-1 md:flex-none bg-slate-100 text-slate-700 px-6 py-2 rounded-lg hover:bg-slate-200 transition font-semibold">
                        Contact Owner
                      </button>
                    </div>
                  )}

                  {booking.status === "Pending" && (
                    <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                      <p className="text-amber-900 text-sm">
                        ⏳ Your booking is under review. You'll receive an email notification once it's approved or rejected.
                      </p>
                    </div>
                  )}

                  {booking.status === "Rejected" && (
                    <div className="mt-6 flex gap-3">
                      <button className="flex-1 md:flex-none bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                        Browse Similar Properties
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-12 text-center">
              <p className="text-2xl font-bold text-slate-900">No bookings yet</p>
              <p className="mt-2 text-slate-600">Start exploring properties to make your first booking</p>
              <a
                href="/properties"
                className="mt-6 inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Browse Properties
              </a>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Total Bookings</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">{bookings.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Approved</p>
            <p className="mt-3 text-3xl font-bold text-green-600">{bookings.filter(b => b.status === "Approved").length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Pending</p>
            <p className="mt-3 text-3xl font-bold text-amber-600">{bookings.filter(b => b.status === "Pending").length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingStatus;