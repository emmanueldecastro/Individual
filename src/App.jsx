import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Jobs from "./pages/Jobs";
import CreateJob from "./pages/CreateJob";
import JobDetails from "./pages/JobDetails";
import { useState } from "react";

export default function App() {
  const [userJobs, setUserJobs] = useState([]);

  const handleAddJob = (job) => setUserJobs((prev) => [...prev, job]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/jobs" element={<Jobs userJobs={userJobs} />} />
        <Route path="/create" element={<CreateJob onAddJob={handleAddJob} />} />
        <Route path="/jobs/:id" element={<JobDetails userJobs={userJobs} />} />
      </Routes>
    </>
  );
}
