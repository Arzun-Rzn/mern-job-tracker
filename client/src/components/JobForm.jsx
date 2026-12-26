import { useEffect, useState } from "react";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const EMPTY_FORM = {
  company: "",
  role: "",
  status: "Applied",
  location: "",
  notes: "",
};

export function JobForm({ initialJob, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    setForm(initialJob ? { ...EMPTY_FORM, ...initialJob } : EMPTY_FORM);
  }, [initialJob]);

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
      notes: form.notes.trim(),
      updatedAt: new Date().toISOString(),
    });

    if (!initialJob) setForm(EMPTY_FORM);
  }

  return (
    <form onSubmit={handleSubmit} className="job-form">
      <div className="form-grid">
        <input
          name="company"
          placeholder="Company (e.g. Razorpay)"
          value={form.company}
          onChange={handleChange}
          required
        />
        <input
          name="role"
          placeholder="Role (e.g. Frontend Engineer)"
          value={form.role}
          onChange={handleChange}
          required
        />
        <select name="status" value={form.status} onChange={handleChange}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          name="location"
          placeholder="Location / Remote"
          value={form.location}
          onChange={handleChange}
        />
      </div>

      <textarea
        name="notes"
        placeholder="Referral, recruiter, interview prep notes..."
        rows={2}
        value={form.notes}
        onChange={handleChange}
      />

      <div className="form-actions">
        <button type="submit">
          {initialJob ? "Update Application" : "Add Application"}
        </button>
        {initialJob && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}