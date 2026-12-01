import { Link } from "react-router";

function PageNotFound() {
  return (
    <div className="flex flex-col items-center gap-4 p-10">
      <h1 className="text-4xl font-bold">404</h1>
      <p>Page not found</p>
      <Link to="/" className="text-blue-600 underline">
        Go back home
      </Link>
    </div>
  );
}

export default PageNotFound;