import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const exportToPdf = async (elementRef: HTMLElement, filename: string): Promise<void> => {
  const canvas = await html2canvas(elementRef, { 
    scale: 2,
    useCORS: true,
    logging: false,
  });
  
  const imgData = canvas.toDataURL('image/png');
  
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;
  
  const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
  const scaledWidth = imgWidth * ratio;
  const scaledHeight = imgHeight * ratio;
  
  // Center the image on the page
  const x = (pdfWidth - scaledWidth) / 2;
  const y = 10; // Small top margin
  
  pdf.addImage(imgData, 'PNG', x, y, scaledWidth, scaledHeight);
  pdf.save(`${filename}.pdf`);
};

/**
 * Export multiple sections to a multi-page PDF with proper pagination.
 * Each section is rendered individually and placed on pages without splitting.
 */
export const exportMultiSectionPdf = async (
  sections: HTMLElement[],
  filename: string,
  headerElement?: HTMLElement | null
): Promise<void> => {
  const A4_WIDTH_MM = 210;
  const A4_HEIGHT_MM = 297;
  const MARGIN_MM = 10;
  const CONTENT_WIDTH_MM = A4_WIDTH_MM - (MARGIN_MM * 2);
  const MAX_CONTENT_HEIGHT_MM = A4_HEIGHT_MM - (MARGIN_MM * 2);
  const SECTION_GAP_MM = 5;

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  let currentY = MARGIN_MM;
  let isFirstPage = true;

  // Render header on first page if provided
  if (headerElement) {
    const headerCanvas = await html2canvas(headerElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    const headerWidthPx = headerCanvas.width;
    const headerHeightPx = headerCanvas.height;
    const headerScaleFactor = CONTENT_WIDTH_MM / headerWidthPx;
    const headerHeightMM = headerHeightPx * headerScaleFactor;

    const headerImgData = headerCanvas.toDataURL('image/png');
    pdf.addImage(headerImgData, 'PNG', MARGIN_MM, currentY, CONTENT_WIDTH_MM, headerHeightMM);
    currentY += headerHeightMM + SECTION_GAP_MM;
  }

  for (const section of sections) {
    // Render the section to a canvas
    const canvas = await html2canvas(section, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    const widthPx = canvas.width;
    const heightPx = canvas.height;

    // Calculate the scaled height in mm to fit within CONTENT_WIDTH_MM
    const scaleFactor = CONTENT_WIDTH_MM / widthPx;
    const heightMM = heightPx * scaleFactor;

    // Check if the section fits on the current page
    const remainingSpace = A4_HEIGHT_MM - MARGIN_MM - currentY;
    
    if (heightMM > remainingSpace && !isFirstPage) {
      pdf.addPage();
      currentY = MARGIN_MM;
    }

    // If section is taller than a page, we need to split it
    if (heightMM > MAX_CONTENT_HEIGHT_MM) {
      // For very tall sections, split across multiple pages
      const pagesNeeded = Math.ceil(heightMM / MAX_CONTENT_HEIGHT_MM);
      const sliceHeightPx = Math.floor(heightPx / pagesNeeded);
      
      for (let i = 0; i < pagesNeeded; i++) {
        if (i > 0 || currentY > MARGIN_MM + 10) {
          pdf.addPage();
          currentY = MARGIN_MM;
        }

        // Create a slice of the canvas
        const sliceCanvas = document.createElement('canvas');
        sliceCanvas.width = widthPx;
        sliceCanvas.height = sliceHeightPx;
        const sliceCtx = sliceCanvas.getContext('2d');
        
        if (sliceCtx) {
          sliceCtx.drawImage(
            canvas,
            0, i * sliceHeightPx, // source x, y
            widthPx, sliceHeightPx, // source width, height
            0, 0, // dest x, y
            widthPx, sliceHeightPx // dest width, height
          );

          const sliceImgData = sliceCanvas.toDataURL('image/png');
          const sliceHeightMM = sliceHeightPx * scaleFactor;
          
          pdf.addImage(sliceImgData, 'PNG', MARGIN_MM, currentY, CONTENT_WIDTH_MM, sliceHeightMM);
          currentY += sliceHeightMM;
        }
      }
    } else {
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', MARGIN_MM, currentY, CONTENT_WIDTH_MM, heightMM);
      currentY += heightMM + SECTION_GAP_MM;
    }

    isFirstPage = false;
  }

  pdf.save(`${filename}.pdf`);
};
