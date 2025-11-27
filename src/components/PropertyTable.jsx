// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { FiPlus, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

// const FIELD_ORDER = [
//   { key: 'property_name', label: 'Property Name' },
//   { key: 'cm', label: 'CM' },
//   { key: 'acm', label: 'ACM' },
//   { key: 'rm', label: 'RM' },
//   { key: 'security_manager', label: 'Security Manager' },
//   { key: 'security_vp', label: 'Security VP' },
//   { key: 'precinct', label: 'Precinct' },
//   { key: 'security_company', label: 'Security Company' },
// ];

// const PropertyTable = () => {
//   const [properties, setProperties] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [userRole, setUserRole] = useState('');

//   // New property form state
//   const [newProperty, setNewProperty] = useState({
//     property_name: '',
//     cm: '',
//     acm: '',
//     rm: '',
//     security_manager: '',
//     security_vp: '',
//     precinct: '',
//     security_company: '',
//   });

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [totalItems, setTotalItems] = useState(0);

//   // Drawer
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [drawerLoading, setDrawerLoading] = useState(false);
//   const [drawerError, setDrawerError] = useState(null);
//   const [drawerData, setDrawerData] = useState(null);

//   // Get user role from localStorage
//   useEffect(() => {
//     const role = localStorage.getItem('role');
//     setUserRole(role || '');
//   }, []);

//   // Check if user has permission to add properties
//   const canAddProperty = () => {
//     return userRole === 'admin' || userRole === 'manager';
//   };

//   const api = axios.create({
//     baseURL: 'https://demo2.enhancor.com/public/api',
//     headers: {
//       'Content-Type': 'application/json',
//       Authorization: `Bearer ${localStorage.getItem('token')}`,
//     },
//   });

//   // Fetch list (paginated)
//   useEffect(() => {
//     const fetchProperties = async () => {
//       setIsLoading(true);
//       setError(null);
//       try {
//         const response = await api.get('/properties', {
//           params: { page: currentPage, per_page: itemsPerPage },
//         });

//         if (response.data?.data) {
//           setProperties(response.data.data);
//           setTotalItems(response.data.total ?? response.data.data.length ?? 0);
//         } else if (Array.isArray(response.data)) {
//           const startIndex = (currentPage - 1) * itemsPerPage;
//           const paginatedData = response.data.slice(startIndex, startIndex + itemsPerPage);
//           setProperties(paginatedData);
//           setTotalItems(response.data.length);
//         } else {
//           setProperties([]);
//           setTotalItems(0);
//         }
//       } catch (err) {
//         console.error('Fetch properties error:', err.response || err);
//         setError(err.response?.data?.message || err.message);
//         if (err.response?.status === 401) handleLogout();
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchProperties();
//   }, [currentPage, itemsPerPage]);

//   // Close drawer on Esc
//   useEffect(() => {
//     const onKey = (e) => {
//       if (e.key === 'Escape') closeDrawer();
//     };
//     if (drawerOpen) document.addEventListener('keydown', onKey);
//     return () => document.removeEventListener('keydown', onKey);
//   }, [drawerOpen]);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     window.location.href = '/login';
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewProperty((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     if (!newProperty.property_name.trim()) {
//       setError('Please enter a property name');
//       return;
//     }

//     setIsLoading(true);
//     try {
//       // Create with all fields
//       await api.post('/properties', {
//         property_name: newProperty.property_name?.trim() ?? '',
//         cm: newProperty.cm?.trim() ?? '',
//         acm: newProperty.acm?.trim() ?? '',
//         rm: newProperty.rm?.trim() ?? '',
//         security_manager: newProperty.security_manager?.trim() ?? '',
//         security_vp: newProperty.security_vp?.trim() ?? '',
//         precinct: newProperty.precinct?.trim() ?? '',
//         security_company: newProperty.security_company?.trim() ?? '',
//       });

//       // Refetch first page
//       setCurrentPage(1);
//       const refetch = await api.get('/properties', { params: { page: 1, per_page: itemsPerPage } });
//       if (refetch.data?.data) {
//         setProperties(refetch.data.data);
//         setTotalItems(refetch.data.total ?? refetch.data.data.length ?? 0);
//       } else if (Array.isArray(refetch.data)) {
//         setProperties(refetch.data.slice(0, itemsPerPage));
//         setTotalItems(refetch.data.length);
//       }

//       // Reset form
//       setNewProperty({
//         property_name: '',
//         cm: '',
//         acm: '',
//         rm: '',
//         security_manager: '',
//         security_vp: '',
//         precinct: '',
//         security_company: '',
//       });
//       setShowForm(false);
//     } catch (err) {
//       console.error('Create property error:', err.response || err);
//       setError(err.response?.data?.message || err.message);
//       if (err.response?.status === 401) handleLogout();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleItemsPerPageChange = (e) => {
//     const newItemsPerPage = parseInt(e.target.value);
//     setItemsPerPage(newItemsPerPage);
//     setCurrentPage(1);
//   };

//   const totalPages = Math.ceil(totalItems / itemsPerPage || 1);

//   // Open drawer & fetch full details (if id exists)
//   const openDrawer = async (row) => {
//     setDrawerError(null);
//     setDrawerLoading(true);
//     setDrawerOpen(true);

//     try {
//       // If your API supports GET /properties/:id, fetch complete record; else fall back to row
//       if (row?.id) {
//         const res = await api.get(`/properties/${row.id}`);
//         // Some APIs wrap in { data: {...} } – handle both
//         const full = res.data?.data ?? res.data ?? row;
//         setDrawerData(full);
//       } else {
//         setDrawerData(row || {});
//       }
//     } catch (err) {
//       console.error('Fetch property detail error:', err.response || err);
//       setDrawerError(err.response?.data?.message || err.message);
//       setDrawerData(row || {});
//     } finally {
//       setDrawerLoading(false);
//     }
//   };

//   const closeDrawer = () => {
//     setDrawerOpen(false);
//     // Small delay to let animation finish before clearing data (optional)
//     setTimeout(() => {
//       setDrawerData(null);
//       setDrawerError(null);
//       setDrawerLoading(false);
//     }, 200);
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen relative">
//       <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900 font-sans">Property List</h1>
//           <p className="text-gray-500 mt-1">List of available properties</p>
//         </div>
        
//         {/* Conditionally render the Add Property button */}
//         {canAddProperty() ? (
//           <button
//             onClick={() => setShowForm(true)}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 h-fit"
//             disabled={isLoading}
//           >
//             <FiPlus /> Add Property
//           </button>
//         ) : (
//           <button
//             className="bg-gray-400 text-white px-4 py-2 rounded-md flex items-center gap-2 h-fit cursor-not-allowed"
//             title="You don't have permission to add properties"
//             disabled
//           >
//             <FiPlus /> Add Property
//           </button>
//         )}
//       </div>

//       {error && (
//         <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded">
//           <p>{error}</p>
//           {error.includes('Unauthorized') && (
//             <button onClick={handleLogout} className="mt-2 text-blue-600 hover:underline">
//               Please login again
//             </button>
//           )}
//         </div>
//       )}

//       {/* Add Property Form - Only show if user has permission */}
//       {showForm && canAddProperty() && (
//         <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-xl font-semibold">Add New Property</h2>
//             <button
//               onClick={() => setShowForm(false)}
//               className="text-gray-400 hover:text-gray-600"
//               disabled={isLoading}
//             >
//               <FiX className="text-2xl" />
//             </button>
//           </div>

//           <form onSubmit={handleSubmit}>
//             {/* Grid container for fields */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//               {/* Property Name */}
//               <div>
//                 <label className="block text-gray-700 mb-2">Property Name *</label>
//                 <input
//                   type="text"
//                   name="property_name"
//                   value={newProperty.property_name}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                   required
//                   disabled={isLoading}
//                 />
//               </div>

//               {/* CM */}
//               <div>
//                 <label className="block text-gray-700 mb-2">CM</label>
//                 <input
//                   type="text"
//                   name="cm"
//                   value={newProperty.cm}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 />
//               </div>

//               {/* ACM */}
//               <div>
//                 <label className="block text-gray-700 mb-2">ACM</label>
//                 <input
//                   type="text"
//                   name="acm"
//                   value={newProperty.acm}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 />
//               </div>

//               {/* RM */}
//               <div>
//                 <label className="block text-gray-700 mb-2">RM</label>
//                 <input
//                   type="text"
//                   name="rm"
//                   value={newProperty.rm}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 />
//               </div>

//               {/* Security Manager */}
//               <div>
//                 <label className="block text-gray-700 mb-2">Security Manager</label>
//                 <input
//                   type="text"
//                   name="security_manager"
//                   value={newProperty.security_manager}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 />
//               </div>

//               {/* Security VP */}
//               <div>
//                 <label className="block text-gray-700 mb-2">Security VP</label>
//                 <input
//                   type="text"
//                   name="security_vp"
//                   value={newProperty.security_vp}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 />
//               </div>

//               {/* Precinct */}
//               <div>
//                 <label className="block text-gray-700 mb-2">Precinct</label>
//                 <input
//                   type="text"
//                   name="precinct"
//                   value={newProperty.precinct}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 />
//               </div>

//               {/* Security Company */}
//               <div>
//                 <label className="block text-gray-700 mb-2">Security Company</label>
//                 <input
//                   type="text"
//                   name="security_company"
//                   value={newProperty.security_company}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 />
//               </div>
//             </div>

//             {/* Buttons */}
//             <div className="flex justify-end space-x-3">
//               <button
//                 type="button"
//                 onClick={() => setShowForm(false)}
//                 className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
//                 disabled={isLoading}
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
//                 disabled={isLoading}
//               >
//                 {isLoading ? 'Processing...' : 'Add Property'}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Table */}
//       <div className="bg-white rounded-xl shadow-sm p-6">
//         {isLoading && properties.length === 0 ? (
//           <div className="flex justify-center items-center py-8">
//             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//           </div>
//         ) : properties.length > 0 ? (
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-100">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">#</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Property Name</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {properties.map((property, index) => (
//                   <tr key={property.id || index} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       {(currentPage - 1) * itemsPerPage + index + 1}
//                     </td>
//                     <td
//                       className="px-6 py-4 whitespace-nowrap text-blue-600 cursor-pointer hover:underline"
//                       onClick={() => openDrawer(property)}
//                       title="View details"
//                     >
//                       {property.property_name}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//             {/* Pagination */}
//             <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-4">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-700">Items per page:</span>
//                 <select
//                   value={itemsPerPage}
//                   onChange={handleItemsPerPageChange}
//                   className="border border-gray-300 rounded px-2 py-1 text-sm"
//                   disabled={isLoading}
//                 >
//                   {[5, 10, 20, 50, 100].map((size) => (
//                     <option key={size} value={size}>
//                       {size}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="text-sm text-gray-700">
//                 Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
//                 {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} entries
//               </div>

//               <div className="flex space-x-2">
//                 <button
//                   onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//                   disabled={currentPage === 1 || isLoading}
//                   className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <FiChevronLeft className="mr-1" /> Previous
//                 </button>
//                 <button
//                   onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
//                   disabled={currentPage === totalPages || isLoading}
//                   className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   Next <FiChevronRight className="ml-1" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="text-center py-8">
//             <p className="text-gray-500 mb-4">No properties found</p>
//             {canAddProperty() ? (
//               <button
//                 onClick={() => setShowForm(true)}
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 mx-auto"
//               >
//                 <FiPlus /> Add Property
//               </button>
//             ) : (
//               <button
//                 className="bg-gray-400 text-white px-4 py-2 rounded-md flex items-center gap-2 mx-auto cursor-not-allowed"
//                 title="You don't have permission to add properties"
//                 disabled
//               >
//                 <FiPlus /> Add Property
//               </button>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Drawer */}
//       {/* Overlay */}
//       <div
//         className={`fixed inset-0 z-50 transition-opacity ${
//           drawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
//         }`}
//         onClick={closeDrawer}
//         aria-hidden={!drawerOpen}
//       >
//         <div className="absolute inset-0 bg-black/30" />
//       </div>

//       {/* Panel */}
//       <aside
//         className={`fixed right-0 top-0 h-full w-full sm:w-[420px] z-50 bg-white shadow-xl transform transition-transform duration-300 ${
//           drawerOpen ? 'translate-x-0' : 'translate-x-full'
//         }`}
//         role="dialog"
//         aria-modal="true"
//       >
//         <div className="flex items-center justify-between p-4 ">
//           <h2 className="text-lg font-semibold truncate">
//             {drawerData?.property_name || 'Property Details'}
//           </h2>
//           <button onClick={closeDrawer} className="text-gray-500 hover:text-gray-700">
//             <FiX size={24} />
//           </button>
//         </div>

//         <div className="p-4">
//           {drawerLoading ? (
//             <div className="flex justify-center items-center py-12">
//               <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500" />
//             </div>
//           ) : drawerError ? (
//             <div className="p-3 bg-red-100 text-red-700 rounded">{drawerError}</div>
//           ) : drawerData ? (
//             <div className="space-y-3">
//               {FIELD_ORDER.map(({ key, label }) => (
//                 <div key={key} className="border-b pb-2" style={{ borderBottomColor: '#e5e5e5', marginBottom:'15px' }}>
//                   <table className="divide-y divide-gray-200">
//                   <tr>
//                       <td>
//                            <div className="text-xs uppercase text-gray-500" style={{ color:'black', fontWeight:'600'}}>{label} :- </div>
//                       </td>
//                       <td>
//                            <div className="text-sm text-gray-900" style={{marginLeft:'10px'}}>
//                              {drawerData[key] && String(drawerData[key]).trim() !== '' ? drawerData[key] : ''}
//                            </div>
//                       </td>
//                   </tr>
//                   </table> 
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="text-gray-500">No data</div>
//           )}
//         </div>
//       </aside>
//     </div>
//   );
// };

// export default PropertyTable;


// import React, { useState, useEffect } from 'react';
// import { FiPlus, FiX, FiChevronLeft, FiChevronRight, FiEdit, FiTrash2 } from 'react-icons/fi';

// const FIELD_ORDER = [
//   { key: 'property_name', label: 'Property Name' },
//   { key: 'rm', label: 'RM' },
//   { key: 'cm', label: 'CM' },
//   { key: 'acm', label: 'ACM' },
//   { key: 'security_manager', label: 'Security Manager' },
//   { key: 'security_vp', label: 'Security VP' },
//   { key: 'precinct', label: 'Precinct' },
//   { key: 'security_company', label: 'Security Company' },
// ];

// // Define which fields should be treated as role objects
// const ROLE_FIELDS = ['rm', 'cm', 'acm', 'security_manager', 'security_vp', 'precinct', 'security_company'];

// // Sub-fields for each role
// const ROLE_SUB_FIELDS = [
//   { key: 'name', label: 'Name' },
//   { key: 'email', label: 'Email' },
//   { key: 'mobile', label: 'Mobile' },
// ];

// // API base URL
// const API_BASE_URL = 'https://demo2.enhancor.com/public/api';
// // Replace with your actual token or implement a proper auth system
// const API_TOKEN = localStorage.getItem('token');

// const PropertyTable = () => {
//   const [properties, setProperties] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [userRole, setUserRole] = useState('');

//   // Initialize new property with correct structure for multiple entries
//   const initialNewProperty = {
//     property_name: '',
//   };
  
//   // Add role fields as arrays
//   ROLE_FIELDS.forEach(field => {
//     initialNewProperty[field] = [{ name: '', email: '', mobile: '' }];
//   });

//   // New property form state
//   const [newProperty, setNewProperty] = useState(initialNewProperty);
//   const [editingProperty, setEditingProperty] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [totalItems, setTotalItems] = useState(0);

//   // Drawer
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [drawerData, setDrawerData] = useState(null);

//   // Get user role on component mount
//   useEffect(() => {
//     const role = localStorage.getItem('role');
//     setUserRole(role || '');
//   }, []);

//   // Check if user is team lead (restricted from all operations)
//   const isTeamLead = userRole === 'team-lead';
//   // Check if user is manager (restricted only from delete)
//   const isManager = userRole === 'manager';

//   // API request helper
//   const apiRequest = async (url, options = {}) => {
//     const defaultOptions = {
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${API_TOKEN}`,
//         ...options.headers,
//       },
//     };

//     try {
//       const response = await fetch(`${API_BASE_URL}${url}`, { ...defaultOptions, ...options });
      
//       if (!response.ok) {
//         throw new Error(`API error: ${response.status} ${response.statusText}`);
//       }
      
//       return await response.json();
//     } catch (error) {
//       console.error('API request failed:', error);
//       throw error;
//     }
//   };

//   // Transform API data to handle multiple entries
//   const transformPropertyData = (property) => {
//     const transformed = { ...property };
    
//     ROLE_FIELDS.forEach(field => {
//       if (transformed[field]) {
//         // If it's already an array, use it
//         if (Array.isArray(transformed[field])) {
//           return;
//         }
        
//         // If it's an object with numeric keys, convert to array
//         if (typeof transformed[field] === 'object' && transformed[field] !== null) {
//           const entries = [];
//           Object.keys(transformed[field]).forEach(key => {
//             if (!isNaN(key)) { // Numeric keys (0, 1, 2, etc.)
//               entries.push(transformed[field][key]);
//             }
//           });
          
//           if (entries.length > 0) {
//             transformed[field] = entries;
//           } else {
//             // If no numeric keys but has the structure, use as single entry array
//             if (transformed[field].name || transformed[field].email || transformed[field].mobile) {
//               transformed[field] = [transformed[field]];
//             } else {
//               transformed[field] = [{ name: '', email: '', mobile: '' }];
//             }
//           }
//         } else {
//           transformed[field] = [{ name: '', email: '', mobile: '' }];
//         }
//       } else {
//         transformed[field] = [{ name: '', email: '', mobile: '' }];
//       }
//     });
    
//     return transformed;
//   };

//   // Load properties from API
//   const fetchProperties = async () => {
//     setIsLoading(true);
//     try {
//       const data = await apiRequest('/properties');
//       // Transform each property to handle multiple entries
//       const transformedData = data.map(transformPropertyData);
//       setProperties(transformedData);
//       setTotalItems(transformedData.length);
//     } catch (error) {
//       console.error('Error fetching properties:', error);
//       setError('Failed to load properties');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Load properties on component mount
//   useEffect(() => {
//     fetchProperties();
//   }, []);

//   // Close drawer on Esc
//   useEffect(() => {
//     const onKey = (e) => {
//       if (e.key === 'Escape') closeDrawer();
//     };
//     if (drawerOpen) document.addEventListener('keydown', onKey);
//     return () => document.removeEventListener('keydown', onKey);
//   }, [drawerOpen]);

//   // Add new entry for a role field
//   const addRoleEntry = (field) => {
//     if (isEditing) {
//       setEditingProperty(prev => ({
//         ...prev,
//         [field]: [...prev[field], { name: '', email: '', mobile: '' }]
//       }));
//     } else {
//       setNewProperty(prev => ({
//         ...prev,
//         [field]: [...prev[field], { name: '', email: '', mobile: '' }]
//       }));
//     }
//   };

//   // Remove entry from a role field
//   const removeRoleEntry = (field, index) => {
//     if (isEditing) {
//       setEditingProperty(prev => ({
//         ...prev,
//         [field]: prev[field].filter((_, i) => i !== index)
//       }));
//     } else {
//       setNewProperty(prev => ({
//         ...prev,
//         [field]: prev[field].filter((_, i) => i !== index)
//       }));
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
    
//     // Check if this is a role sub-field (e.g., cm_0_name, security_manager_1_email, etc.)
//     const roleFieldMatch = name.match(/^([a-z_]+)_(\d+)_([a-z]+)$/);
    
//     if (roleFieldMatch) {
//       const [, field, indexStr, subField] = roleFieldMatch;
//       const index = parseInt(indexStr);
      
//       if (isEditing) {
//         setEditingProperty(prev => ({
//           ...prev,
//           [field]: prev[field].map((entry, i) => 
//             i === index ? { ...entry, [subField]: value } : entry
//           )
//         }));
//       } else {
//         setNewProperty(prev => ({
//           ...prev,
//           [field]: prev[field].map((entry, i) => 
//             i === index ? { ...entry, [subField]: value } : entry
//           )
//         }));
//       }
//     } else {
//       // Regular field (property_name)
//       if (isEditing) {
//         setEditingProperty(prev => ({ ...prev, [name]: value }));
//       } else {
//         setNewProperty(prev => ({ ...prev, [name]: value }));
//       }
//     }
//   };

//   // Prepare data for API submission
//   const prepareDataForApi = (data) => {
//     const prepared = { ...data };
    
//     // Convert role arrays to the format expected by API
//     ROLE_FIELDS.forEach(field => {
//       if (Array.isArray(prepared[field])) {
//         // Filter out empty entries (where all fields are empty)
//         const nonEmptyEntries = prepared[field].filter(entry => 
//           entry.name.trim() || entry.email.trim() || entry.mobile.trim()
//         );
        
//         if (nonEmptyEntries.length > 0) {
//           // Convert array to object with numeric keys
//           const roleObj = {};
//           nonEmptyEntries.forEach((entry, index) => {
//             roleObj[index] = entry;
//           });
//           prepared[field] = roleObj;
//         } else {
//           prepared[field] = {};
//         }
//       }
//     });
    
//     return prepared;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     const propertyToValidate = isEditing ? editingProperty : newProperty;
    
//     if (!propertyToValidate.property_name.trim()) {
//       setError('Please enter a property name');
//       return;
//     }

//     setIsLoading(true);
    
//     try {
//       const dataToSubmit = prepareDataForApi(propertyToValidate);
      
//       if (isEditing) {
//         // Update existing property via API
//         await apiRequest(`/properties/${editingProperty.id}`, {
//           method: 'PUT',
//           body: JSON.stringify(dataToSubmit)
//         });
        
//         // Refresh the properties list
//         await fetchProperties();
        
//         // Reset form state
//         setIsEditing(false);
//         setEditingProperty(null);
//       } else {
//         // Create new property via API
//         await apiRequest('/properties', {
//           method: 'POST',
//           body: JSON.stringify(dataToSubmit)
//         });
        
//         // Refresh the properties list
//         await fetchProperties();
        
//         // Reset form state
//         setNewProperty(initialNewProperty);
//       }
      
//       setShowForm(false);
//     } catch (err) {
//       console.error('Save property error:', err);
//       setError(err.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleEdit = (property) => {
//     const transformedProperty = transformPropertyData(property);
//     setEditingProperty(transformedProperty);
//     setIsEditing(true);
//     setShowForm(true);
//   };

//   const handleDelete = async (propertyId) => {
//     if (window.confirm('Are you sure you want to delete this property?')) {
//       setIsLoading(true);
//       try {
//         // Delete property via API
//         await apiRequest(`/properties/${propertyId}`, {
//           method: 'DELETE'
//         });
        
//         // Refresh the properties list
//         await fetchProperties();
        
//         // Adjust pagination if needed
//         if (currentPage > Math.ceil((properties.length - 1) / itemsPerPage)) {
//           setCurrentPage(prev => Math.max(prev - 1, 1));
//         }
//       } catch (error) {
//         console.error('Delete property error:', error);
//         setError('Failed to delete property');
//       } finally {
//         setIsLoading(false);
//       }
//     }
//   };

//   const handleCancel = () => {
//     setShowForm(false);
//     setIsEditing(false);
//     setEditingProperty(null);
//     setNewProperty(initialNewProperty);
//   };

//   const handleItemsPerPageChange = (e) => {
//     const newItemsPerPage = parseInt(e.target.value);
//     setItemsPerPage(newItemsPerPage);
//     setCurrentPage(1);
//   };

//   const totalPages = Math.ceil(totalItems / itemsPerPage || 1);

//   // Get paginated data
//   const paginatedProperties = properties.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   // Open drawer
//   const openDrawer = (property) => {
//     setDrawerData(property);
//     setDrawerOpen(true);
//   };

//   const closeDrawer = () => {
//     setDrawerOpen(false);
//     setTimeout(() => {
//       setDrawerData(null);
//     }, 200);
//   };

//   // Format role data for display in drawer
//   const formatRoleData = (roleData) => {
//     if (!roleData) return '';
//     if (typeof roleData === 'string') return roleData;
    
//     if (Array.isArray(roleData)) {
//       return roleData.map(entry => 
//         [entry.name, entry.email, entry.mobile].filter(Boolean).join(', ')
//       ).join('; ');
//     }
    
//     // Handle object format from API
//     const entries = [];
//     Object.keys(roleData).forEach(key => {
//       if (!isNaN(key) && roleData[key]) {
//         const entry = roleData[key];
//         const parts = [];
//         if (entry.name) parts.push(`Name: ${entry.name}`);
//         if (entry.email) parts.push(`Email: ${entry.email}`);
//         if (entry.mobile) parts.push(`Mobile: ${entry.mobile}`);
//         if (parts.length > 0) entries.push(parts.join(', '));
//       }
//     });
    
//     return entries.join('; ');
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen relative">
//       <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900 font-sans">Property List</h1>
//           <p className="text-gray-500 mt-1">List of available properties</p>
//         </div>
//         <button
//           onClick={() => setShowForm(true)}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 h-fit disabled:opacity-50 disabled:cursor-not-allowed"
//           disabled={isLoading || isTeamLead}
//         >
//           <FiPlus /> Add Property
//         </button>
//       </div>

//       {error && (
//         <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded">
//           <p>{error}</p>
//         </div>
//       )}

//       {/* Add/Edit Property Form */}
//       {showForm && (
//         <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-xl font-semibold">
//               {isEditing ? 'Edit Property' : 'Add New Property'}
//             </h2>
//             <button
//               onClick={handleCancel}
//               className="text-gray-400 hover:text-gray-600"
//               disabled={isLoading}
//             >
//               <FiX className="text-2xl" />
//             </button>
//           </div>

//           <form onSubmit={handleSubmit}>
//             {/* Property Name Field */}
//             <div className="mb-6">
//               <label className="block text-gray-700 mb-2">Property Name *</label>
//               <input
//                 type="text"
//                 name="property_name"
//                 value={isEditing ? editingProperty.property_name : newProperty.property_name}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 required
//                 disabled={isLoading}
//               />
//             </div>

//             {/* Role Fields */}
//             {FIELD_ORDER.filter(field => field.key !== 'property_name').map((field) => {
//               const currentData = isEditing ? editingProperty[field.key] : newProperty[field.key];
              
//               return (
//                 <div key={field.key} className="mb-6 border-b pb-6 last:border-b-0">
//                   <div className="flex justify-between items-center mb-3">
//                     <h3 className="text-lg font-medium">{field.label}</h3>
//                     <button
//                       type="button"
//                       onClick={() => addRoleEntry(field.key)}
//                       className="text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1"
//                       disabled={isLoading}
//                     >
//                       <FiPlus size={14} /> Add Entry
//                     </button>
//                   </div>
                  
//                   {currentData.map((entry, index) => (
//                     <div key={index} className="mb-4 p-4 border border-gray-200 rounded-lg">
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-sm font-medium text-gray-700">Entry {index + 1}</span>
//                         {currentData.length > 1 && (
//                           <button
//                             type="button"
//                             onClick={() => removeRoleEntry(field.key, index)}
//                             className="text-red-600 hover:text-red-800 text-sm flex items-center gap-1"
//                             disabled={isLoading}
//                           >
//                             <FiX size={14} /> Remove
//                           </button>
//                         )}
//                       </div>
                      
//                       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                         {ROLE_SUB_FIELDS.map((subField) => (
//                           <div key={subField.key}>
//                             <label className="block text-gray-700 mb-2">{subField.label}</label>
//                             <input
//                               type="text"
//                               name={`${field.key}_${index}_${subField.key}`}
//                               value={entry[subField.key]}
//                               onChange={handleInputChange}
//                               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                               disabled={isLoading}
//                             />
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               );
//             })}

//             {/* Buttons */}
//             <div className="flex justify-end space-x-3 mt-6">
//               <button
//                 type="button"
//                 onClick={handleCancel}
//                 className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
//                 disabled={isLoading}
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
//                 disabled={isLoading || isTeamLead}
//               >
//                 {isLoading ? 'Processing...' : (isEditing ? 'Update Property' : 'Add Property')}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Table */}
//       <div className="bg-white rounded-xl shadow-sm p-6">
//         {isLoading && properties.length === 0 ? (
//           <div className="flex justify-center items-center py-8">
//             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//           </div>
//         ) : paginatedProperties.length > 0 ? (
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-100">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">#</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Property Name</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {paginatedProperties.map((property, index) => (
//                   <tr key={property.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       {(currentPage - 1) * itemsPerPage + index + 1}
//                     </td>
//                     <td
//                       className="px-6 py-4 whitespace-nowrap text-blue-600 cursor-pointer hover:underline"
//                       onClick={() => openDrawer(property)}
//                       title="View details"
//                     >
//                       {property.property_name}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => handleEdit(property)}
//                           className="text-blue-600 hover:text-blue-800 p-1 rounded disabled:opacity-50 disabled:cursor-not-allowed"
//                           title="Edit property"
//                           disabled={isTeamLead || isLoading}
//                         >
//                           <FiEdit size={18} />
//                         </button>
//                         <button
//                           onClick={() => handleDelete(property.id)}
//                           className="text-red-600 hover:text-red-800 p-1 rounded disabled:opacity-50 disabled:cursor-not-allowed"
//                           title="Delete property"
//                           disabled={isTeamLead || isManager || isLoading}
//                         >
//                           <FiTrash2 size={18} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//             {/* Pagination */}
//             <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-4">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-700">Items per page:</span>
//                 <select
//                   value={itemsPerPage}
//                   onChange={handleItemsPerPageChange}
//                   className="border border-gray-300 rounded px-2 py-1 text-sm"
//                   disabled={isLoading}
//                 >
//                   {[5, 10, 20, 50, 100].map((size) => (
//                     <option key={size} value={size}>
//                       {size}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="text-sm text-gray-700">
//                 Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
//                 {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} entries
//               </div>

//               <div className="flex space-x-2">
//                 <button
//                   onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//                   disabled={currentPage === 1 || isLoading}
//                   className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <FiChevronLeft className="mr-1" /> Previous
//                 </button>
//                 <button
//                   onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
//                   disabled={currentPage === totalPages || isLoading}
//                   className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   Next <FiChevronRight className="ml-1" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="text-center py-8">
//             <p className="text-gray-500 mb-4">No properties found</p>
//             <button
//               onClick={() => setShowForm(true)}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
//               disabled={isTeamLead}
//             >
//               <FiPlus /> Add Property
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Drawer */}
//       <div
//         className={`fixed inset-0 z-50 transition-opacity ${
//           drawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
//         }`}
//         onClick={closeDrawer}
//         aria-hidden={!drawerOpen}
//       >
//         <div className="absolute inset-0 bg-black/30" />
//       </div>

//       <aside
//         className={`fixed right-0 top-0 h-full w-full sm:w-[420px] z-50 bg-white shadow-xl transform transition-transform duration-300 ${
//           drawerOpen ? 'translate-x-0' : 'translate-x-full'
//         }`}
//         role="dialog"
//         aria-modal="true"
//       >
//         <div className="flex items-center justify-between p-4">
//           <h2 className="text-lg font-semibold truncate">
//             {drawerData?.property_name || 'Property Details'}
//           </h2>
//           <button onClick={closeDrawer} className="text-gray-500 hover:text-gray-700">
//             <FiX size={24} />
//           </button>
//         </div>

//         <div className="p-4 overflow-y-auto h-full pb-20">
//           {drawerData ? (
//             <div className="space-y-6">
//               {/* Property Name */}
//               <div className="border-b pb-4">
//                 <div className="text-xs uppercase text-gray-500 font-semibold mb-2">Property Name</div>
//                 <div className="text-lg font-medium text-gray-900">
//                   {drawerData.property_name || 'N/A'}
//                 </div>
//               </div>
              
//               {/* Role Fields */}
//               {FIELD_ORDER.filter(field => field.key !== 'property_name').map(({ key, label }) => {
//                 const roleData = drawerData[key];
                
//                 return (
//                   <div key={key} className="border-b pb-4">
//                     <div className="text-xs uppercase text-gray-500 font-semibold mb-3">{label}</div>
                    
//                     {roleData ? (
//                       <div className="space-y-3">
//                         {Array.isArray(roleData) ? (
//                           roleData.map((entry, index) => (
//                             <div key={index} className="text-sm text-gray-900 bg-gray-50 p-3 rounded">
//                               {entry.name && (
//                                 <div className="flex items-start mb-1">
//                                   <span className="font-medium w-16 text-gray-700">Name:</span>
//                                   <span className="flex-1">{entry.name}</span>
//                                 </div>
//                               )}
//                               {entry.email && (
//                                 <div className="flex items-start mb-1">
//                                   <span className="font-medium w-16 text-gray-700">Email:</span>
//                                   <span className="flex-1 break-words">{entry.email}</span>
//                                 </div>
//                               )}
//                               {entry.mobile && (
//                                 <div className="flex items-start">
//                                   <span className="font-medium w-16 text-gray-700">Mobile:</span>
//                                   <span className="flex-1">{entry.mobile}</span>
//                                 </div>
//                               )}
//                             </div>
//                           ))
//                         ) : typeof roleData === 'object' ? (
//                           Object.keys(roleData).map(key => {
//                             if (!isNaN(key) && roleData[key]) {
//                               const entry = roleData[key];
//                               return (
//                                 <div key={key} className="text-sm text-gray-900 bg-gray-50 p-3 rounded">
//                                   {entry.name && (
//                                     <div className="flex items-start mb-1">
//                                       <span className="font-medium w-16 text-gray-700">Name:</span>
//                                       <span className="flex-1">{entry.name}</span>
//                                     </div>
//                                   )}
//                                   {entry.email && (
//                                     <div className="flex items-start mb-1">
//                                       <span className="font-medium w-16 text-gray-700">Email:</span>
//                                       <span className="flex-1 break-words">{entry.email}</span>
//                                     </div>
//                                   )}
//                                   {entry.mobile && (
//                                     <div className="flex items-start">
//                                       <span className="font-medium w-16 text-gray-700">Mobile:</span>
//                                       <span className="flex-1">{entry.mobile}</span>
//                                     </div>
//                                   )}
//                                 </div>
//                               );
//                             }
//                             return null;
//                           })
//                         ) : (
//                           <div className="text-sm text-gray-500 italic">N/A</div>
//                         )}
//                       </div>
//                     ) : (
//                       <div className="text-sm text-gray-500 italic">N/A</div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           ) : (
//             <div className="text-gray-500">No data</div>
//           )}
//         </div>
//       </aside>
//     </div>
//   );
// };

// export default PropertyTable;




import React, { useState, useEffect } from 'react';
import { FiPlus, FiX, FiChevronLeft, FiChevronRight, FiEdit, FiTrash2 } from 'react-icons/fi';

const FIELD_ORDER = [
  { key: 'property_name', label: 'Property Name' },
  { key: 'rm', label: 'RM' },
  { key: 'cm', label: 'CM' },
  { key: 'acm', label: 'ACM' },
  { key: 'security_manager', label: 'Security Manager' },
  { key: 'security_vp', label: 'Security VP' },
  { key: 'precinct', label: 'Precinct' },
  { key: 'security_company', label: 'Security Company' },
];


const ROLE_FIELDS = ['rm', 'cm', 'acm', 'security_manager', 'security_vp', 'precinct', 'security_company'];


const ROLE_SUB_FIELDS = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'mobile', label: 'Mobile' },
];


const API_BASE_URL = 'https://demo2.enhancor.com/public/api';

const API_TOKEN = localStorage.getItem('token');

const PropertyTable = () => {
  const [properties, setProperties] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userRole, setUserRole] = useState('');

  
  const initialNewProperty = {
    property_name: '',
  };
  
  
  ROLE_FIELDS.forEach(field => {
    initialNewProperty[field] = [{ name: '', email: '', mobile: '' }];
  });

 
  const [newProperty, setNewProperty] = useState(initialNewProperty);
  const [editingProperty, setEditingProperty] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);

  
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerData, setDrawerData] = useState(null);

 
  useEffect(() => {
    const role = localStorage.getItem('role');
    setUserRole(role || '');
  }, []);

  
  const isTeamLead = userRole === 'team-lead';
  
  const isManager = userRole === 'manager';

  
  const apiRequest = async (url, options = {}) => {
    const defaultOptions = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_TOKEN}`,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(`${API_BASE_URL}${url}`, { ...defaultOptions, ...options });
      
      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  };

 
  const transformPropertyData = (property) => {
    const transformed = { ...property };
    
    ROLE_FIELDS.forEach(field => {
      if (transformed[field]) {
      
        if (Array.isArray(transformed[field])) {
          return;
        }
        
      
        if (typeof transformed[field] === 'object' && transformed[field] !== null) {
          const entries = [];
          Object.keys(transformed[field]).forEach(key => {
            if (!isNaN(key)) { 
              entries.push(transformed[field][key]);
            }
          });
          
          if (entries.length > 0) {
            transformed[field] = entries;
          } else {
          
            if (transformed[field].name || transformed[field].email || transformed[field].mobile) {
              transformed[field] = [transformed[field]];
            } else {
              transformed[field] = [{ name: '', email: '', mobile: '' }];
            }
          }
        } else {
          transformed[field] = [{ name: '', email: '', mobile: '' }];
        }
      } else {
        transformed[field] = [{ name: '', email: '', mobile: '' }];
      }
    });
    
    return transformed;
  };

 
  const fetchProperties = async () => {
    setIsLoading(true);
    try {
      const data = await apiRequest('/properties');
     
      const transformedData = data.map(transformPropertyData);
      setProperties(transformedData);
      setTotalItems(transformedData.length);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setError('Failed to load properties');
    } finally {
      setIsLoading(false);
    }
  };

  
  useEffect(() => {
    fetchProperties();
  }, []);

  
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    if (drawerOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  
  const addRoleEntry = (field) => {
    if (isEditing) {
      setEditingProperty(prev => ({
        ...prev,
        [field]: [...prev[field], { name: '', email: '', mobile: '' }]
      }));
    } else {
      setNewProperty(prev => ({
        ...prev,
        [field]: [...prev[field], { name: '', email: '', mobile: '' }]
      }));
    }
  };

  
  const removeRoleEntry = (field, index) => {
    if (isEditing) {
      setEditingProperty(prev => ({
        ...prev,
        [field]: prev[field].filter((_, i) => i !== index)
      }));
    } else {
      setNewProperty(prev => ({
        ...prev,
        [field]: prev[field].filter((_, i) => i !== index)
      }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    
    const roleFieldMatch = name.match(/^([a-z_]+)_(\d+)_([a-z]+)$/);
    
    if (roleFieldMatch) {
      const [, field, indexStr, subField] = roleFieldMatch;
      const index = parseInt(indexStr);
      
      if (isEditing) {
        setEditingProperty(prev => ({
          ...prev,
          [field]: prev[field].map((entry, i) => 
            i === index ? { ...entry, [subField]: value } : entry
          )
        }));
      } else {
        setNewProperty(prev => ({
          ...prev,
          [field]: prev[field].map((entry, i) => 
            i === index ? { ...entry, [subField]: value } : entry
          )
        }));
      }
    } else {
     
      if (isEditing) {
        setEditingProperty(prev => ({ ...prev, [name]: value }));
      } else {
        setNewProperty(prev => ({ ...prev, [name]: value }));
      }
    }
  };

  
  const prepareDataForApi = (data) => {
    const prepared = { ...data };
    
   
    ROLE_FIELDS.forEach(field => {
      if (Array.isArray(prepared[field])) {
        
        const nonEmptyEntries = prepared[field].filter(entry => 
          entry.name.trim() || entry.email.trim() || entry.mobile.trim()
        );
        
        if (nonEmptyEntries.length > 0) {
          
          const roleObj = {};
          nonEmptyEntries.forEach((entry, index) => {
            roleObj[index] = entry;
          });
          prepared[field] = roleObj;
        } else {
          prepared[field] = {};
        }
      }
    });
    
    return prepared;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const propertyToValidate = isEditing ? editingProperty : newProperty;
    
    if (!propertyToValidate.property_name.trim()) {
      setError('Please enter a property name');
      return;
    }

    setIsLoading(true);
    
    try {
      const dataToSubmit = prepareDataForApi(propertyToValidate);
      
      if (isEditing) {
       
        await apiRequest(`/properties/${editingProperty.id}`, {
          method: 'PUT',
          body: JSON.stringify(dataToSubmit)
        });
        
       
        await fetchProperties();
        
        
        setIsEditing(false);
        setEditingProperty(null);
      } else {
        
        await apiRequest('/properties', {
          method: 'POST',
          body: JSON.stringify(dataToSubmit)
        });
        
        
        await fetchProperties();
        
        
        setNewProperty(initialNewProperty);
      }
      
      setShowForm(false);
    } catch (err) {
      console.error('Save property error:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (property) => {
    const transformedProperty = transformPropertyData(property);
    setEditingProperty(transformedProperty);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = async (propertyId) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      setIsLoading(true);
      try {
       
        await apiRequest(`/properties/${propertyId}`, {
          method: 'DELETE'
        });
        
      
        await fetchProperties();
        
      
        if (currentPage > Math.ceil((properties.length - 1) / itemsPerPage)) {
          setCurrentPage(prev => Math.max(prev - 1, 1));
        }
      } catch (error) {
        console.error('Delete property error:', error);
        setError('Failed to delete property');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setIsEditing(false);
    setEditingProperty(null);
    setNewProperty(initialNewProperty);
  };

  const handleItemsPerPageChange = (e) => {
    const newItemsPerPage = parseInt(e.target.value);
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(totalItems / itemsPerPage || 1);

 
  const paginatedProperties = properties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

 
  const openDrawer = (property) => {
    setDrawerData(property);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setTimeout(() => {
      setDrawerData(null);
    }, 200);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen relative" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'inherit' }}>Property List</h1>
          <p className="text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>List of available properties</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 h-fit disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
          disabled={isLoading || isTeamLead}
        >
          <FiPlus /> Add Property
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
          <p>{error}</p>
        </div>
      )}

      
      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold" style={{ fontFamily: 'inherit' }}>
              {isEditing ? 'Edit Property' : 'Add New Property'}
            </h2>
            <button
              onClick={handleCancel}
              className="text-gray-400 hover:text-gray-600"
              disabled={isLoading}
            >
              <FiX className="text-2xl" />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
           
            <div className="mb-6">
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Name *</label>
              <input
                type="text"
                name="property_name"
                value={isEditing ? editingProperty.property_name : newProperty.property_name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                required
                disabled={isLoading}
              />
            </div>

            
            {FIELD_ORDER.filter(field => field.key !== 'property_name').map((field) => {
              const currentData = isEditing ? editingProperty[field.key] : newProperty[field.key];
              
              return (
                <div key={field.key} className="mb-6 border-b pb-6 last:border-b-0">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-medium" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{field.label}</h3>
                    <button
                      type="button"
                      onClick={() => addRoleEntry(field.key)}
                      className="text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1"
                      style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                      disabled={isLoading}
                    >
                      <FiPlus size={14} /> Add Entry
                    </button>
                  </div>
                  
                  {currentData.map((entry, index) => (
                    <div key={index} className="mb-4 p-4 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-medium text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Entry {index + 1}</span>
                        {currentData.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeRoleEntry(field.key, index)}
                            className="text-red-600 hover:text-red-800 text-sm flex items-center gap-1"
                            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                            disabled={isLoading}
                          >
                            <FiX size={14} /> Remove
                          </button>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {ROLE_SUB_FIELDS.map((subField) => (
                          <div key={subField.key}>
                            <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{subField.label}</label>
                            <input
                              type="text"
                              name={`${field.key}_${index}_${subField.key}`}
                              value={entry[subField.key]}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                              style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                              disabled={isLoading}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}

           
            <div className="flex justify-end space-x-3 mt-6">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                disabled={isLoading || isTeamLead}
              >
                {isLoading ? 'Processing...' : (isEditing ? 'Update Property' : 'Add Property')}
              </button>
            </div>
          </form>
        </div>
      )}

      
      <div className="bg-white rounded-xl shadow-sm p-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
        {isLoading && properties.length === 0 ? (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : paginatedProperties.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>#</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginatedProperties.map((property, index) => (
                  <tr key={property.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                      {(currentPage - 1) * itemsPerPage + index + 1}
                    </td>
                    <td
                      className="px-6 py-4 whitespace-nowrap text-blue-600 cursor-pointer hover:underline"
                      style={{ fontFamily: 'inherit', fontSize: '11px' }}
                      onClick={() => openDrawer(property)}
                      title="View details"
                    >
                      {property.property_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(property)}
                          className="text-blue-600 hover:text-blue-808 p-1 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Edit property"
                          disabled={isTeamLead || isLoading}
                        >
                          <FiEdit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(property.id)}
                          className="text-red-600 hover:text-red-808 p-1 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Delete property"
                          disabled={isTeamLead || isManager || isLoading}
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

           
            <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Items per page:</span>
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  disabled={isLoading}
                >
                  {[5, 10, 20, 50, 100].map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} entries
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1 || isLoading}
                  className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                >
                  <FiChevronLeft className="mr-1" /> Previous
                </button>
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages || isLoading}
                  className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                >
                  Next <FiChevronRight className="ml-1" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4" style={{ fontFamily: 'inherit', fontSize: '11px' }}>No properties found</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              disabled={isTeamLead}
            >
              <FiPlus /> Add Property
            </button>
          </div>
        )}
      </div>

      
      <div
        className={`fixed inset-0 z-50 transition-opacity ${
          drawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeDrawer}
        aria-hidden={!drawerOpen}
      >
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <aside
        className={`fixed right-0 top-0 h-full w-full sm:w-[420px] z-50 bg-white shadow-xl transform transition-transform duration-300 ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between p-4">
          <h2 className="text-lg font-semibold truncate" style={{ fontFamily: 'inherit' }}>
            {drawerData?.property_name || 'Property Details'}
          </h2>
          <button onClick={closeDrawer} className="text-gray-500 hover:text-gray-700">
            <FiX size={24} />
          </button>
        </div>

        <div className="p-4 overflow-y-auto h-full pb-20" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
          {drawerData ? (
            <div className="space-y-6">
             
              <div className="border-b pb-4">
                <div className="text-xs uppercase text-gray-500 font-semibold mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property Name</div>
                <div className="text-lg font-medium text-gray-900" style={{ fontFamily: 'inherit' }}>
                  {drawerData.property_name || 'N/A'}
                </div>
              </div>
              
             
              {FIELD_ORDER.filter(field => field.key !== 'property_name').map(({ key, label }) => {
                const roleData = drawerData[key];
                
                return (
                  <div key={key} className="border-b pb-4">
                    <div className="text-xs uppercase text-gray-500 font-semibold mb-3" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{label}</div>
                    
                    {roleData ? (
                      <div className="space-y-3">
                        {Array.isArray(roleData) ? (
                          roleData.map((entry, index) => (
                            <div key={index} className="text-sm text-gray-900 bg-gray-50 p-3 rounded">
                              {entry.name && (
                                <div className="flex items-start mb-1">
                                  <span className="font-medium w-16 text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Name:</span>
                                  <span className="flex-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{entry.name}</span>
                                </div>
                              )}
                              {entry.email && (
                                <div className="flex items-start mb-1">
                                  <span className="font-medium w-16 text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email:</span>
                                  <span className="flex-1 break-words" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{entry.email}</span>
                                </div>
                              )}
                              {entry.mobile && (
                                <div className="flex items-start">
                                  <span className="font-medium w-16 text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Mobile:</span>
                                  <span className="flex-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{entry.mobile}</span>
                                </div>
                              )}
                            </div>
                          ))
                        ) : typeof roleData === 'object' ? (
                          Object.keys(roleData).map(key => {
                            if (!isNaN(key) && roleData[key]) {
                              const entry = roleData[key];
                              return (
                                <div key={key} className="text-sm text-gray-900 bg-gray-50 p-3 rounded">
                                  {entry.name && (
                                    <div className="flex items-start mb-1">
                                      <span className="font-medium w-16 text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Name:</span>
                                      <span className="flex-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{entry.name}</span>
                                    </div>
                                  )}
                                  {entry.email && (
                                    <div className="flex items-start mb-1">
                                      <span className="font-medium w-16 text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email:</span>
                                      <span className="flex-1 break-words" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{entry.email}</span>
                                    </div>
                                  )}
                                  {entry.mobile && (
                                    <div className="flex items-start">
                                      <span className="font-medium w-16 text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Mobile:</span>
                                      <span className="flex-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{entry.mobile}</span>
                                    </div>
                                  )}
                                </div>
                              );
                            }
                            return null;
                          })
                        ) : (
                          <div className="text-sm text-gray-500 italic" style={{ fontFamily: 'inherit', fontSize: '11px' }}>N/A</div>
                        )}
                      </div>
                    ) : (
                      <div className="text-sm text-gray-500 italic" style={{ fontFamily: 'inherit', fontSize: '11px' }}>N/A</div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>No data</div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default PropertyTable;