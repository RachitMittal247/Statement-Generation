import React from 'react';

const formatCurrency = (val) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(val);
};

export const ProductSelection = ({ products, selectedIds, onChange }) => {
  const handleToggle = (id) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((item) => item !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  const totalValue = products
    .filter((p) => selectedIds.includes(p.id))
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="section-card">
      <h3 className="section-title">1. Select Products</h3>
      <div className="product-list">
        {products.map((product) => {
          const isChecked = selectedIds.includes(product.id);
          return (
            <div
              key={product.id}
              className={`product-item ${isChecked ? 'selected' : ''}`}
              onClick={() => handleToggle(product.id)}
            >
              <div className="product-info">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => {}} // Handled by div click
                />
                <div>
                  <div className="product-name">{product.name}</div>
                  <div className="product-category">{product.category}</div>
                </div>
              </div>
              <div className="product-amount">{formatCurrency(product.amount)}</div>
            </div>
          );
        })}
      </div>
      <div className="total-selected">
        Total Selected Value: <span>{formatCurrency(totalValue)}</span>
      </div>
    </div>
  );
};