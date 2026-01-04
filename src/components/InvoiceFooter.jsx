import { X } from 'lucide-react';

export default function InvoiceFooter({ data, onUpdate, visibleSections, onRemoveSection }) {
  const handleChange = (field, value) => {
    onUpdate({ ...data, [field]: value });
  };

  // If both sections are hidden, don't render
  if (!visibleSections.notes && !visibleSections.terms) {
    return null;
  }

  return (
    <div className="invoice-footer-fixed">
      {visibleSections.notes && (
        <div className="footer-section-box removable-section">
          <button 
            className="remove-section-btn" 
            onClick={() => onRemoveSection('notes')}
            title="Hide this section"
          >
            <X size={14} />
          </button>
          <h4>Notes</h4>
          <p
            className="editable"
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => handleChange('notes', e.target.textContent)}
            data-placeholder="Add any notes or special instructions..."
          >
            {data.notes}
          </p>
        </div>
      )}
      {visibleSections.terms && (
        <div className="footer-section-box removable-section">
          <button 
            className="remove-section-btn" 
            onClick={() => onRemoveSection('terms')}
            title="Hide this section"
          >
            <X size={14} />
          </button>
          <h4>Terms & Conditions</h4>
          <p
            className="editable"
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => handleChange('terms', e.target.textContent)}
            data-placeholder="Payment is due within 30 days..."
          >
            {data.terms}
          </p>
        </div>
      )}
    </div>
  );
}
