import { jsPDF } from 'jspdf';

// Format date for PDF
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString();
};

export const generatePDF = async (user) => {
  try {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    const lineHeight = 7;
    let yPos = 20;

    // Set metadata
    doc.setProperties({
      title: `Incident Report - ${user.id}`,
      author: 'Security System',
    });

    // Title
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('INCIDENT REPORT DETAILS', pageWidth / 2, yPos, { align: 'center' });
    yPos += 12;

    // Property Info (Left) & Status/Media (Right)
    const column1X = margin;
    const column2X = pageWidth / 2 + 5;

    const drawField = (label, value, x, y) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(`${label}:`, x, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.text(value || 'N/A', x + 35, y);
    };

    // Left Column
    const leftFields = [
      ['Property Name', user.property_name],
      ['Category', user.category],
      ['Sub-Category', user.sub_category],
      ['Date of Incident', formatDate(user.incident_date)],
      ['Time of Incident', user.incident_time],
      ['Incident Location', user.incident_location],
      ['Reported By', user.incident_reported_by],
    ];

    let leftY = yPos;
    leftFields.forEach(([label, value]) => {
      drawField(label, value, column1X, leftY);
      leftY += lineHeight;
    });

    // Right Column
    const rightFields = [
      ['Status', user.status],
      ...(user.cctv_link ? [['CCTV Link', user.cctv_link]] : []),
      ...(user.cctv_time ? [['CCTV Time', user.cctv_time]] : []),
    ];

    let rightY = yPos;
    rightFields.forEach(([label, value]) => {
      drawField(label, value, column2X, rightY);
      rightY += lineHeight;
    });

    yPos = Math.max(leftY, rightY) + 10;

    // Incident Details
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('Incident Details:', margin, yPos);
    yPos += lineHeight;

    doc.setFont('helvetica', 'normal');
    const descLines = doc.splitTextToSize(user.description || 'No description provided', pageWidth - margin * 2);
    doc.text(descLines, margin, yPos);
    yPos += descLines.length * lineHeight + 5;

    // Persons Involved
    if (user.persons_involved) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text('Persons Involved:', margin, yPos);
      yPos += lineHeight;

      doc.setFont('helvetica', 'normal');
      const personLines = doc.splitTextToSize(user.persons_involved, pageWidth - margin * 2);
      doc.text(personLines, margin, yPos);
      yPos += personLines.length * lineHeight + 5;
    }

    // Screenshots
    if ((user.screenshots && user.screenshots.length) || user.screenshot) {
      const screenshots = user.screenshots || [user.screenshot];
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text('Screenshots:', margin, yPos);
      yPos += lineHeight;

      const imageSize = 50;
      const gap = 10;
      const imagesPerRow = 3;

      for (let i = 0; i < screenshots.length && i < 6; i++) {
        const imageUrl = `https://demo2.enhancor.com/public/storage/${screenshots[i]}`;
        try {
          const blob = await fetch(imageUrl).then(res => res.blob());
          const imgData = await new Promise(resolve => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.readAsDataURL(blob);
          });

          const col = i % imagesPerRow;
          const row = Math.floor(i / imagesPerRow);
          const x = margin + col * (imageSize + gap);
          const y = yPos + row * (imageSize + gap + 5);

          // Add new page if needed
          if (y + imageSize > pageHeight - 20) {
            doc.addPage();
            yPos = 20;
          }

          doc.addImage(imgData, 'JPEG', x, y, imageSize, imageSize);
          doc.setFontSize(9);
          doc.text(`Screenshot ${i + 1}`, x, y + imageSize + 4);
        } catch (err) {
          console.warn(`Failed to load image ${i + 1}:`, err);
        }
      }

      yPos += Math.ceil(screenshots.length / imagesPerRow) * (imageSize + gap + 5);
    }

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Report generated on ${new Date().toLocaleString()}`, pageWidth / 2, pageHeight - 10, { align: 'center' });

    // Save
    doc.save(`Incident_Report_${user.id}.pdf`);
  } catch (error) {
    console.error('Failed to generate PDF:', error);
    alert('PDF generation failed.');
  }
};
