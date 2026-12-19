import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Toolbar from './components/Toolbar';
import LetterPage from './components/LetterPage';
import SortableSections from './components/SortableSections';
import InvoiceTable from './components/InvoiceTable';
import InvoiceFooter from './components/InvoiceFooter';
import lystoLogo from './assets/lysto-logo.png';

// Currency options
const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
];

const DEFAULT_CURRENCY = CURRENCIES.find(currency => currency.code === 'INR');

function formatLocalDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

// Default values
const DEFAULT_VISIBLE_SECTIONS = {
  header: true,
  invoiceMeta: true,
  invoiceNumber: true,
  dueDate: true,
  billFor: false,
  billTo: true,
  shipTo: true,
  table: true,
  notes: true,
  terms: false,
  paymentInfo: true,
};

const DEFAULT_SECTION_ORDER = ['header', 'invoiceMeta', 'billFor', 'billTo', 'shipTo'];

const DEFAULT_PAYMENT_DETAILS = {
  paymentAccountName: 'Lysto LLP',
  paymentAccountNumber: '502000000114540',
  paymentIfsc: 'BACB0000018',
  paymentBankName: 'Bassein Catholic Co-operative Bank',
};

const PREVIOUS_PAYMENT_DEFAULTS = {
  paymentBankName: 'Yes Bank',
  paymentAccountName: 'Salman Ashfaq Bhiwandiwala',
  paymentAccountNumber: '022452000005896',
  paymentIfsc: 'YESB0000224',
};

const DEFAULT_INVOICE_DATA = {
  documentType: 'invoice',
  showBalance: false,
  amountPaid: '',
  ...DEFAULT_PAYMENT_DETAILS,
  companyName: 'Lysto',
  companyAddress: '',
  invoiceNumber: 'INV-2026-001',
  billFor: 'Project Name',
  billTo: 'John Smith\nSmith Enterprises\n456 Client Street\nLos Angeles, CA 90001',
  shipTo: 'Same as billing address',
  notes: 'Thank you for your business! We appreciate your prompt payment.',
  terms: 'Payment is due within 30 days. Late payments may incur a 1.5% monthly interest charge.',
};

function createDefaultInvoiceData() {
  const today = new Date();
  const dueDate = new Date(today);
  dueDate.setDate(dueDate.getDate() + 30);
  return {
    ...DEFAULT_INVOICE_DATA,
    invoiceDate: formatLocalDate(today),
    dueDate: formatLocalDate(dueDate),
  };
}

function restoreInvoiceData(savedInvoice) {
  const invoice = { ...createDefaultInvoiceData(), ...savedInvoice };
  const usesPreviousDefaults = Object.entries(PREVIOUS_PAYMENT_DEFAULTS)
    .every(([field, value]) => invoice[field] === value);
  return usesPreviousDefaults ? { ...invoice, ...DEFAULT_PAYMENT_DETAILS } : invoice;
}

const DEFAULT_ITEMS = [
  { id: 'item-1', description: 'Website Design & Development', quantity: '1', price: '2500.00' },
  { id: 'item-2', description: 'Logo Design Package', quantity: '1', price: '800.00' },
  { id: 'item-3', description: 'SEO Optimization (Monthly)', quantity: '3', price: '150.00' },
  { id: 'item-4', description: 'Content Writing (per article)', quantity: '5', price: '75.00' },
];

const STORAGE_KEY = 'invoice_creator_data';

// Load data from localStorage
function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load from localStorage:', e);
  }
  return null;
}

// Save data to localStorage
function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

function App({ onLogout }) {
  // Load initial state from localStorage or use defaults
  const [savedData] = useState(loadFromStorage);
  
  const [zoom, setZoom] = useState(0.85);
  const [currency, setCurrency] = useState(() => {
    if (savedData?.currency) {
      return CURRENCIES.find(c => c.code === savedData.currency) || DEFAULT_CURRENCY;
    }
    return DEFAULT_CURRENCY;
  });
  const [showTax, setShowTax] = useState(savedData?.showTax ?? false);
  const [taxRate, setTaxRate] = useState(savedData?.taxRate ?? 10);
  
  const [visibleSections, setVisibleSections] = useState(
    { ...DEFAULT_VISIBLE_SECTIONS, ...savedData?.visibleSections }
  );

  const [sectionOrder, setSectionOrder] = useState(
    savedData?.sectionOrder || DEFAULT_SECTION_ORDER
  );
  
  const [invoiceData, setInvoiceData] = useState(
    () => restoreInvoiceData(savedData?.invoiceData)
  );

  const [items, setItems] = useState(
    savedData?.items || DEFAULT_ITEMS
  );

  // Auto-save to localStorage whenever state changes
  useEffect(() => {
    const dataToSave = {
      currency: currency.code,
      showTax,
      taxRate,
      visibleSections,
      sectionOrder,
      invoiceData,
      items,
    };
    saveToStorage(dataToSave);
  }, [currency, showTax, taxRate, visibleSections, sectionOrder, invoiceData, items]);

  const toggleSection = (section) => {
    setVisibleSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Export to .dat file
  const handleSaveToFile = () => {
    const dataToSave = {
      version: '1.0',
      timestamp: new Date().toISOString(),
      currency: currency.code,
      showTax,
      taxRate,
      visibleSections,
      sectionOrder,
      invoiceData,
      items,
    };
    
    const blob = new Blob([JSON.stringify(dataToSave, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${invoiceData.documentType === 'quotation' ? 'quotation' : 'invoice'}_${invoiceData.invoiceNumber || 'data'}.dat`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Import from .dat file
  const handleLoadFromFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        // Load data into state
        if (data.currency) {
          const foundCurrency = CURRENCIES.find(c => c.code === data.currency);
          if (foundCurrency) setCurrency(foundCurrency);
        }
        if (data.showTax !== undefined) setShowTax(data.showTax);
        if (data.taxRate !== undefined) setTaxRate(data.taxRate);
        if (data.visibleSections) setVisibleSections({ ...DEFAULT_VISIBLE_SECTIONS, ...data.visibleSections });
        if (data.sectionOrder) setSectionOrder(data.sectionOrder);
        if (data.invoiceData) setInvoiceData(restoreInvoiceData(data.invoiceData));
        if (data.items) setItems(data.items);
        
        alert('Document loaded successfully!');
      } catch (err) {
        alert('Failed to load file. Please ensure it is a valid invoice data file.');
        console.error('Load error:', err);
      }
    };
    reader.readAsText(file);
    
    // Reset input so same file can be loaded again
    event.target.value = '';
  };

  // Reset to defaults
  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data to defaults?')) {
      setCurrency(DEFAULT_CURRENCY);
      setShowTax(false);
      setTaxRate(10);
      setVisibleSections(DEFAULT_VISIBLE_SECTIONS);
      setSectionOrder(DEFAULT_SECTION_ORDER);
      setInvoiceData(createDefaultInvoiceData());
      setItems(DEFAULT_ITEMS);
    }
  };

  return (
    <div className="app-container">
      <Sidebar 
        onLogout={onLogout}
        invoiceData={invoiceData} 
        onDataUpdate={setInvoiceData}
        currency={currency}
        setCurrency={setCurrency}
        currencies={CURRENCIES}
        visibleSections={visibleSections}
        toggleSection={toggleSection}
        showTax={showTax}
        setShowTax={setShowTax}
        taxRate={taxRate}
        setTaxRate={setTaxRate}
      />
      
      <main className="preview-area">
        <Toolbar 
          zoom={zoom} 
          setZoom={setZoom}
          onSave={handleSaveToFile}
          onLoad={handleLoadFromFile}
          onReset={handleReset}
        />
        
        <LetterPage zoom={zoom}>
          {visibleSections.header && (
            <header className="invoice-letterhead">
              <div className="letterhead-logo">
                <img src={lystoLogo} alt="Lysto" />
              </div>
              <div className="letterhead-contact">
                <strong>Lysto LLP</strong>
                <a href="tel:+918369877560">83698 77560</a>
                <a href="mailto:info@lysto.in">info@lysto.in</a>
              </div>
            </header>
          )}
          {/* Header & Billing Sections - Sortable */}
          <SortableSections 
            data={invoiceData} 
            onUpdate={setInvoiceData}
            visibleSections={visibleSections}
            onRemoveSection={toggleSection}
            sectionOrder={sectionOrder}
            setSectionOrder={setSectionOrder}
          />
          
          {/* Items Table */}
          {visibleSections.table && (
            <InvoiceTable 
              items={items} 
              setItems={setItems} 
              currency={currency}
              showTax={showTax}
              taxRate={taxRate}
              documentType={invoiceData.documentType}
              showBalance={invoiceData.showBalance}
              amountPaid={invoiceData.amountPaid}
              onRemove={() => toggleSection('table')}
            />
          )}
          
          {/* Footer - Fixed at bottom with 50-50 layout */}
          <InvoiceFooter 
            data={invoiceData} 
            onUpdate={setInvoiceData}
            visibleSections={visibleSections}
            onRemoveSection={toggleSection}
          />
        </LetterPage>
      </main>
    </div>
  );
}

export default App;
