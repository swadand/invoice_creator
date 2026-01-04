import { X, GripVertical } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Sortable Section Wrapper Component
function SortableSection({ id, children }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.8 : 1,
    zIndex: isDragging ? 100 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="sortable-section">
      <div className="section-drag-handle" {...attributes} {...listeners}>
        <GripVertical size={14} />
      </div>
      {children}
    </div>
  );
}

export default function InvoiceHeader({ 
  data, 
  onUpdate, 
  visibleSections, 
  onRemoveSection,
  sectionOrder,
  setSectionOrder 
}) {
  const handleChange = (field, value) => {
    onUpdate({ ...data, [field]: value });
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    if (active.id !== over?.id) {
      setSectionOrder((items) => {
        const oldIndex = items.indexOf(active.id);
        const newIndex = items.indexOf(over?.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  // Section definitions
  const sectionComponents = {
    invoiceMeta: visibleSections.invoiceMeta && (
      <div className="invoice-meta-section removable-section">
        <button 
          className="remove-section-btn" 
          onClick={() => onRemoveSection('invoiceMeta')}
          title="Hide this section"
        >
          <X size={14} />
        </button>
        <div className="invoice-title">INVOICE</div>
        {visibleSections.invoiceNumber && (
          <div className="invoice-number">
            # <span
              className="editable"
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => handleChange('invoiceNumber', e.target.textContent)}
            >
              {data.invoiceNumber}
            </span>
          </div>
        )}
        <div className="invoice-date">
          Date: <span
            className="editable"
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => handleChange('invoiceDate', e.target.textContent)}
          >
            {data.invoiceDate}
          </span>
        </div>
        {visibleSections.dueDate && (
          <div className="invoice-date">
            Due: <span
              className="editable"
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => handleChange('dueDate', e.target.textContent)}
            >
              {data.dueDate}
            </span>
          </div>
        )}
      </div>
    ),
    billFor: visibleSections.billFor && (
      <div className="billing-box removable-section">
        <button 
          className="remove-section-btn" 
          onClick={() => onRemoveSection('billFor')}
          title="Hide this section"
        >
          <X size={14} />
        </button>
        <h3>Bill For</h3>
        <p
          className="editable"
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => handleChange('billFor', e.target.textContent)}
          data-placeholder="Project Name"
        >
          {data.billFor}
        </p>
      </div>
    ),
    billTo: visibleSections.billTo && (
      <div className="billing-box removable-section">
        <button 
          className="remove-section-btn" 
          onClick={() => onRemoveSection('billTo')}
          title="Hide this section"
        >
          <X size={14} />
        </button>
        <h3>Bill To</h3>
        <p
          className="editable"
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => handleChange('billTo', e.target.textContent)}
          data-placeholder="Client Name&#10;Client Address&#10;City, State ZIP"
        >
          {data.billTo}
        </p>
      </div>
    ),
    shipTo: visibleSections.shipTo && (
      <div className="billing-box removable-section">
        <button 
          className="remove-section-btn" 
          onClick={() => onRemoveSection('shipTo')}
          title="Hide this section"
        >
          <X size={14} />
        </button>
        <h3>Ship To</h3>
        <p
          className="editable"
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => handleChange('shipTo', e.target.textContent)}
          data-placeholder="Shipping Address&#10;(if different from billing)"
        >
          {data.shipTo}
        </p>
      </div>
    ),
  };

  // Get visible sections in order
  const visibleOrderedSections = sectionOrder.filter(id => sectionComponents[id]);

  return (
    <>
      {/* Company Header - Fixed position */}
      {visibleSections.header && (
        <div className="company-header-section removable-section">
          <button 
            className="remove-section-btn" 
            onClick={() => onRemoveSection('header')}
            title="Hide this section"
          >
            <X size={14} />
          </button>
          <div className="company-logo" title="Click to change logo">
            {data.companyName?.charAt(0) || 'C'}
          </div>
          <div
            className="company-name editable"
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => handleChange('companyName', e.target.textContent)}
            data-placeholder="Company Name"
          >
            {data.companyName}
          </div>
          <div
            className="company-details editable"
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => handleChange('companyAddress', e.target.textContent)}
            data-placeholder="123 Business Street, City, State 12345"
          >
            {data.companyAddress}
          </div>
        </div>
      )}

      {/* Sortable Sections */}
      {visibleOrderedSections.length > 0 && (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <div className="sortable-sections-container">
            <SortableContext
              items={visibleOrderedSections}
              strategy={rectSortingStrategy}
            >
              {visibleOrderedSections.map((sectionId) => (
                <SortableSection key={sectionId} id={sectionId}>
                  {sectionComponents[sectionId]}
                </SortableSection>
              ))}
            </SortableContext>
          </div>
        </DndContext>
      )}
    </>
  );
}
