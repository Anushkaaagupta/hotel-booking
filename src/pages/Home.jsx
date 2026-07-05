import { useEffect, useState } from "react";
import HotelCard from "../components/HotelCard";
import { getHotels } from "../services/hotelApi";

function Home() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const hotelsPerPage = 12;

  useEffect(() => {
    async function fetchHotelData() {
      try {
        const hotelData = await getHotels();
        setHotels(hotelData);
      } catch (err) {
        setError("Hotels could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchHotelData();
  }, []);

  const filteredHotels = hotels.filter((hotel) => {
    const searchValue = searchText.toLowerCase();

    return (
      hotel.name.toLowerCase().includes(searchValue) ||
      hotel.location.toLowerCase().includes(searchValue)
    );
  });

  const totalPages = Math.ceil(filteredHotels.length / hotelsPerPage);
  const startIndex = (currentPage - 1) * hotelsPerPage;
  const visibleHotels = filteredHotels.slice(
    startIndex,
    startIndex + hotelsPerPage
  );

  if (loading) {
    return <h2 className="message">Loading hotels...</h2>;
  }

  if (error) {
    return <h2 className="message error-message">{error}</h2>;
  }

  return (
    <>
      <section className="hero-section">
        <h1>Find Your Perfect Stay</h1>
        <p>Browse hotels, compare ratings, and save your favorites.</p>
      </section>

      <section className="search-section">
        <input
          type="text"
          placeholder="Search by hotel name or location..."
          value={searchText}
          onChange={(event) => {
            setSearchText(event.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
        />
      </section>

      <main className="hotel-container">
        {filteredHotels.length > 0 ? (
          visibleHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))
        ) : (
          <p className="no-hotels">
            No hotels found for "{searchText}".
          </p>
        )}
      </main>

      {filteredHotels.length > 0 && (
        <section className="pagination">
          <button
            onClick={() => setCurrentPage((page) => page - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((page) => page + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </section>
      )}
    </>
  );
}

export default Home;