import React, { useEffect, useState } from 'react';
import { fetchClientProducts, submitGenerateStatement } from '../../services/statementService';
import { ProductSelection } from './components/ProductSelection';
import { StatementTypeSelection } from './components/StatementTypeSelection';
import { PeriodSelection } from './components/PeriodSelection';
import { LanguageSelection } from './components/LanguageSelection';
import './GenerateStatement.css';

export const GenerateStatement = () => {
  const clientInfo = { id: 'C001', name: 'John Smith' };

  const [products, setProducts] = useState([]);
  const [selectedProductIds, setSelectedProductIds] = useState([]);
  const [statementType, setStatementType] = useState('PORTFOLIO_STATEMENT');
  const [period, setPeriod] = useState('PREVIOUS_QUARTER');
  const [fromDate, setFromDate] = useState('2026-04-01');
  const [toDate, setToDate] = useState('2026-06-30');
  const [language, setLanguage] = useState('English');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch product list for current client
    fetchClientProducts(clientInfo.id).then((data) => {
      setProducts(data);
      // Pre-select initial items to match requirement
      setSelectedProductIds(['p1', 'p2', 'p3', 'p4']);
    });
  }, [clientInfo.id]);

  const handlePeriodChange = (updatedFields) => {
    if (updatedFields.period) setPeriod(updatedFields.period);
    if (updatedFields.fromDate !== undefined) setFromDate(updatedFields.fromDate);
    if (updatedFields.toDate !== undefined) setToDate(updatedFields.toDate);
  };

  const handleSubmit = async () => {
    setLoading(true);
    const payload = {
      clientId: clientInfo.id,
      productIds: selectedProductIds,
      statementType,
      period,
      fromDate,
      toDate,
      language,
    };

    try {
      const res = await submitGenerateStatement(payload);
      alert(res.message);
    } catch (err) {
      console.error('Error generating statement:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="generate-statement-page">
      <button className="back-btn" onClick={() => window.history.back()}>
        &larr; Back to {clientInfo.name}
      </button>

      <div className="page-header">
        <h1>Generate Statement</h1>
        <p className="client-subtitle">
          Client: {clientInfo.name} ({clientInfo.id})
        </p>
      </div>

      <div className="statement-grid">
        <div className="left-column">
          <ProductSelection
            products={products}
            selectedIds={selectedProductIds}
            onChange={setSelectedProductIds}
          />
        </div>

        <div className="right-column">
          <StatementTypeSelection
            value={statementType}
            onChange={setStatementType}
          />

          <PeriodSelection
            period={period}
            fromDate={fromDate}
            toDate={toDate}
            onChange={handlePeriodChange}
          />

          <LanguageSelection
            value={language}
            onChange={setLanguage}
          />
        </div>
      </div>

      <div className="action-bar">
        <button className="btn btn-secondary" onClick={() => window.history.back()}>
          Cancel
        </button>
        <button
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={loading || selectedProductIds.length === 0}
        >
          {loading ? 'Generating...' : 'Generate Statement'}
        </button>
      </div>
    </div>
  );
};

export default GenerateStatement;