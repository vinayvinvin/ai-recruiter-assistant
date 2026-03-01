import React, { useState } from 'react';
import { createJob } from '../../services/api';
import './NewPositionModal.css';

const LOCATIONS = [
  'Redmond, WA (Hybrid)',
  'Seattle, WA (Hybrid)',
  'Bellevue, WA (Hybrid)',
  'Redmond, WA / Remote',
  'Seattle, WA / Remote',
  'Remote, US',
  'New York, NY (Hybrid)',
  'San Francisco, CA (Hybrid)',
  'Austin, TX (Hybrid)',
  'Chicago, IL (Hybrid)',
];

const SENIORITY_OPTIONS = [
  'Entry Level (L58–L60)',
  'Mid-level (L60–L62)',
  'Senior (L62–L64)',
  'Principal (L65–L67)',
  'Group Manager / Director',
];

const WORK_AUTH_OPTIONS = [
  'All Authorized',
  'US Authorized Only',
  'US + Canada Authorized',
  'US Work Authorization Required',
];

const DEFAULT_FORM = {
  title: '',
  department: '',
  team: '',
  location: 'Redmond, WA (Hybrid)',
  seniority: 'Senior (L62–L64)',
  workAuth: 'All Authorized',
  description: '',
  requirements: '',
  applicantCount: 50,
};

export default function NewPositionModal({ onCreated, onClose }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }));
  }

  function validate() {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Job title is required';
    if (!form.department.trim()) errs.department = 'Department is required';
    const count = Number(form.applicantCount);
    if (!Number.isInteger(count) || count < 10 || count > 500) {
      errs.applicantCount = 'Must be between 10 and 500';
    }
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSubmitting(true);
    setApiError('');
    try {
      const reqLines = form.requirements
        .split('\n')
        .map(l => l.trim())
        .filter(Boolean);

      const { job } = await createJob({
        title:          form.title.trim(),
        department:     form.department.trim(),
        team:           form.team.trim() || undefined,
        location:       form.location,
        seniority:      form.seniority,
        workAuth:       form.workAuth,
        description:    form.description.trim() || undefined,
        requirements:   reqLines,
        applicantCount: Number(form.applicantCount),
      });
      onCreated(job);
    } catch (err) {
      setApiError(err?.response?.data?.error || 'Failed to create position. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className="npm-backdrop" onClick={handleBackdropClick} role="dialog" aria-modal="true" aria-label="Add New Position">
      <div className="npm-modal">
        {/* Header */}
        <div className="npm-header">
          <div className="npm-header-left">
            <span className="npm-header-icon">➕</span>
            <div>
              <h2 className="npm-title">Add New Position</h2>
              <p className="npm-subtitle">Create a new requisition — AI will generate a candidate pool immediately.</p>
            </div>
          </div>
          <button className="npm-close-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {/* Form */}
        <form className="npm-form" onSubmit={handleSubmit} noValidate>
          <div className="npm-body">
            {/* Row 1: Title + Department */}
            <div className="npm-row">
              <div className={`npm-field ${errors.title ? 'has-error' : ''}`}>
                <label className="npm-label" htmlFor="npm-title">
                  Job Title <span className="npm-required">*</span>
                </label>
                <input
                  id="npm-title"
                  name="title"
                  type="text"
                  className="npm-input"
                  placeholder="e.g. Senior Software Engineer"
                  value={form.title}
                  onChange={handleChange}
                  maxLength={100}
                  autoFocus
                />
                {errors.title && <span className="npm-error">{errors.title}</span>}
              </div>

              <div className={`npm-field ${errors.department ? 'has-error' : ''}`}>
                <label className="npm-label" htmlFor="npm-dept">
                  Department <span className="npm-required">*</span>
                </label>
                <input
                  id="npm-dept"
                  name="department"
                  type="text"
                  className="npm-input"
                  placeholder="e.g. Azure Platform"
                  value={form.department}
                  onChange={handleChange}
                  maxLength={80}
                />
                {errors.department && <span className="npm-error">{errors.department}</span>}
              </div>
            </div>

            {/* Row 2: Team + Location */}
            <div className="npm-row">
              <div className="npm-field">
                <label className="npm-label" htmlFor="npm-team">Team (optional)</label>
                <input
                  id="npm-team"
                  name="team"
                  type="text"
                  className="npm-input"
                  placeholder="e.g. Cloud Infrastructure"
                  value={form.team}
                  onChange={handleChange}
                  maxLength={80}
                />
              </div>

              <div className="npm-field">
                <label className="npm-label" htmlFor="npm-location">Location</label>
                <select id="npm-location" name="location" className="npm-select" value={form.location} onChange={handleChange}>
                  {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
            </div>

            {/* Row 3: Seniority + Work Auth + Count */}
            <div className="npm-row npm-row-3">
              <div className="npm-field">
                <label className="npm-label" htmlFor="npm-seniority">Seniority</label>
                <select id="npm-seniority" name="seniority" className="npm-select" value={form.seniority} onChange={handleChange}>
                  {SENIORITY_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="npm-field">
                <label className="npm-label" htmlFor="npm-workauth">Work Authorization</label>
                <select id="npm-workauth" name="workAuth" className="npm-select" value={form.workAuth} onChange={handleChange}>
                  {WORK_AUTH_OPTIONS.map(w => <option key={w} value={w}>{w}</option>)}
                </select>
              </div>

              <div className={`npm-field npm-field-sm ${errors.applicantCount ? 'has-error' : ''}`}>
                <label className="npm-label" htmlFor="npm-count">
                  Applicant Pool
                  <span className="npm-label-hint"> (10–500)</span>
                </label>
                <input
                  id="npm-count"
                  name="applicantCount"
                  type="number"
                  className="npm-input"
                  min={10}
                  max={500}
                  value={form.applicantCount}
                  onChange={handleChange}
                />
                {errors.applicantCount && <span className="npm-error">{errors.applicantCount}</span>}
              </div>
            </div>

            {/* Description */}
            <div className="npm-field npm-field-full">
              <label className="npm-label" htmlFor="npm-desc">Job Description (optional)</label>
              <textarea
                id="npm-desc"
                name="description"
                className="npm-textarea"
                placeholder="Describe the role, team mission, and key context..."
                value={form.description}
                onChange={handleChange}
                rows={3}
                maxLength={2000}
              />
            </div>

            {/* Requirements */}
            <div className="npm-field npm-field-full">
              <label className="npm-label" htmlFor="npm-reqs">
                Requirements (optional)
                <span className="npm-label-hint"> — one per line</span>
              </label>
              <textarea
                id="npm-reqs"
                name="requirements"
                className="npm-textarea"
                placeholder={"5+ years of relevant experience\nProficiency in Python or TypeScript\nStrong communication skills"}
                value={form.requirements}
                onChange={handleChange}
                rows={4}
              />
            </div>

            {/* AI note */}
            <div className="npm-ai-note">
              <span className="ai-tag-sm">AI</span>
              <span>A candidate pool of <strong>{form.applicantCount}</strong> will be generated automatically using generic scoring templates. You can customize the rubric after creation.</span>
            </div>

            {apiError && (
              <div className="npm-api-error">
                <span>⚠</span> {apiError}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="npm-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? (
                <><span className="btn-spinner" /> Creating Position…</>
              ) : (
                <>Create Position →</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
