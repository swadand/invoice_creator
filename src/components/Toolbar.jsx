import { useRef, useState } from 'react';
import { createDocumentPdf } from '../utils/documentPdf';
import { Printer, Download, ZoomIn, ZoomOut, RotateCcw, Save, FolderOpen, RefreshCw } from 'lucide-react';

export default function Toolbar({ zoom, setZoom, onSave, onLoad, onReset }) {
  const fileInputRef = useRef(null);
  const [outputBusy, setOutputBusy] = useState(false);
  const [outputError, setOutputError] = useState('');

  const handleOutput = async (action) => {
    document.activeElement?.blur();
    setOutputBusy(true);
    setOutputError('');
    try {
      const page = document.querySelector('.letter-page');
      const pdf = await createDocumentPdf(page);
      const type = page.querySelector('.invoice-title')?.textContent.toLowerCase() || 'invoice';
      const number = page.querySelector('.invoice-number .editable')?.textContent || 'document';
      const filename = `${type}_${number}`.replace(/[^\p{L}\p{N}_. -]/gu, '_') + '.pdf';
      if (action === 'download') {
        pdf.save(filename);
      } else {
        const { default: printJS } = await import('print-js');
        // Print the generated PDF itself, avoiding browser webpage headers/footers.
        printJS({
          printable: pdf.output('datauristring').split(',')[1],
          type: 'pdf',
          base64: true,
          onError: () => setOutputError('Printing failed. Export the PDF and print it from your PDF viewer.'),
        });
      }
    } catch (error) {
      console.error('Document output failed:', error);
      setOutputError('Unable to prepare the PDF. Please try again.');
    } finally {
      setOutputBusy(false);
    }
  };

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 0.1, 1.5));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 0.1, 0.5));
  };

  const handleResetZoom = () => {
    setZoom(0.85);
  };

  const handleLoadClick = () => {
    fileInputRef.current?.click();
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

        <div className="toolbar-divider" />

        {/* Save/Load Controls */}
        <div className="file-controls">
          <button className="btn btn-ghost" onClick={onSave} title="Save to file">
            <Save size={16} />
            Save
          </button>
          <button className="btn btn-ghost" onClick={handleLoadClick} title="Load from file">
            <FolderOpen size={16} />
            Load
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".dat,.json"
            onChange={onLoad}
            style={{ display: 'none' }}
          />
          <button className="btn btn-ghost" onClick={onReset} title="Reset to defaults">
            <RefreshCw size={16} />
          </button>
        </div>
      </div>
      
      <div className="preview-toolbar-right">
        {outputError && <span className="output-error" role="alert">{outputError}</span>}
        {outputBusy && <span role="status">Preparing PDF…</span>}
        <button className="btn btn-ghost" disabled={outputBusy} onClick={() => handleOutput('print')}>
          <Printer size={16} />
          Print
        </button>
        <button className="btn btn-primary" disabled={outputBusy} onClick={() => handleOutput('download')}>
          <Download size={16} />
          Export PDF
        </button>
      </div>
    </div>
  );
}
