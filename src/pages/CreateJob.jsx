import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateJob({ onAddJob }) {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    type: "Remote",
    salary: "",
  });

  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const newJob = { ...form, id: Date.now() }; // unique id
    const storedJobs = JSON.parse(localStorage.getItem("userJobs")) || [];
    localStorage.setItem("userJobs", JSON.stringify([...storedJobs, newJob]));
    onAddJob && onAddJob(newJob);
    navigate("/jobs");
  };

  return (
    <div className="flex justify-center items-start py-12 px-4 bg-blue-50 min-h-screen">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg">
        <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">
          Post a Job
        </h2>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Job Title</label>
            <input
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Job Title"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">Company</label>
            <input
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Company"
              required
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">Location</label>
            <input
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Location"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">Salary</label>
            <input
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="₱50,000 - ₱70,000"
              value={form.salary}
              onChange={(e) => setForm({ ...form, salary: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">Job Type</label>
            <select
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="Remote">Remote</option>
              <option value="On-site">On-site</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">Description</label>
            <textarea
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Job Description"
              required
              rows={5}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold w-full py-3 rounded shadow-lg transition"
          >
            Post Job
          </button>
        </form>
      </div>
    </div>
  );
}
