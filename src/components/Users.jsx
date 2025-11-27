// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import { FiPlus, FiSearch } from 'react-icons/fi';
// import { motion } from 'framer-motion';
// import UserTable from './UserTable';
// import UserForm from './UserForm';
// import UserDetails from './UserDetails';
// import { jsPDF } from 'jspdf';
// import 'jspdf-autotable';
// import * as XLSX from 'xlsx';

// const Users = ({ isSidebarOpen }) => {
//   const [isFormOpen, setIsFormOpen] = useState(false);
//   const [isDetailsOpen, setIsDetailsOpen] = useState(false);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [users, setUsers] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
//   const [isGeneratingExcel, setIsGeneratingExcel] = useState(false);
//   const [totalIncidents, setTotalIncidents] = useState(0);
//   const [totalViolations, setTotalViolations] = useState(0);

//   const api = axios.create({
//     baseURL: 'https://demo2.enhancor.com/public/api',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${localStorage.getItem('token')}`
//     }
//   });

//   useEffect(() => {
//     const fetchUsers = async () => {
//       setIsLoading(true);
//       setError(null);
//       try {
//         const response = await api.get('/incidents');
//         const incidentsData = response.data.data || [];
//         setUsers(incidentsData);
        
//         const incidentsCount = incidentsData.filter(user => 
//           user.category?.toLowerCase() === 'incident'
//         ).length;
//         const violationsCount = incidentsData.filter(user => 
//           user.category?.toLowerCase() === 'violation'
//         ).length;
        
//         setTotalIncidents(incidentsCount);
//         setTotalViolations(violationsCount);
//       } catch (err) {
//         setError(err.response?.data?.message || err.message);
//         console.error('Error fetching incidents:', err);
//         if (err.response?.status === 401) {
//           localStorage.removeItem('token');
//           localStorage.removeItem('role');
//           window.location.href = '/login';
//         }
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchUsers();
//   }, []);

//   const handleAddUser = async (formData) => {
//     setIsLoading(true);
//     setError(null);
    
//     try {
//       if (formData.screenshot && formData.screenshot.length > 0) {
//         const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
//         const allowedExtensions = ['.jpg', '.jpeg', '.png'];
        
//         formData.screenshot.forEach(file => {
//           if (!allowedTypes.includes(file.type)) {
//             throw new Error(`Invalid file type: ${file.name}. Only JPG, JPEG, or PNG images are allowed`);
//           }
          
//           const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
//           if (!allowedExtensions.includes(fileExtension)) {
//             throw new Error(`Invalid file extension: ${file.name}. Only .jpg, .jpeg, or .png extensions are allowed`);
//           }
          
//           if (file.size > 10 * 1024 * 1024) {
//             throw new Error(`File too large: ${file.name}. Maximum size is 10MB`);
//           }
//         });
//       }

//       const formDataToSend = new FormData();
//       formDataToSend.append('property_name', formData.property_name);
//       formDataToSend.append('category', formData.category);
//       if (Array.isArray(formData.sub_category)) {
//         formData.sub_category.forEach(sc => {
//           formDataToSend.append('sub_category[]', sc);
//         });
//       } else {
//         formDataToSend.append('sub_category[]', formData.sub_category);
//       }
//       formDataToSend.append('incident_date', formData.incident_date);
//       formDataToSend.append('incident_time', formData.incident_time);
//       formDataToSend.append('incident_location', formData.incident_location);
//       formDataToSend.append('incident_reported_by', formData.incident_reported_by);
//       formDataToSend.append('description', formData.description);
//       formDataToSend.append('persons_involved', formData.persons_involved);
//       if (Array.isArray(formData.cctv_link)) {
//         formData.cctv_link.forEach(link => {
//           if (link) formDataToSend.append('cctv_link[]', link);
//         });
//       } else if (formData.cctv_link) {
//         formDataToSend.append('cctv_link[]', formData.cctv_link);
//       }
//       formDataToSend.append('cctv_time', formData.cctv_time);
//       formDataToSend.append('status', formData.status);
//       formDataToSend.append('incident_severity', formData.incident_severity);
//       formDataToSend.append('report_date', formData.report_date);
//       formDataToSend.append('tenants_name', formData.tenants_name);
//       formDataToSend.append('unit_no', formData.unit_no);
      
//       if (formData.screenshot && formData.screenshot.length > 0) {
//         formData.screenshot.forEach(file => {
//           formDataToSend.append('screenshots[]', file, file.name);
//         });
//       }

//       const response = await api.post('/incidents', formDataToSend, {
//         headers: {
//           'Content-Type': 'multipart/form-data'
//         }
//       });

//       setUsers(prev => [response.data.data, ...prev]);
//       setIsFormOpen(false);
      
//       if (response.data.data.category.toLowerCase() === 'incident') {
//         setTotalIncidents(prev => prev + 1);
//       } else if (response.data.data.category.toLowerCase() === 'violation') {
//         setTotalViolations(prev => prev + 1);
//       }
//     } catch (err) {
//       if (err.response?.status === 422) {
//         const errors = err.response.data.errors;
//         const errorMessages = Object.values(errors).flat();
//         setError(errorMessages.map(msg => `• ${msg}`).join('\n'));
//       } else {
//         setError(err.message || 'Error creating incident');
//       }
      
//       if (err.response?.status === 401) {
//         localStorage.removeItem('token');
//         localStorage.removeItem('role');
//         window.location.href = '/login';
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleUpdateUser = async (formData) => {
//     setIsLoading(true);
//     setError(null);
    
//     try {
//       if (formData.screenshot && formData.screenshot.length > 0) {
//         const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
//         const allowedExtensions = ['.jpg', '.jpeg', '.png'];
        
//         formData.screenshot.forEach(file => {
//           if (!allowedTypes.includes(file.type)) {
//             throw new Error(`Invalid file type: ${file.name}. Only JPG, JPEG, or PNG images are allowed`);
//           }
          
//           const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
//           if (!allowedExtensions.includes(fileExtension)) {
//             throw new Error(`Invalid file extension: ${file.name}. Only .jpg, .jpeg, or .png extensions are allowed`);
//           }
          
//           if (file.size > 10 * 1024 * 1024) {
//             throw new Error(`File too large: ${file.name}. Maximum size is 10MB`);
//           }
//         });
//       }

//       const formDataToSend = new FormData();
//       formDataToSend.append('_method', 'PUT');
//       formDataToSend.append('property_name', formData.property_name);
//       formDataToSend.append('category', formData.category);
//       if (Array.isArray(formData.sub_category)) {
//         formData.sub_category.forEach(sc => {
//           formDataToSend.append('sub_category[]', sc);
//         });
//       } else {
//         formDataToSend.append('sub_category[]', formData.sub_category);
//       }
//       formDataToSend.append('incident_date', formData.incident_date);
//       formDataToSend.append('incident_time', formData.incident_time);
//       formDataToSend.append('incident_location', formData.incident_location);
//       formDataToSend.append('incident_reported_by', formData.incident_reported_by);
//       formDataToSend.append('description', formData.description);
//       formDataToSend.append('persons_involved', formData.persons_involved);
//       if (Array.isArray(formData.cctv_link)) {
//         formData.cctv_link.forEach(link => {
//           if (link) formDataToSend.append('cctv_link[]', link);
//         });
//       } else if (formData.cctv_link) {
//         formDataToSend.append('cctv_link[]', formData.cctv_link);
//       }
//       formDataToSend.append('cctv_time', formData.cctv_time);
//       formDataToSend.append('status', formData.status);
//       formDataToSend.append('incident_severity', formData.incident_severity);
//       formDataToSend.append('report_date', formData.report_date);
//       formDataToSend.append('tenants_name', formData.tenants_name);
//       formDataToSend.append('unit_no', formData.unit_no);
      
//       if (formData.screenshot && formData.screenshot.length > 0) {
//         formData.screenshot.forEach(file => {
//           formDataToSend.append('screenshots[]', file, file.name);
//         });
//       }

//       const response = await api.post(`/incidents/${formData.id}`, formDataToSend, {
//         headers: {
//           'Content-Type': 'multipart/form-data'
//         }
//       });

//       setUsers(prev => prev.map(user => 
//         user.id === formData.id ? response.data.data : user
//       ));
//       setIsFormOpen(false);
      
//       if (formData.category !== response.data.data.category) {
//         if (formData.category.toLowerCase() === 'incident') {
//           setTotalIncidents(prev => prev - 1);
//         } else if (formData.category.toLowerCase() === 'violation') {
//           setTotalViolations(prev => prev - 1);
//         }
        
//         if (response.data.data.category.toLowerCase() === 'incident') {
//           setTotalIncidents(prev => prev + 1);
//         } else if (response.data.data.category.toLowerCase() === 'violation') {
//           setTotalViolations(prev => prev + 1);
//         }
//       }
//     } catch (err) {
//       if (err.response?.status === 422) {
//         const errors = err.response.data.errors;
//         const errorMessages = Object.values(errors).flat();
//         setError(errorMessages.map(msg => `• ${msg}`).join('\n'));
//       } else {
//         setError(err.message || 'Error updating incident');
//       }
      
//       if (err.response?.status === 401) {
//         localStorage.removeItem('token');
//         localStorage.removeItem('role');
//         window.location.href = '/login';
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleViewUser = (user) => {
//     setSelectedUser(user);
//     setIsDetailsOpen(true);
//   };

//   const handleEditUser = (user) => {
//     setSelectedUser(user);
//     setIsFormOpen(true);
//   };

//   const handleDownloadPDF = async (user) => {
//   setIsGeneratingPDF(true);
//   try {
//     const doc = new jsPDF();
//     const pageWidth = doc.internal.pageSize.getWidth();
//     const margin = 15;
//     const lineHeight = 7;
//     let y = 20;

//     // Set Calibri font with font size 11 for all text
//     doc.setFont('helvetica'); // Using helvetica as it's similar to Calibri and supported by jsPDF
//     doc.setFontSize(11);

//     const isIncident = user.category.toLowerCase() === 'incident';
    
//     // Function to format ID as INC00001
//     const formatIncidentId = (id) => {
//       if (!id) return 'N/A';
//       const idString = id.toString();
//       const paddedId = idString.padStart(5, '0');
//       return `INC${paddedId}`;
//     };

//     const formattedId = formatIncidentId(user.id);
    
//     // Title - Keep it slightly larger but still using Calibri-like font
//     doc.setFontSize(13);
//     doc.setFont('helvetica', 'bold');
//     doc.text(`${isIncident ? 'Incident' : 'Violation'} Report Details`, pageWidth / 2, y, { align: 'center' });
//     y += 10;

//     // Reset to 11pt for all other text
//     doc.setFontSize(11);
//     doc.setFont('helvetica', 'bold');
//     doc.text(`${isIncident ? 'Incident ID' : 'Violation ID'}: ${formattedId}`, margin, y);
//     y += 10;

//     // Section headers - using 11pt but bold
//     doc.setFont('helvetica', 'bold');
//     doc.text('Property Information', margin, y);
//     doc.line(margin, y + 2, pageWidth / 2 - 5, y + 2);

//     const rightX = pageWidth / 2 + 5;
//     doc.text('Status & Media', rightX, y);
//     doc.line(rightX, y + 2, pageWidth - margin, y + 2);

//     y += 8;

//     const leftX = margin;
//     const fieldsLeft = [
//       ['Property Name', user.property_name],
//       ['Tenant Name', user.tenants_name],
//       ['Unit Number', user.unit_no],
//       ['Category', user.category],
//       ['Sub-Category', Array.isArray(user.sub_category) ? user.sub_category.join(', ') : user.sub_category],
//       ['Date of Incident', new Date(user.incident_date).toLocaleDateString()],
//       ['Time of Incident', user.incident_time],
//       ['Incident Location', user.incident_location],
//       ['Reported By', user.incident_reported_by],
//       ['Report Date', new Date(user.report_date).toLocaleDateString()],
//     ];

//     const fieldsRight = [
//       ['Status', user.status],
//       ['Severity', user.incident_severity],
//     ];

//     if (user.cctv_time) fieldsRight.push(['CCTV Time', user.cctv_time]);

//     let yLeft = y;
//     let yRight = y;

//     const addField = (x, yVal, label, value) => {
//       doc.setFont('helvetica', 'bold');
//       doc.text(`${label}:`, x, yVal);
      
//       const maxWidth = pageWidth / 2 - margin - 45;
      
//       doc.setFont('helvetica', 'normal');
//       const textLines = doc.splitTextToSize(value || 'N/A', maxWidth);
//       doc.text(textLines, x + 40, yVal);
      
//       return textLines.length;
//     };

//     // Process left column fields
//     fieldsLeft.forEach(([label, val]) => {
//       const lines = addField(leftX, yLeft, label, val);
//       yLeft += lines * lineHeight;
//     });

//     // Process right column fields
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
//           doc.textWithLink(linkText, rightX + 40, yRight, {
//             url: link
//           });
          
//           doc.setTextColor(0, 0, 0);
//           yRight += lineHeight;
//         });
//       }
//     }

//     y = Math.max(yLeft, yRight) + 10;

//     // Handle description section
//     doc.setFont('helvetica', 'bold');
//     doc.text('Incident Details', margin, y);
//     doc.line(margin, y + 2, pageWidth - margin, y + 2);
//     y += 8;

//     doc.setFont('helvetica', 'bold');
//     doc.text('Description:', margin, y);
//     y += lineHeight;
//     doc.setFont('helvetica', 'normal');
//     const descLines = doc.splitTextToSize(user.description || 'No description provided', pageWidth - 2 * margin);
//     doc.text(descLines, margin, y);
//     y += descLines.length * lineHeight + 5;

//     // Handle persons involved
//     if (user.persons_involved) {
//       doc.setFont('helvetica', 'bold');
//       doc.text('Persons Involved:', margin, y);
//       y += lineHeight;
//       doc.setFont('helvetica', 'normal');
//       const personLines = doc.splitTextToSize(user.persons_involved, pageWidth - 2 * margin);
//       doc.text(personLines, margin, y);
//       y += personLines.length * lineHeight + 5;
//     }

//     // Handle screenshots
//     const screenshots = user.screenshots || (user.screenshot ? [user.screenshot] : []);
//     if (screenshots.length > 0) {
//       if (y > doc.internal.pageSize.getHeight() - 80) {
//         doc.addPage();
//         y = 20;
//       }
      
//       doc.setFont('helvetica', 'bold');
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
//           const blob = await fetch(imgUrl).then(res => res.blob());
//           const dataUrl = await new Promise(resolve => {
//             const reader = new FileReader();
//             reader.onload = () => resolve(reader.result);
//             reader.readAsDataURL(blob);
//           });

//           const col = i % perRow;
//           const x = margin + col * (imageSize + gap);

//           doc.addImage(dataUrl, 'JPEG', x, y, imageSize, imageSize);
//         } catch (err) {
//           console.warn('Image load failed:', err);
//         }
        
//         if ((i + 1) % perRow === 0 || i === screenshots.length - 1) {
//           y += imageSize + gap + 5;
//         }
//       }
//     }

//     // Footer - using 11pt font
//    // const footerText = `Report generated on ${new Date().toLocaleDateString()} | ${isIncident ? 'Incident ID' : 'Violation ID'}: ${formattedId}`;
//     doc.setFont('helvetica', 'normal');
//    // doc.text(footerText, pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });

//     doc.save(`${isIncident ? 'incident' : 'violation'}_report_${formattedId}.pdf`);
//   } catch (err) {
//     console.error(err);
//     alert('Failed to generate PDF');
//   } finally {
//     setIsGeneratingPDF(false);
//   }
// };


// //   const handleDownloadPDF = async (user) => {
// //   setIsGeneratingPDF(true);
// //   try {
// //     const doc = new jsPDF();
// //     const pageWidth = doc.internal.pageSize.getWidth();
// //     const margin = 15;
// //     const lineHeight = 7;
// //     let y = 20;

// //     doc.setFont('helvetica');
// //     doc.setFontSize(11);

// //     const isIncident = user.category.toLowerCase() === 'incident';
    
// //     doc.setFontSize(16);
// //     doc.setFont('helvetica', 'bold');
// //     doc.text(`${isIncident ? 'Incident' : 'Violation'} Report Details`, pageWidth / 2, y, { align: 'center' });
// //     y += 10;

// //     doc.setFontSize(11);
// //     doc.setFont('helvetica', 'bold');
// //     doc.text(`${isIncident ? 'Incident ID' : 'Violation ID'}: ${user.id || 'N/A'}`, margin, y);
// //     y += 10;

// //     doc.setFontSize(12);
// //     doc.text('Property Information', margin, y);
// //     doc.line(margin, y + 2, pageWidth / 2 - 5, y + 2);
// //     doc.setFontSize(11);

// //     const rightX = pageWidth / 2 + 5;
// //     doc.setFontSize(12);
// //     doc.text('Status & Media', rightX, y);
// //     doc.line(rightX, y + 2, pageWidth - margin, y + 2);
// //     doc.setFontSize(11);

// //     y += 8;

// //     const leftX = margin;
// //     const fieldsLeft = [
// //       ['Property Name', user.property_name],
// //       ['Tenant Name', user.tenants_name],
// //       ['Unit Number', user.unit_no],
// //       ['Category', user.category],
// //       ['Sub-Category', Array.isArray(user.sub_category) ? user.sub_category.join(', ') : user.sub_category],
// //       ['Date of Incident', new Date(user.incident_date).toLocaleDateString()],
// //       ['Time of Incident', user.incident_time],
// //       ['Incident Location', user.incident_location],
// //       ['Reported By', user.incident_reported_by],
// //       ['Report Date', new Date(user.report_date).toLocaleDateString()],
// //     ];

// //     const fieldsRight = [
// //       ['Status', user.status],
// //       ['Severity', user.incident_severity],
// //     ];

// //     if (user.cctv_time) fieldsRight.push(['CCTV Time', user.cctv_time]);

// //     let yLeft = y;
// //     let yRight = y;

// //     // Updated addField function with proper text wrapping
// //     const addField = (x, yVal, label, value) => {
// //       doc.setFont('helvetica', 'bold');
// //       doc.text(`${label}:`, x, yVal);
      
// //       // Calculate the maximum width for the value text
// //       const maxWidth = pageWidth / 2 - margin - 45; // 45px for label and padding
      
// //       doc.setFont('helvetica', 'normal');
// //       const textLines = doc.splitTextToSize(value || 'N/A', maxWidth);
// //       doc.text(textLines, x + 40, yVal);
      
// //       // Return the number of lines to adjust vertical position
// //       return textLines.length;
// //     };

// //     // Process left column fields
// //     fieldsLeft.forEach(([label, val]) => {
// //       const lines = addField(leftX, yLeft, label, val);
// //       yLeft += lines * lineHeight;
// //     });

// //     // Process right column fields
// //     fieldsRight.forEach(([label, val]) => {
// //       const lines = addField(rightX, yRight, label, val);
// //       yRight += lines * lineHeight;
// //     });

// //     // Handle CCTV links with proper formatting (Link 1, Link 2, etc.)
// //     if (user.cctv_link) {
// //       const cctvLinks = Array.isArray(user.cctv_link) ? user.cctv_link : [user.cctv_link];
// //       const validLinks = cctvLinks.filter(link => link && link.trim() !== '');
      
// //       if (validLinks.length > 0) {
// //         doc.setFont('helvetica', 'bold');
// //         doc.text('CCTV Links:', rightX, yRight);
// //         yRight += lineHeight;
        
// //         doc.setFont('helvetica', 'normal');
        
// //         validLinks.forEach((link, index) => {
// //           const linkText = `Link ${index + 1}`;
          
// //           doc.setTextColor(0, 0, 255);
// //           doc.textWithLink(linkText, rightX + 40, yRight, {
// //             url: link
// //           });
          
// //           doc.setTextColor(0, 0, 0);
// //           yRight += lineHeight;
// //         });
// //       }
// //     }

// //     // Set y to the maximum of yLeft and yRight plus some padding
// //     y = Math.max(yLeft, yRight) + 10;

// //     // Handle description with text wrapping
// //     doc.setFont('helvetica', 'bold');
// //     doc.setFontSize(12);
// //     doc.text('Incident Details', margin, y);
// //     doc.line(margin, y + 2, pageWidth - margin, y + 2);
// //     y += 8;

// //     doc.setFont('helvetica', 'bold');
// //     doc.setFontSize(11);
// //     doc.text('Description:', margin, y);
// //     y += lineHeight;
// //     doc.setFont('helvetica', 'normal');
// //     const descLines = doc.splitTextToSize(user.description || 'No description provided', pageWidth - 2 * margin);
// //     doc.text(descLines, margin, y);
// //     y += descLines.length * lineHeight + 5;

// //     // Handle persons involved with text wrapping
// //     if (user.persons_involved) {
// //       doc.setFont('helvetica', 'bold');
// //       doc.text('Persons Involved:', margin, y);
// //       y += lineHeight;
// //       doc.setFont('helvetica', 'normal');
// //       const personLines = doc.splitTextToSize(user.persons_involved, pageWidth - 2 * margin);
// //       doc.text(personLines, margin, y);
// //       y += personLines.length * lineHeight + 5;
// //     }

// //     // Handle screenshots
// //     const screenshots = user.screenshots || (user.screenshot ? [user.screenshot] : []);
// //     if (screenshots.length > 0) {
// //       // Check if we need a new page for screenshots
// //       if (y > doc.internal.pageSize.getHeight() - 80) {
// //         doc.addPage();
// //         y = 20;
// //       }
      
// //       doc.setFont('helvetica', 'bold');
// //       doc.setFontSize(11);
// //       doc.text('Screenshots:', margin, y);
// //       y += lineHeight;

// //       const imageSize = 50;
// //       const gap = 10;
// //       const perRow = 3;

// //       for (let i = 0; i < screenshots.length; i++) {
// //         // Check if we need a new page for the next image
// //         const row = Math.floor(i / perRow);
// //         const yImg = y + row * (imageSize + gap + 5);
        
// //         if (yImg + imageSize > doc.internal.pageSize.getHeight() - 20) {
// //           doc.addPage();
// //           y = 20;
// //           // Reset row calculation since we're on a new page
// //           i = Math.floor(i / perRow) * perRow - 1; // Continue with the same row on new page
// //           continue;
// //         }
        
// //         const imgUrl = `https://demo2.enhancor.com/public/storage/${screenshots[i]}`;
// //         try {
// //           const blob = await fetch(imgUrl).then(res => res.blob());
// //           const dataUrl = await new Promise(resolve => {
// //             const reader = new FileReader();
// //             reader.onload = () => resolve(reader.result);
// //             reader.readAsDataURL(blob);
// //           });

// //           const col = i % perRow;
// //           const x = margin + col * (imageSize + gap);

// //           doc.addImage(dataUrl, 'JPEG', x, y, imageSize, imageSize);
// //         } catch (err) {
// //           console.warn('Image load failed:', err);
// //         }
        
// //         // If this is the last image in the row, move y position down
// //         if ((i + 1) % perRow === 0 || i === screenshots.length - 1) {
// //           y += imageSize + gap + 5;
// //         }
// //       }
// //     }

// //     const footerText = `Report generated on ${new Date().toLocaleDateString()} | ${isIncident ? 'Incident ID' : 'Violation ID'}: ${user.id || 'N/A'}`;
// //     doc.text(footerText, pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });

// //     doc.save(`${isIncident ? 'incident' : 'violation'}_report_${user.id || Date.now()}.pdf`);
// //   } catch (err) {
// //     console.error(err);
// //     alert('Failed to generate PDF');
// //   } finally {
// //     setIsGeneratingPDF(false);
// //   }
// // };

//   const handleDownloadExcel = async (user) => {
//     setIsGeneratingExcel(true);
//     try {
//       const isIncident = user.category.toLowerCase() === 'incident';
      
//       const data = [
//         [`${isIncident ? 'Incident ID' : 'Violation ID'}`, user.id],
//         ['Property Name', user.property_name],
//         ['Category', user.category],
//         ['Sub-Category', Array.isArray(user.sub_category) ? user.sub_category.join(', ') : user.sub_category],
//         ['Incident Date', user.incident_date],
//         ['Incident Time', user.incident_time],
//         ['Location', user.incident_location],
//         ['Reported By', user.incident_reported_by],
//         ['Report Date', user.report_date],
//         ['Status', user.status],
//         ['Severity', user.incident_severity],
//         ['Description', user.description],
//         ['Persons Involved', user.persons_involved],
//         ['CCTV Links', Array.isArray(user.cctv_link) ? user.cctv_link.join('\n') : user.cctv_link],
//         ['CCTV Time', user.cctv_time]
//       ];
      
//       const ws = XLSX.utils.aoa_to_sheet(data);
//       const wb = XLSX.utils.book_new();
//       XLSX.utils.book_append_sheet(wb, ws, "Incident Report");
//       XLSX.writeFile(wb, `${isIncident ? 'incident' : 'violation'}_report_${user.id || Date.now()}.xlsx`);
//     } catch (error) {
//       console.error('Error generating Excel:', error);
//       setError('Failed to generate Excel file. Please try again.');
//     } finally {
//       setIsGeneratingExcel(false);
//     }
//   };

//   const filteredUsers = users.filter(user =>
//     user.property_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     user.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     (Array.isArray(user.sub_category) 
//       ? user.sub_category.some(sc => sc.toLowerCase().includes(searchTerm.toLowerCase()))
//       : user.sub_category?.toLowerCase().includes(searchTerm.toLowerCase())) ||
//     user.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     user.incident_severity?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-0' : 'ml-0'} p-8 bg-gray-50 min-h-screen`}>
//       <div className="flex justify-between items-center mb-8">
//         <div >
//           <h1 className="text-3xl font-bold text-gray-900 font-sans">Incident Reports</h1>
//           <p className="text-gray-500 mt-1">List of all incidents</p>
//         </div>
//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={() => {
//             setSelectedUser(null);
//             setIsFormOpen(true);
//           }}
//           className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-3 rounded-lg shadow-md flex items-center space-x-2"
//           disabled={isLoading}
//         >
//           <FiPlus className="text-lg" />
//           <span className="font-medium">New Incident</span>
//         </motion.button>
//       </div>
      
//       {error && (
//         <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 whitespace-pre-line">
//           {error}
//         </div>
//       )}
      
//       <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
//         <div className="relative max-w-md mb-6">
//           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//             <FiSearch className="text-gray-400" />
//           </div>
//           <input
//             type="text"
//             placeholder="Search incidents..."
//             className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
        
//         {isLoading && users.length === 0 ? (
//           <div className="flex justify-center items-center py-8">
//             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//           </div>
//         ) : (
//           <UserTable 
//             users={filteredUsers} 
//             onView={handleViewUser}
//             onEdit={handleEditUser}
//             onDownloadPDF={handleDownloadPDF}
//             onDownloadExcel={handleDownloadExcel}
//           />
//         )}
//       </div>
      
//       {isFormOpen && (
//         <UserForm 
//           initialData={selectedUser}
//           onClose={() => {
//             setIsFormOpen(false);
//             setSelectedUser(null);
//           }} 
//           onSubmit={selectedUser ? handleUpdateUser : handleAddUser}
//           isLoading={isLoading}
//         />
//       )}
      
//       {isDetailsOpen && selectedUser && (
//         <UserDetails 
//           user={selectedUser}
//           onClose={() => setIsDetailsOpen(false)}
//           onDownloadPDF={handleDownloadPDF}
//           onDownloadExcel={handleDownloadExcel}
//           isGeneratingPDF={isGeneratingPDF}
//           isGeneratingExcel={isGeneratingExcel}
//         />
//       )}
//     </div>
//   );
// };

// export default Users;




import { useState, useEffect } from 'react';
import axios from 'axios';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { motion } from 'framer-motion';
import UserTable from './UserTable';
import UserForm from './UserForm';
import UserDetails from './UserDetails';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import * as XLSX from 'xlsx';

const Users = ({ isSidebarOpen }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isGeneratingExcel, setIsGeneratingExcel] = useState(false);
  const [totalIncidents, setTotalIncidents] = useState(0);
  const [totalViolations, setTotalViolations] = useState(0);

  const api = axios.create({
    baseURL: 'https://demo2.enhancor.com/public/api',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await api.get('/incidents');
        const incidentsData = response.data.data || [];
        setUsers(incidentsData);
        
        const incidentsCount = incidentsData.filter(user => 
          user.category?.toLowerCase() === 'incident'
        ).length;
        const violationsCount = incidentsData.filter(user => 
          user.category?.toLowerCase() === 'violation'
        ).length;
        
        setTotalIncidents(incidentsCount);
        setTotalViolations(violationsCount);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        console.error('Error fetching incidents:', err);
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('role');
          window.location.href = '/login';
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleAddUser = async (formData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (formData.screenshot && formData.screenshot.length > 0) {
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        const allowedExtensions = ['.jpg', '.jpeg', '.png'];
        
        formData.screenshot.forEach(file => {
          if (!allowedTypes.includes(file.type)) {
            throw new Error(`Invalid file type: ${file.name}. Only JPG, JPEG, or PNG images are allowed`);
          }
          
          const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
          if (!allowedExtensions.includes(fileExtension)) {
            throw new Error(`Invalid file extension: ${file.name}. Only .jpg, .jpeg, or .png extensions are allowed`);
          }
          
          if (file.size > 10 * 1024 * 1024) {
            throw new Error(`File too large: ${file.name}. Maximum size is 10MB`);
          }
        });
      }

      const formDataToSend = new FormData();
      formDataToSend.append('property_name', formData.property_name);
      formDataToSend.append('category', formData.category);
      if (Array.isArray(formData.sub_category)) {
        formData.sub_category.forEach(sc => {
          formDataToSend.append('sub_category[]', sc);
        });
      } else {
        formDataToSend.append('sub_category[]', formData.sub_category);
      }
      formDataToSend.append('incident_date', formData.incident_date);
      formDataToSend.append('incident_time', formData.incident_time);
      formDataToSend.append('incident_location', formData.incident_location);
      formDataToSend.append('incident_reported_by', formData.incident_reported_by);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('persons_involved', formData.persons_involved);
      formDataToSend.append('unit_no', formData.unit_no);
      formDataToSend.append('repeat_offender', formData.repeat_offender);
      
      if (Array.isArray(formData.cctv_link)) {
        formData.cctv_link.forEach(link => {
          if (link) formDataToSend.append('cctv_link[]', link);
        });
      } else if (formData.cctv_link) {
        formDataToSend.append('cctv_link[]', formData.cctv_link);
      }
      
      formDataToSend.append('cctv_time', formData.cctv_time);
      formDataToSend.append('status', formData.status);
      formDataToSend.append('incident_severity', formData.incident_severity);
      formDataToSend.append('report_date', formData.report_date);
      
      if (formData.screenshot && formData.screenshot.length > 0) {
        formData.screenshot.forEach(file => {
          formDataToSend.append('screenshots[]', file, file.name);
        });
      }

      // Handle existing images if editing
      if (formData.existingImages) {
        formData.existingImages.forEach(image => {
          formDataToSend.append('existing_screenshots[]', image);
        });
      }

      const response = await api.post('/incidents', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setUsers(prev => [response.data.data, ...prev]);
      setIsFormOpen(false);
      
      if (response.data.data.category.toLowerCase() === 'incident') {
        setTotalIncidents(prev => prev + 1);
      } else if (response.data.data.category.toLowerCase() === 'violation') {
        setTotalViolations(prev => prev + 1);
      }
    } catch (err) {
      if (err.response?.status === 422) {
        const errors = err.response.data.errors;
        const errorMessages = Object.values(errors).flat();
        setError(errorMessages.map(msg => `• ${msg}`).join('\n'));
      } else {
        setError(err.message || 'Error creating incident');
      }
      
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        window.location.href = '/login';
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateUser = async (formData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (formData.screenshot && formData.screenshot.length > 0) {
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        const allowedExtensions = ['.jpg', '.jpeg', '.png'];
        
        formData.screenshot.forEach(file => {
          if (!allowedTypes.includes(file.type)) {
            throw new Error(`Invalid file type: ${file.name}. Only JPG, JPEG, or PNG images are allowed`);
          }
          
          const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
          if (!allowedExtensions.includes(fileExtension)) {
            throw new Error(`Invalid file extension: ${file.name}. Only .jpg, .jpeg, or .png extensions are allowed`);
          }
          
          if (file.size > 10 * 1024 * 1024) {
            throw new Error(`File too large: ${file.name}. Maximum size is 10MB`);
          }
        });
      }

      const formDataToSend = new FormData();
      formDataToSend.append('_method', 'PUT');
      formDataToSend.append('property_name', formData.property_name);
      formDataToSend.append('category', formData.category);
      if (Array.isArray(formData.sub_category)) {
        formData.sub_category.forEach(sc => {
          formDataToSend.append('sub_category[]', sc);
        });
      } else {
        formDataToSend.append('sub_category[]', formData.sub_category);
      }
      formDataToSend.append('incident_date', formData.incident_date);
      formDataToSend.append('incident_time', formData.incident_time);
      formDataToSend.append('incident_location', formData.incident_location);
      formDataToSend.append('incident_reported_by', formData.incident_reported_by);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('persons_involved', formData.persons_involved);
      formDataToSend.append('unit_no', formData.unit_no);
      formDataToSend.append('repeat_offender', formData.repeat_offender);
      
      if (Array.isArray(formData.cctv_link)) {
        formData.cctv_link.forEach(link => {
          if (link) formDataToSend.append('cctv_link[]', link);
        });
      } else if (formData.cctv_link) {
        formDataToSend.append('cctv_link[]', formData.cctv_link);
      }
      
      formDataToSend.append('cctv_time', formData.cctv_time);
      formDataToSend.append('status', formData.status);
      formDataToSend.append('incident_severity', formData.incident_severity);
      formDataToSend.append('report_date', formData.report_date);
      
      if (formData.screenshot && formData.screenshot.length > 0) {
        formData.screenshot.forEach(file => {
          formDataToSend.append('screenshots[]', file, file.name);
        });
      }

      // Handle existing images if editing
      if (formData.existingImages) {
        formData.existingImages.forEach(image => {
          formDataToSend.append('existing_screenshots[]', image);
        });
      }

      const response = await api.post(`/incidents/${formData.id}`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setUsers(prev => prev.map(user => 
        user.id === formData.id ? response.data.data : user
      ));
      setIsFormOpen(false);
      
      if (formData.category !== response.data.data.category) {
        if (formData.category.toLowerCase() === 'incident') {
          setTotalIncidents(prev => prev - 1);
        } else if (formData.category.toLowerCase() === 'violation') {
          setTotalViolations(prev => prev - 1);
        }
        
        if (response.data.data.category.toLowerCase() === 'incident') {
          setTotalIncidents(prev => prev + 1);
        } else if (response.data.data.category.toLowerCase() === 'violation') {
          setTotalViolations(prev => prev + 1);
        }
      }
    } catch (err) {
      if (err.response?.status === 422) {
        const errors = err.response.data.errors;
        const errorMessages = Object.values(errors).flat();
        setError(errorMessages.map(msg => `• ${msg}`).join('\n'));
      } else {
        setError(err.message || 'Error updating incident');
      }
      
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        window.location.href = '/login';
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setIsDetailsOpen(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  const handleDownloadPDF = async (user) => {
    setIsGeneratingPDF(true);
    try {
      // Create a temporary div to hold our PDF content
      const pdfContainer = document.createElement('div');
      pdfContainer.style.cssText = `
        position: fixed;
        left: -10000px;
        top: 0;
        width: 210mm;
        padding: 15px 20px;
        font-family: Calibri, Arial, sans-serif;
        font-size: 11px;
        line-height: 1.3;
        color: #000;
        background: white;
      `;

      const isIncident = user.category?.toLowerCase() === 'incident';
      
      // Function to format ID as INC00001
      const formatIncidentId = (id) => {
        if (!id) return 'N/A';
        const idString = id.toString();
        const paddedId = idString.padStart(5, '0');
        return `INC${paddedId}`;
      };

      const formattedId = formatIncidentId(user.id);

      // Get screenshots data
      const screenshots = user.screenshots || (user.screenshot ? [user.screenshot] : []);
      const hasScreenshots = screenshots && screenshots.length > 0;

      pdfContainer.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #333; padding-bottom: 12px;">
          <h1 style="font-size: 18px; font-weight: bold; margin: 0 0 6px 0; line-height: 1.1;">
            ${isIncident ? 'INCIDENT' : 'VIOLATION'} REPORT DETAILS
          </h1>
          <p style="font-size: 11px; font-weight: bold; margin: 0; line-height: 1.2;">
            ${isIncident ? 'Incident ID' : 'Violation ID'}: ${formattedId}
          </p>
        </div>

        <div style="display: flex; margin-bottom: 20px; gap: 20px;">
          <!-- Left Column - Property Information -->
          <div style="flex: 1;">
            <h2 style="font-size: 11px; font-weight: bold; border-bottom: 1px solid #ccc; margin: 0 0 10px 0; padding-bottom: 10px; line-height: 1.2;">
              Property Information
            </h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; width: 40%; line-height: 1.3;">Property Name:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.property_name || 'N/A'}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; line-height: 1.3;">Tenant's Unit No:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.unit_no || 'N/A'}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; line-height: 1.3;">Repeat Offender:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.repeat_offender || 'No'}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; line-height: 1.3;">Category:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.category || 'N/A'}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; line-height: 1.3;">Sub-Category:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${Array.isArray(user.sub_category) ? user.sub_category.join(', ') : (user.sub_category || 'N/A')}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; line-height: 1.3;">Date of Incident:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.incident_date ? new Date(user.incident_date).toLocaleDateString() : 'N/A'}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; line-height: 1.3;">Time of Incident:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.incident_time || 'N/A'}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; line-height: 1.3;">Incident Location:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.incident_location || 'N/A'}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; line-height: 1.3;">Reported By:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.incident_reported_by || 'N/A'}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; line-height: 1.3;">Report Date:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.report_date ? new Date(user.report_date).toLocaleDateString() : 'N/A'}</td>
              </tr>
            </table>
          </div>

          <!-- Right Column - Status & Media -->
          <div style="flex: 1;">
            <h2 style="font-size: 11px; font-weight: bold; border-bottom: 1px solid #ccc; margin: 0 0 10px 0; padding-bottom: 10px; line-height: 1.2;">
              Status & Media
            </h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; width: 40%; line-height: 1.3;">Status:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.status || 'N/A'}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; line-height: 1.3;">Severity:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.incident_severity || 'N/A'}</td>
              </tr>
              ${user.cctv_time ? `
              <tr>
                <td style="font-weight: bold; padding: 3px 0; vertical-align: top; line-height: 1.3;">CCTV Time:</td>
                <td style="padding: 3px 0; line-height: 1.3;">${user.cctv_time}</td>
              </tr>
              ` : ''}
            </table>

            <!-- Clickable CCTV Links -->
            ${user.cctv_link ? `
            <div style="margin-top: 10px;">
              <div style="font-weight: bold; margin-bottom: 5px; line-height: 1.2;">CCTV Links:</div>
              ${(() => {
                const cctvLinks = Array.isArray(user.cctv_link) ? user.cctv_link : [user.cctv_link];
                const validLinks = cctvLinks.filter(link => link && link.trim() !== '');
                return validLinks.map((link, index) => {
                  // Ensure link has proper protocol
                  const fullLink = link.startsWith('http') ? link : `https://${link}`;
                  return `
                  <div style="margin-bottom: 2px; line-height: 1.3;">
                    <a href="${fullLink}" target="_blank" style="color: #0066cc; text-decoration: underline; cursor: pointer;">
                      Link ${index + 1}
                    </a>
                  </div>`;
                }).join('');
              })()}
            </div>
            ` : ''}
          </div>
        </div>

        <!-- Incident Details -->
        <div style="margin-bottom: 20px;">
          <h2 style="font-size: 11px; font-weight: bold; border-bottom: 1px solid #ccc; margin: 0 0 10px 0; padding-bottom: 10px; line-height: 1.2;">
            Incident Details
          </h2>
          
          <div style="margin-bottom: 12px;">
            <div style="font-weight: bold; margin-bottom: 10px; line-height: 1.2;">Description:</div>
            <div style="background: #f8f9fa; padding: 10px; border-radius: 4px; border: 1px solid #e9ecef; line-height: 1.4;">
              ${user.description || 'No description provided'}
            </div>
          </div>

          ${user.persons_involved ? `
          <div>
            <div style="font-weight: bold; margin-bottom: 10px; line-height: 1.2;">Persons Involved:</div>
            <div style="background: #f8f9fa; padding: 10px; border-radius: 4px; border: 1px solid #e9ecef; line-height: 1.4;">
              ${user.persons_involved}
            </div>
          </div>
          ` : ''}
        </div>
      `;

      // Add the main content to the container
      document.body.appendChild(pdfContainer);

      // Create PDF
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // First, capture the main content (everything except screenshots)
      const mainCanvas = await html2canvas(pdfContainer, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });

      // Remove the main content container
      document.body.removeChild(pdfContainer);

      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (mainCanvas.height * imgWidth) / mainCanvas.width;
      
      // Add main content to PDF
      pdf.addImage(mainCanvas, 'JPEG', 0, 0, imgWidth, imgHeight);

      // Check if we need a new page for screenshots
      let currentYPosition = imgHeight;
      const remainingSpaceOnPage = pageHeight - currentYPosition;
      
      // Calculate required space for screenshots section
      const screenshotSectionHeight = hasScreenshots ? 
        (Math.ceil(screenshots.length / 2) * 40) + 30 : 0; // Approximate height calculation

      // If there are screenshots and not enough space on current page, add a new page
      if (hasScreenshots && remainingSpaceOnPage < screenshotSectionHeight) {
        pdf.addPage();
        currentYPosition = 0;
      }

      // Now add screenshots on a new page if needed
      if (hasScreenshots) {
        // Create a separate container for screenshots
        const screenshotContainer = document.createElement('div');
        screenshotContainer.style.cssText = `
          position: fixed;
          left: -10000px;
          top: 0;
          width: 210mm;
          padding: 15px 20px;
          font-family: Calibri, Arial, sans-serif;
          font-size: 11px;
          line-height: 1.3;
          color: #000;
          background: white;
        `;

        screenshotContainer.innerHTML = `
          <h2 style="font-size: 11px; font-weight: bold; border-bottom: 1px solid #ccc; margin: 0 0 10px 0; padding-bottom: 10px; line-height: 1.2;">
            Screenshots (${screenshots.length})
          </h2>
          <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
            ${screenshots.map(screenshot => `
              <div style="width: 150px; height: 150px; border: 1px solid #ddd; padding: 5px; background: #f8f9fa; margin-bottom: 10px;">
                <img 
                  src="https://demo2.enhancor.com/public/storage/${screenshot}" 
                  alt="Screenshot" 
                  style="width: 100%; height: 100%; object-fit: contain;"
                  onerror="this.style.display='none'"
                />
              </div>
            `).join('')}
          </div>
        `;

        document.body.appendChild(screenshotContainer);

        const screenshotCanvas = await html2canvas(screenshotContainer, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff'
        });

        document.body.removeChild(screenshotContainer);

        const screenshotImgHeight = (screenshotCanvas.height * imgWidth) / screenshotCanvas.width;

        // Add screenshots to PDF (either on current page or new page)
        pdf.addImage(screenshotCanvas, 'JPEG', 0, currentYPosition, imgWidth, screenshotImgHeight);
      }

      pdf.save(`${isIncident ? 'incident' : 'violation'}_report_${formattedId}.pdf`);

    } catch (err) {
      console.error('PDF Generation Error:', err);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleDownloadExcel = async (user) => {
    setIsGeneratingExcel(true);
    try {
      const isIncident = user.category.toLowerCase() === 'incident';
      
      const data = [
        [`${isIncident ? 'Incident ID' : 'Violation ID'}`, user.id],
        ['Property Name', user.property_name],
        ['Category', user.category],
        ['Sub-Category', Array.isArray(user.sub_category) ? user.sub_category.join(', ') : user.sub_category],
        ['Incident Date', user.incident_date],
        ['Incident Time', user.incident_time],
        ['Location', user.incident_location],
        ['Reported By', user.incident_reported_by],
        ['Report Date', user.report_date],
        ['Status', user.status],
        ['Severity', user.incident_severity],
        ['Description', user.description],
        ['Persons Involved', user.persons_involved],
        ['Unit No', user.unit_no],
        ['Repeat Offender', user.repeat_offender],
        ['CCTV Links', Array.isArray(user.cctv_link) ? user.cctv_link.join('\n') : user.cctv_link],
        ['CCTV Time', user.cctv_time]
      ];
      
      const ws = XLSX.utils.aoa_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Incident Report");
      XLSX.writeFile(wb, `${isIncident ? 'incident' : 'violation'}_report_${user.id || Date.now()}.xlsx`);
    } catch (error) {
      console.error('Error generating Excel:', error);
      setError('Failed to generate Excel file. Please try again.');
    } finally {
      setIsGeneratingExcel(false);
    }
  };

  const filteredUsers = users.filter(user =>
    user.property_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (Array.isArray(user.sub_category) 
      ? user.sub_category.some(sc => sc.toLowerCase().includes(searchTerm.toLowerCase()))
      : user.sub_category?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    user.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.incident_severity?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.unit_no?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.repeat_offender?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div 
      className={`transition-all duration-300 ${isSidebarOpen ? 'ml-0' : 'ml-0'} p-8 bg-gray-50 min-h-screen`}
      style={{ fontFamily: 'Calibri, sans-serif', fontSize: '11px' }}
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'inherit' }}>Incident Reports</h1>
          <p className="text-gray-500 mt-1">List of all incidents</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setSelectedUser(null);
            setIsFormOpen(true);
          }}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-3 rounded-lg shadow-md flex items-center space-x-2"
          disabled={isLoading}
          style={{ fontSize: '11px' }}
        >
          <FiPlus className="text-lg" />
          <span className="font-medium">New Incident</span>
        </motion.button>
      </div>
      
      {error && (
        <div 
          className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 whitespace-pre-line"
          style={{ fontSize: '11px' }}
        >
          {error}
        </div>
      )}
      
      <div 
        className="bg-white rounded-xl shadow-sm p-6 mb-8"
        style={{ fontSize: '11px' }}
      >
        <div className="relative max-w-md mb-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search incidents..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
            style={{ fontSize: '11px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        {isLoading && users.length === 0 ? (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <UserTable 
            users={filteredUsers} 
            onView={handleViewUser}
            onEdit={handleEditUser}
            onDownloadPDF={handleDownloadPDF}
            onDownloadExcel={handleDownloadExcel}
          />
        )}
      </div>
      
      {isFormOpen && (
        <UserForm 
          initialData={selectedUser}
          onClose={() => {
            setIsFormOpen(false);
            setSelectedUser(null);
          }} 
          onSubmit={selectedUser ? handleUpdateUser : handleAddUser}
          isLoading={isLoading}
        />
      )}
      
      {isDetailsOpen && selectedUser && (
        <UserDetails 
          user={selectedUser}
          onClose={() => setIsDetailsOpen(false)}
          onDownloadPDF={handleDownloadPDF}
          onDownloadExcel={handleDownloadExcel}
          isGeneratingPDF={isGeneratingPDF}
          isGeneratingExcel={isGeneratingExcel}
        />
      )}
    </div>
  );
};

export default Users;