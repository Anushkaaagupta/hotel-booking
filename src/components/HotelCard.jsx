import { Link } from "react-router-dom";

function HotelCard({ hotel }) {
  return (
    <article className="hotel-card">
      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        className="hotel-image"
      />

      <div className="hotel-info">
        <h2>{hotel.name}</h2>

        <p>
          <strong>Location:</strong> {hotel.location}
        </p>

        <p>
          <strong>Rating:</strong> ⭐ {hotel.rating}
        </p>

        <p className="price">
          ₹{Number(hotel.price).toLocaleString("en-IN")} / night
        </p>

        <Link to={`/hotel/${hotel.id}`} className="details-button">
          View Details
        </Link>
      </div>
    </article>
  );
}

export default HotelCard;