import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-green-600 text-white px-6 py-4 shadow-md flex justify-between items-center sticky top-0 z-50">
      {/* Logo / Brand */}
      <Link
        to="/"
        className="flex items-center space-x-2 font-bold text-2xl hover:text-green-200 transition"
      >
        <span className="bg-white text-green-600 px-2 py-1 rounded">MJ</span>
        <span>Mini Job Portal</span>
      </Link>

      {/* Nav Links */}
      <div className="space-x-6 hidden md:flex">
        <Link
          to="/jobs"
          className="hover:text-green-200 font-medium transition"
        >
          Jobs
        </Link>
        <Link
          to="/create"
          className="hover:text-green-200 font-medium transition"
        >
          Post Job
        </Link>
      </div>

      {/* Mobile menu placeholder (optional) */}
      <div className="md:hidden">
        {/* You can add a hamburger menu icon here for mobile */}
      </div>
    </nav>
  );
}
