import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <p>This page does not exist.</p>

      <Link to="/" className="details-button">
        Go to Home
      </Link>
    </main>
  );
}

export default NotFound;