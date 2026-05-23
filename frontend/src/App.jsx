import React, { useState } from "react";
import axios from "axios";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0c10;
    --surface: #111318;
    --surface2: #181c23;
    --border: #1f2430;
    --accent: #00e5b0;
    --accent2: #7b6cff;
    --accent3: #ff6b6b;
    --text: #e8ecf5;
    --muted: #5a6070;
    --label: #8892a4;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Mono', monospace;
    min-height: 100vh;
  }

  .hrms-shell {
    display: grid;
    grid-template-columns: 220px 1fr;
    grid-template-rows: 60px 1fr;
    min-height: 100vh;
    grid-template-areas:
      "sidebar topbar"
      "sidebar main";
  }

  /* ── SIDEBAR ── */
  .sidebar {
    grid-area: sidebar;
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    padding: 24px 0;
    position: sticky;
    top: 0;
    height: 100vh;
  }

  .sidebar-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 20px 28px;
    border-bottom: 1px solid var(--border);
    margin-bottom: 20px;
  }

  .logo-icon {
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
  }

  .logo-text {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 15px;
    letter-spacing: 0.05em;
    color: var(--text);
  }

  .logo-sub {
    font-size: 9px;
    color: var(--muted);
    letter-spacing: 0.15em;
    text-transform: uppercase;
    margin-top: 1px;
  }

  .nav-section {
    padding: 0 12px;
    margin-bottom: 8px;
  }

  .nav-label {
    font-size: 9px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    padding: 0 8px;
    margin-bottom: 6px;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: 8px;
    font-size: 12px;
    color: var(--label);
    cursor: pointer;
    transition: all 0.15s;
    margin-bottom: 2px;
  }

  .nav-item:hover { background: var(--surface2); color: var(--text); }
  .nav-item.active { background: rgba(0, 229, 176, 0.1); color: var(--accent); }
  .nav-item .nav-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: 0.6; }

  .sidebar-footer {
    margin-top: auto;
    padding: 16px 20px 0;
    border-top: 1px solid var(--border);
  }

  .user-chip {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .avatar {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--accent2), var(--accent));
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
  }

  .user-info .name { font-size: 12px; color: var(--text); }
  .user-info .role { font-size: 10px; color: var(--muted); }

  /* ── TOPBAR ── */
  .topbar {
    grid-area: topbar;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 28px;
  }

  .topbar-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 16px;
    color: var(--text);
  }

  .topbar-meta {
    font-size: 11px;
    color: var(--muted);
    margin-top: 2px;
  }

  .topbar-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .status-pill {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    border-radius: 20px;
    background: rgba(0, 229, 176, 0.08);
    border: 1px solid rgba(0, 229, 176, 0.2);
    font-size: 11px;
    color: var(--accent);
  }

  .pulse {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent);
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.8); }
  }

  /* ── MAIN ── */
  .main {
    grid-area: main;
    padding: 28px;
    overflow-y: auto;
  }

  /* ── STATS ROW ── */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin-bottom: 24px;
  }

  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 18px;
    position: relative;
    overflow: hidden;
  }

  .stat-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: var(--accent-line, var(--accent));
  }

  .stat-card.purple { --accent-line: var(--accent2); }
  .stat-card.red { --accent-line: var(--accent3); }
  .stat-card.gold { --accent-line: #f5a623; }

  .stat-label { font-size: 10px; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px; }
  .stat-value { font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 800; color: var(--text); }
  .stat-sub { font-size: 10px; color: var(--label); margin-top: 4px; }
  .stat-badge { display: inline-block; padding: 2px 8px; border-radius: 10px; font-size: 10px; margin-top: 8px; }
  .stat-badge.up { background: rgba(0,229,176,0.1); color: var(--accent); }
  .stat-badge.down { background: rgba(255,107,107,0.1); color: var(--accent3); }

  /* ── CONTENT GRID ── */
  .content-grid {
    display: grid;
    grid-template-columns: 1fr 360px;
    gap: 20px;
  }

  /* ── FORM CARD ── */
  .form-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 22px;
    border-bottom: 1px solid var(--border);
  }

  .card-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 14px;
    color: var(--text);
  }

  .card-badge {
    font-size: 10px;
    padding: 3px 10px;
    border-radius: 10px;
    background: rgba(123, 108, 255, 0.12);
    color: var(--accent2);
    border: 1px solid rgba(123, 108, 255, 0.2);
  }

  .card-body { padding: 22px; }

  /* ── FORM GRID ── */
  .form-section-label {
    font-size: 9px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 12px;
    margin-top: 20px;
    padding-bottom: 6px;
    border-bottom: 1px solid var(--border);
  }

  .form-section-label:first-child { margin-top: 0; }

  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .field.full { grid-column: 1 / -1; }

  .field label {
    font-size: 10px;
    color: var(--label);
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .field input,
  .field select {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 9px 12px;
    color: var(--text);
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
    -webkit-appearance: none;
    appearance: none;
  }

  .field select {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' fill='none'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%235a6070' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    padding-right: 32px;
    cursor: pointer;
  }

  .field input:focus,
  .field select:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(0, 229, 176, 0.08);
  }

  .field input::placeholder { color: var(--muted); }

  .submit-btn {
    margin-top: 22px;
    width: 100%;
    padding: 13px;
    background: linear-gradient(135deg, var(--accent), #00b87a);
    border: none;
    border-radius: 10px;
    color: #051a13;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 13px;
    letter-spacing: 0.08em;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.1s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .submit-btn:hover { opacity: 0.9; transform: translateY(-1px); }
  .submit-btn:active { transform: translateY(0); }
  .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  .spinner {
    width: 14px;
    height: 14px;
    border: 2px solid rgba(5,26,19,0.3);
    border-top-color: #051a13;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* ── SIDE PANEL ── */
  .side-panel { display: flex; flex-direction: column; gap: 14px; }

  .result-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
  }

  .result-empty {
    padding: 32px 22px;
    text-align: center;
  }

  .result-empty-icon {
    font-size: 32px;
    margin-bottom: 10px;
    opacity: 0.4;
  }

  .result-empty-text { font-size: 12px; color: var(--muted); line-height: 1.6; }

  .result-content {
    padding: 22px;
    animation: fadeIn 0.4s ease;
  }

  @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

  .score-display {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 24px 0;
  }

  .score-ring {
    width: 120px;
    height: 120px;
    position: relative;
    margin-bottom: 16px;
  }

  .score-ring svg { transform: rotate(-90deg); }

  .score-text {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .score-num {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 800;
    color: var(--accent);
  }

  .score-label { font-size: 9px; color: var(--muted); letter-spacing: 0.1em; }

  .score-tier {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 4px;
  }

  .score-desc { font-size: 11px; color: var(--label); text-align: center; }

  .metrics-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid var(--border);
  }

  .metric-item {
    background: var(--surface2);
    border-radius: 8px;
    padding: 10px;
  }

  .metric-name { font-size: 9px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px; }
  .metric-val { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: var(--text); }

  /* ── INFO CARD ── */
  .info-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 18px;
  }

  .info-title {
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 14px;
    color: var(--text);
  }

  .info-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid var(--border);
    font-size: 11px;
  }

  .info-row:last-child { border-bottom: none; }
  .info-row-label { color: var(--muted); }
  .info-row-val { color: var(--text); font-weight: 500; }

  .bar-track {
    width: 100%;
    height: 4px;
    background: var(--border);
    border-radius: 2px;
    margin-top: 12px;
    overflow: hidden;
  }

  .bar-fill {
    height: 100%;
    border-radius: 2px;
    background: linear-gradient(90deg, var(--accent2), var(--accent));
    transition: width 0.8s cubic-bezier(0.4,0,0.2,1);
  }
`;

const NavItem = ({ icon, label, active, onClick }) => (
  <div className={`nav-item ${active ? "active" : ""}`} onClick={onClick}>
    <span className="nav-dot" />
    {label}
  </div>
);

function ScoreRing({ score }) {
  const pct = Math.min(100, Math.max(0, parseFloat(score) || 72));
  const r = 46;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;

  return (
    <div className="score-ring">
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#1f2430" strokeWidth="10" />
        <circle
          cx="60" cy="60" r={r} fill="none"
          stroke="url(#grad)" strokeWidth="10"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7b6cff" />
            <stop offset="100%" stopColor="#00e5b0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="score-text">
        <span className="score-num">{Math.round(pct)}</span>
        <span className="score-label">SCORE</span>
      </div>
    </div>
  );
}

export default function App() {
  const [form, setForm] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeNav, setActiveNav] = useState("Predict");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/predict/", form);
      setResult(res.data.prediction);
    } catch (err) {
      alert("Error: " + (err.response?.data?.error || err.message));
    }
    setLoading(false);
  };

  const scorePct = parseFloat(result) || 0;
  const tier = scorePct >= 80 ? "High Performer" : scorePct >= 60 ? "On Track" : scorePct >= 40 ? "Needs Support" : "At Risk";
  const tierColor = scorePct >= 80 ? "#00e5b0" : scorePct >= 60 ? "#7b6cff" : scorePct >= 40 ? "#f5a623" : "#ff6b6b";

  return (
    <>
      <style>{styles}</style>
      <div className="hrms-shell">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-icon">💼</div>
            <div>
              <div className="logo-text">HRMS</div>
              <div className="logo-sub">Analytics Suite</div>
            </div>
          </div>

          <div className="nav-section">
            <div className="nav-label">Workforce</div>
            {["Predict", "Analytics", "Employees", "Reports"].map(n => (
              <NavItem key={n} label={n} active={activeNav === n} onClick={() => setActiveNav(n)} />
            ))}
          </div>

          <div className="nav-section" style={{ marginTop: 16 }}>
            <div className="nav-label">Settings</div>
            {["Configuration", "Integrations", "Access"].map(n => (
              <NavItem key={n} label={n} active={activeNav === n} onClick={() => setActiveNav(n)} />
            ))}
          </div>

          <div className="sidebar-footer">
            <div className="user-chip">
              <div className="avatar">HR</div>
              <div className="user-info">
                <div className="name">HR Admin</div>
                <div className="role">System Manager</div>
              </div>
            </div>
          </div>
        </aside>

        {/* TOPBAR */}
        <header className="topbar">
          <div>
            <div className="topbar-title">Efficiency Predictor</div>
            <div className="topbar-meta">ML-powered workforce intelligence</div>
          </div>
          <div className="topbar-actions">
            <div className="status-pill"><div className="pulse" />Model Active</div>
          </div>
        </header>

        {/* MAIN */}
        <main className="main">

          {/* STATS */}
          <div className="stats-row">
            {[
              { label: "Avg Efficiency", value: "76.4", sub: "Across all depts", badge: "▲ 3.2%", up: true },
              { label: "Predictions Run", value: "1,248", sub: "This quarter", badge: "▲ 18%", up: true, cls: "purple" },
              { label: "At-Risk Employees", value: "34", sub: "Need attention", badge: "▼ 5", up: false, cls: "red" },
              { label: "Avg Satisfaction", value: "3.8", sub: "Out of 5.0", badge: "▲ 0.3", up: true, cls: "gold" },
            ].map(s => (
              <div key={s.label} className={`stat-card ${s.cls || ""}`}>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-sub">{s.sub}</div>
                <span className={`stat-badge ${s.up ? "up" : "down"}`}>{s.badge}</span>
              </div>
            ))}
          </div>

          {/* CONTENT */}
          <div className="content-grid">

            {/* FORM */}
            <div className="form-card">
              <div className="card-header">
                <div className="card-title">Employee Data Input</div>
                <div className="card-badge">Regression Model v2.1</div>
              </div>
              <div className="card-body">

                <div className="form-section-label">Identity</div>
                <div className="form-grid">
                  <div className="field">
                    <label>Employee ID</label>
                    <input name="Employee_ID" placeholder="EMP-0001" onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Age</label>
                    <input name="Age" placeholder="e.g. 32" onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Department</label>
                    <select name="Department" onChange={handleChange}>
                      <option value="">Select…</option>
                      {["IT", "Marketing", "Sales", "Finance"].map(v => <option key={v}>{v}</option>)}
                    </select>
                  </div>
                  <div className="field">
                    <label>Job Level</label>
                    <select name="Job_Level" onChange={handleChange}>
                      <option value="">Select…</option>
                      {["Junior", "Mid", "Senior"].map(v => <option key={v}>{v}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-section-label">Work Metrics</div>
                <div className="form-grid">
                  <div className="field">
                    <label>Years at Company</label>
                    <input name="Years_at_Company" placeholder="e.g. 5" onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Monthly Hours</label>
                    <input name="Monthly_Hours_Worked" placeholder="e.g. 160" onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Meetings / Week</label>
                    <input name="Meetings_per_Week" placeholder="e.g. 8" onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Tasks / Day</label>
                    <input name="Tasks_Completed_Per_Day" placeholder="e.g. 6" onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Overtime Hrs / Week</label>
                    <input name="Overtime_Hours_Per_Week" placeholder="e.g. 4" onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Remote Work</label>
                    <select name="Remote_Work" onChange={handleChange}>
                      <option value="">Select…</option>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </div>

                <div className="form-section-label">Wellbeing & Compensation</div>
                <div className="form-grid">
                  <div className="field">
                    <label>Work-Life Balance</label>
                    <select name="Work_Life_Balance" onChange={handleChange}>
                      <option value="">Select…</option>
                      {["Good", "Average", "Poor"].map(v => <option key={v}>{v}</option>)}
                    </select>
                  </div>
                  <div className="field">
                    <label>Job Satisfaction (1–5)</label>
                    <input name="Job_Satisfaction" placeholder="e.g. 4" onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Annual Salary</label>
                    <input name="Annual_Salary" placeholder="e.g. 75000" onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Absences / Year</label>
                    <input name="Absences_Per_Year" placeholder="e.g. 3" onChange={handleChange} />
                  </div>
                </div>

                <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
                  {loading ? <><div className="spinner" />Analyzing…</> : <>⚡ Run Efficiency Prediction</>}
                </button>
              </div>
            </div>

            {/* SIDE PANEL */}
            <div className="side-panel">

              <div className="result-card">
                <div className="card-header">
                  <div className="card-title">Prediction Output</div>
                  {result && <div className="card-badge" style={{ background: `${tierColor}18`, color: tierColor, borderColor: `${tierColor}33` }}>{tier}</div>}
                </div>

                {!result ? (
                  <div className="result-empty">
                    <div className="result-empty-icon">📊</div>
                    <div className="result-empty-text">Fill in employee data and run the prediction model to see the efficiency score here.</div>
                  </div>
                ) : (
                  <div className="result-content">
                    <div className="score-display">
                      <ScoreRing score={result} />
                      <div className="score-tier" style={{ color: tierColor }}>{tier}</div>
                      <div className="score-desc">Based on current input parameters</div>
                    </div>
                    <div className="metrics-grid">
                      {[
                        { name: "Performance", val: `${Math.round(scorePct)}%` },
                        { name: "Percentile", val: `${Math.min(99, Math.round(scorePct + 5))}th` },
                        { name: "Risk Level", val: scorePct >= 60 ? "Low" : "High" },
                        { name: "Flag", val: scorePct >= 40 ? "✓ OK" : "⚠ Review" },
                      ].map(m => (
                        <div key={m.name} className="metric-item">
                          <div className="metric-name">{m.name}</div>
                          <div className="metric-val">{m.val}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="info-card">
                <div className="info-title">Model Parameters</div>
                {[
                  { k: "Algorithm", v: "Gradient Boost" },
                  { k: "Features", v: "14 variables" },
                  { k: "Accuracy", v: "91.4%" },
                  { k: "Last trained", v: "Jan 2025" },
                ].map(r => (
                  <div key={r.k} className="info-row">
                    <span className="info-row-label">{r.k}</span>
                    <span className="info-row-val">{r.v}</span>
                  </div>
                ))}
                <div style={{ marginTop: 14 }}>
                  <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 6 }}>Model Confidence</div>
                  <div className="bar-track"><div className="bar-fill" style={{ width: "91%" }} /></div>
                  <div style={{ fontSize: 10, color: "var(--label)", marginTop: 4 }}>91% confidence interval</div>
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>
    </>
  );
}