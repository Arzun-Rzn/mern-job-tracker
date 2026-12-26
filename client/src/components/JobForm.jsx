import { useEffect, useState } from "react";
import { X } from "lucide-react";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];
const WORK_MODES = ["Remote", "Hybrid", "Onsite"];

const EMPTY_FORM = {
  company: "",
  role: "",
  location: "",
  workMode: "Hybrid",
  salary: "",
  status: "Applied",
  url: "",
  notes: "",
};

export function JobForm({ isOpen, initialJob, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    setForm(initialJob ? { ...EMPTY_FORM, ...initialJob } : EMPTY_FORM);
  }, [initialJob, isOpen]);

  if (!isOpen) return null;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;

    onSave({
      ...form,
      company: form.company.trim(),
      role: form.role.trim(),
      location: form.location.trim(),
      salary: form.salary.trim(),
      url: form.url.trim(),
      notes: form.notes.trim(),
      updatedAt: new Date().toISOString(),
    });
    onClose();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{initialJob ? "Edit Application" : "Track New Application"}</h2>
            <p className="muted-sm">
              Keep your pipeline, compensation, and prep notes in one place.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="job-form">
          <div className="form-grid">
            <label>
              <span>Company *</span>
              <input
                name="company"
                placeholder="e.g. Razorpay"
                value={form.company}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span>Role *</span>
              <input
                name="role"
                placeholder="e.g. Frontend Engineer"
                value={form.role}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span>Location</span>
              <input
                name="location"
                placeholder="e.g. Bengaluru / Hyderabad"
                value={form.location}
                onChange={handleChange}
              />
            </label>

            <label>
              <span>Work Mode</span>
              <select name="workMode" value={form.workMode} onChange={handleChange}>
                {WORK_MODES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Salary / CTC</span>
              <input
                name="salary"
                placeholder="e.g. ₹14–18 LPA"
                value={form.salary}
                onChange={handleChange}
              />
            </label>

            <label>
              <span>Stage</span>
              <select name="status" value={form.status} onChange={handleChange}>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            <span>Job Posting URL</span>
            <input
              name="url"
              type="url"
              placeholder="https://company.com/careers/..."
              value={form.url}
              onChange={handleChange}
            />
          </label>

          <label>
            <span>Notes & Next Steps</span>
            <textarea
              name="notes"
              rows={3}
              placeholder="Referral name, interview rounds, tech stack..."
              value={form.notes}
              onChange={handleChange}
            />
          </label>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {initialJob ? "Save Changes" : "Add Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}