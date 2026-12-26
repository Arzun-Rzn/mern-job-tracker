import { useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  Columns3,
  Download,
  LayoutGrid,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { JobCard } from "../components/JobCard";
import { JobForm } from "../components/JobForm";
import { SAMPLE_JOBS } from "../data/sampleJobs";
import { useLocalStorage } from "../hooks/useLocalStorage";

const STAGES = ["Applied", "Interview", "Offer", "Rejected"];
const FILTERS = ["All", ...STAGES];

export function Dashboard() {
  const [jobs, setJobs] = useLocalStorage("dev-job-tracker:jobs", SAMPLE_JOBS);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid"); // "grid" | "board"
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);

  const stats = useMemo(() => {
    const total = jobs.length;
    const interviews = jobs.filter((j) => j.status === "Interview").length;
    const offers = jobs.filter((j) => j.status === "Offer").length;
    const responded = jobs.filter((j) => j.status !== "Applied").length;
    const responseRate = total ? Math.round((responded / total) * 100) : 0;
    return { total, interviews, offers, responseRate };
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

  function openNewModal() {
    setEditingJob(null);
    setIsModalOpen(true);
  }

  function openEditModal(job) {
    setEditingJob(job);
    setIsModalOpen(true);
  }

  function handleSave(payload) {
    if (editingJob) {
      setJobs((prev) =>
        prev.map((j) => (j.id === editingJob.id ? { ...j, ...payload } : j))
      );
    } else {
      const newJob = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        ...payload,
      };
      setJobs((prev) => [newJob, ...prev]);
    }
    setEditingJob(null);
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
  }

  function exportCsv() {
    const headers = ["Company", "Role", "Location", "Work Mode", "Salary", "Status", "URL", "Notes"];
    const rows = jobs.map((j) =>
      [j.company, j.role, j.location, j.workMode, j.salary, j.status, j.url, j.notes]
        .map((v) => `"${String(v || "").replace(/"/g, '""')}"`)
        .join(",")
    );
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "job-applications.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app-shell">
      <nav className="navbar">
        <div className="nav-inner">
          <div className="brand">
            <div className="brand-logo">
              <BriefcaseBusiness size={20} />
            </div>
            <div>
              <span className="brand-title">CareerFlow</span>
              <span className="brand-tag">Job Tracker</span>
            </div>
          </div>

          <div className="nav-actions">
            <button type="button" className="btn-secondary" onClick={exportCsv}>
              <Download size={15} /> Export CSV
            </button>
            <button type="button" className="btn-primary" onClick={openNewModal}>
              <Plus size={16} /> Add Application
            </button>
          </div>
        </div>
      </nav>

      <main className="container">
        <section className="hero-banner">
          <div>
            <h1>Your Job Search, Organized.</h1>
            <p>
              Track applications, interview rounds, and CTC offers across companies in one clean workspace.
            </p>
          </div>
        </section>

        <section className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-icon blue">
              <BriefcaseBusiness size={18} />
            </div>
            <div>
              <p className="kpi-label">Total Applied</p>
              <p className="kpi-value">{stats.total}</p>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon amber">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="kpi-label">Interviews</p>
              <p className="kpi-value">{stats.interviews}</p>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon green">
              <Trophy size={18} />
            </div>
            <div>
              <p className="kpi-label">Offers</p>
              <p className="kpi-value">{stats.offers}</p>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon purple">
              <TrendingUp size={18} />
            </div>
            <div>
              <p className="kpi-label">Response Rate</p>
              <p className="kpi-value">{stats.responseRate}%</p>
            </div>
          </div>
        </section>

        <section className="controls-bar">
          <div className="search-wrap">
            <Search size={16} className="search-icon" />
            <input
              type="search"
              placeholder="Search company, role, or city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="controls-right">
            <div className="filter-pills">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={filter === item ? "pill active" : "pill"}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="view-toggle" role="group" aria-label="View layout">
              <button
                type="button"
                className={view === "grid" ? "active" : ""}
                onClick={() => setView("grid")}
                title="Grid view"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                className={view === "board" ? "active" : ""}
                onClick={() => setView("board")}
                title="Board view"
              >
                <Columns3 size={16} />
              </button>
            </div>
          </div>
        </section>

        {view === "grid" ? (
          <section className="job-grid">
            {visibleJobs.length === 0 ? (
              <div className="empty-state">
                <h3>No matching applications</h3>
                <p>Try clearing your filters or add a new role to start tracking.</p>
                <button type="button" className="btn-primary" onClick={openNewModal}>
                  <Plus size={16} /> Add Application
                </button>
              </div>
            ) : (
              visibleJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onEdit={openEditModal}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                />
              ))
            )}
          </section>
        ) : (
          <section className="kanban-board">
            {STAGES.map((stage) => {
              const stageJobs = visibleJobs.filter((j) => j.status === stage);
              return (
                <div key={stage} className="kanban-col">
                  <div className="kanban-col-header">
                    <span>{stage}</span>
                    <span className="count-pill">{stageJobs.length}</span>
                  </div>
                  <div className="kanban-col-body">
                    {stageJobs.length === 0 ? (
                      <p className="kanban-empty">No roles</p>
                    ) : (
                      stageJobs.map((job) => (
                        <JobCard
                          key={job.id}
                          job={job}
                          onEdit={openEditModal}
                          onDelete={handleDelete}
                          onStatusChange={handleStatusChange}
                        />
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        )}
      </main>

      <JobForm
        isOpen={isModalOpen}
        initialJob={editingJob}
        onSave={handleSave}
        onClose={() => {
          setIsModalOpen(false);
          setEditingJob(null);
        }}
      />
    </div>
  );
}