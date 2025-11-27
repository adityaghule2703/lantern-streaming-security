// import React, { useState, useEffect, useRef } from 'react';
// import axios from 'axios';

// const UserForm = ({ initialData, onClose, onSubmit, isLoading }) => {
//   // Function to get the last day of current month for date restriction
//   const getLastDayOfCurrentMonth = () => {
//     const now = new Date();
//     return new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
//   };

//   const [maxDate] = useState(getLastDayOfCurrentMonth());
//   const [isDragOver, setIsDragOver] = useState(false);
//   const fileInputRef = useRef(null);
  
//   // Function to format date from API to input format (YYYY-MM-DD)
//   const formatDateForInput = (dateString) => {
//     if (!dateString) return '';
//     try {
//       const date = new Date(dateString);
//       if (isNaN(date.getTime())) return ''; // Invalid date
//       const year = date.getFullYear();
//       const month = String(date.getMonth() + 1).padStart(2, '0');
//       const day = String(date.getDate()).padStart(2, '0');
//       return `${year}-${month}-${day}`;
//     } catch (e) {
//       console.error('Error formatting date:', e);
//       return '';
//     }
//   };

//   // Initialize form state
//   const [formData, setFormData] = useState({
//     id: initialData?.id || null,
//     property_name: initialData?.property_name || '',
//     category: initialData?.category || '',
//     sub_category: initialData?.sub_category || [],
//     incident_date: formatDateForInput(initialData?.incident_date),
//     incident_time: initialData?.incident_time || '',
//     incident_location: initialData?.incident_location || '',
//     incident_reported_by: initialData?.incident_reported_by || '',
//     description: initialData?.description || '',
//     persons_involved: initialData?.persons_involved || '',
//     tenants_name: initialData?.tenants_name || 'Not Available', // Default value set here
//     unit_no: initialData?.unit_no || '',
//     cctv_link: initialData?.cctv_link || [],
//     cctv_time: initialData?.cctv_time || '',
//     screenshot: [],
//     status: initialData?.status || 'Pending',
//     incident_severity: initialData?.incident_severity || 'Medium',
//     report_date: formatDateForInput(initialData?.report_date) || new Date().toISOString().split('T')[0]
//   });

//   const [error, setError] = useState(null);
//   const [properties, setProperties] = useState([]);
//   const [existingImages, setExistingImages] = useState(initialData?.screenshots || []);
//   const [isSubCategoryOpen, setIsSubCategoryOpen] = useState(false);
//   const [customSubCategory, setCustomSubCategory] = useState('');
//   const [showCustomInput, setShowCustomInput] = useState(false);
//   const dropdownRef = useRef(null);

//   const categoryTypes = {
//     'Violation': [
//       'Alcohol', 'Altercation', 'Damage to Surrounding Areas', 'Disposal',
//       'Gambling', 'Graffiti', 'Improper Garbage/Waste', 'Loitering',
//       'Nuisance', 'Obstruction in Public Area', 'Public Defecation - Pet',
//       'Public Defecation/Urination', 'Safety Hazard', 'Sanitation Violation',
//       'Sexual Activity In Public', 'Smoking In Public Area', 'Tampering',
//       'Trespassing', 'Unauthorized Access', 'Unauthorized Bbq',
//       'Unauthorized Pet(s)', 'Unauthorized Tenant(s)', 'Unauthorized Vehicle',
//       'Unleashed Dogs', 'Vandalism', 'Vomiting', 'Animal Cruelty',
//       'Indecent Exposure', 'Threatening Other Persons', 'Threats to Staff',
//       'Unattended Child', 'Menacing', 'Missing Package', 'Lost Item(s)', 'Other'
//     ],
//     'Incident': [
//       'Flood', 'Reckless Endangerment', 'Arson', 'Assault (no weapon)',
//       'Assault (with weapon)', 'Breaking & Entering', 'Burglary',
//       'Criminal Mischief', 'Domestic violence', 'Drug Trafficking',
//       'Drug Use', 'Robbery', 'Theft', 'Arrest', 'Arrest - Unknown Reason',
//       'Arrest Warrant', 'Automobile Accident', 'Child Abuse/Neglect',
//       'Dead On Arrival', 'EMS on Site', 'Eviction', 'Fire Incident',
//       'Firearm/Weapons', 'Grand Larceny', 'Harrassment', 'Homicide',
//       'Injury', 'Investigation Inquiry', 'Larceny', 'Medical Emergency',
//       'Missing Person(s)', 'Offsite Crime', 'PD/FD onsite',
//       'Police Footage Submission', 'Prostitution', 'Public Submission',
//       'Search Warrant', 'Sexual Assault', 'Shooting', 'Slip & Fall',
//       'Stuck In Elevator', 'Subpoena', 'Suicide', 'Unknown', 'Other'
//     ]
//   };

//   const severityOptions = ['Low', 'Medium', 'High', 'Critical'];

//   useEffect(() => {
//     const fetchProperties = async () => {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         setError('Authorization token not found. Please log in again.');
//         return;
//       }

//       try {
//         const res = await axios.get('https://demo2.enhancor.com/public/api/properties', {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         });

//         const propertyList =
//           Array.isArray(res.data) ? res.data :
//           Array.isArray(res.data.properties) ? res.data.properties :
//           Array.isArray(res.data.data) ? res.data.data : [];

//         setProperties(propertyList);
//       } catch (err) {
//         console.error('Error fetching properties:', err);
//         setError('Failed to load property list.');
//       }
//     };

//     fetchProperties();
//   }, []);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsSubCategoryOpen(false);
//         setShowCustomInput(false);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   // Drag and drop handlers
//   const handleDragOver = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragOver(true);
//   };

//   const handleDragEnter = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragOver(true);
//   };

//   const handleDragLeave = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
    
//     // Only set drag over to false if leaving the drop zone
//     if (!e.currentTarget.contains(e.relatedTarget)) {
//       setIsDragOver(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragOver(false);

//     const files = Array.from(e.dataTransfer.files);
//     processFiles(files);
//   };

//   // Helper function to process files (used by both drag drop and file input)
//   const processFiles = (files) => {
//     const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
//     const allowedExtensions = ['.jpg', '.jpeg', '.png'];
//     const maxSize = 10 * 1024 * 1024; // 10MB

//     const validFiles = files.filter(file => {
//       if (!allowedTypes.includes(file.type)) {
//         setError(`Invalid file type: ${file.name}. Only JPG, JPEG, or PNG images are allowed`);
//         return false;
//       }
//       const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
//       if (!allowedExtensions.includes(fileExtension)) {
//         setError(`Invalid file extension: ${file.name}. Only .jpg, .jpeg, or .png extensions are allowed`);
//         return false;
//       }
//       if (file.size > maxSize) {
//         setError(`File too large: ${file.name}. Maximum size is 10MB`);
//         return false;
//       }
//       return true;
//     });

//     if (validFiles.length > 0) {
//       setFormData(prev => ({ 
//         ...prev, 
//         screenshot: [...prev.screenshot, ...validFiles] 
//       }));
//       setError(null);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
    
//     if (name === 'category') {
//       setFormData(prev => ({ 
//         ...prev, 
//         category: value,
//         sub_category: [],
//       }));
//       setIsSubCategoryOpen(false);
//       setShowCustomInput(false);
//     } else {
//       setFormData(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleSubCategoryChange = (subCat) => {
//     if (subCat === 'Other') {
//       setShowCustomInput(true);
//       return;
//     }

//     setFormData(prev => {
//       const newSubCategories = prev.sub_category.includes(subCat)
//         ? prev.sub_category.filter(item => item !== subCat)
//         : [...prev.sub_category, subCat];
      
//       return {
//         ...prev,
//         sub_category: newSubCategories
//       };
//     });
//   };

//   const handleCustomSubCategorySubmit = () => {
//     if (customSubCategory.trim()) {
//       setFormData(prev => ({
//         ...prev,
//         sub_category: [...prev.sub_category, customSubCategory]
//       }));
//       setCustomSubCategory('');
//       setShowCustomInput(false);
//     }
//   };

//   const toggleSubCategoryDropdown = () => {
//     if (formData.category && !isLoading) {
//       setIsSubCategoryOpen(!isSubCategoryOpen);
//       setShowCustomInput(false);
//     }
//   };

//   const handleFileChange = (e) => {
//     const files = Array.from(e.target.files);
//     processFiles(files);
    
//     // Reset file input to allow uploading same file again
//     if (fileInputRef.current) {
//       fileInputRef.current.value = '';
//     }
//   };

//   const removeImage = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       screenshot: prev.screenshot.filter((_, i) => i !== index)
//     }));
//   };

//   const removeExistingImage = (index) => {
//     setExistingImages(prev => prev.filter((_, i) => i !== index));
//   };

//   const addCctvLink = () => {
//     setFormData(prev => ({
//       ...prev,
//       cctv_link: [...prev.cctv_link, '']
//     }));
//   };

//   const removeCctvLink = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       cctv_link: prev.cctv_link.filter((_, i) => i !== index)
//     }));
//   };

//   const handleCctvLinkChange = (index, value) => {
//     const newLinks = [...formData.cctv_link];
//     newLinks[index] = value;
//     setFormData(prev => ({
//       ...prev,
//       cctv_link: newLinks
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     const requiredFields = [
//       'property_name', 
//       'category', 
//       'sub_category',
//       'incident_date',
//       'incident_time',
//       'incident_location',
//       'incident_reported_by',
//       'description',
//       'incident_severity',
//       'report_date'
//     ];

//     const missingFields = requiredFields.filter(field => {
//       if (Array.isArray(formData[field])) {
//         return formData[field].length === 0;
//       }
//       return !formData[field];
//     });

//     if (missingFields.length > 0) {
//       setError(`Missing required fields: ${missingFields.join(', ')}`);
//       return;
//     }

//     onSubmit({
//       ...formData,
//       existingImages: existingImages,
//       sub_category: formData.sub_category,
//       cctv_link: formData.cctv_link
//     });
//   };

//   const renderSubCategoryOptions = () => {
//     return (
//       <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none">
//         {categoryTypes[formData.category]?.map((subCat) => (
//           <div 
//             key={subCat} 
//             className="relative flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
//             onClick={() => handleSubCategoryChange(subCat)}
//           >
//             <input
//               type="checkbox"
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//               checked={formData.sub_category.includes(subCat)}
//               onChange={() => {}}
//             />
//             <span className="ml-3 text-gray-700">{subCat}</span>
//           </div>
//         ))}
        
//         {showCustomInput && (
//           <div className="p-3 border-t border-gray-200">
//             <div className="flex">
//               <input
//                 type="text"
//                 value={customSubCategory}
//                 onChange={(e) => setCustomSubCategory(e.target.value)}
//                 placeholder="Enter custom sub-category"
//                 className="flex-1 px-2 py-1 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-500"
//               />
//               <button
//                 type="button"
//                 onClick={handleCustomSubCategorySubmit}
//                 className="px-3 py-1 bg-blue-500 text-white rounded-r-md hover:bg-blue-600"
//               >
//                 Add
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-start justify-start pt-16 pl-1">
//       <div 
//         className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-sm"
//         onClick={onClose}
//         style={{ left: '288px', top: '64px' }}
//       />
      
//       <div 
//         className="relative bg-white rounded-lg shadow-xl p-6 w-full border border-gray-200 ml-72 mt-4"
//         style={{ 
//           width: 'calc(100% - 288px)',
//           height: 'calc(100vh - 80px)',
//           overflowY: 'auto'
//         }}
//       >
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-2xl font-semibold text-gray-800">
//             {initialData ? 'Edit Incident Report' : 'Incident Report Form'}
//           </h3>
//           <button 
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 transition-colors"
//             disabled={isLoading}
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

//         {error && (
//           <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-md whitespace-pre-line">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Property Name */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Property Name *</label>
//               <select
//                 name="property_name"
//                 value={formData.property_name}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isLoading}
//               >
//                 <option value="">Select Property</option>
//                 {properties.map((property, idx) => (
//                   <option key={idx} value={property.property_name || property.name}>
//                     {property.property_name || property.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Report Date */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Report Date *</label>
//               <input
//                 type="date"
//                 name="report_date"
//                 value={formData.report_date || ''}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isLoading}
//                 max={maxDate}
//               />
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
//                 <select
//                   name="category"
//                   value={formData.category}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 >
//                   <option value="">Select Category</option>
//                   <option value="Violation">Violation</option>
//                   <option value="Incident">Incident</option>
//                 </select>
//               </div>

//               <div className="relative" ref={dropdownRef}>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Sub-Category *</label>
//                 <div 
//                   className={`w-full px-3 py-2 border ${formData.category ? 'bg-white' : 'bg-gray-100'} border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer ${isLoading ? 'opacity-50' : ''}`}
//                   onClick={toggleSubCategoryDropdown}
//                 >
//                   {formData.sub_category.length > 0 
//                     ? formData.sub_category.join(', ') 
//                     : 'Select Sub-Category'}
//                 </div>
                
//                 {isSubCategoryOpen && formData.category && renderSubCategoryOptions()}
//               </div>
//             </div>

//             {/* Date and Time */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Date of Incident *</label>
//                 <input
//                   type="date"
//                   name="incident_date"
//                   value={formData.incident_date || ''}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                   max={maxDate}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Time of Incident *</label>
//                 <input
//                   type="time"
//                   name="incident_time"
//                   value={formData.incident_time || ''}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Incident Location *</label>
//               <input
//                 type="text"
//                 name="incident_location"
//                 value={formData.incident_location}
//                 onChange={handleChange}
//                 placeholder='Enter the specific location where the incident occurred'
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isLoading}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Incident Reported By *</label>
//               <select
//                 name="incident_reported_by"
//                 value={formData.incident_reported_by}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isLoading}
//               >
//                 <option value="">Select Reporter</option>
//                 <option value="Live Monitoring">Live Monitoring</option>
//                 <option value="Virtual Tour">Virtual Tour</option>
//                 <option value="Email Alerts">Email Alerts</option>
//                 <option value="Deep Search Investigation">Deep Search Investigation</option>
//                 <option value="Community Manager">Community Manager</option>
//                 <option value="Assistant CM">Assistant CM</option>
//                 <option value="Regional Manager">Regional Manager</option>
//                 <option value="VP Security">VP Security</option>
//               </select>
//             </div>

//             {/* Incident Severity */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Incident Severity *</label>
//               <select
//                 name="incident_severity"
//                 value={formData.incident_severity}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isLoading}
//               >
//                 {severityOptions.map(severity => (
//                   <option key={severity} value={severity}>{severity}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Status */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Status *</label>
//               <select
//                 name="status"
//                 value={formData.status}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isLoading}
//               >
//                 <option value="Pending">Pending</option>
//                 <option value="In Progress">In Progress</option>
//                 <option value="Completed">Completed</option>
//                 <option value="Escalated">Escalated</option>
//               </select>
//             </div>

//             {/* Description */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1">Description of Incident *</label>
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleChange}
//                 placeholder='Provide a detailed description (1000-1200 words) of what occurred'
//                 required
//                 rows={8}
//                 maxLength={1200}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isLoading}
//               />
//               <p className="text-xs text-gray-500 mt-1">
//                 {formData.description.length}/1200 characters
//               </p>
//             </div>

//             {/* Persons Involved */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1">Persons Involved</label>
//               <textarea
//                 name="persons_involved"
//                 value={formData.persons_involved}
//                 onChange={handleChange}
//                 placeholder='List names, roles, and contact information of individuals involved or witnesses.'
//                 rows={3}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isLoading}
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Tenant's Name</label>
//               <input
//                 type="text"
//                 name="tenants_name"
//                 value={formData.tenants_name}
//                 onChange={handleChange}
//                 placeholder='Enter tenant name if applicable'
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isLoading}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Unit Number</label>
//               <input
//                 type="text"
//                 name="unit_no"
//                 value={formData.unit_no}
//                 onChange={handleChange}
//                 placeholder='Enter unit number if applicable'
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isLoading}
//               />
//             </div>

//             {/* CCTV Info */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1">CCTV Footage Links</label>
//               <div className="space-y-2">
//                 {formData.cctv_link.length === 0 ? (
//                   <div className="flex items-center space-x-2">
//                     <input
//                       type="url"
//                       value=""
//                       onChange={(e) => handleCctvLinkChange(0, e.target.value)}
//                       placeholder='Provide link to footage if available'
//                       className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       disabled={isLoading}
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setFormData(prev => ({ ...prev, cctv_link: [''] }))}
//                       className="p-2 text-gray-400 hover:text-gray-600"
//                       disabled={isLoading}
//                     >
//                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                       </svg>
//                     </button>
//                   </div>
//                 ) : (
//                   <>
//                     {formData.cctv_link.map((link, index) => (
//                       <div key={index} className="flex items-center space-x-2">
//                         <input
//                           type="url"
//                           value={link}
//                           onChange={(e) => handleCctvLinkChange(index, e.target.value)}
//                           placeholder='Provide link to footage if available'
//                           className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                           disabled={isLoading}
//                         />
//                         <button
//                           type="button"
//                           onClick={() => removeCctvLink(index)}
//                           className="p-2 text-red-500 hover:text-red-700"
//                           disabled={isLoading}
//                         >
//                           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                           </svg>
//                         </button>
//                         {index === formData.cctv_link.length - 1 && (
//                           <button
//                             type="button"
//                             onClick={addCctvLink}
//                             className="p-2 text-green-500 hover:text-green-700"
//                             disabled={isLoading}
//                           >
//                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                             </svg>
//                           </button>
//                         )}
//                       </div>
//                     ))}
//                   </>
//                 )}
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">CCTV Footage Time/Duration</label>
//               <input
//                 type="text"
//                 name="cctv_time"
//                 value={formData.cctv_time}
//                 onChange={handleChange}
//                 placeholder='Specify the time and duration of relevant footage'
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 disabled={isLoading}
//               />
//             </div>

//             {/* Screenshots with Drag and Drop */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1">Screenshots/Photos</label>
//               <div
//                 className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md transition-colors ${
//                   isDragOver 
//                     ? 'border-blue-500 bg-blue-50' 
//                     : 'border-gray-300'
//                 }`}
//                 onDragOver={handleDragOver}
//                 onDragEnter={handleDragEnter}
//                 onDragLeave={handleDragLeave}
//                 onDrop={handleDrop}
//               >
//                 <div className="space-y-1 text-center">
//                   <svg
//                     className={`mx-auto h-12 w-12 ${
//                       isDragOver ? 'text-blue-400' : 'text-gray-400'
//                     }`}
//                     stroke="currentColor"
//                     fill="none"
//                     viewBox="0 0 48 48"
//                     aria-hidden="true"
//                   >
//                     <path
//                       d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
//                       strokeWidth={2}
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                   <div className="flex text-sm text-gray-600 justify-center">
//                     <label
//                       htmlFor="file-upload"
//                       className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
//                     >
//                       <span>Upload files</span>
//                       <input
//                         id="file-upload"
//                         ref={fileInputRef}
//                         name="file-upload"
//                         type="file"
//                         className="sr-only"
//                         multiple
//                         accept="image/jpeg, image/jpg, image/png"
//                         onChange={handleFileChange}
//                         disabled={isLoading}
//                       />
//                     </label>
//                     <p className="pl-1">or drag and drop</p>
//                   </div>
//                   <p className="text-xs text-gray-500">JPEG, JPG, PNG up to 10MB</p>
//                   {isDragOver && (
//                     <p className="text-xs text-blue-500 font-medium">Drop files here...</p>
//                   )}
//                 </div>
//               </div>

//               {(existingImages.length > 0 || formData.screenshot.length > 0) && (
//                 <div className="mt-4">
//                   <h4 className="text-sm font-medium text-gray-700 mb-2">
//                     {existingImages.length > 0 ? 'Existing Images' : 'Uploaded Images'} ({existingImages.length + formData.screenshot.length})
//                   </h4>
//                   <div className="grid grid-cols-3 gap-2">
//                     {existingImages.map((image, index) => (
//                       <div key={`existing-${index}`} className="relative group">
//                         <img
//                           src={`https://demo2.enhancor.com/public/storage/${image}`}
//                           alt={`Existing Screenshot ${index + 1}`}
//                           className="h-24 w-full object-cover rounded border border-gray-200"
//                           onError={(e) => {
//                             e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
//                           }}
//                         />
//                         <button
//                           type="button"
//                           onClick={() => removeExistingImage(index)}
//                           className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
//                           disabled={isLoading}
//                         >
//                           <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                           </svg>
//                         </button>
//                         <p className="text-xs truncate mt-1">Existing Image {index + 1}</p>
//                       </div>
//                     ))}
//                     {formData.screenshot.map((file, index) => (
//                       <div key={`new-${index}`} className="relative group">
//                         <img
//                           src={URL.createObjectURL(file)}
//                           alt={`New Screenshot ${index + 1}`}
//                           className="h-24 w-full object-cover rounded border border-gray-200"
//                         />
//                         <button
//                           type="button"
//                           onClick={() => removeImage(index)}
//                           className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
//                           disabled={isLoading}
//                         >
//                           <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                           </svg>
//                         </button>
//                         <p className="text-xs truncate mt-1">{file.name}</p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="flex justify-end space-x-4 pt-4 pb-4">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
//               disabled={isLoading}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//               disabled={isLoading}
//             >
//               {isLoading ? 'Submitting...' : initialData ? 'Update Report' : 'Submit Report'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default UserForm;











// import React, { useState, useEffect, useRef } from 'react';
// import axios from 'axios';

// const UserForm = ({ initialData, onClose, onSubmit, isLoading }) => {
  
//   const getLastDayOfCurrentMonth = () => {
//     const now = new Date();
//     return new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
//   };

//   const [maxDate] = useState(getLastDayOfCurrentMonth());
//   const [isDragOver, setIsDragOver] = useState(false);
//   const fileInputRef = useRef(null);
  
 
//   const formatDateForInput = (dateString) => {
//   if (!dateString) return '';
//   try {
    
//     const date = new Date(dateString);
    
   
//     if (isNaN(date.getTime())) return '';
    
    
//     const year = date.getUTCFullYear();
//     const month = String(date.getUTCMonth() + 1).padStart(2, '0');
//     const day = String(date.getUTCDate()).padStart(2, '0');
    
//     return `${year}-${month}-${day}`;
//   } catch (e) {
//     console.error('Error formatting date:', e);
//     return '';
//   }
// };

 
//   const [formData, setFormData] = useState({
//     id: initialData?.id || null,
//     property_name: initialData?.property_name || '',
//     category: initialData?.category || '',
//     sub_category: initialData?.sub_category || [],
//     incident_date: formatDateForInput(initialData?.incident_date),
//     incident_time: initialData?.incident_time || '',
//     incident_location: initialData?.incident_location || '',
//     incident_reported_by: initialData?.incident_reported_by || '',
//     description: initialData?.description || '',
//     persons_involved: initialData?.persons_involved || '',
//     tenants_name: initialData?.tenants_name || 'Not Available', 
//     unit_no: initialData?.unit_no || '',
//     cctv_link: initialData?.cctv_link || [],
//     cctv_time: initialData?.cctv_time || '',
//     screenshot: [],
//     status: initialData?.status || 'Pending',
//     incident_severity: initialData?.incident_severity || 'Medium',
//     report_date: formatDateForInput(initialData?.report_date) || new Date().toISOString().split('T')[0]
//   });

//   const [error, setError] = useState(null);
//   const [properties, setProperties] = useState([]);
//   const [existingImages, setExistingImages] = useState(initialData?.screenshots || []);
//   const [isSubCategoryOpen, setIsSubCategoryOpen] = useState(false);
//   const [customSubCategory, setCustomSubCategory] = useState('');
//   const [showCustomInput, setShowCustomInput] = useState(false);
//   const dropdownRef = useRef(null);

//   const categoryTypes = {
//     'Violation': [
//       'Alcohol', 'Altercation', 'Damage to Surrounding Areas', 'Disposal',
//       'Gambling', 'Graffiti', 'Improper Garbage/Waste', 'Loitering',
//       'Nuisance', 'Obstruction in Public Area', 'Public Defecation - Pet',
//       'Public Defecation/Urination', 'Safety Hazard', 'Sanitation Violation',
//       'Sexual Activity In Public', 'Smoking In Public Area', 'Tampering',
//       'Trespassing', 'Unauthorized Access', 'Unauthorized Bbq',
//       'Unauthorized Pet(s)', 'Unauthorized Tenant(s)', 'Unauthorized Vehicle',
//       'Unleashed Dogs', 'Vandalism', 'Vomiting', 'Animal Cruelty',
//       'Indecent Exposure', 'Threatening Other Persons', 'Threats to Staff',
//       'Unattended Child', 'Menacing', 'Missing Package', 'Lost Item(s)', 'Other'
//     ],
//     'Incident': [
//       'Flood', 'Reckless Endangerment', 'Arson', 'Assault (no weapon)',
//       'Assault (with weapon)', 'Breaking & Entering', 'Burglary',
//       'Criminal Mischief', 'Domestic violence', 'Drug Trafficking',
//       'Drug Use', 'Robbery', 'Theft', 'Arrest', 'Arrest - Unknown Reason',
//       'Arrest Warrant', 'Automobile Accident', 'Child Abuse/Neglect',
//       'Dead On Arrival', 'EMS on Site', 'Eviction', 'Fire Incident',
//       'Firearm/Weapons', 'Grand Larceny', 'Harrassment', 'Homicide',
//       'Injury', 'Investigation Inquiry', 'Larceny', 'Medical Emergency',
//       'Missing Person(s)', 'Offsite Crime', 'PD/FD onsite',
//       'Police Footage Submission', 'Prostitution', 'Public Submission',
//       'Search Warrant', 'Sexual Assault', 'Shooting', 'Slip & Fall',
//       'Stuck In Elevator', 'Subpoena', 'Suicide', 'Unknown', 'Other'
//     ]
//   };

//   const severityOptions = ['Low', 'Medium', 'High', 'Critical'];

//   useEffect(() => {
//     const fetchProperties = async () => {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         setError('Authorization token not found. Please log in again.');
//         return;
//       }

//       try {
//         const res = await axios.get('https://demo2.enhancor.com/public/api/properties', {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         });

//         const propertyList =
//           Array.isArray(res.data) ? res.data :
//           Array.isArray(res.data.properties) ? res.data.properties :
//           Array.isArray(res.data.data) ? res.data.data : [];

//         setProperties(propertyList);
//       } catch (err) {
//         console.error('Error fetching properties:', err);
//         setError('Failed to load property list.');
//       }
//     };

//     fetchProperties();
//   }, []);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsSubCategoryOpen(false);
//         setShowCustomInput(false);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

  
//   const handleDragOver = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragOver(true);
//   };

//   const handleDragEnter = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragOver(true);
//   };

//   const handleDragLeave = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
    
    
//     if (!e.currentTarget.contains(e.relatedTarget)) {
//       setIsDragOver(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragOver(false);

//     const files = Array.from(e.dataTransfer.files);
//     processFiles(files);
//   };

  
//   const processFiles = (files) => {
//     const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
//     const allowedExtensions = ['.jpg', '.jpeg', '.png'];
//     const maxSize = 10 * 1024 * 1024; 

//     const validFiles = files.filter(file => {
//       if (!allowedTypes.includes(file.type)) {
//         setError(`Invalid file type: ${file.name}. Only JPG, JPEG, or PNG images are allowed`);
//         return false;
//       }
//       const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
//       if (!allowedExtensions.includes(fileExtension)) {
//         setError(`Invalid file extension: ${file.name}. Only .jpg, .jpeg, or .png extensions are allowed`);
//         return false;
//       }
//       if (file.size > maxSize) {
//         setError(`File too large: ${file.name}. Maximum size is 10MB`);
//         return false;
//       }
//       return true;
//     });

//     if (validFiles.length > 0) {
//       setFormData(prev => ({ 
//         ...prev, 
//         screenshot: [...prev.screenshot, ...validFiles] 
//       }));
//       setError(null);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
    
//     if (name === 'category') {
//       setFormData(prev => ({ 
//         ...prev, 
//         category: value,
//         sub_category: [],
//       }));
//       setIsSubCategoryOpen(false);
//       setShowCustomInput(false);
//     } else {
//       setFormData(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleSubCategoryChange = (subCat) => {
//     if (subCat === 'Other') {
//       setShowCustomInput(true);
//       return;
//     }

//     setFormData(prev => {
//       const newSubCategories = prev.sub_category.includes(subCat)
//         ? prev.sub_category.filter(item => item !== subCat)
//         : [...prev.sub_category, subCat];
      
//       return {
//         ...prev,
//         sub_category: newSubCategories
//       };
//     });
//   };

//   const handleCustomSubCategorySubmit = () => {
//     if (customSubCategory.trim()) {
//       setFormData(prev => ({
//         ...prev,
//         sub_category: [...prev.sub_category, customSubCategory]
//       }));
//       setCustomSubCategory('');
//       setShowCustomInput(false);
//     }
//   };

//   const toggleSubCategoryDropdown = () => {
//     if (formData.category && !isLoading) {
//       setIsSubCategoryOpen(!isSubCategoryOpen);
//       setShowCustomInput(false);
//     }
//   };

//   const handleFileChange = (e) => {
//     const files = Array.from(e.target.files);
//     processFiles(files);
    
    
//     if (fileInputRef.current) {
//       fileInputRef.current.value = '';
//     }
//   };

//   const removeImage = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       screenshot: prev.screenshot.filter((_, i) => i !== index)
//     }));
//   };

//   const removeExistingImage = (index) => {
//     setExistingImages(prev => prev.filter((_, i) => i !== index));
//   };

//   const addCctvLink = () => {
//     setFormData(prev => ({
//       ...prev,
//       cctv_link: [...prev.cctv_link, '']
//     }));
//   };

//   const removeCctvLink = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       cctv_link: prev.cctv_link.filter((_, i) => i !== index)
//     }));
//   };

//   const handleCctvLinkChange = (index, value) => {
//     const newLinks = [...formData.cctv_link];
//     newLinks[index] = value;
//     setFormData(prev => ({
//       ...prev,
//       cctv_link: newLinks
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     const requiredFields = [
//       'property_name', 
//       'category', 
//       'sub_category',
//       'incident_date',
//       'incident_time',
//       'incident_location',
//       'incident_reported_by',
//       'description',
//       'incident_severity',
//       'report_date'
//     ];

//     const missingFields = requiredFields.filter(field => {
//       if (Array.isArray(formData[field])) {
//         return formData[field].length === 0;
//       }
//       return !formData[field];
//     });

//     if (missingFields.length > 0) {
//       setError(`Missing required fields: ${missingFields.join(', ')}`);
//       return;
//     }

//     onSubmit({
//       ...formData,
//       existingImages: existingImages,
//       sub_category: formData.sub_category,
//       cctv_link: formData.cctv_link
//     });
//   };

//   const renderSubCategoryOptions = () => {
//     return (
//       <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none">
//         {categoryTypes[formData.category]?.map((subCat) => (
//           <div 
//             key={subCat} 
//             className="relative flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
//             onClick={() => handleSubCategoryChange(subCat)}
//           >
//             <input
//               type="checkbox"
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//               checked={formData.sub_category.includes(subCat)}
//               onChange={() => {}}
//             />
//             <span className="ml-3 text-gray-700" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>{subCat}</span>
//           </div>
//         ))}
        
//         {showCustomInput && (
//           <div className="p-3 border-t border-gray-200">
//             <div className="flex">
//               <input
//                 type="text"
//                 value={customSubCategory}
//                 onChange={(e) => setCustomSubCategory(e.target.value)}
//                 placeholder="Enter custom sub-category"
//                 className="flex-1 px-2 py-1 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               />
//               <button
//                 type="button"
//                 onClick={handleCustomSubCategorySubmit}
//                 className="px-3 py-1 bg-blue-500 text-white rounded-r-md hover:bg-blue-600"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               >
//                 Add
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-start justify-start pt-16 pl-1" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//       <div 
//         className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-sm"
//         onClick={onClose}
//         style={{ left: '288px', top: '64px' }}
//       />
      
//       <div 
//         className="relative bg-white rounded-lg shadow-xl p-6 w-full border border-gray-200 ml-72 mt-4"
//         style={{ 
//           width: 'calc(100% - 288px)',
//           height: 'calc(100vh - 80px)',
//           overflowY: 'auto'
//         }}
//       >
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-2xl font-semibold text-gray-800" style={{ fontFamily: 'inherit' }}>
//             {initialData ? 'Edit Incident Report' : 'Incident Report Form'}
//           </h3>
//           <button 
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 transition-colors"
//             disabled={isLoading}
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

//         {error && (
//           <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-md whitespace-pre-line" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Name *</label>
//               <select
//                 name="property_name"
//                 value={formData.property_name}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 disabled={isLoading}
//               >
//                 <option value="">Select Property</option>
//                 {properties.map((property, idx) => (
//                   <option key={idx} value={property.property_name || property.name}>
//                     {property.property_name || property.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

            
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Report Date *</label>
//               <input
//                 type="date"
//                 name="report_date"
//                 value={formData.report_date || ''}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 disabled={isLoading}
//                 max={maxDate}
//               />
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Category *</label>
//                 <select
//                   name="category"
//                   value={formData.category}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                   disabled={isLoading}
//                 >
//                   <option value="">Select Category</option>
//                   <option value="Violation">Violation</option>
//                   <option value="Incident">Incident</option>
//                 </select>
//               </div>

//               <div className="relative" ref={dropdownRef}>
//                 <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Sub-Category *</label>
//                 <div 
//                   className={`w-full px-3 py-2 border ${formData.category ? 'bg-white' : 'bg-gray-100'} border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer ${isLoading ? 'opacity-50' : ''}`}
//                   style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                   onClick={toggleSubCategoryDropdown}
//                 >
//                   {formData.sub_category.length > 0 
//                     ? formData.sub_category.join(', ') 
//                     : 'Select Sub-Category'}
//                 </div>
                
//                 {isSubCategoryOpen && formData.category && renderSubCategoryOptions()}
//               </div>
//             </div>

            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Date of Incident *</label>
//                 <input
//                   type="date"
//                   name="incident_date"
//                   value={formData.incident_date || ''}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                   disabled={isLoading}
//                   max={maxDate}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Time of Incident *</label>
//                 <input
//                   type="time"
//                   name="incident_time"
//                   value={formData.incident_time || ''}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                   disabled={isLoading}
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident Location *</label>
//               <input
//                 type="text"
//                 name="incident_location"
//                 value={formData.incident_location}
//                 onChange={handleChange}
//                 placeholder='Enter the specific location where the incident occurred'
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 disabled={isLoading}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident Reported By *</label>
//               <select
//                 name="incident_reported_by"
//                 value={formData.incident_reported_by}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 disabled={isLoading}
//               >
//                 <option value="">Select Reporter</option>
//                 <option value="Live Monitoring">Live Monitoring</option>
//                 <option value="Virtual Tour">Virtual Tour</option>
//                 <option value="Email Alerts">Email Alerts</option>
//                 <option value="Deep Search Investigation">Deep Search Investigation</option>
//                 <option value="Community Manager">Community Manager</option>
//                 <option value="Assistant CM">Assistant CM</option>
//                 <option value="Regional Manager">Regional Manager</option>
//                 <option value="VP Security">VP Security</option>
//               </select>
//             </div>

           
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident Severity *</label>
//               <select
//                 name="incident_severity"
//                 value={formData.incident_severity}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 disabled={isLoading}
//               >
//                 {severityOptions.map(severity => (
//                   <option key={severity} value={severity}>{severity}</option>
//                 ))}
//               </select>
//             </div>

        
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status *</label>
//               <select
//                 name="status"
//                 value={formData.status}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 disabled={isLoading}
//               >
//                 <option value="Pending">Pending</option>
//                 <option value="In Progress">In Progress</option>
//                 <option value="Completed">Completed</option>
//                 <option value="Escalated">Escalated</option>
//               </select>
//             </div>

      
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Description of Incident *</label>
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleChange}
//                 placeholder='Provide a detailed description (1000-1200 words) of what occurred'
//                 required
//                 rows={8}
//                 maxLength={1200}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 disabled={isLoading}
//               />
//               <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                 {formData.description.length}/1200 characters
//               </p>
//             </div>

          
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Persons Involved</label>
//               <textarea
//                 name="persons_involved"
//                 value={formData.persons_involved}
//                 onChange={handleChange}
//                 placeholder='List names, roles, and contact information of individuals involved or witnesses.'
//                 rows={3}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 disabled={isLoading}
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Tenant's Name</label>
//               <input
//                 type="text"
//                 name="tenants_name"
//                 value={formData.tenants_name}
//                 onChange={handleChange}
//                 placeholder='Enter tenant name if applicable'
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 disabled={isLoading}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Unit Number</label>
//               <input
//                 type="text"
//                 name="unit_no"
//                 value={formData.unit_no}
//                 onChange={handleChange}
//                 placeholder='Enter unit number if applicable'
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 disabled={isLoading}
//               />
//             </div>

        
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>CCTV Footage Links</label>
//               <div className="space-y-2">
//                 {formData.cctv_link.length === 0 ? (
//                   <div className="flex items-center space-x-2">
//                     <input
//                       type="url"
//                       value=""
//                       onChange={(e) => handleCctvLinkChange(0, e.target.value)}
//                       placeholder='Provide link to footage if available'
//                       className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                       disabled={isLoading}
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setFormData(prev => ({ ...prev, cctv_link: [''] }))}
//                       className="p-2 text-gray-400 hover:text-gray-600"
//                       disabled={isLoading}
//                     >
//                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                       </svg>
//                     </button>
//                   </div>
//                 ) : (
//                   <>
//                     {formData.cctv_link.map((link, index) => (
//                       <div key={index} className="flex items-center space-x-2">
//                         <input
//                           type="url"
//                           value={link}
//                           onChange={(e) => handleCctvLinkChange(index, e.target.value)}
//                           placeholder='Provide link to footage if available'
//                           className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                           style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                           disabled={isLoading}
//                         />
//                         <button
//                           type="button"
//                           onClick={() => removeCctvLink(index)}
//                           className="p-2 text-red-500 hover:text-red-700"
//                           disabled={isLoading}
//                         >
//                           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                           </svg>
//                         </button>
//                         {index === formData.cctv_link.length - 1 && (
//                           <button
//                             type="button"
//                             onClick={addCctvLink}
//                             className="p-2 text-green-500 hover:text-green-700"
//                             disabled={isLoading}
//                           >
//                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                             </svg>
//                           </button>
//                         )}
//                       </div>
//                     ))}
//                   </>
//                 )}
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>CCTV Footage Time/Duration</label>
//               <input
//                 type="text"
//                 name="cctv_time"
//                 value={formData.cctv_time}
//                 onChange={handleChange}
//                 placeholder='Specify the time and duration of relevant footage'
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 disabled={isLoading}
//               />
//             </div>

         
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Screenshots/Photos</label>
//               <div
//                 className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md transition-colors ${
//                   isDragOver 
//                     ? 'border-blue-500 bg-blue-50' 
//                     : 'border-gray-300'
//                 }`}
//                 onDragOver={handleDragOver}
//                 onDragEnter={handleDragEnter}
//                 onDragLeave={handleDragLeave}
//                 onDrop={handleDrop}
//               >
//                 <div className="space-y-1 text-center">
//                   <svg
//                     className={`mx-auto h-12 w-12 ${
//                       isDragOver ? 'text-blue-400' : 'text-gray-400'
//                     }`}
//                     stroke="currentColor"
//                     fill="none"
//                     viewBox="0 0 48 48"
//                     aria-hidden="true"
//                   >
//                     <path
//                       d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
//                       strokeWidth={2}
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                   <div className="flex text-sm text-gray-600 justify-center" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                     <label
//                       htmlFor="file-upload"
//                       className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
//                       style={{ fontFamily: 'inherit', fontSize: '11px' }}
//                     >
//                       <span>Upload files</span>
//                       <input
//                         id="file-upload"
//                         ref={fileInputRef}
//                         name="file-upload"
//                         type="file"
//                         className="sr-only"
//                         multiple
//                         accept="image/jpeg, image/jpg, image/png"
//                         onChange={handleFileChange}
//                         disabled={isLoading}
//                       />
//                     </label>
//                     <p className="pl-1">or drag and drop</p>
//                   </div>
//                   <p className="text-xs text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>JPEG, JPG, PNG up to 10MB</p>
//                   {isDragOver && (
//                     <p className="text-xs text-blue-500 font-medium" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Drop files here...</p>
//                   )}
//                 </div>
//               </div>

//               {(existingImages.length > 0 || formData.screenshot.length > 0) && (
//                 <div className="mt-4">
//                   <h4 className="text-sm font-medium text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                     {existingImages.length > 0 ? 'Existing Images' : 'Uploaded Images'} ({existingImages.length + formData.screenshot.length})
//                   </h4>
//                   <div className="grid grid-cols-3 gap-2">
//                     {existingImages.map((image, index) => (
//                       <div key={`existing-${index}`} className="relative group">
//                         <img
//                           src={`https://demo2.enhancor.com/public/storage/${image}`}
//                           alt={`Existing Screenshot ${index + 1}`}
//                           className="h-24 w-full object-cover rounded border border-gray-200"
//                           onError={(e) => {
//                             e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
//                           }}
//                         />
//                         <button
//                           type="button"
//                           onClick={() => removeExistingImage(index)}
//                           className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
//                           disabled={isLoading}
//                         >
//                           <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                           </svg>
//                         </button>
//                         <p className="text-xs truncate mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Existing Image {index + 1}</p>
//                       </div>
//                     ))}
//                     {formData.screenshot.map((file, index) => (
//                       <div key={`new-${index}`} className="relative group">
//                         <img
//                           src={URL.createObjectURL(file)}
//                           alt={`New Screenshot ${index + 1}`}
//                           className="h-24 w-full object-cover rounded border border-gray-200"
//                         />
//                         <button
//                           type="button"
//                           onClick={() => removeImage(index)}
//                           className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
//                           disabled={isLoading}
//                         >
//                           <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                           </svg>
//                         </button>
//                         <p className="text-xs truncate mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{file.name}</p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="flex justify-end space-x-4 pt-4 pb-4">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
//               style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               disabled={isLoading}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//               style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               disabled={isLoading}
//             >
//               {isLoading ? 'Submitting...' : initialData ? 'Update Report' : 'Submit Report'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default UserForm;



import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const UserForm = ({ initialData, onClose, onSubmit, isLoading }) => {
  
  const getLastDayOfCurrentMonth = () => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
  };

  const [maxDate] = useState(getLastDayOfCurrentMonth());
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);
  
 
  const formatDateForInput = (dateString) => {
  if (!dateString) return '';
  try {
    
    const date = new Date(dateString);
    
   
    if (isNaN(date.getTime())) return '';
    
    
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const day = String(date.getUTCDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
  } catch (e) {
    console.error('Error formatting date:', e);
    return '';
  }
};

 
  const [formData, setFormData] = useState({
    id: initialData?.id || null,
    property_name: initialData?.property_name || '',
    category: initialData?.category || '',
    sub_category: initialData?.sub_category || [],
    incident_date: formatDateForInput(initialData?.incident_date),
    incident_time: initialData?.incident_time || '',
    incident_location: initialData?.incident_location || '',
    incident_reported_by: initialData?.incident_reported_by || '',
    description: initialData?.description || '',
    persons_involved: initialData?.persons_involved || '',
    unit_no: initialData?.unit_no || '',
    repeat_offender: initialData?.repeat_offender || 'No',
    cctv_link: initialData?.cctv_link || [],
    cctv_time: initialData?.cctv_time || '',
    screenshot: [],
    status: initialData?.status || 'Pending',
    incident_severity: initialData?.incident_severity || 'Medium',
    report_date: formatDateForInput(initialData?.report_date) || new Date().toISOString().split('T')[0]
  });

  const [error, setError] = useState(null);
  const [properties, setProperties] = useState([]);
  const [existingImages, setExistingImages] = useState(initialData?.screenshots || []);
  const [isSubCategoryOpen, setIsSubCategoryOpen] = useState(false);
  const [customSubCategory, setCustomSubCategory] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const dropdownRef = useRef(null);

  const categoryTypes = {
    'Violation': [
      'Alcohol', 'Altercation', 'Damage to Surrounding Areas', 'Disposal',
      'Gambling', 'Graffiti', 'Improper Garbage/Waste', 'Loitering',
      'Nuisance', 'Obstruction in Public Area', 'Public Defecation - Pet',
      'Public Defecation/Urination', 'Safety Hazard', 'Sanitation Violation',
      'Sexual Activity In Public', 'Smoking In Public Area', 'Tampering',
      'Trespassing', 'Unauthorized Access', 'Unauthorized Bbq',
      'Unauthorized Pet(s)', 'Unauthorized Tenant(s)', 'Unauthorized Vehicle',
      'Unleashed Dogs', 'Vandalism', 'Vomiting', 'Animal Cruelty',
      'Indecent Exposure', 'Threatening Other Persons', 'Threats to Staff',
      'Unattended Child', 'Menacing', 'Missing Package', 'Lost Item(s)', 'Other'
    ],
    'Incident': [
      'Flood', 'Reckless Endangerment', 'Arson', 'Assault (no weapon)',
      'Assault (with weapon)', 'Breaking & Entering', 'Burglary',
      'Criminal Mischief', 'Domestic violence', 'Drug Trafficking',
      'Drug Use', 'Robbery', 'Theft', 'Arrest', 'Arrest - Unknown Reason',
      'Arrest Warrant', 'Automobile Accident', 'Child Abuse/Neglect',
      'Dead On Arrival', 'EMS on Site', 'Eviction', 'Fire Incident',
      'Firearm/Weapons', 'Grand Larceny', 'Harrassment', 'Homicide',
      'Injury', 'Investigation Inquiry', 'Larceny', 'Medical Emergency',
      'Missing Person(s)', 'Offsite Crime', 'PD/FD onsite',
      'Police Footage Submission', 'Prostitution', 'Public Submission',
      'Search Warrant', 'Sexual Assault', 'Shooting', 'Slip & Fall',
      'Stuck In Elevator', 'Subpoena', 'Suicide', 'Unknown', 'Other'
    ]
  };

  const severityOptions = ['Low', 'Medium', 'High', 'Critical'];
  const repeatOffenderOptions = ['Yes', 'No'];

  useEffect(() => {
    const fetchProperties = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Authorization token not found. Please log in again.');
        return;
      }

      try {
        const res = await axios.get('https://demo2.enhancor.com/public/api/properties', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const propertyList =
          Array.isArray(res.data) ? res.data :
          Array.isArray(res.data.properties) ? res.data.properties :
          Array.isArray(res.data.data) ? res.data.data : [];

        setProperties(propertyList);
      } catch (err) {
        console.error('Error fetching properties:', err);
        setError('Failed to load property list.');
      }
    };

    fetchProperties();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsSubCategoryOpen(false);
        setShowCustomInput(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  };

  
  const processFiles = (files) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    const allowedExtensions = ['.jpg', '.jpeg', '.png'];
    const maxSize = 10 * 1024 * 1024; 

    const validFiles = files.filter(file => {
      if (!allowedTypes.includes(file.type)) {
        setError(`Invalid file type: ${file.name}. Only JPG, JPEG, or PNG images are allowed`);
        return false;
      }
      const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
      if (!allowedExtensions.includes(fileExtension)) {
        setError(`Invalid file extension: ${file.name}. Only .jpg, .jpeg, or .png extensions are allowed`);
        return false;
      }
      if (file.size > maxSize) {
        setError(`File too large: ${file.name}. Maximum size is 10MB`);
        return false;
      }
      return true;
    });

    if (validFiles.length > 0) {
      setFormData(prev => ({ 
        ...prev, 
        screenshot: [...prev.screenshot, ...validFiles] 
      }));
      setError(null);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'category') {
      setFormData(prev => ({ 
        ...prev, 
        category: value,
        sub_category: [],
      }));
      setIsSubCategoryOpen(false);
      setShowCustomInput(false);
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubCategoryChange = (subCat) => {
    if (subCat === 'Other') {
      setShowCustomInput(true);
      return;
    }

    setFormData(prev => {
      const newSubCategories = prev.sub_category.includes(subCat)
        ? prev.sub_category.filter(item => item !== subCat)
        : [...prev.sub_category, subCat];
      
      return {
        ...prev,
        sub_category: newSubCategories
      };
    });
  };

  const handleCustomSubCategorySubmit = () => {
    if (customSubCategory.trim()) {
      setFormData(prev => ({
        ...prev,
        sub_category: [...prev.sub_category, customSubCategory]
      }));
      setCustomSubCategory('');
      setShowCustomInput(false);
    }
  };

  const toggleSubCategoryDropdown = () => {
    if (formData.category && !isLoading) {
      setIsSubCategoryOpen(!isSubCategoryOpen);
      setShowCustomInput(false);
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    processFiles(files);
    
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      screenshot: prev.screenshot.filter((_, i) => i !== index)
    }));
  };

  const removeExistingImage = (index) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  const addCctvLink = () => {
    setFormData(prev => ({
      ...prev,
      cctv_link: [...prev.cctv_link, '']
    }));
  };

  const removeCctvLink = (index) => {
    setFormData(prev => ({
      ...prev,
      cctv_link: prev.cctv_link.filter((_, i) => i !== index)
    }));
  };

  const handleCctvLinkChange = (index, value) => {
    const newLinks = [...formData.cctv_link];
    newLinks[index] = value;
    setFormData(prev => ({
      ...prev,
      cctv_link: newLinks
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const requiredFields = [
      'property_name', 
      'category', 
      'sub_category',
      'incident_date',
      'incident_time',
      'incident_location',
      'incident_reported_by',
      'description',
      'incident_severity',
      'report_date'
    ];

    const missingFields = requiredFields.filter(field => {
      if (Array.isArray(formData[field])) {
        return formData[field].length === 0;
      }
      return !formData[field];
    });

    if (missingFields.length > 0) {
      setError(`Missing required fields: ${missingFields.join(', ')}`);
      return;
    }

    onSubmit({
      ...formData,
      existingImages: existingImages,
      sub_category: formData.sub_category,
      cctv_link: formData.cctv_link
    });
  };

  const renderSubCategoryOptions = () => {
    return (
      <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none">
        {categoryTypes[formData.category]?.map((subCat) => (
          <div 
            key={subCat} 
            className="relative flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
            onClick={() => handleSubCategoryChange(subCat)}
          >
            <input
              type="checkbox"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              checked={formData.sub_category.includes(subCat)}
              onChange={() => {}}
            />
            <span className="ml-3 text-gray-700" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>{subCat}</span>
          </div>
        ))}
        
        {showCustomInput && (
          <div className="p-3 border-t border-gray-200">
            <div className="flex">
              <input
                type="text"
                value={customSubCategory}
                onChange={(e) => setCustomSubCategory(e.target.value)}
                placeholder="Enter custom sub-category"
                className="flex-1 px-2 py-1 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              />
              <button
                type="button"
                onClick={handleCustomSubCategorySubmit}
                className="px-3 py-1 bg-blue-500 text-white rounded-r-md hover:bg-blue-600"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                Add
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const isRepeatOffenderEnabled = formData.unit_no.trim() !== '';

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-start pt-16 pl-1" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
      <div 
        className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-sm"
        onClick={onClose}
        style={{ left: '288px', top: '64px' }}
      />
      
      <div 
        className="relative bg-white rounded-lg shadow-xl p-6 w-full border border-gray-200 ml-72 mt-4"
        style={{ 
          width: 'calc(100% - 288px)',
          height: 'calc(100vh - 80px)',
          overflowY: 'auto'
        }}
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-semibold text-gray-800" style={{ fontFamily: 'inherit' }}>
            {initialData ? 'Edit Incident Report' : 'Incident Report Form'}
          </h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            disabled={isLoading}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-md whitespace-pre-line" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Name *</label>
              <select
                name="property_name"
                value={formData.property_name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading}
              >
                <option value="">Select Property</option>
                {properties.map((property, idx) => (
                  <option key={idx} value={property.property_name || property.name}>
                    {property.property_name || property.name}
                  </option>
                ))}
              </select>
            </div>

            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Report Date *</label>
              <input
                type="date"
                name="report_date"
                value={formData.report_date || ''}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading}
                max={maxDate}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  disabled={isLoading}
                >
                  <option value="">Select Category</option>
                  <option value="Violation">Violation</option>
                  <option value="Incident">Incident</option>
                </select>
              </div>

              <div className="relative" ref={dropdownRef}>
                <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Sub-Category *</label>
                <div 
                  className={`w-full px-3 py-2 border ${formData.category ? 'bg-white' : 'bg-gray-100'} border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer ${isLoading ? 'opacity-50' : ''}`}
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  onClick={toggleSubCategoryDropdown}
                >
                  {formData.sub_category.length > 0 
                    ? formData.sub_category.join(', ') 
                    : 'Select Sub-Category'}
                </div>
                
                {isSubCategoryOpen && formData.category && renderSubCategoryOptions()}
              </div>
            </div>

            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Date of Incident *</label>
                <input
                  type="date"
                  name="incident_date"
                  value={formData.incident_date || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  disabled={isLoading}
                  max={maxDate}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Time of Incident *</label>
                <input
                  type="time"
                  name="incident_time"
                  value={formData.incident_time || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident Location *</label>
              <input
                type="text"
                name="incident_location"
                value={formData.incident_location}
                onChange={handleChange}
                placeholder='Enter the specific location where the incident occurred'
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident Reported By *</label>
              <select
                name="incident_reported_by"
                value={formData.incident_reported_by}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading}
              >
                <option value="">Select Reporter</option>
                <option value="Live Monitoring">Live Monitoring</option>
                <option value="Virtual Tour">Virtual Tour</option>
                <option value="Email Alerts">Email Alerts</option>
                <option value="Deep Search Investigation">Deep Search Investigation</option>
                <option value="Community Manager">Community Manager</option>
                <option value="Assistant CM">Assistant CM</option>
                <option value="Regional Manager">Regional Manager</option>
                <option value="VP Security">VP Security</option>
              </select>
            </div>

           
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident Severity *</label>
              <select
                name="incident_severity"
                value={formData.incident_severity}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading}
              >
                {severityOptions.map(severity => (
                  <option key={severity} value={severity}>{severity}</option>
                ))}
              </select>
            </div>

        
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Escalated">Escalated</option>
              </select>
            </div>

      
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Description of Incident *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder='Provide a detailed description (1000-1200 words) of what occurred'
                required
                rows={8}
                maxLength={1200}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading}
              />
              <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                {formData.description.length}/1200 characters
              </p>
            </div>

          
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Persons Involved</label>
              <textarea
                name="persons_involved"
                value={formData.persons_involved}
                onChange={handleChange}
                placeholder='List names, roles, and contact information of individuals involved or witnesses.'
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Tenant's Unit No</label>
              <input
                type="text"
                name="unit_no"
                value={formData.unit_no}
                onChange={handleChange}
                placeholder='Enter tenant unit number if applicable'
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Repeat Offender</label>
              <select
                name="repeat_offender"
                value={formData.repeat_offender}
                onChange={handleChange}
                className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  !isRepeatOffenderEnabled ? 'bg-gray-100 text-gray-400' : ''
                }`}
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={!isRepeatOffenderEnabled || isLoading}
              >
                {repeatOffenderOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              {!isRepeatOffenderEnabled && (
                <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                  Enable by entering Tenant's Unit No
                </p>
              )}
            </div>

        
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>CCTV Footage Links</label>
              <div className="space-y-2">
                {formData.cctv_link.length === 0 ? (
                  <div className="flex items-center space-x-2">
                    <input
                      type="url"
                      value=""
                      onChange={(e) => handleCctvLinkChange(0, e.target.value)}
                      placeholder='Provide link to footage if available'
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, cctv_link: [''] }))}
                      className="p-2 text-gray-400 hover:text-gray-600"
                      disabled={isLoading}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <>
                    {formData.cctv_link.map((link, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <input
                          type="url"
                          value={link}
                          onChange={(e) => handleCctvLinkChange(index, e.target.value)}
                          placeholder='Provide link to footage if available'
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                          disabled={isLoading}
                        />
                        <button
                          type="button"
                          onClick={() => removeCctvLink(index)}
                          className="p-2 text-red-500 hover:text-red-700"
                          disabled={isLoading}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                        {index === formData.cctv_link.length - 1 && (
                          <button
                            type="button"
                            onClick={addCctvLink}
                            className="p-2 text-green-500 hover:text-green-700"
                            disabled={isLoading}
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                          </button>
                        )}
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>CCTV Footage Time/Duration</label>
              <input
                type="text"
                name="cctv_time"
                value={formData.cctv_time}
                onChange={handleChange}
                placeholder='Specify the time and duration of relevant footage'
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading}
              />
            </div>

         
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Screenshots/Photos</label>
              <div
                className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md transition-colors ${
                  isDragOver 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-300'
                }`}
                onDragOver={handleDragOver}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="space-y-1 text-center">
                  <svg
                    className={`mx-auto h-12 w-12 ${
                      isDragOver ? 'text-blue-400' : 'text-gray-400'
                    }`}
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 48 48"
                    aria-hidden="true"
                  >
                    <path
                      d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="flex text-sm text-gray-600 justify-center" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                      style={{ fontFamily: 'inherit', fontSize: '11px' }}
                    >
                      <span>Upload files</span>
                      <input
                        id="file-upload"
                        ref={fileInputRef}
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        multiple
                        accept="image/jpeg, image/jpg, image/png"
                        onChange={handleFileChange}
                        disabled={isLoading}
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>JPEG, JPG, PNG up to 10MB</p>
                  {isDragOver && (
                    <p className="text-xs text-blue-500 font-medium" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Drop files here...</p>
                  )}
                </div>
              </div>

              {(existingImages.length > 0 || formData.screenshot.length > 0) && (
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                    {existingImages.length > 0 ? 'Existing Images' : 'Uploaded Images'} ({existingImages.length + formData.screenshot.length})
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {existingImages.map((image, index) => (
                      <div key={`existing-${index}`} className="relative group">
                        <img
                          src={`https://demo2.enhancor.com/public/storage/${image}`}
                          alt={`Existing Screenshot ${index + 1}`}
                          className="h-24 w-full object-cover rounded border border-gray-200"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => removeExistingImage(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          disabled={isLoading}
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                        <p className="text-xs truncate mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Existing Image {index + 1}</p>
                      </div>
                    ))}
                    {formData.screenshot.map((file, index) => (
                      <div key={`new-${index}`} className="relative group">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`New Screenshot ${index + 1}`}
                          className="h-24 w-full object-cover rounded border border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          disabled={isLoading}
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                        <p className="text-xs truncate mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{file.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end space-x-4 pt-4 pb-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              disabled={isLoading}
            >
              {isLoading ? 'Submitting...' : initialData ? 'Update Report' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;