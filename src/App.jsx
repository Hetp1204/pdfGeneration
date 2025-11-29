import React, { useState } from 'react';
import { Download, CheckCircle, RefreshCw } from 'lucide-react';
import BillForm from './components/BillForm';
import { generateBill } from './utils/pdfGenerator';

function App() {
  const [isReady, setIsReady] = useState(false);
  const [formData, setFormData] = useState(null);

  const handleFormSubmit = (data) => {
    setFormData(data);
    setIsReady(true);
  };

  const handleDownload = () => {
    if (formData) {
      generateBill(formData);
    }
  };

  const handleReset = () => {
    setIsReady(false);
    setFormData(null);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Invoice Generator</h1>

        {!isReady ? (
          <>
            <p style={{ marginBottom: '2rem', color: 'var(--color-text-secondary)' }}>
              Enter the product and customer details below to generate a professional invoice instantly.
            </p>
            <BillForm onSubmit={handleFormSubmit} />
          </>
        ) : (
          <div className="success-message">
            <CheckCircle className="success-icon" />
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Your PDF is Ready!</h2>
            <p style={{ marginBottom: '2rem', color: 'var(--color-text-secondary)' }}>
              The invoice for <strong>{formData.items.length} items</strong> has been generated successfully.
            </p>

            <button onClick={handleDownload} style={{ marginBottom: '1rem' }}>
              <Download size={20} />
              Download Invoice PDF
            </button>

            <button onClick={handleReset} className="btn-secondary">
              <RefreshCw size={20} />
              Create Another Invoice
            </button>
          </div>
        )}
      </div>

      <p style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
        © {new Date().getFullYear()} JAY VEER ENTERPRISE Secure & Client-side generation.
      </p>
    </div>
  );
}

export default App;
