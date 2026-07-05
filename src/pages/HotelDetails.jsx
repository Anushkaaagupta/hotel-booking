import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";
import { getHotels } from "../services/hotelApi";

function HotelDetails() {
  const { id } = useParams();
  const { toggleFavorite, isFavorite } = useContext(FavoritesContext);

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function findHotel() {
      try {
        const hotels = await getHotels();

        const selectedHotel = hotels.find(
          (item) => item.id === Number(id)
        );

        setHotel(selectedHotel);
      } finally {
        setLoading(false);
      }
    }

    findHotel();
  }, [id]);

  if (loading) {
    return <h2 className="message">Loading hotel details...</h2>;
  }

  if (!hotel) {
    return (
      <section className="details-page">
        <h2>Hotel not found.</h2>
        <Link to="/" className="details-button">
          Back to Home
        </Link>
      </section>
    );
  }

  const favorite = isFavorite(hotel.id);

  return (
    <main className="details-page">
      <Link to="/" className="back-link">
        ← Back to hotels
      </Link>

      <section className="details-card">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          className="details-image"
        />

        <div className="details-content">
          <h1>{hotel.name}</h1>

          <p>
            <strong>Location:</strong> {hotel.location}
          </p>

          <p>
            <strong>Rating:</strong> ⭐ {hotel.rating}
          </p>

          <p className="details-price">
            ₹{Number(hotel.price).toLocaleString("en-IN")} / night
          </p>

          <p className="description">
            {hotel.description || "No description available for this hotel."}
          </p>

          <button
            className="favorite-button"
            onClick={() => toggleFavorite(hotel)}
          >
            {favorite ? "Remove from Favorites" : "Add to Favorites"}
          </button>
        </div>
      </section>
    </main>
  );
}

export default HotelDetails;