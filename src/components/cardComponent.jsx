import { Link } from "react-router-dom";

function PropertyCard({ property }) {
  return (
    <div className="card">
      <div className="card-image-wrap">
        <img
          src={property.image}
          alt={property.title}
          className="card-image"
        />
        <div className="card-tag">{property.location}</div>
      </div>

      <div className="card-content">
        <div className="card-header">
          <h3>{property.title}</h3>
          <span className="card-price">₹{property.price.toLocaleString()}</span>
        </div>

        <div className="card-details">
          <span>{property.bedrooms} beds</span>
          <span>{property.amenities.length} amenities</span>
        </div>

        <ul className="amenities-list">
          {property.amenities.slice(0, 3).map((amenity, index) => (
            <li key={index}>{amenity}</li>
          ))}
          {property.amenities.length > 3 && (
            <li>+{property.amenities.length - 3} more</li>
          )}
        </ul>

        <Link to={`/property/${property.id}`} className="card-button">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default PropertyCard;