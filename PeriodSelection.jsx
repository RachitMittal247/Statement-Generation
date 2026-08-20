import React from 'react';

export const PeriodSelection = ({ period, fromDate, toDate, onChange }) => {
  const options = [
    { label: 'Previous Month', value: 'PREVIOUS_MONTH' },
    { label: 'Previous Quarter', value: 'PREVIOUS_QUARTER' },
    { label: 'Previous Year', value: 'PREVIOUS_YEAR' },
    { label: 'Custom Range', value: 'CUSTOM' },
  ];

  return (
    <div className="section-card">
      <h3 className="section-title">3. Period</h3>
      <div className="radio-group">
        {options.map((opt) => (
          <label key={opt.value} className="radio-label">
            <input
              type="radio"
              name="period"
              value={opt.value}
              checked={period === opt.value}
              onChange={() => onChange({ period: opt.value })}
            />
            {opt.label}
          </label>
        ))}
      </div>

      <div className="date-picker-row">
        <div className="date-field">
          <label>From</label>
          <input
            type="date"
            className="form-input"
            value={fromDate}
            onChange={(e) => onChange({ fromDate: e.target.value })}
          />
        </div>
        <div className="date-field">
          <label>To</label>
          <input
            type="date"
            className="form-input"
            value={toDate}
            onChange={(e) => onChange({ toDate: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
};