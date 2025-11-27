// import React, { useState } from 'react';

// const UserTable = ({ users, onView, onEdit, onDownloadPDF, onDownloadExcel }) => {
//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
  
//   // Calculate paginated users
//   const indexOfLastUser = currentPage * itemsPerPage;
//   const indexOfFirstUser = indexOfLastUser - itemsPerPage;
//   const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
//   const totalPages = Math.ceil(users.length / itemsPerPage);

//   const handleShareClick = async (user) => {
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

//   return (
//     <div className="bg-white rounded-lg shadow overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Incident ID</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Property</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Tenant</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Unit</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Category</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Sub-Category</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Date</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Severity</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Status</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {currentUsers.map((user) => (
//               <tr key={user.id} className="hover:bg-gray-50">
//                 <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                   {user.id || '-'}
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-900 max-w-xs">
//                   <div className="break-words">{user.property_name || '-'}</div>
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-500">
//                   {user.tenants_name || '-'}
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-500">
//                   {user.unit_no || '-'}
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-500">
//                   <div className="break-words">{user.category || '-'}</div>
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-500 max-w-xs">
//                   <div className="break-words">{displayArrayField(user.sub_category)}</div>
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
//                   {formatDate(user.incident_date)}
//                 </td>
//                 <td className="px-4 py-4 whitespace-nowrap">
//                   <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                     ${user.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
//                       user.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
//                       user.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//                       'bg-green-100 text-green-800'}`}>
//                     {user.incident_severity || 'Medium'}
//                   </span>
//                 </td>
//                 <td className="px-4 py-4 whitespace-nowrap">
//                   <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                     ${user.status === 'Completed' ? 'bg-green-100 text-green-800' : 
//                       user.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
//                       'bg-blue-100 text-blue-800'}`}>
//                     {user.status || 'Pending'}
//                   </span>
//                 </td>
//                 <td className="px-4 py-4 whitespace-nowrap">
//                   <div className="flex flex-wrap gap-1">
//                     <button
//                       onClick={() => onView(user)}
//                       className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
//                       title="View Details"
//                     >
//                       <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                       </svg>
//                     </button>
//                     <button
//                       onClick={() => onEdit(user)}
//                       className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50 transition-colors"
//                       title="Edit"
//                     >
//                       <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                       </svg>
//                     </button>
//                     <button
//                       onClick={() => onDownloadPDF(user)}
//                       className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors"
//                       title="Download PDF"
//                     >
//                       <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//                       </svg>
//                     </button>
//                     <button
//                       onClick={() => handleShareClick(user)}
//                       className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50 transition-colors"
//                       title="Share via Email"
//                     >
//                       <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//                       </svg>
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {users.length > 0 && (
//         <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-200">
//           <div className="flex items-center space-x-4">
//             <div className="text-sm text-gray-700">
//               Showing <span className="font-medium">{indexOfFirstUser + 1}</span> to{' '}
//               <span className="font-medium">
//                 {Math.min(indexOfLastUser, users.length)}
//               </span>{' '}
//               of <span className="font-medium">{users.length}</span> incidents
//             </div>
//             <div className="flex items-center space-x-2">
//               <span className="text-sm text-gray-700">Rows per page:</span>
//               <select
//                 value={itemsPerPage}
//                 onChange={(e) => {
//                   setItemsPerPage(Number(e.target.value));
//                   setCurrentPage(1);
//                 }}
//                 className="border rounded px-2 py-1 text-sm"
//               >
//                 <option value={10}>10</option>
//                 <option value={20}>20</option>
//                 <option value={50}>50</option>
//                 <option value={100}>100</option>
//               </select>
//             </div>
//           </div>
//           <div className="flex space-x-2">
//             <button
//               onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//               disabled={currentPage === 1}
//               className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//               </svg>
//               Previous
//             </button>
//             <button
//               onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//               disabled={currentPage === totalPages}
//               className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               Next
//               <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       )}

//       {users.length === 0 && (
//         <div className="text-center py-4 text-gray-500">No incident reports found</div>
//       )}
//     </div>
//   );
// };

// export default UserTable;



// import React, { useState } from 'react';

// const UserTable = ({ users, onView, onEdit, onDownloadPDF, onDownloadExcel }) => {
//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
  
//   // Calculate paginated users
//   const indexOfLastUser = currentPage * itemsPerPage;
//   const indexOfFirstUser = indexOfLastUser - itemsPerPage;
//   const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
//   const totalPages = Math.ceil(users.length / itemsPerPage);

//   const handleShareClick = async (user) => {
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

//   return (
//     <div className="bg-white rounded-lg shadow overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Incident ID</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Property</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Tenant</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Unit</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Category</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Sub-Category</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Date</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Severity</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Status</th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {currentUsers.map((user) => (
//               <tr key={user.id} className="hover:bg-gray-50">
//                 <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                   {user.id || '-'}
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-900 max-w-xs">
//                   <div className="break-words">{user.property_name || '-'}</div>
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-500">
//                   {user.tenants_name || '-'}
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-500">
//                   {user.unit_no || '-'}
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-500">
//                   <div className="break-words">{user.category || '-'}</div>
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-500 max-w-xs">
//                   <div className="break-words">{displayArrayField(user.sub_category)}</div>
//                 </td>
//                 <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
//                   {formatDate(user.incident_date)}
//                 </td>
//                 <td className="px-4 py-4 whitespace-nowrap">
//                   <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                     ${user.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
//                       user.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
//                       user.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//                       'bg-green-100 text-green-800'}`}>
//                     {user.incident_severity || 'Medium'}
//                   </span>
//                 </td>
//                 <td className="px-4 py-4 whitespace-nowrap">
//                   <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                     ${user.status === 'Completed' ? 'bg-green-100 text-green-800' : 
//                       user.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
//                       'bg-blue-100 text-blue-800'}`}>
//                     {user.status || 'Pending'}
//                   </span>
//                 </td>
//                 <td className="px-4 py-4 whitespace-nowrap">
//                   <div className="flex flex-wrap gap-1">
//                     <button
//                       onClick={() => onView(user)}
//                       className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
//                       title="View Details"
//                     >
//                       <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                       </svg>
//                     </button>
//                     <button
//                       onClick={() => onEdit(user)}
//                       className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50 transition-colors"
//                       title="Edit"
//                     >
//                       <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                       </svg>
//                     </button>
//                     <button
//                       onClick={() => onDownloadPDF(user)}
//                       className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors"
//                       title="Download PDF"
//                     >
//                       <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//                       </svg>
//                     </button>
//                     <button
//                       onClick={() => handleShareClick(user)}
//                       className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50 transition-colors"
//                       title="Share via Email"
//                     >
//                       <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//                       </svg>
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {users.length > 0 && (
//         <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-200">
//           <div className="flex items-center space-x-4">
//             <div className="text-sm text-gray-700">
//               Showing <span className="font-medium">{indexOfFirstUser + 1}</span> to{' '}
//               <span className="font-medium">
//                 {Math.min(indexOfLastUser, users.length)}
//               </span>{' '}
//               of <span className="font-medium">{users.length}</span> incidents
//             </div>
//             <div className="flex items-center space-x-2">
//               <span className="text-sm text-gray-700">Rows per page:</span>
//               <select
//                 value={itemsPerPage}
//                 onChange={(e) => {
//                   setItemsPerPage(Number(e.target.value));
//                   setCurrentPage(1);
//                 }}
//                 className="border rounded px-2 py-1 text-sm"
//               >
//                 <option value={10}>10</option>
//                 <option value={20}>20</option>
//                 <option value={50}>50</option>
//                 <option value={100}>100</option>
//               </select>
//             </div>
//           </div>
//           <div className="flex space-x-2">
//             <button
//               onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//               disabled={currentPage === 1}
//               className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//               </svg>
//               Previous
//             </button>
//             <button
//               onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//               disabled={currentPage === totalPages}
//               className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               Next
//               <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       )}

//       {users.length === 0 && (
//         <div className="text-center py-4 text-gray-500">No incident reports found</div>
//       )}
//     </div>
//   );
// };

// export default UserTable;



// import React, { useState, useEffect } from 'react';

// const UserTable = ({ users, onView, onEdit, onDownloadPDF, onDownloadExcel }) => {
//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
  
//   // Share email state
//   const [sharePopup, setSharePopup] = useState(false);
//   const [currentUser, setCurrentUser] = useState(null);
//   const [emails, setEmails] = useState('');
//   const [propertyUsers, setPropertyUsers] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [selectedRoles, setSelectedRoles] = useState([]);
  
//   // Calculate paginated users
//   const indexOfLastUser = currentPage * itemsPerPage;
//   const indexOfFirstUser = indexOfLastUser - itemsPerPage;
//   const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
//   const totalPages = Math.ceil(users.length / itemsPerPage);

//   // Function to format ID as INC00001
//   const formatIncidentId = (id) => {
//     if (!id) return '-';
    
//     // Convert id to string and pad with leading zeros
//     const idString = id.toString();
//     const paddedId = idString.padStart(5, '0');
//     return `INC${paddedId}`;
//   };

//   // Fetch property users when share popup opens
//   useEffect(() => {
//     if (sharePopup && currentUser) {
//       fetchPropertyUsers(currentUser.property_name);
//     }
//   }, [sharePopup, currentUser]);

//   const fetchPropertyUsers = async (propertyName) => {
//     if (!propertyName) {
//       setPropertyUsers(null);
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
//     } catch (error) {
//       console.error('Error fetching property users:', error);
//       setPropertyUsers(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Helper function to get the latest user for a role
//   const getLatestUserForRole = (roleData) => {
//     if (!roleData) return null;
    
//     // If it's an array, get the last element (assuming it's the latest)
//     if (Array.isArray(roleData)) {
//       return roleData[roleData.length - 1];
//     }
    
//     // If it's an object with numeric keys (like RM in your example)
//     if (typeof roleData === 'object' && roleData !== null) {
//       const numericKeys = Object.keys(roleData).filter(key => !isNaN(key));
//       if (numericKeys.length > 0) {
//         // Get the highest numeric key (latest entry)
//         const latestKey = Math.max(...numericKeys.map(key => parseInt(key)));
//         return roleData[latestKey];
//       }
      
//       // If no numeric keys, check if it has basic properties
//       if (roleData.email || roleData.name || roleData.mobile) {
//         return roleData;
//       }
//     }
    
//     return null;
//   };

//   // Function to check if a role has valid data
//   const hasValidRoleData = (roleData) => {
//     const user = getLatestUserForRole(roleData);
//     return user && user.email;
//   };

//   const handleShareClick = (user) => {
//     setCurrentUser(user);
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
//       // Remove role if already selected
//       updatedSelectedRoles.splice(existingIndex, 1);
//     } else {
//       // Add role
//       updatedSelectedRoles.push({ key: roleKey, title: roleTitle, email });
//     }
    
//     setSelectedRoles(updatedSelectedRoles);
    
//     // Update emails textarea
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
//       const response = await fetch(`https://demo2.enhancor.com/public/api/incidents/${currentUser.id}/send`, {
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

//   // Function to render property user dropdown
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
//                       <div className="text-sm font-medium text-gray-900">{role.title}</div>
//                       <div className="text-xs text-gray-600">{latestUser.name || 'No name'}</div>
//                       <div className="text-xs text-blue-600 truncate">{latestUser.email}</div>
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

//   return (
//     <>
//       <div className="bg-white rounded-lg shadow overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Incident ID</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Property</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Tenant</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Unit</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Category</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Sub-Category</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Date</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Severity</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Status</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {currentUsers.map((user) => (
//                 <tr key={user.id} className="hover:bg-gray-50">
//                   <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                     {formatIncidentId(user.id)}
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-900 max-w-xs">
//                     <div className="break-words">{user.property_name || '-'}</div>
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-500">
//                     {user.tenants_name || '-'}
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-500">
//                     {user.unit_no || '-'}
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-500">
//                     <div className="break-words">{user.category || '-'}</div>
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-500 max-w-xs">
//                     <div className="break-words">{displayArrayField(user.sub_category)}</div>
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
//                     {formatDate(user.incident_date)}
//                   </td>
//                   <td className="px-4 py-4 whitespace-nowrap">
//                     <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                       ${user.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
//                         user.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
//                         user.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//                         'bg-green-100 text-green-800'}`}>
//                       {user.incident_severity || 'Medium'}
//                     </span>
//                   </td>
//                   <td className="px-4 py-4 whitespace-nowrap">
//                     <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                       ${user.status === 'Completed' ? 'bg-green-100 text-green-800' : 
//                         user.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
//                         'bg-blue-100 text-blue-800'}`}>
//                       {user.status || 'Pending'}
//                     </span>
//                   </td>
//                   <td className="px-4 py-4 whitespace-nowrap">
//                     <div className="flex flex-wrap gap-1">
//                       <button
//                         onClick={() => onView(user)}
//                         className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
//                         title="View Details"
//                       >
//                         <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                         </svg>
//                       </button>
//                       <button
//                         onClick={() => onEdit(user)}
//                         className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50 transition-colors"
//                         title="Edit"
//                       >
//                         <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                         </svg>
//                       </button>
//                       <button
//                         onClick={() => onDownloadPDF(user)}
//                         className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors"
//                         title="Download PDF"
//                       >
//                         <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//                         </svg>
//                       </button>
//                       <button
//                         onClick={() => handleShareClick(user)}
//                         className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50 transition-colors"
//                         title="Share via Email"
//                       >
//                         <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//                         </svg>
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {users.length > 0 && (
//           <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-200">
//             <div className="flex items-center space-x-4">
//               <div className="text-sm text-gray-700">
//                 Showing <span className="font-medium">{indexOfFirstUser + 1}</span> to{' '}
//                 <span className="font-medium">
//                   {Math.min(indexOfLastUser, users.length)}
//                 </span>{' '}
//                 of <span className="font-medium">{users.length}</span> incidents
//               </div>
//               <div className="flex items-center space-x-2">
//                 <span className="text-sm text-gray-700">Rows per page:</span>
//                 <select
//                   value={itemsPerPage}
//                   onChange={(e) => {
//                     setItemsPerPage(Number(e.target.value));
//                     setCurrentPage(1);
//                   }}
//                   className="border rounded px-2 py-1 text-sm"
//                 >
//                   <option value={10}>10</option>
//                   <option value={20}>20</option>
//                   <option value={50}>50</option>
//                   <option value={100}>100</option>
//                 </select>
//               </div>
//             </div>
//             <div className="flex space-x-2">
//               <button
//                 onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//                 disabled={currentPage === 1}
//                 className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                 </svg>
//                 Previous
//               </button>
//               <button
//                 onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//                 disabled={currentPage === totalPages}
//                 className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 Next
//                 <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                 </svg>
//               </button>
//             </div>
//           </div>
//         )}

//         {users.length === 0 && (
//           <div className="text-center py-4 text-gray-500">No incident reports found</div>
//         )}
//       </div>

//       {/* Share Email Alert-style Modal */}
//       {sharePopup && (
//         <div className="fixed inset-0 flex items-center justify-center z-50">
//           {/* This is the overlay that reduces opacity of background */}
//           <div className="fixed inset-0 backdrop-blur-xs bg-opacity-20"></div>
          
//           {/* This is the modal content */}
//           <div className="bg-white border border-gray-300 rounded-lg shadow-lg max-w-md w-full mx-4 relative z-10">
//             <div className="p-6">
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-lg font-semibold text-gray-900">Share Incident Report</h3>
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
//                   <p className="text-sm text-gray-600 mt-2">Loading property users...</p>
//                 </div>
//               ) : (
//                 <>
//                   <div className="mb-4">
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Email addresses (comma separated):
//                     </label>
//                     <textarea
//                       value={emails}
//                       onChange={(e) => setEmails(e.target.value)}
//                       placeholder="Enter email addresses separated by commas"
//                       className="w-full p-2 border border-gray-300 rounded-md resize-none"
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
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleSendEmails}
//                   className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
//                 >
//                   Send Emails
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default UserTable;


import React, { useState, useEffect } from 'react';

const UserTable = ({ users, onView, onEdit, onDownloadPDF, onDownloadExcel }) => {
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  
  const [sharePopup, setSharePopup] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [emails, setEmails] = useState('');
  const [propertyUsers, setPropertyUsers] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [sendingEmails, setSendingEmails] = useState(false); // New state for sending emails loader
  
  
  const indexOfLastUser = currentPage * itemsPerPage;
  const indexOfFirstUser = indexOfLastUser - itemsPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / itemsPerPage);

  
  const formatIncidentId = (id) => {
    if (!id) return '-';
    
   
    const idString = id.toString();
    const paddedId = idString.padStart(5, '0');
    return `INC${paddedId}`;
  };

 
  useEffect(() => {
    if (sharePopup && currentUser) {
      fetchPropertyUsers(currentUser.property_name);
    }
  }, [sharePopup, currentUser]);

  const fetchPropertyUsers = async (propertyName) => {
    if (!propertyName) {
      setPropertyUsers(null);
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
    } catch (error) {
      console.error('Error fetching property users:', error);
      setPropertyUsers(null);
    } finally {
      setLoading(false);
    }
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

  const handleShareClick = (user) => {
    setCurrentUser(user);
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
    
    setSendingEmails(true); // Start loader
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://demo2.enhancor.com/public/api/incidents/${currentUser.id}/send`, {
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
    } finally {
      setSendingEmails(false); // Stop loader regardless of success or failure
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

  return (
    <>
      <div className="bg-white rounded-lg shadow overflow-hidden" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property</th>
                {/* <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Tenant</th> */}
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Tenant's Unit No</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Category</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Sub-Category</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Severity</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                    {formatIncidentId(user.id)}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900 max-w-xs" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                    <div className="break-words">{user.property_name || '-'}</div>
                  </td>
                  {/* <td className="px-4 py-4 text-sm text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                    {user.tenants_name || '-'}
                  </td> */}
                  <td className="px-4 py-4 text-sm text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                    {user.unit_no || '-'}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                    <div className="break-words">{user.category || '-'}</div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500 max-w-xs" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                    <div className="break-words">{displayArrayField(user.sub_category)}</div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                    {formatDate(user.incident_date)}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${user.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
                        user.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
                        user.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'}`}
                      style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
                      {user.incident_severity || 'Medium'}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${user.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                        user.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-blue-100 text-blue-800'}`}
                      style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
                      {user.status || 'Pending'}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex flex-wrap gap-1">
                      <button
                        onClick={() => onView(user)}
                        className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
                        title="View Details"
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => onEdit(user)}
                        className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50 transition-colors"
                        title="Edit"
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => onDownloadPDF(user)}
                        className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors"
                        title="Download PDF"
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleShareClick(user)}
                        className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50 transition-colors"
                        title="Share via Email"
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {users.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                Showing <span className="font-medium">{indexOfFirstUser + 1}</span> to{' '}
                <span className="font-medium">
                  {Math.min(indexOfLastUser, users.length)}
                </span>{' '}
                of <span className="font-medium">{users.length}</span> incidents
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Rows per page:</span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="border rounded px-2 py-1 text-sm"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Previous
              </button>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                Next
                <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {users.length === 0 && (
          <div className="text-center py-4 text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>No incident reports found</div>
        )}
      </div>

     
      {sharePopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          
          <div className="fixed inset-0 backdrop-blur-xs bg-opacity-20"></div>
          
          
          <div className="bg-white border border-gray-300 rounded-lg shadow-lg max-w-md w-full mx-4 relative z-10" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'inherit' }}>Share Incident Report</h3>
                <button
                  onClick={() => setSharePopup(false)}
                  className="text-gray-500 hover:text-gray-700"
                  disabled={sendingEmails} // Disable close button when sending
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
                      disabled={sendingEmails} // Disable textarea when sending
                    />
                  </div>

                  {propertyUsers && renderPropertyUserDropdown()}
                </>
              )}

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setSharePopup(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  disabled={sendingEmails} // Disable cancel button when sending
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendEmails}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-20"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  disabled={sendingEmails || !emails.trim()} // Disable when sending or no emails
                >
                  {sendingEmails ? (
                    <>
                      <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    'Send Emails'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserTable;



// import React, { useState, useEffect } from 'react';

// const UserTable = ({ users, onView, onEdit, onDownloadPDF, onDownloadExcel }) => {
  
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
  
  
//   const [sharePopup, setSharePopup] = useState(false);
//   const [currentUser, setCurrentUser] = useState(null);
//   const [emails, setEmails] = useState('');
//   const [propertyUsers, setPropertyUsers] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [selectedRoles, setSelectedRoles] = useState([]);
  
  
//   const indexOfLastUser = currentPage * itemsPerPage;
//   const indexOfFirstUser = indexOfLastUser - itemsPerPage;
//   const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
//   const totalPages = Math.ceil(users.length / itemsPerPage);

  
//   const formatIncidentId = (id) => {
//     if (!id) return '-';
    
   
//     const idString = id.toString();
//     const paddedId = idString.padStart(5, '0');
//     return `INC${paddedId}`;
//   };

 
//   useEffect(() => {
//     if (sharePopup && currentUser) {
//       fetchPropertyUsers(currentUser.property_name);
//     }
//   }, [sharePopup, currentUser]);

//   const fetchPropertyUsers = async (propertyName) => {
//     if (!propertyName) {
//       setPropertyUsers(null);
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
//     } catch (error) {
//       console.error('Error fetching property users:', error);
//       setPropertyUsers(null);
//     } finally {
//       setLoading(false);
//     }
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

//   const handleShareClick = (user) => {
//     setCurrentUser(user);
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
//       const response = await fetch(`https://demo2.enhancor.com/public/api/incidents/${currentUser.id}/send`, {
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

//   return (
//     <>
//       <div className="bg-white rounded-lg shadow overflow-hidden" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident ID</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Tenant</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Unit</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Category</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Sub-Category</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Date</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Severity</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status</th>
//                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Actions</th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {currentUsers.map((user) => (
//                 <tr key={user.id} className="hover:bg-gray-50">
//                   <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                     {formatIncidentId(user.id)}
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-900 max-w-xs" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                     <div className="break-words">{user.property_name || '-'}</div>
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                     {user.tenants_name || '-'}
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                     {user.unit_no || '-'}
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                     <div className="break-words">{user.category || '-'}</div>
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-500 max-w-xs" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                     <div className="break-words">{displayArrayField(user.sub_category)}</div>
//                   </td>
//                   <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                     {formatDate(user.incident_date)}
//                   </td>
//                   <td className="px-4 py-4 whitespace-nowrap">
//                     <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                       ${user.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
//                         user.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
//                         user.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//                         'bg-green-100 text-green-800'}`}
//                       style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//                       {user.incident_severity || 'Medium'}
//                     </span>
//                   </td>
//                   <td className="px-4 py-4 whitespace-nowrap">
//                     <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                       ${user.status === 'Completed' ? 'bg-green-100 text-green-800' : 
//                         user.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
//                         'bg-blue-100 text-blue-800'}`}
//                       style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//                       {user.status || 'Pending'}
//                     </span>
//                   </td>
//                   <td className="px-4 py-4 whitespace-nowrap">
//                     <div className="flex flex-wrap gap-1">
//                       <button
//                         onClick={() => onView(user)}
//                         className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
//                         title="View Details"
//                       >
//                         <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                         </svg>
//                       </button>
//                       <button
//                         onClick={() => onEdit(user)}
//                         className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50 transition-colors"
//                         title="Edit"
//                       >
//                         <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                         </svg>
//                       </button>
//                       <button
//                         onClick={() => onDownloadPDF(user)}
//                         className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors"
//                         title="Download PDF"
//                       >
//                         <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//                         </svg>
//                       </button>
//                       <button
//                         onClick={() => handleShareClick(user)}
//                         className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50 transition-colors"
//                         title="Share via Email"
//                       >
//                         <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//                         </svg>
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {users.length > 0 && (
//           <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-200">
//             <div className="flex items-center space-x-4">
//               <div className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                 Showing <span className="font-medium">{indexOfFirstUser + 1}</span> to{' '}
//                 <span className="font-medium">
//                   {Math.min(indexOfLastUser, users.length)}
//                 </span>{' '}
//                 of <span className="font-medium">{users.length}</span> incidents
//               </div>
//               <div className="flex items-center space-x-2">
//                 <span className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Rows per page:</span>
//                 <select
//                   value={itemsPerPage}
//                   onChange={(e) => {
//                     setItemsPerPage(Number(e.target.value));
//                     setCurrentPage(1);
//                   }}
//                   className="border rounded px-2 py-1 text-sm"
//                   style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 >
//                   <option value={10}>10</option>
//                   <option value={20}>20</option>
//                   <option value={50}>50</option>
//                   <option value={100}>100</option>
//                 </select>
//               </div>
//             </div>
//             <div className="flex space-x-2">
//               <button
//                 onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//                 disabled={currentPage === 1}
//                 className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               >
//                 <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                 </svg>
//                 Previous
//               </button>
//               <button
//                 onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//                 disabled={currentPage === totalPages}
//                 className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               >
//                 Next
//                 <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                 </svg>
//               </button>
//             </div>
//           </div>
//         )}

//         {users.length === 0 && (
//           <div className="text-center py-4 text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>No incident reports found</div>
//         )}
//       </div>

     
//       {sharePopup && (
//         <div className="fixed inset-0 flex items-center justify-center z-50">
          
//           <div className="fixed inset-0 backdrop-blur-xs bg-opacity-20"></div>
          
          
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
//     </>
//   );
// };

// export default UserTable;



{/*import React, { useState } from 'react';

const UserTable = ({ users, onView, onEdit, onDownloadPDF, onDownloadExcel }) => {
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  // Calculate paginated users
  const indexOfLastUser = currentPage * itemsPerPage;
  const indexOfFirstUser = indexOfLastUser - itemsPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / itemsPerPage);

  // Calculate total incidents and violations
  const totalIncidents = users.filter(user => user.category?.toLowerCase() === 'incident').length;
  const totalViolations = users.filter(user => user.category?.toLowerCase() === 'violation').length;

  const handleShareClick = async (user) => {
    const emails = prompt('Enter email addresses (comma separated):');
    if (!emails) return;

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
    } catch (error) {
      console.error('Error sending emails:', error);
      alert('Failed to send emails. Please try again.');
    }
  };

  // Helper function to display array fields
  const displayArrayField = (field) => {
    if (Array.isArray(field)) {
      return field.join(', ');
    }
    return field || '-';
  };

  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
       Add Summary Cards 
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 font-medium">Total Incidents</p>
              <h3 className="text-2xl font-bold text-gray-900">{totalIncidents}</h3>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 font-medium">Total Violations</p>
              <h3 className="text-2xl font-bold text-gray-900">{totalViolations}</h3>
            </div>
            <div className="bg-red-100 p-3 rounded-lg">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Sr No.</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Property</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Category</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Sub-Category</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Severity</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentUsers.map((user, index) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {indexOfFirstUser + index + 1}
                </td>
                <td className="px-4 py-4 text-sm text-gray-900 max-w-xs">
                  <div className="break-words">{user.property_name || '-'}</div>
                </td>
                <td className="px-4 py-4 text-sm text-gray-500">
                  <div className="break-words">{user.category || '-'}</div>
                </td>
                <td className="px-4 py-4 text-sm text-gray-500 max-w-xs">
                  <div className="break-words">{displayArrayField(user.sub_category)}</div>
                </td>
                <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
                  {formatDate(user.incident_date)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${user.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
                      user.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
                      user.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'}`}>
                    {user.incident_severity || 'Medium'}
                  </span>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${user.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                      user.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-blue-100 text-blue-800'}`}>
                    {user.status || 'Pending'}
                  </span>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex flex-wrap gap-1">
                    <button
                      onClick={() => onView(user)}
                      className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
                      title="View Details"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => onEdit(user)}
                      className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50 transition-colors"
                      title="Edit"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => onDownloadPDF(user)}
                      className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors"
                      title="Download PDF"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleShareClick(user)}
                      className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50 transition-colors"
                      title="Share via Email"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

       Enhanced Pagination controls 
      {users.length > 0 && (
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-700">
              Showing <span className="font-medium">{indexOfFirstUser + 1}</span> to{' '}
              <span className="font-medium">
                {Math.min(indexOfLastUser, users.length)}
              </span>{' '}
              of <span className="font-medium">{users.length}</span> incidents
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700">Rows per page:</span>
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="border rounded px-2 py-1 text-sm"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {users.length === 0 && (
        <div className="text-center py-4 text-gray-500">No incident reports found</div>
      )}
    </div>
  );
};

export default UserTable;*/}