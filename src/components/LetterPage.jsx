export default function LetterPage({ children, zoom }) {
  return (
    <div className="preview-canvas">
      <div 
        className="letter-page"
        style={{ transform: `scale(${zoom})` }}
      >
        {children}
      </div>
    </div>
  );
}
