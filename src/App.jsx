import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Toolbar from './components/Toolbar';
import LetterPage from './components/LetterPage';
import SortableSections from './components/SortableSections';
import InvoiceTable from './components/InvoiceTable';
import InvoiceFooter from './components/InvoiceFooter';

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

function App() {
  const [zoom, setZoom] = useState(0.75);
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [showTax, setShowTax] = useState(true);
  const [taxRate, setTaxRate] = useState(10);
  
  // Visibility toggles for components
  const [visibleSections, setVisibleSections] = useState({
    header: true,
    invoiceMeta: true,
    invoiceNumber: true,
    dueDate: true,
    billFor: false,
    billTo: true,
    shipTo: true,
    table: true,
    notes: true,
    terms: true,
  });

  // Section order for header/billing sections (not footer)
  const [sectionOrder, setSectionOrder] = useState([
    'header',
    'invoiceMeta',
    'billFor',
    'billTo', 
    'shipTo',
  ]);
  
  // All invoice data in one state
  const [invoiceData, setInvoiceData] = useState({
    companyName: 'Acme Corporation',
    companyAddress: '123 Business Avenue, Suite 100\nNew York, NY 10001\ncontact@acme.com',
    invoiceNumber: 'INV-2026-001',
    invoiceDate: '2026-01-04',
    dueDate: '2026-02-03',
    billFor: 'Project Name',
    billTo: 'John Smith\nSmith Enterprises\n456 Client Street\nLos Angeles, CA 90001',
    shipTo: 'Same as billing address',
    notes: 'Thank you for your business! We appreciate your prompt payment.',
    terms: 'Payment is due within 30 days. Late payments may incur a 1.5% monthly interest charge.',
  });

  const [items, setItems] = useState([
    { id: 'item-1', description: 'Website Design & Development', quantity: '1', price: '2500.00' },
    { id: 'item-2', description: 'Logo Design Package', quantity: '1', price: '800.00' },
    { id: 'item-3', description: 'SEO Optimization (Monthly)', quantity: '3', price: '150.00' },
    { id: 'item-4', description: 'Content Writing (per article)', quantity: '5', price: '75.00' },
  ]);

  const toggleSection = (section) => {
    setVisibleSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="app-container">
      <Sidebar 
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
        <Toolbar zoom={zoom} setZoom={setZoom} />
        
        <LetterPage zoom={zoom}>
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
