export default function JobCard({ job }) {
  const apply = () => alert(`Applied for ${job.title}`);

  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
      <h2 className="font-semibold text-lg">{job.title}</h2>
      <p className="text-gray-600 text-sm">{job.company} • {job.location}</p>
      <p className="mt-2 text-gray-700">{job.description}</p>
      <button
        onClick={apply}
        className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Apply
      </button>
    </div>
  );
}
