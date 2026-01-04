import { Printer, Download, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

export default function Toolbar({ zoom, setZoom }) {
  const handlePrint = () => {
    window.print();
  };

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 0.1, 1.5));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 0.1, 0.5));
  };

  const handleResetZoom = () => {
    setZoom(0.75);
  };

  return (
    <div className="preview-toolbar">
      <div className="preview-toolbar-left">
        <div className="zoom-control">
          <button className="btn btn-icon btn-ghost" onClick={handleZoomOut} title="Zoom Out">
            <ZoomOut size={16} />
          </button>
          <span>{Math.round(zoom * 100)}%</span>
          <button className="btn btn-icon btn-ghost" onClick={handleZoomIn} title="Zoom In">
            <ZoomIn size={16} />
          </button>
          <button className="btn btn-icon btn-ghost" onClick={handleResetZoom} title="Reset Zoom">
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
      
      <div className="preview-toolbar-right">
        <button className="btn btn-ghost" onClick={handlePrint}>
          <Printer size={16} />
          Print
        </button>
        <button className="btn btn-primary" onClick={handlePrint}>
          <Download size={16} />
          Export PDF
        </button>
      </div>
    </div>
  );
}
