import { useState } from "react";
import { Link } from "react-router-dom";
import propertiesData from "../data/properties";
import { isPropertyBookedByOther } from "../utils/storage";

function Properties({ authUser }) {
  const maxPrice = Math.max(...propertiesData.map((property) => property.price));
  const [filters, setFilters] = useState({
    priceRange: maxPrice,
    bedrooms: "Any",
    location: ""
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);

  const filteredProperties = propertiesData.filter((property) => {
    const matchesPrice = property.price <= appliedFilters.priceRange;
    const matchesBedrooms =
      appliedFilters.bedrooms === "Any" || property.bedrooms >= Number(appliedFilters.bedrooms);
    const matchesLocation = property.location
      .toLowerCase()
      .includes(appliedFilters.location.toLowerCase());
    const hideForUser = isPropertyBookedByOther(authUser?.email || "", property.id);

    return matchesPrice && matchesBedrooms && matchesLocation && !hideForUser;
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyFilters = () => {
    setAppliedFilters(filters);
  };

  const resetFilters = () => {
    const resetValues = { priceRange: maxPrice, bedrooms: "Any", location: "" };
    setFilters(resetValues);
    setAppliedFilters(resetValues);
  };

  return (
    <div className="flex mt-20 min-h-screen bg-gray-100">
      <aside className="w-72 bg-white shadow-md p-6">
        <h2 className="text-xl font-bold mb-6">Filters</h2>

        <div className="mb-5">
          <label className="block text-gray-700 mb-2">Price Range</label>
          <input
            type="range"
            min="10000"
            max={maxPrice}
            name="priceRange"
            value={filters.priceRange}
            onChange={handleFilterChange}
            className="w-full accent-blue-600"
          />
          <p className="text-sm text-gray-500 mt-1">Up to ₹{filters.priceRange.toLocaleString()}</p>
        </div>

        <div className="mb-5">
          <label className="block text-gray-700 mb-2">Bedrooms</label>
          <select
            name="bedrooms"
            value={filters.bedrooms}
            onChange={handleFilterChange}
            className="w-full border border-gray-300 rounded p-2"
          >
            <option value="Any">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Location</label>
          <input
            type="text"
            name="location"
            placeholder="Enter city"
            value={filters.location}
            onChange={handleFilterChange}
            className="w-full border border-gray-300 rounded p-2"
          />
        </div>

        <div className="space-y-3">
          <button
            onClick={handleApplyFilters}
            className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700"
          >
            Apply Filters
          </button>
          <button
            onClick={resetFilters}
            className="bg-gray-200 text-gray-700 px-4 py-2 rounded w-full hover:bg-gray-300"
          >
            Reset
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Available Properties</h1>
          <p className="text-sm text-gray-500">{filteredProperties.length} properties found</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-lg font-semibold text-gray-800">{property.title}</h2>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                    {property.location}
                  </span>
                </div>

                <p className="text-gray-600 text-sm">
                  {property.bedrooms} Beds • {property.amenities.length} Amenities
                </p>
                <p className="text-blue-600 font-bold mt-3">₹{property.price.toLocaleString()} / month</p>

                <div className="flex flex-wrap gap-2 mt-3">
                  {property.amenities.slice(0, 3).map((amenity, index) => (
                    <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                      {amenity}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/property/${property.id}`}
                  className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Properties;