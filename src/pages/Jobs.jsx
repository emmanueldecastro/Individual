import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jobsData } from "../data/data";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("userJobs")) || [];
    setJobs([...jobsData, ...storedJobs]);
  }, []);

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase())
  );

  const viewDetails = (jobId) => {
    navigate(`/jobs/${jobId}`);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold mb-8 text-center text-green-500">
        Available Jobs
      </h2>

      {/* Search Bar */}
      <div className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="Search by job title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-lg p-3 rounded-2xl shadow-md border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-300 bg-green-50"
        />
      </div>

      {filteredJobs.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No jobs found</p>
      ) : (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition p-6 flex flex-col justify-between hover:scale-105 transform"
            >
              <div>
                <h3 className="text-xl font-semibold mb-1 text-green-600">
                  {job.title}
                </h3>
                <p className="text-gray-600 mb-2">{job.location}</p>
                {job.salary && (
                  <p className="text-green-700 font-medium mb-2">💰 {job.salary}</p>
                )}
              </div>

              <button
                onClick={() => viewDetails(job.id)}
                className="mt-4 bg-green-500 text-white px-4 py-2 rounded-2xl hover:bg-green-600 transition font-semibold shadow-md"
              >
                More Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
