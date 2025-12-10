import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-green-600 text-white min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="text-center py-24 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Find Jobs. Hire Talent. Grow Fast.
        </h1>
        <p className="mb-8 max-w-xl mx-auto text-lg md:text-xl">
          A simple job portal where applicants and employers connect seamlessly.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/jobs"
            className="bg-white text-green-600 px-6 py-3 rounded font-semibold shadow hover:shadow-lg transition"
          >
            Explore Jobs
          </Link>
          <Link
            to="/create"
            className="bg-green-500 border border-white px-6 py-3 rounded font-semibold hover:bg-green-400 transition"
          >
            Post a Job
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-green-500 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-white">
          <div className="bg-green-600 p-6 rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Easy to Apply</h3>
            <p>Quickly apply for jobs with just a few clicks. No hassle, no long forms.</p>
          </div>
          <div className="bg-green-600 p-6 rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Post Jobs Instantly</h3>
            <p>Employers can create job posts and reach the right candidates immediately.</p>
          </div>
          <div className="bg-green-600 p-6 rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Remote & Local Jobs</h3>
            <p>Find opportunities whether you want to work from home or in your city.</p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-8 text-green-800">Our Community</h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-green-50">
          <div className="bg-green-700 p-6 rounded shadow hover:shadow-lg transition">
            <p className="text-4xl font-bold mb-2">500+</p>
            <p>Jobs Posted</p>
          </div>
          <div className="bg-green-700 p-6 rounded shadow hover:shadow-lg transition">
            <p className="text-4xl font-bold mb-2">1200+</p>
            <p>Applicants</p>
          </div>
          <div className="bg-green-700 p-6 rounded shadow hover:shadow-lg transition">
            <p className="text-4xl font-bold mb-2">300+</p>
            <p>Companies</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-600 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/jobs"
            className="bg-white text-green-600 px-6 py-3 rounded font-semibold shadow hover:shadow-lg transition"
          >
            Explore Jobs
          </Link>
          <Link
            to="/create"
            className="bg-green-500 border border-white px-6 py-3 rounded font-semibold hover:bg-green-400 transition"
          >
            Post a Job
          </Link>
        </div>
      </section>
    </div>
  );
}
