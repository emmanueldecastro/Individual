import { useParams, useNavigate } from "react-router-dom";
import { jobsData } from "../data/data";
import { useEffect, useState } from "react";
import { FaBuilding, FaMapMarkerAlt, FaDollarSign, FaBriefcase } from "react-icons/fa";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("userJobs")) || [];
    const allJobs = [...jobsData, ...storedJobs];
    const foundJob = allJobs.find((j) => j.id.toString() === id);
    setJob(foundJob);
  }, [id]);

  if (!job)
    return (
      <div className="min-h-screen flex items-center justify-center bg-mint-50 text-gray-500 text-lg">
        Job not found
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-mint-50 to-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-green-600 hover:underline font-medium"
        >
          &larr; Back
        </button>

        {/* Flex container for overview + description */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Job Overview */}
          <div className="lg:w-1/2 bg-gradient-to-br from-white to-mint-50 rounded-3xl shadow-2xl p-10 relative transition hover:shadow-3xl">
            <h2 className="text-4xl font-extrabold mb-4 text-green-600">{job.title}</h2>

            <div className="flex flex-col gap-4 text-gray-700 mb-6">
              <p className="flex items-center gap-3 text-gray-600">
                <FaBuilding className="text-green-600" /> {job.company}
              </p>
              <p className="flex items-center gap-3 text-gray-600">
                <FaMapMarkerAlt className="text-green-600" /> {job.location}
              </p>
              {job.salary && (
                <p className="flex items-center gap-3 font-medium text-gray-800">
                  <FaDollarSign className="text-green-500" /> {job.salary}
                </p>
              )}
              <p className="flex items-center gap-3">
                <FaBriefcase className="text-green-500" />
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  job.type === "Remote"
                    ? "bg-green-100 text-green-600"
                    : job.type === "Hybrid"
                    ? "bg-teal-100 text-teal-600"
                    : "bg-emerald-100 text-emerald-600"
                }`}>
                  {job.type || "On-site"}
                </span>
              </p>
            </div>

            {/* Sticky Apply button on large screens */}
            <div className="mt-6 lg:mt-auto">
              <button
                onClick={() => alert(`Applied for ${job.title}`)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
              >
                Apply Now
              </button>
            </div>
          </div>

          {/* Job Description */}
          <div className="lg:w-1/2 bg-white rounded-3xl shadow-lg p-10">
            <h3 className="text-3xl font-bold mb-5 text-green-600 border-b pb-2">Job Description</h3>
            <p className="text-gray-700 leading-relaxed text-lg">{job.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
