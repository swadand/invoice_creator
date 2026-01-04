import { FileText, Eye, EyeOff } from 'lucide-react';

export default function Sidebar({ 
  invoiceData, 
  onDataUpdate, 
  currency, 
  setCurrency, 
  currencies,
  visibleSections,
  toggleSection,
  showTax,
  setShowTax,
  taxRate,
  setTaxRate
}) {
  const handleChange = (field, value) => {
    onDataUpdate({ ...invoiceData, [field]: value });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <FileText size={20} />
        </div>
        <h1>Invoice Creator</h1>
      </div>

      <div className="sidebar-section">
        <label>Currency</label>
        <select
          className="sidebar-input sidebar-select"
          value={currency.code}
          onChange={(e) => {
            const selected = currencies.find(c => c.code === e.target.value);
            setCurrency(selected);
          }}
        >
          {currencies.map(c => (
            <option key={c.code} value={c.code}>
              {c.symbol} - {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="sidebar-section">
        <label>Tax</label>
        <div className="tax-control">
          <button
            className={`toggle-btn ${showTax ? 'active' : ''}`}
            onClick={() => setShowTax(!showTax)}
            style={{ flex: 1 }}
          >
            {showTax ? <Eye size={14} /> : <EyeOff size={14} />}
            {showTax ? 'Enabled' : 'Disabled'}
          </button>
          {showTax && (
            <div className="tax-input-wrapper">
              <input
                type="number"
                className="sidebar-input tax-input"
                value={taxRate}
                onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                min="0"
                max="100"
                step="0.5"
              />
              <span className="tax-percent">%</span>
            </div>
          )}
        </div>
      </div>

      <div className="sidebar-section">
        <label>Company Name</label>
        <input
          type="text"
          className="sidebar-input"
          value={invoiceData.companyName}
          onChange={(e) => handleChange('companyName', e.target.value)}
          placeholder="Your Company"
        />
      </div>

      <div className="sidebar-section">
        <label>Invoice Number</label>
        <input
          type="text"
          className="sidebar-input"
          value={invoiceData.invoiceNumber}
          onChange={(e) => handleChange('invoiceNumber', e.target.value)}
          placeholder="INV-001"
        />
      </div>

      <div className="sidebar-section">
        <label>Invoice Date</label>
        <input
          type="date"
          className="sidebar-input"
          value={invoiceData.invoiceDate}
          onChange={(e) => handleChange('invoiceDate', e.target.value)}
        />
      </div>

      <div className="sidebar-section">
        <label>Due Date</label>
        <input
          type="date"
          className="sidebar-input"
          value={invoiceData.dueDate}
          onChange={(e) => handleChange('dueDate', e.target.value)}
        />
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-section">
        <label>Show/Hide Sections</label>
        <div className="toggle-list">
          {[
            { key: 'header', label: 'Company Header' },
            { key: 'invoiceMeta', label: 'Invoice Details' },
            { key: 'invoiceNumber', label: '↳ Invoice Number' },
            { key: 'dueDate', label: '↳ Due Date' },
            { key: 'billFor', label: 'Bill For' },
            { key: 'billTo', label: 'Bill To' },
            { key: 'shipTo', label: 'Ship To' },
            { key: 'table', label: 'Items Table' },
            { key: 'notes', label: 'Notes' },
            { key: 'terms', label: 'Terms' },
          ].map(section => (
            <button
              key={section.key}
              className={`toggle-btn ${visibleSections[section.key] ? 'active' : ''}`}
              onClick={() => toggleSection(section.key)}
            >
              {visibleSections[section.key] ? <Eye size={14} /> : <EyeOff size={14} />}
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
