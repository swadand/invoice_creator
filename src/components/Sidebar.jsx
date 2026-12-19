import { FileText, Eye, EyeOff, LogOut } from 'lucide-react';

export default function Sidebar({ 
  onLogout,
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
  const isQuotation = invoiceData.documentType === 'quotation';
  const documentLabel = isQuotation ? 'Quotation' : 'Invoice';

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <FileText size={20} />
        </div>
        <h1>Lysto Invoice Creator</h1>
      </div>

      <button type="button" className="btn btn-ghost" onClick={onLogout}>
        <LogOut size={16} /> Sign out
      </button>

      <div className="sidebar-section">
        <label htmlFor="document-type">Document Type</label>
        <select
          id="document-type"
          className="sidebar-input sidebar-select"
          value={isQuotation ? 'quotation' : 'invoice'}
          onChange={(e) => handleChange('documentType', e.target.value)}
        >
          <option value="invoice">Invoice</option>
          <option value="quotation">Quotation</option>
        </select>
      </div>

      <div className="sidebar-section payment-controls">
        <label htmlFor="show-balance">Balance / Partial Payment</label>
        <label className="balance-toggle" htmlFor="show-balance">
          <input
            id="show-balance"
            type="checkbox"
            checked={Boolean(invoiceData.showBalance)}
            disabled={isQuotation}
            onChange={(e) => handleChange('showBalance', e.target.checked)}
          />
          Show Balance Due
        </label>
        {isQuotation ? (
          <p className="sidebar-help">Select Invoice to record payments and show the balance.</p>
        ) : (
          <>
            <label htmlFor="amount-paid">Amount Paid ({currency.symbol})</label>
            <input
              id="amount-paid"
              type="number"
              className="sidebar-input"
              min="0"
              step="0.01"
              value={invoiceData.amountPaid ?? ''}
              placeholder="0.00"
              onChange={(e) => {
                const value = e.target.value;
                onDataUpdate({
                  ...invoiceData,
                  showBalance: true,
                  amountPaid: value === '' ? '' : String(Math.max(0, Number(value) || 0)),
                });
              }}
            />
            <p className="sidebar-help">Enter a payment to show the remaining balance on the invoice.</p>
          </>
        )}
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
        <label>{documentLabel} Number</label>
        <input
          type="text"
          className="sidebar-input"
          value={invoiceData.invoiceNumber}
          onChange={(e) => handleChange('invoiceNumber', e.target.value)}
          placeholder="INV-001"
        />
      </div>

      <div className="sidebar-section">
        <label>{documentLabel} Date</label>
        <input
          type="date"
          className="sidebar-input"
          value={invoiceData.invoiceDate}
          onChange={(e) => handleChange('invoiceDate', e.target.value)}
        />
      </div>

      <div className="sidebar-section">
        <label>{isQuotation ? 'Valid Until' : 'Due Date'}</label>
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
            { key: 'invoiceMeta', label: `${documentLabel} Details` },
            { key: 'invoiceNumber', label: `↳ ${documentLabel} Number` },
            { key: 'dueDate', label: isQuotation ? '↳ Valid Until' : '↳ Due Date' },
            { key: 'billFor', label: 'Bill For' },
            { key: 'billTo', label: 'Bill To' },
            { key: 'shipTo', label: 'Ship To' },
            { key: 'table', label: 'Items Table' },
            { key: 'notes', label: 'Notes' },
            { key: 'paymentInfo', label: 'Payment Information' },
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
