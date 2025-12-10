import CreateJob from "../components/CreateJob";

export default function MyJobs({ addJob }) {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Create Job</h2>
      <CreateJob addJob={addJob} />
    </div>
  );
}
