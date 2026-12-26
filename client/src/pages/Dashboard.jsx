import { useMemo, useState } from "react";
import { JobCard } from "../components/JobCard";
import { JobForm } from "../components/JobForm";
import { useLocalStorage } from "../hooks/useLocalStorage";

const FILTERS = ["All", "Applied", "Interview", "Offer", "Rejected"];

export function Dashboard() {
  const [jobs, setJobs] = useLocalStorage("dev-job-tracker:jobs", []);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [editingJob, setEditingJob] = useState(null);

  const stats = useMemo(() => {
    return {
      total: jobs.length,
      interviews: jobs.filter((j) => j.status === "Interview").length,
      offers: jobs.filter((j) => j.status === "Offer").length,
    };
  }, [jobs]);

  const visibleJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesFilter = filter === "All" || job.status === filter;
      const matchesSearch =
        !q ||
        job.company.toLowerCase().includes(q) ||
        job.role.toLowerCase().includes(q) ||
        (job.location || "").toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [jobs, filter, search]);

  function handleSave(payload) {
    if (editingJob) {
      setJobs((prev) =>
        prev.map((j) => (j.id === editingJob.id ? { ...j, ...payload } : j))
      );
      setEditingJob(null);
    } else {
      const newJob = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        ...payload,
      };
      setJobs((prev) => [newJob, ...prev]);
    }
  }

  function handleStatusChange(id, status) {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id ? { ...j, status, updatedAt: new Date().toISOString() } : j
      )
    );
  }

  function handleDelete(id) {
    setJobs((prev) => prev.filter((j) => j.id !== id));
    if (editingJob?.id === id) setEditingJob(null);
  }

  return (
    <main className="dashboard">
      <header className="header">
        <div>
          <h1>Dev Job Tracker</h1>
          <p>Frontend MVP — persisted locally until Express + MongoDB arrives.</p>
        </div>
        <div className="stats">
          <span>Total: {stats.total}</span>
          <span>Interviews: {stats.interviews}</span>
          <span>Offers: {stats.offers}</span>
        </div>
      </header>

      <JobForm
        initialJob={editingJob}
        onSave={handleSave}
        onCancel={() => setEditingJob(null)}
      />

      <section className="toolbar">
        <input
          type="search"
          placeholder="Search company, role, or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filters">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="job-list">
        {visibleJobs.length === 0 ? (
          <p className="empty">No matching applications yet.</p>
        ) : (
          visibleJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onEdit={setEditingJob}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          ))
        )}
      </section>
    </main>
  );
}