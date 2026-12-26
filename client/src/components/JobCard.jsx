import {
  Briefcase,
  Calendar,
  ExternalLink,
  IndianRupee,
  MapPin,
  Pencil,
  Trash2,
} from "lucide-react";

const STATUS_CLASS = {
  Applied: "badge-applied",
  Interview: "badge-interview",
  Offer: "badge-offer",
  Rejected: "badge-rejected",
};

function getInitials(company) {
  return company
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export function JobCard({ job, onEdit, onDelete, onStatusChange }) {
  return (
    <article className="job-card">
      <div className="job-card-header">
        <div className="company-block">
          <div className="avatar" aria-hidden="true">
            {getInitials(job.company)}
          </div>
          <div>
            <h3>{job.role}</h3>
            <p className="company-name">{job.company}</p>
          </div>
        </div>
        <span className={`badge ${STATUS_CLASS[job.status] || ""}`}>
          {job.status}
        </span>
      </div>

      <div className="meta-chips">
        {job.location && (
          <span className="chip">
            <MapPin size={13} /> {job.location}
          </span>
        )}
        {job.workMode && (
          <span className="chip">
            <Briefcase size={13} /> {job.workMode}
          </span>
        )}
        {job.salary && (
          <span className="chip chip-salary">
            <IndianRupee size={13} /> {job.salary.replace(/^₹/, "")}
          </span>
        )}
        <span className="chip">
          <Calendar size={13} /> {formatDate(job.createdAt)}
        </span>
      </div>

      {job.notes && <p className="job-notes">{job.notes}</p>}

      <div className="job-card-footer">
        <select
          aria-label={`Change status for ${job.company}`}
          className="status-select"
          value={job.status}
          onChange={(e) => onStatusChange(job.id, e.target.value)}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>

        <div className="card-actions">
          {job.url && (
            <a
              href={job.url}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              title="Open job posting"
            >
              <ExternalLink size={15} />
            </a>
          )}
          <button
            type="button"
            className="icon-btn"
            onClick={() => onEdit(job)}
            title="Edit"
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            className="icon-btn danger"
            onClick={() => onDelete(job.id)}
            title="Delete"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}