import { PDFDocument } from 'pdf-lib';
import fs from 'fs';

async function createPdf() {
  console.log('Creating PDF...');
  const pdfDoc = await PDFDocument.create();
  
  const pages = ['page1.png', 'page2.png', 'page3.png', 'page4.png'];
  for (const page of pages) {
    const imgBytes = fs.readFileSync(`public/previews/${page}`);
    const img = await pdfDoc.embedPng(imgBytes);
    const { width, height } = img.scale(1);
    const pdfPage = pdfDoc.addPage([width, height]);
    pdfPage.drawImage(img, { x: 0, y: 0, width, height });
    console.log(`Added ${page}`);
  }
  
  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync('public/Flowguard_Brochure.pdf', pdfBytes);
  console.log('Successfully saved to public/Flowguard_Brochure.pdf');
}

createPdf().catch(console.error);
