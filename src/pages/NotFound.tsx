import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <h1 className="text-6xl font-extrabold text-gray-800 mb-4">404</h1>
      <p className="text-xl md:text-2xl text-gray-600 mb-6 text-center">
        Oops! The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
