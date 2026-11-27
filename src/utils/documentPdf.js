export async function createDocumentPdf(source) {
  if (!source) throw new Error('The invoice page is not available.');
  await document.fonts.ready;
  await Promise.all([...source.querySelectorAll('img')].map(image => image.decode()));

  const clone = source.cloneNode(true);
  clone.classList.add('document-output');
  clone.style.transform = 'none';
  clone.querySelectorAll('.drag-handle, .section-drag-handle, .delete-btn, .add-row-btn, .remove-section-btn').forEach(element => element.remove());
  // Use text instead of form controls so values and wrapping match the preview.
  const originalInputs = source.querySelectorAll('.cell-input');
  clone.querySelectorAll('.cell-input').forEach((input, index) => {
    if (input.classList.contains('item-description')) {
      input.remove();
      return;
    }
    const text = document.createElement('div');
    text.className = input.className;
    text.textContent = originalInputs[index].value;
    input.replaceWith(text);
  });
  clone.querySelectorAll('[contenteditable]').forEach(element => element.removeAttribute('contenteditable'));

  const { default: html2pdf } = await import('html2pdf.js');
  const pdf = await html2pdf().set({
    margin: [0.25, 0.5, 2 / 3, 0.5],
    image: { type: 'png' },
    html2canvas: { scale: 3, backgroundColor: '#ffffff', scrollX: 0, scrollY: 0, windowWidth: 1200 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait', compress: true },
    pagebreak: { mode: ['css'], avoid: ['tr', '.invoice-letterhead', '.invoice-meta-box', '.billing-box', '.totals-box', '.invoice-footer-fixed'] },
    enableLinks: false,
  }).from(clone).toPdf().get('pdf');
  pdf.setProperties({ title: 'OTM Document', author: 'OnTheMark Tech', subject: '' });
  return pdf;
}
