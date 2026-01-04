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
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Plus, X } from 'lucide-react';
import SortableRow from './SortableRow';

export default function InvoiceTable({ items, setItems, currency, showTax, taxRate, onRemove }) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    if (active.id !== over?.id) {
      setItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over?.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleUpdate = (id, updatedItem) => {
    setItems(items.map((item) => (item.id === id ? updatedItem : item)));
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const addRow = () => {
    const newItem = {
      id: `item-${Date.now()}`,
      description: '',
      quantity: '1',
      price: '0.00',
    };
    setItems([...items, newItem]);
  };

  const subtotal = items.reduce((sum, item) => {
    return sum + (parseFloat(item.quantity) || 0) * (parseFloat(item.price) || 0);
  }, 0);

  const taxPercent = taxRate / 100;
  const tax = showTax ? subtotal * taxPercent : 0;
  const total = subtotal + tax;

  const formatCurrency = (amount) => {
    return `${currency.symbol}${amount.toFixed(2)}`;
  };

  return (
    <div className="removable-section">
      <button 
        className="remove-section-btn" 
        onClick={onRemove}
        title="Hide this section"
      >
        <X size={14} />
      </button>
      
      <div className="invoice-table-container">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <table className="invoice-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}></th>
                <th>Description</th>
                <th className="align-center" style={{ width: '100px' }}>Qty</th>
                <th className="align-right" style={{ width: '120px' }}>Unit Price</th>
                <th className="align-right" style={{ width: '120px' }}>Amount</th>
                <th style={{ width: '40px' }}></th>
              </tr>
            </thead>
            <tbody>
              <SortableContext
                items={items.map((item) => item.id)}
                strategy={verticalListSortingStrategy}
              >
                {items.map((item) => (
                  <SortableRow
                    key={item.id}
                    id={item.id}
                    item={item}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                    currency={currency}
                  />
                ))}
              </SortableContext>
            </tbody>
          </table>
        </DndContext>
        
        <button className="add-row-btn" onClick={addRow}>
          <Plus size={16} />
          Add Line Item
        </button>
      </div>

      <div className="invoice-totals">
        <div className="totals-box">
          <div className="totals-row">
            <span>Subtotal</span>
            <span className="font-mono">{formatCurrency(subtotal)}</span>
          </div>
          {showTax && (
            <div className="totals-row">
              <span>Tax ({taxRate}%)</span>
              <span className="font-mono">{formatCurrency(tax)}</span>
            </div>
          )}
          <div className="totals-row total">
            <span>Total</span>
            <span className="font-mono">{formatCurrency(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
