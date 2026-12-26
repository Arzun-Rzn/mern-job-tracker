export function JobCard({ job, onEdit, onDelete, onStatusChange }) {
  return (
    <article className="job-card">
      <div className="job-card-top">
        <div>
          <h3>{job.role}</h3>
          <p className="company">
            {job.company} {job.location ? `• ${job.location}` : ""}
          </p>
        </div>
        <select
          aria-label={`Status for ${job.company}`}
          value={job.status}
          onChange={(e) => onStatusChange(job.id, e.target.value)}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {job.notes && <p className="notes">{job.notes}</p>}

      <div className="job-card-actions">
        <button type="button" onClick={() => onEdit(job)}>
          Edit
        </button>
        <button type="button" onClick={() => onDelete(job.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}