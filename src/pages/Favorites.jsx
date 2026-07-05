import { useContext } from "react";
import HotelCard from "../components/HotelCard";
import { FavoritesContext } from "../context/FavoritesContext";

function Favorites() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <main className="favorites-page">
      <h1>Your Favorite Hotels</h1>

      {favorites.length > 0 ? (
        <section className="hotel-container">
          {favorites.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </section>
      ) : (
        <p className="no-hotels">
          You have not added any favorite hotels yet.
        </p>
      )}
    </main>
  );
}

export default Favorites;