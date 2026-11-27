import { useLayoutEffect, useRef } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react';

export default function SortableRow({ id, item, onUpdate, onDelete, currency }) {
  const descriptionRef = useRef(null);

  useLayoutEffect(() => {
    const textarea = descriptionRef.current;
    const resize = () => {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    };
    resize();
    let previousWidth = textarea.clientWidth;
    const observer = new ResizeObserver(() => {
      if (textarea.clientWidth !== previousWidth) {
        previousWidth = textarea.clientWidth;
        resize();
      }
    });
    observer.observe(textarea);
    return () => observer.disconnect();
  }, [item.description]);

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
  };

  const handleChange = (field, value) => {
    onUpdate(id, { ...item, [field]: value });
  };

  const amount = (parseFloat(item.quantity) || 0) * (parseFloat(item.price) || 0);

  return (
    <tr
      ref={setNodeRef}
      style={style}
      className={`sortable-row ${isDragging ? 'dragging' : ''}`}
    >
      <td style={{ width: '40px' }}>
        <span className="drag-handle" {...attributes} {...listeners}>
          <GripVertical size={16} />
        </span>
      </td>
      <td>
        <textarea
          ref={descriptionRef}
          className="cell-input item-description"
          rows={1}
          cols={1}
          aria-label="Item description"
          value={item.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Item description"
        />
        <div className="item-description-print">{item.description}</div>
      </td>
      <td className="align-center">
        <input
          type="number"
          className="cell-input text-center"
          value={item.quantity}
          onChange={(e) => handleChange('quantity', e.target.value)}
          placeholder="0"
          min="0"
          style={{ textAlign: 'center' }}
        />
      </td>
      <td className="align-right">
        <input
          type="number"
          className="cell-input text-right"
          value={item.price}
          onChange={(e) => handleChange('price', e.target.value)}
          placeholder="0.00"
          min="0"
          step="0.01"
          style={{ textAlign: 'right' }}
        />
      </td>
      <td className="align-right font-mono">
        {currency.symbol}{amount.toFixed(2)}
      </td>
      <td style={{ width: '40px' }}>
        <button className="delete-btn" onClick={() => onDelete(id)} title="Delete row">
          <Trash2 size={16} />
        </button>
      </td>
    </tr>
  );
}
