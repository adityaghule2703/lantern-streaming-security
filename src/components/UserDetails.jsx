// // import React, { useState } from 'react';

// // const UserDetails = ({ 
// //   user, 
// //   onClose, 
// //   onDownloadPDF, 
// //   onDownloadExcel,
// //   isGeneratingPDF,
// //   isGeneratingExcel 
  
// // }) => {
// //   const [expandedImage, setExpandedImage] = useState(null);

// //   const handleShareClick = async () => {
// //     const emails = prompt('Enter email addresses (comma separated):');
// //     if (!emails) return;

// //     const emailList = emails.split(',').map(email => email.trim()).filter(email => email);
    
// //     try {
// //       const token = localStorage.getItem('token');
// //       const response = await fetch(`https://demo2.enhancor.com/public/api/incidents/${user.id}/send`, {
// //         method: 'POST',
// //         headers: {
// //           'Content-Type': 'application/json',
// //           'Authorization': `Bearer ${token}`
// //         },
// //         body: JSON.stringify({
// //           emails: emailList
// //         })
// //       });

// //       if (!response.ok) {
// //         throw new Error('Failed to send emails');
// //       }

// //       const result = await response.json();
// //       alert(result.message || 'Emails sent successfully!');
// //     } catch (error) {
// //       console.error('Error sending emails:', error);
// //       alert('Failed to send emails. Please try again.');
// //     }
// //   };

// //   // Helper function to display array fields
// //   const displayArrayField = (field) => {
// //     if (Array.isArray(field)) {
// //       return field.join(', ');
// //     }
// //     return field || '-';
// //   };

// //   // Helper function to format date
// //   const formatDate = (dateString) => {
// //     if (!dateString) return '-';
// //     const date = new Date(dateString);
// //     return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
// //   };

// //   const renderImages = () => {
// //     const screenshots = user.screenshots || (user.screenshot ? [user.screenshot] : []);
    
// //     if (screenshots.length === 0) {
// //       return <p className="text-gray-500">No images available</p>;
// //     }

// //     return screenshots.map((screenshot, index) => (
// //       <div key={index} className="relative">
// //         <img
// //           src={`https://demo2.enhancor.com/public/storage/${screenshot}`}
// //           alt={`Screenshot ${index + 1}`}
// //           className="h-20 w-full object-cover rounded border border-gray-200 cursor-pointer"
// //           onClick={() => setExpandedImage(`https://demo2.enhancor.com/public/storage/${screenshot}`)}
// //           onError={(e) => {
// //             e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
// //           }}
// //         />
// //       </div>
// //     ));
// //   };

// //   const renderCctvLinks = () => {
// //     if (!user.cctv_link) return null;
    
// //     const links = Array.isArray(user.cctv_link) ? user.cctv_link : [user.cctv_link];
    
// //     return (
// //       <div>
// //         <p className="text-sm font-medium text-gray-700 mb-1">CCTV Footage Links</p>
// //         <div className="space-y-1">
// //           {links.map((link, index) => (
// //             <a 
// //               key={index}
// //               href={link} 
// //               target="_blank" 
// //               rel="noopener noreferrer"
// //               className="text-blue-600 hover:underline block"
// //             >
// //               Link {index + 1}
// //             </a>
// //           ))}
// //         </div>
// //       </div>
// //     );
// //   };

// //   return (
// //     <div className="fixed inset-0 z-50 flex items-center justify-center">
// //       <div className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-sm" onClick={onClose} />
      
// //       {/* Expanded Image Modal */}
// //       {expandedImage && (
// //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75" onClick={() => setExpandedImage(null)}>
// //           <div className="relative max-w-4xl max-h-full p-4">
// //             <button
// //               className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-1 z-10"
// //               onClick={() => setExpandedImage(null)}
// //             >
// //               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
// //               </svg>
// //             </button>
// //             <img
// //               src={expandedImage}
// //               alt="Expanded screenshot"
// //               className="max-w-full max-h-full object-contain"
// //             />
// //           </div>
// //         </div>
// //       )}
      
// //       <div className="relative bg-white rounded-lg shadow-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-200">
// //         <div className="flex justify-between items-center mb-6">
// //           <h3 className="text-2xl font-semibold text-gray-800">Incident Report Details</h3>
// //           <button 
// //             onClick={onClose}
// //             className="text-gray-400 hover:text-gray-600 transition-colors"
// //           >
// //             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
// //             </svg>
// //           </button>
// //         </div>

// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //           <div className="space-y-4">
// //             <h4 className="text-lg font-medium text-gray-700 border-b pb-2">Property Information</h4>
            
// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Property Name</p>
// //               <p className="text-gray-900">{user.property_name || '-'}</p>
// //             </div>

// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Category</p>
// //               <p className="text-gray-900">{user.category || '-'}</p>
// //             </div>

// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Sub-Category</p>
// //               <p className="text-gray-900">{displayArrayField(user.sub_category)}</p>
// //             </div>

// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Tenant's Name</p>
// //               <p className="text-gray-900">{user.tenants_name || '-'}</p>
// //             </div>
  
// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Unit Number</p>
// //               <p className="text-gray-900">{user.unit_no || '-'}</p>
// //             </div>

// //             <div className="grid grid-cols-2 gap-4">
// //               <div>
// //                 <p className="text-sm font-medium text-gray-700 mb-1">Date of Incident</p>
// //                 <p className="text-gray-900">{formatDate(user.incident_date)}</p>
// //               </div>
// //               <div>
// //                 <p className="text-sm font-medium text-gray-700 mb-1">Time of Incident</p>
// //                 <p className="text-gray-900">{user.incident_time || '-'}</p>
// //               </div>
// //             </div>

// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Report Date</p>
// //               <p className="text-gray-900">{formatDate(user.report_date)}</p>
// //             </div>

// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Incident Location</p>
// //               <p className="text-gray-900">{user.incident_location || '-'}</p>
// //             </div>

// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Reported By</p>
// //               <p className="text-gray-900">{user.incident_reported_by || '-'}</p>
// //             </div>
// //           </div>

// //           <div className="space-y-4">
// //             <h4 className="text-lg font-medium text-gray-700 border-b pb-2">Status & Media</h4>
            
// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Status</p>
// //               <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
// //                 ${user.status === 'Completed' ? 'bg-green-100 text-green-800' : 
// //                   user.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
// //                   'bg-blue-100 text-blue-800'}`}>
// //                 {user.status || 'Pending'}
// //               </span>
// //             </div>

// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Severity</p>
// //               <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
// //                 ${user.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
// //                   user.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
// //                   user.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
// //                   'bg-green-100 text-green-800'}`}>
// //                 {user.incident_severity || 'Medium'}
// //               </span>
// //             </div>

// //             {renderCctvLinks()}

// //             {user.cctv_time && (
// //               <div>
// //                 <p className="text-sm font-medium text-gray-700 mb-1">CCTV Time</p>
// //                 <p className="text-gray-900">{user.cctv_time}</p>
// //               </div>
// //             )}

// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Screenshots</p>
// //               <div className="grid grid-cols-3 gap-2 mt-2">
// //                 {renderImages()}
// //               </div>
// //             </div>
// //           </div>

// //           <div className="md:col-span-2 space-y-4">
// //             <h4 className="text-lg font-medium text-gray-700 border-b pb-2">Incident Details</h4>
            
// //             <div>
// //               <p className="text-sm font-medium text-gray-700 mb-1">Description</p>
// //               <p className="text-gray-900 whitespace-pre-line">{user.description || 'No description provided'}</p>
// //             </div>

// //             {user.persons_involved && (
// //               <div>
// //                 <p className="text-sm font-medium text-gray-700 mb-1">Persons Involved</p>
// //                 <p className="text-gray-900 whitespace-pre-line">{user.persons_involved}</p>
// //               </div>
// //             )}
// //           </div>
// //         </div>

// //         <div className="flex justify-end space-x-4 pt-6">
// //           <button
// //             onClick={() => onDownloadPDF(user)}
// //             disabled={isGeneratingPDF}
// //             className={`flex items-center px-4 py-2 ${isGeneratingPDF ? 'bg-red-400' : 'bg-red-600 hover:bg-red-700'} text-white rounded-md transition-colors`}
// //           >
// //             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
// //             </svg>
// //             {isGeneratingPDF ? 'Generating...' : 'Download PDF'}
// //           </button>

// //           <button
// //             onClick={handleShareClick}
// //             className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
// //           >
// //             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
// //             </svg>
// //             Share via Email
// //           </button>

// //           <button
// //             onClick={onClose}
// //             className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
// //           >
// //             Close
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default UserDetails;





// import React, { useRef, useState } from 'react';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';

// const UserDetails = ({ 
//   user, 
//   onClose, 
//   onDownloadPDF, 
//   onDownloadExcel,
//   isGeneratingPDF,
//   isGeneratingExcel 
// }) => {
//   const [expandedImage, setExpandedImage] = useState(null);
//   const [isGeneratingPDFLocal, setIsGeneratingPDFLocal] = useState(false);
//   const contentRef = useRef();

//   const handleDownloadPDF = async () => {
//   if (!user) return;
  
//   setIsGeneratingPDFLocal(true);
  
//   try {
//     const doc = new jsPDF();
//     const pageWidth = doc.internal.pageSize.getWidth();
//     const margin = 15;
//     const lineHeight = 7;
//     let y = 20;

//     doc.setFont('helvetica');
//     doc.setFontSize(11);

//     const isIncident = user.category?.toLowerCase() === 'incident';
    
//     // Title
//     doc.setFontSize(16);
//     doc.setFont('helvetica', 'bold');
//     doc.text(`${isIncident ? 'Incident' : 'Violation'} Report Details`, pageWidth / 2, y, { align: 'center' });
//     y += 10;

//     // ID
//     doc.setFontSize(11);
//     doc.setFont('helvetica', 'bold');
//     doc.text(`${isIncident ? 'Incident ID' : 'Violation ID'}: ${user.id || 'N/A'}`, margin, y);
//     y += 10;

//     // Section headers
//     doc.setFontSize(12);
//     doc.text('Property Information', margin, y);
//     doc.line(margin, y + 2, pageWidth / 2 - 5, y + 2);
    
//     const rightX = pageWidth / 2 + 5;
//     doc.text('Status & Media', rightX, y);
//     doc.line(rightX, y + 2, pageWidth - margin, y + 2);
//     doc.setFontSize(11);

//     y += 8;

//     // Left column fields
//     const leftX = margin;
//     const fieldsLeft = [
//       ['Property Name', user.property_name],
//       ['Tenant Name', user.tenants_name],
//       ['Unit Number', user.unit_no],
//       ['Category', user.category],
//       ['Sub-Category', displayArrayField(user.sub_category)],
//       ['Date of Incident', formatDate(user.incident_date)],
//       ['Time of Incident', user.incident_time],
//       ['Incident Location', user.incident_location],
//       ['Reported By', user.incident_reported_by],
//       ['Report Date', formatDate(user.report_date)],
//     ];

//     // Right column fields
//     const fieldsRight = [
//       ['Status', user.status],
//       ['Severity', user.incident_severity],
//     ];

//     if (user.cctv_time) fieldsRight.push(['CCTV Time', user.cctv_time]);

//     let yLeft = y;
//     let yRight = y;

//     // Helper function to add fields with text wrapping
//     const addField = (x, yVal, label, value) => {
//       doc.setFont('helvetica', 'bold');
//       doc.text(`${label}:`, x, yVal);
      
//       const maxWidth = pageWidth / 2 - margin - 45;
//       doc.setFont('helvetica', 'normal');
//       const textLines = doc.splitTextToSize(value || 'N/A', maxWidth);
//       doc.text(textLines, x + 40, yVal);
      
//       return textLines.length;
//     };

//     // Process left column
//     fieldsLeft.forEach(([label, val]) => {
//       const lines = addField(leftX, yLeft, label, val);
//       yLeft += lines * lineHeight;
//     });

//     // Process right column
//     fieldsRight.forEach(([label, val]) => {
//       const lines = addField(rightX, yRight, label, val);
//       yRight += lines * lineHeight;
//     });

//     // Handle CCTV links
//     if (user.cctv_link) {
//       const cctvLinks = Array.isArray(user.cctv_link) ? user.cctv_link : [user.cctv_link];
//       const validLinks = cctvLinks.filter(link => link && link.trim() !== '');
      
//       if (validLinks.length > 0) {
//         doc.setFont('helvetica', 'bold');
//         doc.text('CCTV Links:', rightX, yRight);
//         yRight += lineHeight;
        
//         doc.setFont('helvetica', 'normal');
        
//         validLinks.forEach((link, index) => {
//           const linkText = `Link ${index + 1}`;
//           doc.setTextColor(0, 0, 255);
//           doc.textWithLink(linkText, rightX + 40, yRight, { url: link });
//           doc.setTextColor(0, 0, 0);
//           yRight += lineHeight;
//         });
//       }
//     }

//     // Set y to the maximum of both columns plus padding
//     y = Math.max(yLeft, yRight) + 10;

//     // Incident Details section
//     doc.setFont('helvetica', 'bold');
//     doc.setFontSize(12);
//     doc.text('Incident Details', margin, y);
//     doc.line(margin, y + 2, pageWidth - margin, y + 2);
//     y += 8;

//     // Description
//     doc.setFont('helvetica', 'bold');
//     doc.setFontSize(11);
//     doc.text('Description:', margin, y);
//     y += lineHeight;
//     doc.setFont('helvetica', 'normal');
//     const descLines = doc.splitTextToSize(user.description || 'No description provided', pageWidth - 2 * margin);
//     doc.text(descLines, margin, y);
//     y += descLines.length * lineHeight + 5;

//     // Persons Involved
//     if (user.persons_involved) {
//       doc.setFont('helvetica', 'bold');
//       doc.text('Persons Involved:', margin, y);
//       y += lineHeight;
//       doc.setFont('helvetica', 'normal');
//       const personLines = doc.splitTextToSize(user.persons_involved, pageWidth - 2 * margin);
//       doc.text(personLines, margin, y);
//       y += personLines.length * lineHeight + 5;
//     }

//     // Property Management Information - Simple 3-column layout
//     if (user.property) {
//       // Check if we need a new page
//       if (y > doc.internal.pageSize.getHeight() - 100) {
//         doc.addPage();
//         y = 20;
//       }

//       doc.setFont('helvetica', 'bold');
//       doc.setFontSize(12);
//       doc.text('Property Management', margin, y);
//       doc.line(margin, y + 2, pageWidth - margin, y + 2);
//       y += 10;

//       const managers = [
//         { key: 'cm', label: 'Community Manager' },
//         { key: 'acm', label: 'Assistant Community Manager' },
//         { key: 'rm', label: 'Regional Manager' },
//         { key: 'security_manager', label: 'Security Manager' },
//         { key: 'security_vp', label: 'Security VP' },
//         { key: 'precinct', label: 'Precinct' },
//         { key: 'security_company', label: 'Security Company' },
//       ];

//       // Filter out managers that don't exist in the data
//       const existingManagers = managers.filter(manager => user.property[manager.key]);
      
//       // Calculate column dimensions - ensure it stays within page boundaries
//       const columnWidth = (pageWidth - 2 * margin) / 3;
//       const horizontalGap = 5;
//       const verticalGap = 15;
      
//       // Maximum width for text in each column to prevent overflow
//       const maxTextWidth = columnWidth - 10;

//       // Process managers in groups of 3
//       for (let i = 0; i < existingManagers.length; i += 3) {
//         const rowManagers = existingManagers.slice(i, i + 3);
        
//         // Check if we need a new page for this row
//         if (y + verticalGap * 3 > doc.internal.pageSize.getHeight() - 20) {
//           doc.addPage();
//           y = 20;
//         }

//         let maxYInRow = y; // Track the maximum Y position in this row
        
//         // Process each manager in the current row
//         rowManagers.forEach((manager, colIndex) => {
//           const mgr = user.property[manager.key];
//           const x = margin + (colIndex * (columnWidth + horizontalGap));
//           let currentY = y;
          
//           // Manager title
//           doc.setFont('helvetica', 'bold');
//           doc.setFontSize(10);
//           const titleLines = doc.splitTextToSize(manager.label, maxTextWidth);
//           doc.text(titleLines, x, currentY);
//           currentY += titleLines.length * 4 + 2;
          
//           // Manager details
//           doc.setFont('helvetica', 'normal');
//           doc.setFontSize(9);
          
//           if (mgr.name) {
//             const nameText = `Name: ${mgr.name}`;
//             const nameLines = doc.splitTextToSize(nameText, maxTextWidth);
//             doc.text(nameLines, x, currentY);
//             currentY += nameLines.length * 4 + 1;
//           }
          
//           if (mgr.email) {
//             const emailText = `Email: ${mgr.email}`;
//             const emailLines = doc.splitTextToSize(emailText, maxTextWidth);
//             doc.text(emailLines, x, currentY);
//             currentY += emailLines.length * 4 + 1;
//           }
          
//           if (mgr.mobile) {
//             const mobileText = `Mobile: ${mgr.mobile}`;
//             const mobileLines = doc.splitTextToSize(mobileText, maxTextWidth);
//             doc.text(mobileLines, x, currentY);
//             currentY += mobileLines.length * 4 + 1;
//           }
          
//           // Update the maximum Y position in this row
//           if (currentY > maxYInRow) {
//             maxYInRow = currentY;
//           }
//         });

//         // Move to next row based on the tallest column in current row
//         y = maxYInRow + verticalGap;
//       }
//     }

//     // Screenshots
//     const screenshots = user.screenshots || (user.screenshot ? [user.screenshot] : []);
//     if (screenshots.length > 0) {
//       // Check if we need a new page for screenshots
//       if (y > doc.internal.pageSize.getHeight() - 80) {
//         doc.addPage();
//         y = 20;
//       }
      
//       doc.setFont('helvetica', 'bold');
//       doc.setFontSize(11);
//       doc.text('Screenshots:', margin, y);
//       y += lineHeight;

//       const imageSize = 50;
//       const gap = 10;
//       const perRow = 3;

//       for (let i = 0; i < screenshots.length; i++) {
//         const row = Math.floor(i / perRow);
//         const yImg = y + row * (imageSize + gap + 5);
        
//         if (yImg + imageSize > doc.internal.pageSize.getHeight() - 20) {
//           doc.addPage();
//           y = 20;
//           i = Math.floor(i / perRow) * perRow - 1;
//           continue;
//         }
        
//         const imgUrl = `https://demo2.enhancor.com/public/storage/${screenshots[i]}`;
//         try {
//           const response = await fetch(imgUrl);
//           if (response.ok) {
//             const blob = await response.blob();
//             const dataUrl = await new Promise(resolve => {
//               const reader = new FileReader();
//               reader.onload = () => resolve(reader.result);
//               reader.readAsDataURL(blob);
//             });

//             const col = i % perRow;
//             const x = margin + col * (imageSize + gap);
//             doc.addImage(dataUrl, 'JPEG', x, y, imageSize, imageSize);
//           }
//         } catch (err) {
//           console.warn('Image load failed:', err);
//         }
        
//         if ((i + 1) % perRow === 0 || i === screenshots.length - 1) {
//           y += imageSize + gap + 5;
//         }
//       }
//     }

//     // Footer
//     const footerText = `Report generated on ${new Date().toLocaleDateString()} | ${isIncident ? 'Incident ID' : 'Violation ID'}: ${user.id || 'N/A'}`;
//     doc.setFontSize(10);
//     doc.text(footerText, pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });

//     doc.save(`${isIncident ? 'incident' : 'violation'}_report_${user.id || Date.now()}.pdf`);
    
//     if (onDownloadPDF) {
//       onDownloadPDF(user);
//     }
//   } catch (error) {
//     console.error('Error generating PDF:', error);
//     alert('Error generating PDF. Please try again.');
//   } finally {
//     setIsGeneratingPDFLocal(false);
//   }
// };

//   const handleShareClick = async () => {
//     const emails = prompt('Enter email addresses (comma separated):');
//     if (!emails) return;

//     const emailList = emails.split(',').map(email => email.trim()).filter(email => email);
    
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`https://demo2.enhancor.com/public/api/incidents/${user.id}/send`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify({
//           emails: emailList
//         })
//       });

//       if (!response.ok) {
//         throw new Error('Failed to send emails');
//       }

//       const result = await response.json();
//       alert(result.message || 'Emails sent successfully!');
//     } catch (error) {
//       console.error('Error sending emails:', error);
//       alert('Failed to send emails. Please try again.');
//     }
//   };

//   // Helper function to display array fields
//   const displayArrayField = (field) => {
//     if (Array.isArray(field)) {
//       return field.join(', ');
//     }
//     return field || '-';
//   };

//   // Helper function to format date
//   const formatDate = (dateString) => {
//     if (!dateString) return '-';
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
//   };

//   const renderImages = () => {
//     const screenshots = user.screenshots || (user.screenshot ? [user.screenshot] : []);
    
//     if (screenshots.length === 0) {
//       return <p className="text-gray-500">No images available</p>;
//     }

//     return screenshots.map((screenshot, index) => (
//       <div key={index} className="relative">
//         <img
//           src={`https://demo2.enhancor.com/public/storage/${screenshot}`}
//           alt={`Screenshot ${index + 1}`}
//           className="h-20 w-full object-cover rounded border border-gray-200 cursor-pointer"
//           onClick={() => setExpandedImage(`https://demo2.enhancor.com/public/storage/${screenshot}`)}
//           onError={(e) => {
//             e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
//           }}
//         />
//       </div>
//     ));
//   };

//   const renderCctvLinks = () => {
//     if (!user.cctv_link) return null;
    
//     const links = Array.isArray(user.cctv_link) ? user.cctv_link : [user.cctv_link];
    
//     return (
//       <div>
//         <p className="text-sm font-medium text-gray-700 mb-1">CCTV Footage Links</p>
//         <div className="space-y-1">
//           {links.map((link, index) => (
//             <a 
//               key={index}
//               href={link} 
//               target="_blank" 
//               rel="noopener noreferrer"
//               className="text-blue-600 hover:underline block"
//             >
//               Link {index + 1}
//             </a>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   const isActuallyGeneratingPDF = isGeneratingPDF || isGeneratingPDFLocal;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center">
//       <div className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-sm" onClick={onClose} />
      
//       {/* Expanded Image Modal */}
//       {expandedImage && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75" onClick={() => setExpandedImage(null)}>
//           <div className="relative max-w-4xl max-h-full p-4">
//             <button
//               className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-1 z-10"
//               onClick={() => setExpandedImage(null)}
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//             <img
//               src={expandedImage}
//               alt="Expanded screenshot"
//               className="max-w-full max-h-full object-contain"
//             />
//           </div>
//         </div>
//       )}
      
//       <div className="relative bg-white rounded-lg shadow-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-200">
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-2xl font-semibold text-gray-800">Incident Report Details</h3>
//           <button 
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 transition-colors"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

//         {/* Content for PDF generation */}
//         <div ref={contentRef} className="pdf-content">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="space-y-4">
//               <h4 className="text-lg font-medium text-gray-700 border-b pb-2">Property Information</h4>
              
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Property Name</p>
//                 <p className="text-gray-900">{user.property_name || '-'}</p>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Category</p>
//                 <p className="text-gray-900">{user.category || '-'}</p>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Sub-Category</p>
//                 <p className="text-gray-900">{displayArrayField(user.sub_category)}</p>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Tenant's Name</p>
//                 <p className="text-gray-900">{user.tenants_name || '-'}</p>
//               </div>
    
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Unit Number</p>
//                 <p className="text-gray-900">{user.unit_no || '-'}</p>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-sm font-medium text-gray-700 mb-1">Date of Incident</p>
//                   <p className="text-gray-900">{formatDate(user.incident_date)}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm font-medium text-gray-700 mb-1">Time of Incident</p>
//                   <p className="text-gray-900">{user.incident_time || '-'}</p>
//                 </div>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Report Date</p>
//                 <p className="text-gray-900">{formatDate(user.report_date)}</p>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Incident Location</p>
//                 <p className="text-gray-900">{user.incident_location || '-'}</p>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Reported By</p>
//                 <p className="text-gray-900">{user.incident_reported_by || '-'}</p>
//               </div>
//             </div>

//             <div className="space-y-4">
//               <h4 className="text-lg font-medium text-gray-700 border-b pb-2">Status & Media</h4>
              
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Status</p>
//                 <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                   ${user.status === 'Completed' ? 'bg-green-100 text-green-800' : 
//                     user.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
//                     'bg-blue-100 text-blue-800'}`}>
//                   {user.status || 'Pending'}
//                 </span>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Severity</p>
//                 <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                   ${user.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
//                     user.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
//                     user.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//                     'bg-green-100 text-green-800'}`}>
//                   {user.incident_severity || 'Medium'}
//                 </span>
//               </div>

//               {renderCctvLinks()}

//               {user.cctv_time && (
//                 <div>
//                   <p className="text-sm font-medium text-gray-700 mb-1">CCTV Time</p>
//                   <p className="text-gray-900">{user.cctv_time}</p>
//                 </div>
//               )}

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Screenshots</p>
//                 <div className="grid grid-cols-3 gap-2 mt-2">
//                   {renderImages()}
//                 </div>
//               </div>
//             </div>

//             <div className="md:col-span-2 space-y-4">
//               <h4 className="text-lg font-medium text-gray-700 border-b pb-2">Incident Details</h4>
              
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Description</p>
//                 <p className="text-gray-900 whitespace-pre-line">{user.description || 'No description provided'}</p>
//               </div>

//               {user.persons_involved && (
//                 <div>
//                   <p className="text-sm font-medium text-gray-700 mb-1">Persons Involved</p>
//                   <p className="text-gray-900 whitespace-pre-line">{user.persons_involved}</p>
//                 </div>
//               )}
//             </div>

//             {/* Property Management Information */}
//             {user.property && (
//               <div className="md:col-span-2 space-y-4">
//                 <h4 className="text-lg font-medium text-gray-700 border-b pb-2">Property Management</h4>
                
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   {user.property.cm && (
//                     <div className="bg-gray-50 p-4 rounded-lg">
//                       <h5 className="font-medium text-gray-700 mb-2">Community Manager</h5>
//                       <p className="text-sm text-gray-900">{user.property.cm.name || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.cm.email || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.cm.mobile || '-'}</p>
//                     </div>
//                   )}
                  
//                   {user.property.acm && (
//                     <div className="bg-gray-50 p-4 rounded-lg">
//                       <h5 className="font-medium text-gray-700 mb-2">Assistant Community Manager</h5>
//                       <p className="text-sm text-gray-900">{user.property.acm.name || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.acm.email || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.acm.mobile || '-'}</p>
//                     </div>
//                   )}
                  
//                   {user.property.rm && (
//                     <div className="bg-gray-50 p-4 rounded-lg">
//                       <h5 className="font-medium text-gray-700 mb-2">Regional Manager</h5>
//                       <p className="text-sm text-gray-900">{user.property.rm.name || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.rm.email || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.rm.mobile || '-'}</p>
//                     </div>
//                   )}
//                   {user.property.security_manager && (
//                     <div className="bg-gray-50 p-4 rounded-lg">
//                       <h5 className="font-medium text-gray-700 mb-2">Security Manager</h5>
//                       <p className="text-sm text-gray-900">{user.property.security_manager.name || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.security_manager.email || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.security_manager.mobile || '-'}</p>
//                     </div>
//                   )}
//                   {user.property.security_vp && (
//                     <div className="bg-gray-50 p-4 rounded-lg">
//                       <h5 className="font-medium text-gray-700 mb-2">Security VP</h5>
//                       <p className="text-sm text-gray-900">{user.property.security_vp.name || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.security_vp.email || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.security_vp.mobile || '-'}</p>
//                     </div>
//                   )}
//                   {user.property.precinct && (
//                     <div className="bg-gray-50 p-4 rounded-lg">
//                       <h5 className="font-medium text-gray-700 mb-2">Precinct</h5>
//                       <p className="text-sm text-gray-900">{user.property.precinct.name || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.precinct.email || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.precinct.mobile || '-'}</p>
//                     </div>
//                   )}
//                   {user.property.security_company && (
//                     <div className="bg-gray-50 p-4 rounded-lg">
//                       <h5 className="font-medium text-gray-700 mb-2">Security Company</h5>
//                       <p className="text-sm text-gray-900">{user.property.security_company.name || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.security_company.email || '-'}</p>
//                       <p className="text-sm text-gray-600">{user.property.security_company.mobile || '-'}</p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="flex justify-end space-x-4 pt-6">
//           <button
//             onClick={handleDownloadPDF}
//             disabled={isActuallyGeneratingPDF}
//             className={`flex items-center px-4 py-2 ${
//               isActuallyGeneratingPDF ? 'bg-red-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'
//             } text-white rounded-md transition-colors`}
//           >
//             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//             </svg>
//             {isActuallyGeneratingPDF ? 'Generating...' : 'Download PDF'}
//           </button>

//           <button
//             onClick={handleShareClick}
//             className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
//           >
//             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin='round' strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//             </svg>
//             Share via Email
//           </button>

//           <button
//             onClick={onClose}
//             className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//           >
//             Close
//           </button>
//         </div>
//       </div>

//       <style jsx>{`
//         @media print {
//           .pdf-content {
//             visibility: visible;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default UserDetails;







// import React, { useState } from 'react';

// const UserDetails = ({ 
//   user, 
//   onClose, 
//   onDownloadPDF, 
//   onDownloadExcel,
//   isGeneratingPDF,
//   isGeneratingExcel 
  
// }) => {
//   const [expandedImage, setExpandedImage] = useState(null);

//   const handleShareClick = async () => {
//     const emails = prompt('Enter email addresses (comma separated):');
//     if (!emails) return;

//     const emailList = emails.split(',').map(email => email.trim()).filter(email => email);
    
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`https://demo2.enhancor.com/public/api/incidents/${user.id}/send`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify({
//           emails: emailList
//         })
//       });

//       if (!response.ok) {
//         throw new Error('Failed to send emails');
//       }

//       const result = await response.json();
//       alert(result.message || 'Emails sent successfully!');
//     } catch (error) {
//       console.error('Error sending emails:', error);
//       alert('Failed to send emails. Please try again.');
//     }
//   };

//   // Helper function to display array fields
//   const displayArrayField = (field) => {
//     if (Array.isArray(field)) {
//       return field.join(', ');
//     }
//     return field || '-';
//   };

//   // Helper function to format date
//   const formatDate = (dateString) => {
//     if (!dateString) return '-';
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
//   };

//   const renderImages = () => {
//     const screenshots = user.screenshots || (user.screenshot ? [user.screenshot] : []);
    
//     if (screenshots.length === 0) {
//       return <p className="text-gray-500">No images available</p>;
//     }

//     return screenshots.map((screenshot, index) => (
//       <div key={index} className="relative">
//         <img
//           src={`https://demo2.enhancor.com/public/storage/${screenshot}`}
//           alt={`Screenshot ${index + 1}`}
//           className="h-20 w-full object-cover rounded border border-gray-200 cursor-pointer"
//           onClick={() => setExpandedImage(`https://demo2.enhancor.com/public/storage/${screenshot}`)}
//           onError={(e) => {
//             e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
//           }}
//         />
//       </div>
//     ));
//   };

//   const renderCctvLinks = () => {
//     if (!user.cctv_link) return null;
    
//     const links = Array.isArray(user.cctv_link) ? user.cctv_link : [user.cctv_link];
    
//     return (
//       <div>
//         <p className="text-sm font-medium text-gray-700 mb-1">CCTV Footage Links</p>
//         <div className="space-y-1">
//           {links.map((link, index) => (
//             <a 
//               key={index}
//               href={link} 
//               target="_blank" 
//               rel="noopener noreferrer"
//               className="text-blue-600 hover:underline block"
//             >
//               Link {index + 1}
//             </a>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center">
//       <div className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-sm" onClick={onClose} />
      
//       {/* Expanded Image Modal */}
//       {expandedImage && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75" onClick={() => setExpandedImage(null)}>
//           <div className="relative max-w-4xl max-h-full p-4">
//             <button
//               className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-1 z-10"
//               onClick={() => setExpandedImage(null)}
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//             <img
//               src={expandedImage}
//               alt="Expanded screenshot"
//               className="max-w-full max-h-full object-contain"
//             />
//           </div>
//         </div>
//       )}
      
//       <div className="relative bg-white rounded-lg shadow-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-200">
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-2xl font-semibold text-gray-800">Incident Report Details</h3>
//           <button 
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 transition-colors"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="space-y-4">
//             <h4 className="text-lg font-medium text-gray-700 border-b pb-2">Property Information</h4>
            
//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Property Name</p>
//               <p className="text-gray-900">{user.property_name || '-'}</p>
//             </div>

//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Category</p>
//               <p className="text-gray-900">{user.category || '-'}</p>
//             </div>

//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Sub-Category</p>
//               <p className="text-gray-900">{displayArrayField(user.sub_category)}</p>
//             </div>

//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Tenant's Name</p>
//               <p className="text-gray-900">{user.tenants_name || '-'}</p>
//             </div>
  
//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Unit Number</p>
//               <p className="text-gray-900">{user.unit_no || '-'}</p>
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Date of Incident</p>
//                 <p className="text-gray-900">{formatDate(user.incident_date)}</p>
//               </div>
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Time of Incident</p>
//                 <p className="text-gray-900">{user.incident_time || '-'}</p>
//               </div>
//             </div>

//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Report Date</p>
//               <p className="text-gray-900">{formatDate(user.report_date)}</p>
//             </div>

//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Incident Location</p>
//               <p className="text-gray-900">{user.incident_location || '-'}</p>
//             </div>

//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Reported By</p>
//               <p className="text-gray-900">{user.incident_reported_by || '-'}</p>
//             </div>
//           </div>

//           <div className="space-y-4">
//             <h4 className="text-lg font-medium text-gray-700 border-b pb-2">Status & Media</h4>
            
//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Status</p>
//               <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                 ${user.status === 'Completed' ? 'bg-green-100 text-green-800' : 
//                   user.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
//                   'bg-blue-100 text-blue-800'}`}>
//                 {user.status || 'Pending'}
//               </span>
//             </div>

//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Severity</p>
//               <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                 ${user.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
//                   user.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
//                   user.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//                   'bg-green-100 text-green-800'}`}>
//                 {user.incident_severity || 'Medium'}
//               </span>
//             </div>

//             {renderCctvLinks()}

//             {user.cctv_time && (
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">CCTV Time</p>
//                 <p className="text-gray-900">{user.cctv_time}</p>
//               </div>
//             )}

//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Screenshots</p>
//               <div className="grid grid-cols-3 gap-2 mt-2">
//                 {renderImages()}
//               </div>
//             </div>
//           </div>

//           <div className="md:col-span-2 space-y-4">
//             <h4 className="text-lg font-medium text-gray-700 border-b pb-2">Incident Details</h4>
            
//             <div>
//               <p className="text-sm font-medium text-gray-700 mb-1">Description</p>
//               <p className="text-gray-900 whitespace-pre-line">{user.description || 'No description provided'}</p>
//             </div>

//             {user.persons_involved && (
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1">Persons Involved</p>
//                 <p className="text-gray-900 whitespace-pre-line">{user.persons_involved}</p>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="flex justify-end space-x-4 pt-6">
//           <button
//             onClick={() => onDownloadPDF(user)}
//             disabled={isGeneratingPDF}
//             className={`flex items-center px-4 py-2 ${isGeneratingPDF ? 'bg-red-400' : 'bg-red-600 hover:bg-red-700'} text-white rounded-md transition-colors`}
//           >
//             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//             </svg>
//             {isGeneratingPDF ? 'Generating...' : 'Download PDF'}
//           </button>

//           <button
//             onClick={handleShareClick}
//             className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
//           >
//             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//             </svg>
//             Share via Email
//           </button>

//           <button
//             onClick={onClose}
//             className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserDetails;




import React, { useRef, useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const UserDetails = ({ 
  user, 
  onClose, 
  onDownloadPDF, 
  onDownloadExcel,
  isGeneratingPDF,
  isGeneratingExcel 
}) => {
  const [expandedImage, setExpandedImage] = useState(null);
  const [isGeneratingPDFLocal, setIsGeneratingPDFLocal] = useState(false);
  const [sharePopup, setSharePopup] = useState(false);
  const [emails, setEmails] = useState('');
  const [propertyUsers, setPropertyUsers] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [propertyManagementData, setPropertyManagementData] = useState(null);
  const contentRef = useRef();

  
  const formatIncidentId = (id) => {
    if (!id) return 'N/A';
    const idString = id.toString();
    const paddedId = idString.padStart(5, '0');
    return `INC${paddedId}`;
  };

  
  useEffect(() => {
    if (user && user.property_name) {
      fetchPropertyUsers(user.property_name);
    }
  }, [user]);

  const fetchPropertyUsers = async (propertyName) => {
    if (!propertyName) {
      setPropertyUsers(null);
      setPropertyManagementData(null);
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://demo2.enhancor.com/public/api/properties/${encodeURIComponent(propertyName)}/emails`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch property users');
      }

      const result = await response.json();
      setPropertyUsers(result);
      
      
      const transformedData = transformPropertyData(result);
      setPropertyManagementData(transformedData);
    } catch (error) {
      console.error('Error fetching property users:', error);
      setPropertyUsers(null);
      setPropertyManagementData(null);
    } finally {
      setLoading(false);
    }
  };

  
  const transformPropertyData = (apiData) => {
    if (!apiData) return null;

    const transformed = {};

    
    const getLatestUserForRole = (roleData) => {
      if (!roleData) return null;
      
      if (Array.isArray(roleData)) {
        return roleData[roleData.length - 1];
      }
      
      if (typeof roleData === 'object' && roleData !== null) {
        const numericKeys = Object.keys(roleData).filter(key => !isNaN(key));
        if (numericKeys.length > 0) {
          const latestKey = Math.max(...numericKeys.map(key => parseInt(key)));
          return roleData[latestKey];
        }
        
        if (roleData.email || roleData.name || roleData.mobile) {
          return roleData;
        }
      }
      
      return null;
    };

    
    const roleMappings = [
      { apiKey: 'CM', targetKey: 'cm', title: 'Community Manager' },
      { apiKey: 'ACM', targetKey: 'acm', title: 'Assistant Community Manager' },
      { apiKey: 'RM', targetKey: 'rm', title: 'Regional Manager' },
      { apiKey: 'SECURITY_MANAGER', targetKey: 'security_manager', title: 'Security Manager' },
      { apiKey: 'SECURITY_VP', targetKey: 'security_vp', title: 'Security VP' },
      { apiKey: 'PRECINCT', targetKey: 'precinct', title: 'Precinct' },
      { apiKey: 'SECURITY_COMPANY', targetKey: 'security_company', title: 'Security Company' }
    ];

    roleMappings.forEach(({ apiKey, targetKey, title }) => {
      const roleData = apiData[apiKey];
      const latestUser = getLatestUserForRole(roleData);
      
      if (latestUser && (latestUser.name || latestUser.email || latestUser.mobile)) {
        transformed[targetKey] = {
          name: latestUser.name || '',
          email: latestUser.email || '',
          mobile: latestUser.mobile || '',
          title: title
        };
      }
    });

    return Object.keys(transformed).length > 0 ? transformed : null;
  };

  
  const getLatestUserForRole = (roleData) => {
    if (!roleData) return null;
    
    if (Array.isArray(roleData)) {
      return roleData[roleData.length - 1];
    }
    
    if (typeof roleData === 'object' && roleData !== null) {
      const numericKeys = Object.keys(roleData).filter(key => !isNaN(key));
      if (numericKeys.length > 0) {
        const latestKey = Math.max(...numericKeys.map(key => parseInt(key)));
        return roleData[latestKey];
      }
      
      if (roleData.email || roleData.name || roleData.mobile) {
        return roleData;
      }
    }
    
    return null;
  };

 
  const hasValidRoleData = (roleData) => {
    const user = getLatestUserForRole(roleData);
    return user && user.email;
  };

  const handleShareClick = () => {
    setEmails('');
    setSelectedRoles([]);
    setSharePopup(true);
    setShowDropdown(false);
  };

  const handleRoleToggle = (roleKey, roleTitle, email) => {
    if (!email) return;
    
    const updatedSelectedRoles = [...selectedRoles];
    const existingIndex = updatedSelectedRoles.findIndex(role => role.key === roleKey);
    
    if (existingIndex > -1) {
      updatedSelectedRoles.splice(existingIndex, 1);
    } else {
      updatedSelectedRoles.push({ key: roleKey, title: roleTitle, email });
    }
    
    setSelectedRoles(updatedSelectedRoles);
    
    const emailList = updatedSelectedRoles.map(role => role.email).filter(email => email);
    setEmails(emailList.join(', '));
  };

  const handleSendEmails = async () => {
    if (!emails.trim()) {
      alert('Please enter at least one email address');
      return;
    }

    const emailList = emails.split(',').map(email => email.trim()).filter(email => email);
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://demo2.enhancor.com/public/api/incidents/${user.id}/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          emails: emailList
        })
      });

      if (!response.ok) {
        throw new Error('Failed to send emails');
      }

      const result = await response.json();
      alert(result.message || 'Emails sent successfully!');
      setSharePopup(false);
    } catch (error) {
      console.error('Error sending emails:', error);
      alert('Failed to send emails. Please try again.');
    }
  };

 
  const renderPropertyUserDropdown = () => {
    if (!propertyUsers) return null;

    const roles = [
      { key: 'CM', title: 'Community Manager' },
      { key: 'ACM', title: 'Assistant Community Manager' },
      { key: 'RM', title: 'Regional Manager' },
      { key: 'SECURITY_MANAGER', title: 'Security Manager' },
      { key: 'SECURITY_VP', title: 'Security VP' },
      { key: 'PRECINCT', title: 'Precinct' },
      { key: 'SECURITY_COMPANY', title: 'Security Company' }
    ];

    const availableRoles = roles.filter(role => 
      hasValidRoleData(propertyUsers[role.key])
    );

    if (availableRoles.length === 0) {
      return null;
    }

    return (
      <div className="relative mb-3">
        <button
          type="button"
          onClick={() => setShowDropdown(!showDropdown)}
          className="w-full p-2 border border-gray-300 rounded-md text-left bg-white flex justify-between items-center"
          style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
        >
          <span>Select Property Users ({selectedRoles.length} selected)</span>
          <svg 
            className={`h-4 w-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {showDropdown && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
            {availableRoles.map((role) => {
              const latestUser = getLatestUserForRole(propertyUsers[role.key]);
              const isSelected = selectedRoles.some(selected => selected.key === role.key);
              
              if (!latestUser || !latestUser.email) return null;
              
              return (
                <div
                  key={role.key}
                  className={`p-2 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                    isSelected ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => handleRoleToggle(role.key, role.title, latestUser.email)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>{role.title}</div>
                      <div className="text-xs text-gray-600" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>{latestUser.name || 'No name'}</div>
                      <div className="text-xs text-blue-600 truncate" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>{latestUser.email}</div>
                    </div>
                    <div className={`w-4 h-4 border rounded flex items-center justify-center ml-2 ${
                      isSelected ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-400'
                    }`}>
                      {isSelected && (
                        <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  
  const renderPropertyManagement = () => {
    if (!propertyManagementData) {
      return (
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Management</h4>
          <div className="text-center py-8 text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-2"></div>
                Loading property management data...
              </div>
            ) : (
              'No property management data available'
            )}
          </div>
        </div>
      );
    }

    const managementRoles = [
      { key: 'cm', title: 'Community Manager' },
      { key: 'acm', title: 'Assistant Community Manager' },
      { key: 'rm', title: 'Regional Manager' },
      { key: 'security_manager', title: 'Security Manager' },
      { key: 'security_vp', title: 'Security VP' },
      { key: 'precinct', title: 'Precinct' },
      { key: 'security_company', title: 'Security Company' }
    ];

    const availableManagers = managementRoles.filter(role => 
      propertyManagementData[role.key] && 
      (propertyManagementData[role.key].name || propertyManagementData[role.key].email || propertyManagementData[role.key].mobile)
    );

    if (availableManagers.length === 0) {
      return (
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Management</h4>
          <div className="text-center py-8 text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
            No property management contacts available
          </div>
        </div>
      );
    }

    return (
      <div className="md:col-span-2 space-y-4">
        <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Management</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableManagers.map(({ key, title }) => {
            const manager = propertyManagementData[key];
            return (
              <div key={key} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h5 className="font-medium text-gray-700 mb-3" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{title}</h5>
                <div className="space-y-2">
                  {manager.name && (
                    <div>
                      <span className="text-xs font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Name:</span>
                      <p className="text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{manager.name}</p>
                    </div>
                  )}
                  {manager.email && (
                    <div>
                      <span className="text-xs font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email:</span>
                      <p className="text-sm text-gray-900 break-all" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{manager.email}</p>
                    </div>
                  )}
                  {manager.mobile && (
                    <div>
                      <span className="text-xs font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Mobile:</span>
                      <p className="text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{manager.mobile}</p>
                    </div>
                  )}
                  {!manager.name && !manager.email && !manager.mobile && (
                    <p className="text-sm text-gray-500 italic" style={{ fontFamily: 'inherit', fontSize: '11px' }}>No contact information</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const handleDownloadPDF = async () => {
    if (!user) return;
    
    setIsGeneratingPDFLocal(true);
    
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 15;
      const lineHeight = 7;
      let y = 20;

      doc.setFont('helvetica');
      doc.setFontSize(11);

      const isIncident = user.category?.toLowerCase() === 'incident';
      
      const formattedId = user.formattedId || formatIncidentId(user.id);
      
     
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text(`${isIncident ? 'Incident' : 'Violation'} Report Details`, pageWidth / 2, y, { align: 'center' });
      y += 10;

     
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text(`${isIncident ? 'Incident ID' : 'Violation ID'}: ${formattedId}`, margin, y);
      y += 10;

      
     

      doc.save(`${isIncident ? 'incident' : 'violation'}_report_${formattedId}.pdf`);
      
      if (onDownloadPDF) {
        onDownloadPDF(user);
      }
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGeneratingPDFLocal(false);
    }
  };

 
  const displayArrayField = (field) => {
    if (Array.isArray(field)) {
      return field.join(', ');
    }
    return field || '-';
  };

  
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const renderImages = () => {
    const screenshots = user.screenshots || (user.screenshot ? [user.screenshot] : []);
    
    if (screenshots.length === 0) {
      return <p className="text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>No images available</p>;
    }

    return screenshots.map((screenshot, index) => (
      <div key={index} className="relative">
        <img
          src={`https://demo2.enhancor.com/public/storage/${screenshot}`}
          alt={`Screenshot ${index + 1}`}
          className="h-20 w-full object-cover rounded border border-gray-200 cursor-pointer"
          onClick={() => setExpandedImage(`https://demo2.enhancor.com/public/storage/${screenshot}`)}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
          }}
        />
      </div>
    ));
  };

  const renderCctvLinks = () => {
    if (!user.cctv_link) return null;
    
    const links = Array.isArray(user.cctv_link) ? user.cctv_link : [user.cctv_link];
    
    return (
      <div>
        <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>CCTV Footage Links</p>
        <div className="space-y-1">
          {links.map((link, index) => (
            <a 
              key={index}
              href={link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline block"
              style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
            >
              Link {index + 1}
            </a>
          ))}
        </div>
      </div>
    );
  };

  const isActuallyGeneratingPDF = isGeneratingPDF || isGeneratingPDFLocal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
      <div className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-sm" onClick={onClose} />
      
     
      {expandedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75" onClick={() => setExpandedImage(null)}>
          <div className="relative max-w-4xl max-h-full p-4">
            <button
              className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-1 z-10"
              onClick={() => setExpandedImage(null)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img
              src={expandedImage}
              alt="Expanded screenshot"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </div>
      )}

      
      {sharePopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="fixed inset-0 backdrop-blur-sm"></div>
          <div className="bg-white border border-gray-300 rounded-lg shadow-lg max-w-md w-full mx-4 relative z-10" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'inherit' }}>Share Incident Report</h3>
                <button
                  onClick={() => setSharePopup(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {loading ? (
                <div className="text-center py-4">
                  <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                  <p className="text-sm text-gray-600 mt-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Loading property users...</p>
                </div>
              ) : (
                <>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                      Email addresses (comma separated):
                    </label>
                    <textarea
                      value={emails}
                      onChange={(e) => setEmails(e.target.value)}
                      placeholder="Enter email addresses separated by commas"
                      className="w-full p-2 border border-gray-300 rounded-md resize-none"
                      style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                      rows="3"
                    />
                  </div>

                  {propertyUsers && renderPropertyUserDropdown()}
                </>
              )}

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setSharePopup(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendEmails}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                >
                  Send Emails
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="relative bg-white rounded-lg shadow-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-semibold text-gray-800" style={{ fontFamily: 'inherit' }}>Incident Report</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        
        <div ref={contentRef} className="pdf-content">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Information</h4>
              
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Name</p>
                <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.property_name || '-'}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Category</p>
                <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.category || '-'}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Sub-Category</p>
                <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{displayArrayField(user.sub_category)}</p>
              </div>

              {/* <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Tenant's Name</p>
                <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.tenants_name || '-'}</p>
              </div> */}
    
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Tenant's Unit No</p>
                <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.unit_no || '-'}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Date of Incident</p>
                  <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{formatDate(user.incident_date)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Time of Incident</p>
                  <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.incident_time || '-'}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Report Date</p>
                <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{formatDate(user.report_date)}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident Location</p>
                <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.incident_location || '-'}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Reported By</p>
                <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.incident_reported_by || '-'}</p>
              </div>
            </div>

           
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status & Media</h4>
              
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status</p>
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                  ${user.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                    user.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-blue-100 text-blue-800'}`}
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
                  {user.status || 'Pending'}
                </span>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Severity</p>
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                  ${user.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
                    user.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
                    user.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'}`}
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
                  {user.incident_severity || 'Medium'}
                </span>
              </div>

              {renderCctvLinks()}

              {user.cctv_time && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>CCTV Time</p>
                  <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.cctv_time}</p>
                </div>
              )}

              <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Screenshots</p>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {renderImages()}
                </div>
              </div>
            </div>

            
            <div className="md:col-span-2 space-y-4">
              <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident Details</h4>
              
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Description</p>
                <p className="text-gray-900 whitespace-pre-line" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.description || 'No description provided'}</p>
              </div>

              {user.persons_involved && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Persons Involved</p>
                  <p className="text-gray-900 whitespace-pre-line" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.persons_involved}</p>
                </div>
              )}
            </div>

           
            {renderPropertyManagement()}
          </div>
        </div>

        <div className="flex justify-end space-x-4 pt-6">
          <button
            onClick={handleDownloadPDF}
            disabled={isActuallyGeneratingPDF}
            className={`flex items-center px-4 py-2 ${
              isActuallyGeneratingPDF ? 'bg-red-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'
            } text-white rounded-md transition-colors`}
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            {isActuallyGeneratingPDF ? 'Generating...' : 'Download PDF'}
          </button>

          <button
            onClick={handleShareClick}
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin='round' strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Share via Email
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;





// import React, { useRef, useState, useEffect } from 'react';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';

// const UserDetails = ({ 
//   user, 
//   onClose, 
//   onDownloadPDF, 
//   onDownloadExcel,
//   isGeneratingPDF,
//   isGeneratingExcel 
// }) => {
//   const [expandedImage, setExpandedImage] = useState(null);
//   const [isGeneratingPDFLocal, setIsGeneratingPDFLocal] = useState(false);
//   const [sharePopup, setSharePopup] = useState(false);
//   const [emails, setEmails] = useState('');
//   const [propertyUsers, setPropertyUsers] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [selectedRoles, setSelectedRoles] = useState([]);
//   const [propertyManagementData, setPropertyManagementData] = useState(null);
//   const contentRef = useRef();

  
//   const formatIncidentId = (id) => {
//     if (!id) return 'N/A';
//     const idString = id.toString();
//     const paddedId = idString.padStart(5, '0');
//     return `INC${paddedId}`;
//   };

  
//   useEffect(() => {
//     if (user && user.property_name) {
//       fetchPropertyUsers(user.property_name);
//     }
//   }, [user]);

//   const fetchPropertyUsers = async (propertyName) => {
//     if (!propertyName) {
//       setPropertyUsers(null);
//       setPropertyManagementData(null);
//       return;
//     }

//     setLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`https://demo2.enhancor.com/public/api/properties/${encodeURIComponent(propertyName)}/emails`, {
//         method: 'GET',
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch property users');
//       }

//       const result = await response.json();
//       setPropertyUsers(result);
      
      
//       const transformedData = transformPropertyData(result);
//       setPropertyManagementData(transformedData);
//     } catch (error) {
//       console.error('Error fetching property users:', error);
//       setPropertyUsers(null);
//       setPropertyManagementData(null);
//     } finally {
//       setLoading(false);
//     }
//   };

  
//   const transformPropertyData = (apiData) => {
//     if (!apiData) return null;

//     const transformed = {};

    
//     const getLatestUserForRole = (roleData) => {
//       if (!roleData) return null;
      
//       if (Array.isArray(roleData)) {
//         return roleData[roleData.length - 1];
//       }
      
//       if (typeof roleData === 'object' && roleData !== null) {
//         const numericKeys = Object.keys(roleData).filter(key => !isNaN(key));
//         if (numericKeys.length > 0) {
//           const latestKey = Math.max(...numericKeys.map(key => parseInt(key)));
//           return roleData[latestKey];
//         }
        
//         if (roleData.email || roleData.name || roleData.mobile) {
//           return roleData;
//         }
//       }
      
//       return null;
//     };

    
//     const roleMappings = [
//       { apiKey: 'CM', targetKey: 'cm', title: 'Community Manager' },
//       { apiKey: 'ACM', targetKey: 'acm', title: 'Assistant Community Manager' },
//       { apiKey: 'RM', targetKey: 'rm', title: 'Regional Manager' },
//       { apiKey: 'SECURITY_MANAGER', targetKey: 'security_manager', title: 'Security Manager' },
//       { apiKey: 'SECURITY_VP', targetKey: 'security_vp', title: 'Security VP' },
//       { apiKey: 'PRECINCT', targetKey: 'precinct', title: 'Precinct' },
//       { apiKey: 'SECURITY_COMPANY', targetKey: 'security_company', title: 'Security Company' }
//     ];

//     roleMappings.forEach(({ apiKey, targetKey, title }) => {
//       const roleData = apiData[apiKey];
//       const latestUser = getLatestUserForRole(roleData);
      
//       if (latestUser && (latestUser.name || latestUser.email || latestUser.mobile)) {
//         transformed[targetKey] = {
//           name: latestUser.name || '',
//           email: latestUser.email || '',
//           mobile: latestUser.mobile || '',
//           title: title
//         };
//       }
//     });

//     return Object.keys(transformed).length > 0 ? transformed : null;
//   };

  
//   const getLatestUserForRole = (roleData) => {
//     if (!roleData) return null;
    
//     if (Array.isArray(roleData)) {
//       return roleData[roleData.length - 1];
//     }
    
//     if (typeof roleData === 'object' && roleData !== null) {
//       const numericKeys = Object.keys(roleData).filter(key => !isNaN(key));
//       if (numericKeys.length > 0) {
//         const latestKey = Math.max(...numericKeys.map(key => parseInt(key)));
//         return roleData[latestKey];
//       }
      
//       if (roleData.email || roleData.name || roleData.mobile) {
//         return roleData;
//       }
//     }
    
//     return null;
//   };

 
//   const hasValidRoleData = (roleData) => {
//     const user = getLatestUserForRole(roleData);
//     return user && user.email;
//   };

//   const handleShareClick = () => {
//     setEmails('');
//     setSelectedRoles([]);
//     setSharePopup(true);
//     setShowDropdown(false);
//   };

//   const handleRoleToggle = (roleKey, roleTitle, email) => {
//     if (!email) return;
    
//     const updatedSelectedRoles = [...selectedRoles];
//     const existingIndex = updatedSelectedRoles.findIndex(role => role.key === roleKey);
    
//     if (existingIndex > -1) {
//       updatedSelectedRoles.splice(existingIndex, 1);
//     } else {
//       updatedSelectedRoles.push({ key: roleKey, title: roleTitle, email });
//     }
    
//     setSelectedRoles(updatedSelectedRoles);
    
//     const emailList = updatedSelectedRoles.map(role => role.email).filter(email => email);
//     setEmails(emailList.join(', '));
//   };

//   const handleSendEmails = async () => {
//     if (!emails.trim()) {
//       alert('Please enter at least one email address');
//       return;
//     }

//     const emailList = emails.split(',').map(email => email.trim()).filter(email => email);
    
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`https://demo2.enhancor.com/public/api/incidents/${user.id}/send`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify({
//           emails: emailList
//         })
//       });

//       if (!response.ok) {
//         throw new Error('Failed to send emails');
//       }

//       const result = await response.json();
//       alert(result.message || 'Emails sent successfully!');
//       setSharePopup(false);
//     } catch (error) {
//       console.error('Error sending emails:', error);
//       alert('Failed to send emails. Please try again.');
//     }
//   };

 
//   const renderPropertyUserDropdown = () => {
//     if (!propertyUsers) return null;

//     const roles = [
//       { key: 'CM', title: 'Community Manager' },
//       { key: 'ACM', title: 'Assistant Community Manager' },
//       { key: 'RM', title: 'Regional Manager' },
//       { key: 'SECURITY_MANAGER', title: 'Security Manager' },
//       { key: 'SECURITY_VP', title: 'Security VP' },
//       { key: 'PRECINCT', title: 'Precinct' },
//       { key: 'SECURITY_COMPANY', title: 'Security Company' }
//     ];

//     const availableRoles = roles.filter(role => 
//       hasValidRoleData(propertyUsers[role.key])
//     );

//     if (availableRoles.length === 0) {
//       return null;
//     }

//     return (
//       <div className="relative mb-3">
//         <button
//           type="button"
//           onClick={() => setShowDropdown(!showDropdown)}
//           className="w-full p-2 border border-gray-300 rounded-md text-left bg-white flex justify-between items-center"
//           style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//         >
//           <span>Select Property Users ({selectedRoles.length} selected)</span>
//           <svg 
//             className={`h-4 w-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`} 
//             fill="none" 
//             stroke="currentColor" 
//             viewBox="0 0 24 24"
//           >
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//           </svg>
//         </button>
        
//         {showDropdown && (
//           <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
//             {availableRoles.map((role) => {
//               const latestUser = getLatestUserForRole(propertyUsers[role.key]);
//               const isSelected = selectedRoles.some(selected => selected.key === role.key);
              
//               if (!latestUser || !latestUser.email) return null;
              
//               return (
//                 <div
//                   key={role.key}
//                   className={`p-2 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
//                     isSelected ? 'bg-blue-50' : ''
//                   }`}
//                   onClick={() => handleRoleToggle(role.key, role.title, latestUser.email)}
//                 >
//                   <div className="flex items-center justify-between">
//                     <div className="flex-1">
//                       <div className="text-sm font-medium text-gray-900" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>{role.title}</div>
//                       <div className="text-xs text-gray-600" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>{latestUser.name || 'No name'}</div>
//                       <div className="text-xs text-blue-600 truncate" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>{latestUser.email}</div>
//                     </div>
//                     <div className={`w-4 h-4 border rounded flex items-center justify-center ml-2 ${
//                       isSelected ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-400'
//                     }`}>
//                       {isSelected && (
//                         <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
//                         </svg>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     );
//   };

  
//   const renderPropertyManagement = () => {
//     if (!propertyManagementData) {
//       return (
//         <div className="md:col-span-2 space-y-4">
//           <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Management</h4>
//           <div className="text-center py-8 text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//             {loading ? (
//               <div className="flex items-center justify-center">
//                 <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-2"></div>
//                 Loading property management data...
//               </div>
//             ) : (
//               'No property management data available'
//             )}
//           </div>
//         </div>
//       );
//     }

//     const managementRoles = [
//       { key: 'cm', title: 'Community Manager' },
//       { key: 'acm', title: 'Assistant Community Manager' },
//       { key: 'rm', title: 'Regional Manager' },
//       { key: 'security_manager', title: 'Security Manager' },
//       { key: 'security_vp', title: 'Security VP' },
//       { key: 'precinct', title: 'Precinct' },
//       { key: 'security_company', title: 'Security Company' }
//     ];

//     const availableManagers = managementRoles.filter(role => 
//       propertyManagementData[role.key] && 
//       (propertyManagementData[role.key].name || propertyManagementData[role.key].email || propertyManagementData[role.key].mobile)
//     );

//     if (availableManagers.length === 0) {
//       return (
//         <div className="md:col-span-2 space-y-4">
//           <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Management</h4>
//           <div className="text-center py-8 text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//             No property management contacts available
//           </div>
//         </div>
//       );
//     }

//     return (
//       <div className="md:col-span-2 space-y-4">
//         <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Management</h4>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {availableManagers.map(({ key, title }) => {
//             const manager = propertyManagementData[key];
//             return (
//               <div key={key} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
//                 <h5 className="font-medium text-gray-700 mb-3" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{title}</h5>
//                 <div className="space-y-2">
//                   {manager.name && (
//                     <div>
//                       <span className="text-xs font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Name:</span>
//                       <p className="text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{manager.name}</p>
//                     </div>
//                   )}
//                   {manager.email && (
//                     <div>
//                       <span className="text-xs font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email:</span>
//                       <p className="text-sm text-gray-900 break-all" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{manager.email}</p>
//                     </div>
//                   )}
//                   {manager.mobile && (
//                     <div>
//                       <span className="text-xs font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Mobile:</span>
//                       <p className="text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{manager.mobile}</p>
//                     </div>
//                   )}
//                   {!manager.name && !manager.email && !manager.mobile && (
//                     <p className="text-sm text-gray-500 italic" style={{ fontFamily: 'inherit', fontSize: '11px' }}>No contact information</p>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     );
//   };

//   const handleDownloadPDF = async () => {
//     if (!user) return;
    
//     setIsGeneratingPDFLocal(true);
    
//     try {
//       const doc = new jsPDF();
//       const pageWidth = doc.internal.pageSize.getWidth();
//       const margin = 15;
//       const lineHeight = 7;
//       let y = 20;

//       doc.setFont('helvetica');
//       doc.setFontSize(11);

//       const isIncident = user.category?.toLowerCase() === 'incident';
      
//       const formattedId = user.formattedId || formatIncidentId(user.id);
      
     
//       doc.setFontSize(16);
//       doc.setFont('helvetica', 'bold');
//       doc.text(`${isIncident ? 'Incident' : 'Violation'} Report Details`, pageWidth / 2, y, { align: 'center' });
//       y += 10;

     
//       doc.setFontSize(11);
//       doc.setFont('helvetica', 'bold');
//       doc.text(`${isIncident ? 'Incident ID' : 'Violation ID'}: ${formattedId}`, margin, y);
//       y += 10;

      
     

//       doc.save(`${isIncident ? 'incident' : 'violation'}_report_${formattedId}.pdf`);
      
//       if (onDownloadPDF) {
//         onDownloadPDF(user);
//       }
//     } catch (error) {
//       console.error('Error generating PDF:', error);
//       alert('Error generating PDF. Please try again.');
//     } finally {
//       setIsGeneratingPDFLocal(false);
//     }
//   };

 
//   const displayArrayField = (field) => {
//     if (Array.isArray(field)) {
//       return field.join(', ');
//     }
//     return field || '-';
//   };

  
//   const formatDate = (dateString) => {
//     if (!dateString) return '-';
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
//   };

//   const renderImages = () => {
//     const screenshots = user.screenshots || (user.screenshot ? [user.screenshot] : []);
    
//     if (screenshots.length === 0) {
//       return <p className="text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>No images available</p>;
//     }

//     return screenshots.map((screenshot, index) => (
//       <div key={index} className="relative">
//         <img
//           src={`https://demo2.enhancor.com/public/storage/${screenshot}`}
//           alt={`Screenshot ${index + 1}`}
//           className="h-20 w-full object-cover rounded border border-gray-200 cursor-pointer"
//           onClick={() => setExpandedImage(`https://demo2.enhancor.com/public/storage/${screenshot}`)}
//           onError={(e) => {
//             e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
//           }}
//         />
//       </div>
//     ));
//   };

//   const renderCctvLinks = () => {
//     if (!user.cctv_link) return null;
    
//     const links = Array.isArray(user.cctv_link) ? user.cctv_link : [user.cctv_link];
    
//     return (
//       <div>
//         <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>CCTV Footage Links</p>
//         <div className="space-y-1">
//           {links.map((link, index) => (
//             <a 
//               key={index}
//               href={link} 
//               target="_blank" 
//               rel="noopener noreferrer"
//               className="text-blue-600 hover:underline block"
//               style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//             >
//               Link {index + 1}
//             </a>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   const isActuallyGeneratingPDF = isGeneratingPDF || isGeneratingPDFLocal;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//       <div className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-sm" onClick={onClose} />
      
     
//       {expandedImage && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75" onClick={() => setExpandedImage(null)}>
//           <div className="relative max-w-4xl max-h-full p-4">
//             <button
//               className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-1 z-10"
//               onClick={() => setExpandedImage(null)}
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//             <img
//               src={expandedImage}
//               alt="Expanded screenshot"
//               className="max-w-full max-h-full object-contain"
//             />
//           </div>
//         </div>
//       )}

      
//       {sharePopup && (
//         <div className="fixed inset-0 flex items-center justify-center z-50">
//           <div className="fixed inset-0 backdrop-blur-sm"></div>
//           <div className="bg-white border border-gray-300 rounded-lg shadow-lg max-w-md w-full mx-4 relative z-10" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//             <div className="p-6">
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'inherit' }}>Share Incident Report</h3>
//                 <button
//                   onClick={() => setSharePopup(false)}
//                   className="text-gray-500 hover:text-gray-700"
//                 >
//                   <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                 </button>
//               </div>
              
//               {loading ? (
//                 <div className="text-center py-4">
//                   <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
//                   <p className="text-sm text-gray-600 mt-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Loading property users...</p>
//                 </div>
//               ) : (
//                 <>
//                   <div className="mb-4">
//                     <label className="block text-sm font-medium text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                       Email addresses (comma separated):
//                     </label>
//                     <textarea
//                       value={emails}
//                       onChange={(e) => setEmails(e.target.value)}
//                       placeholder="Enter email addresses separated by commas"
//                       className="w-full p-2 border border-gray-300 rounded-md resize-none"
//                       style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                       rows="3"
//                     />
//                   </div>

//                   {propertyUsers && renderPropertyUserDropdown()}
//                 </>
//               )}

//               <div className="flex justify-end space-x-3 mt-6">
//                 <button
//                   onClick={() => setSharePopup(false)}
//                   className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
//                   style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleSendEmails}
//                   className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
//                   style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 >
//                   Send Emails
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
      
//       <div className="relative bg-white rounded-lg shadow-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-200">
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-2xl font-semibold text-gray-800" style={{ fontFamily: 'inherit' }}>Incident Report</h3>
//           <button 
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 transition-colors"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

        
//         <div ref={contentRef} className="pdf-content">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
//             <div className="space-y-4">
//               <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Information</h4>
              
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Name</p>
//                 <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.property_name || '-'}</p>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Category</p>
//                 <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.category || '-'}</p>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Sub-Category</p>
//                 <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{displayArrayField(user.sub_category)}</p>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Tenant's Name</p>
//                 <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.tenants_name || '-'}</p>
//               </div>
    
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Unit Number</p>
//                 <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.unit_no || '-'}</p>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Date of Incident</p>
//                   <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{formatDate(user.incident_date)}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Time of Incident</p>
//                   <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.incident_time || '-'}</p>
//                 </div>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Report Date</p>
//                 <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{formatDate(user.report_date)}</p>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident Location</p>
//                 <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.incident_location || '-'}</p>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Reported By</p>
//                 <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.incident_reported_by || '-'}</p>
//               </div>
//             </div>

           
//             <div className="space-y-4">
//               <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status & Media</h4>
              
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status</p>
//                 <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                   ${user.status === 'Completed' ? 'bg-green-100 text-green-800' : 
//                     user.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
//                     'bg-blue-100 text-blue-800'}`}
//                   style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//                   {user.status || 'Pending'}
//                 </span>
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Severity</p>
//                 <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                   ${user.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
//                     user.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
//                     user.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//                     'bg-green-100 text-green-800'}`}
//                   style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//                   {user.incident_severity || 'Medium'}
//                 </span>
//               </div>

//               {renderCctvLinks()}

//               {user.cctv_time && (
//                 <div>
//                   <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>CCTV Time</p>
//                   <p className="text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.cctv_time}</p>
//                 </div>
//               )}

//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Screenshots</p>
//                 <div className="grid grid-cols-3 gap-2 mt-2">
//                   {renderImages()}
//                 </div>
//               </div>
//             </div>

            
//             <div className="md:col-span-2 space-y-4">
//               <h4 className="text-lg font-medium text-gray-700 border-b pb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident Details</h4>
              
//               <div>
//                 <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Description</p>
//                 <p className="text-gray-900 whitespace-pre-line" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.description || 'No description provided'}</p>
//               </div>

//               {user.persons_involved && (
//                 <div>
//                   <p className="text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Persons Involved</p>
//                   <p className="text-gray-900 whitespace-pre-line" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.persons_involved}</p>
//                 </div>
//               )}
//             </div>

           
//             {renderPropertyManagement()}
//           </div>
//         </div>

//         <div className="flex justify-end space-x-4 pt-6">
//           <button
//             onClick={handleDownloadPDF}
//             disabled={isActuallyGeneratingPDF}
//             className={`flex items-center px-4 py-2 ${
//               isActuallyGeneratingPDF ? 'bg-red-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'
//             } text-white rounded-md transition-colors`}
//             style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//           >
//             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//             </svg>
//             {isActuallyGeneratingPDF ? 'Generating...' : 'Download PDF'}
//           </button>

//           <button
//             onClick={handleShareClick}
//             className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
//             style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//           >
//             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin='round' strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//             </svg>
//             Share via Email
//           </button>

//           <button
//             onClick={onClose}
//             className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//             style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserDetails;