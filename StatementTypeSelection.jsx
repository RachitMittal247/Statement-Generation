import React from 'react';

export const StatementTypeSelection = ({ value, onChange }) => {
  return (
    <div className="section-card">
      <h3 className="section-title">2. Statement Type</h3>
      <select
        className="form-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="PORTFOLIO_STATEMENT">Portfolio Statement</option>
        <option value="TRANSACTION_STATEMENT">Transaction Statement</option>
        <option value="TAX_STATEMENT">Tax Statement</option>
      </select>
      <p className="helper-text">
        Includes portfolio summary, transactions, fees, performance.
      </p>
    </div>
  );
};