const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';

export const fetchClientProducts = async (clientId) => {
  // Replace with actual API call:
  // const response = await fetch(`${API_BASE_URL}/clients/${clientId}/products`);
  // return await response.json();

  return [
    { id: 'p1', name: 'Mutual Fund', category: 'Investment', amount: 3000000 },
    { id: 'p2', name: 'Savings Account', category: 'Savings', amount: 1000000 },
    { id: 'p3', name: 'Fixed Deposit', category: 'Deposit', amount: 1400000 },
    { id: 'p4', name: 'Portfolio Management', category: 'Investment', amount: 1200000 },
    { id: 'p5', name: 'National Pension Scheme', category: 'Retirement', amount: 500000 }
  ];
};

export const submitGenerateStatement = async (payload) => {
  // Replace with Spring Boot POST request:
  // const response = await fetch(`${API_BASE_URL}/statements/generate`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(payload)
  // });
  // return await response.json();

  console.log('Payload dispatched to Spring Boot backend:', payload);
  return Promise.resolve({ success: true, message: 'Statement request queued successfully.' });
};