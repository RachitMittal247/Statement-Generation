import React from 'react';

export const LanguageSelection = ({ value, onChange }) => {
  return (
    <div className="section-card">
      <h3 className="section-title">4. Language</h3>
      <select
        className="form-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="English">English</option>
        <option value="Hindi">Hindi</option>
        <option value="Spanish">Spanish</option>
      </select>
    </div>
  );
};