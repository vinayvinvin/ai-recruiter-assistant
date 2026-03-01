import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, Cell // eslint-disable-line no-unused-vars
} from 'recharts';
import './BiasChart.css';

const POOL_COLOR      = '#0078D4';
const SHORTLIST_COLOR = '#107C10';
const DEVIATION_COLOR = '#C50F1F';

function hasDeviation(poolPct, shortlistPct, threshold = 5) {
  return Math.abs(poolPct - shortlistPct) > threshold;
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="tooltip-label">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <strong>{p.value}%</strong>
        </p>
      ))}
      {payload.length === 2 && hasDeviation(payload[0].value, payload[1].value) && (
        <p className="tooltip-deviation">
          ⚠ {Math.abs(payload[0].value - payload[1].value)}% deviation
        </p>
      )}
    </div>
  );
}

export default function BiasChart({ data, title, threshold = 5 }) {
  if (!data || data.length === 0) return null;

  // Highlight bars where deviation exceeds threshold
  const deviatingCategories = new Set(
    data
      .filter(d => hasDeviation(d.applicantPool, d.shortlist, threshold))
      .map(d => d.category)
  );

  return (
    <div className="bias-chart">
      <h3 className="bias-chart-title">{title}</h3>
      <div className="bias-chart-legend">
        <span className="legend-item">
          <span className="legend-dot" style={{ background: POOL_COLOR }} />
          Applicant Pool
        </span>
        <span className="legend-item">
          <span className="legend-dot" style={{ background: SHORTLIST_COLOR }} />
          Shortlist
        </span>
        {deviatingCategories.size > 0 && (
          <span className="legend-item deviation-legend">
            <span className="legend-dot" style={{ background: DEVIATION_COLOR }} />
            &gt;{threshold}% Deviation
          </span>
        )}
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}
                  barCategoryGap="28%" barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E1DFDD" vertical={false} />
          <XAxis dataKey="category" tick={{ fontSize: 12, fill: '#605E5C' }}
                 axisLine={false} tickLine={false} />
          <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11, fill: '#A19F9D' }}
                 axisLine={false} tickLine={false} domain={[0, 100]} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="applicantPool" name="Applicant Pool" radius={[3,3,0,0]}>
            {data.map((entry, i) => (
              <Cell key={i}
                fill={deviatingCategories.has(entry.category) ? '#6BB5E8' : POOL_COLOR} />
            ))}
          </Bar>
          <Bar dataKey="shortlist" name="Shortlist" radius={[3,3,0,0]}>
            {data.map((entry, i) => (
              <Cell key={i}
                fill={deviatingCategories.has(entry.category) ? DEVIATION_COLOR : SHORTLIST_COLOR} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
