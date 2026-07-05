import { createContext, useEffect, useState } from "react";

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favoriteHotels");

    if (savedFavorites) {
      return JSON.parse(savedFavorites);
    }

    return [];
  });

  useEffect(() => {
    localStorage.setItem("favoriteHotels", JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(hotel) {
    const alreadyFavorite = favorites.some(
      (favoriteHotel) => favoriteHotel.id === hotel.id
    );

    if (alreadyFavorite) {
      setFavorites(
        favorites.filter((favoriteHotel) => favoriteHotel.id !== hotel.id)
      );
    } else {
      setFavorites([...favorites, hotel]);
    }
  }

  function isFavorite(hotelId) {
    return favorites.some((hotel) => hotel.id === hotelId);
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}