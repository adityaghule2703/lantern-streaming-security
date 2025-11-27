// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { FiPlus, FiX, FiChevronLeft, FiChevronRight, FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';

// const NewUserTable = () => {
//   const [users, setUsers] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [estTime, setEstTime] = useState('--:--:-- EST');
//   const [dstStatus, setDstStatus] = useState('Loading time...');
//   const [newUser, setNewUser] = useState({
//     name: '',
//     role: '',
//     email: ''
//   });
//   const [editingUser, setEditingUser] = useState(null);
//   const [viewingUser, setViewingUser] = useState(null);
//   const [userRole, setUserRole] = useState('');

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [totalItems, setTotalItems] = useState(0);
//   const [allUsers, setAllUsers] = useState([]);

//   useEffect(() => {
//     // Get current user's role from localStorage
//     const role = localStorage.getItem('role');
//     setUserRole(role);
//   }, []);

//   const api = axios.create({
//     baseURL: 'https://demo2.enhancor.com/public/api',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${localStorage.getItem('token')}`
//     }
//   });

//   const isDST = (date = new Date()) => {
//     const year = date.getFullYear();
//     const start = new Date(Date.UTC(year, 2, 8));
//     const end = new Date(Date.UTC(year, 10, 1));

//     while (start.getUTCDay() !== 0) start.setUTCDate(start.getUTCDate() + 1);
//     start.setUTCDate(start.getUTCDate() + 7);

//     while (end.getUTCDay() !== 0) end.setUTCDate(end.getUTCDate() + 1);

//     return date >= start && date < end;
//   };

//   const updateEstClock = () => {
//     const now = new Date();
//     const estOffset = isDST(now) ? -4 : -5;
//     const estTime = new Date(now.getTime() + estOffset * 60 * 60 * 1000);

//     const hours = estTime.getUTCHours().toString().padStart(2, '0');
//     const minutes = estTime.getUTCMinutes().toString().padStart(2, '0');
//     const seconds = estTime.getUTCSeconds().toString().padStart(2, '0');

//     setEstTime(`${hours}:${minutes}:${seconds} ${isDST(now) ? 'EDT' : 'EST'}`);
//     setDstStatus(
//       isDST(now)
//         ? "Daylight Saving Time (EDT) is active ☀️"
//         : "Standard Time (EST) is active 🍂"
//     );
//   };

//   useEffect(() => {
//     updateEstClock();
//     const clockInterval = setInterval(updateEstClock, 1000);

//     const fetchUsers = async () => {
//       setIsLoading(true);
//       setError(null);
//       try {
//         const response = await api.get('/users');
//         const allUsersData = response.data.data || response.data;
//         setAllUsers(allUsersData);
//         setTotalItems(allUsersData.length);
        
//         // Calculate paginated data
//         const indexOfLastItem = currentPage * itemsPerPage;
//         const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//         const currentUsers = allUsersData.slice(indexOfFirstItem, indexOfLastItem);
//         setUsers(currentUsers);
//       } catch (err) {
//         console.error('Fetch users error:', err.response || err);
//         setError(err.response?.data?.message || err.message);
//         if (err.response?.status === 401) handleLogout();
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchUsers();

//     return () => clearInterval(clockInterval);
//   }, [currentPage, itemsPerPage]);

//   useEffect(() => {
//     if (allUsers.length > 0) {
//       const indexOfLastItem = currentPage * itemsPerPage;
//       const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//       const currentUsers = allUsers.slice(indexOfFirstItem, indexOfLastItem);
//       setUsers(currentUsers);
//     }
//   }, [currentPage, allUsers, itemsPerPage]);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('role');
//     window.location.href = '/login';
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     if (editingUser) {
//       setEditingUser(prev => ({ ...prev, [name]: value }));
//     } else {
//       setNewUser(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   const validateEmail = (email) => {
//     const re = /^[a-zA-Z00-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//     return re.test(String(email).toLowerCase());
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     if (!newUser.name.trim() || !newUser.role || !newUser.email.trim()) {
//       setError('Please fill all required fields');
//       return;
//     }

//     if (!validateEmail(newUser.email)) {
//       setError('Please enter a valid email address (e.g., user@example.com)');
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const userData = {
//         name: newUser.name.trim(),
//         role: newUser.role,
//         email: newUser.email.trim().toLowerCase(),
//         status: 'active', // Always set to 'active' for new users
//         timezone: 'America/New_York'
//       };

//       const response = await api.post('/users', userData);
//       const updatedUsers = [response.data.user, ...allUsers];
//       setAllUsers(updatedUsers);
//       setTotalItems(updatedUsers.length);
//       setNewUser({ name: '', role: '', email: '' });
//       setShowForm(false);
//       setCurrentPage(1);
//     } catch (err) {
//       console.error('Create user error:', err.response || err);
//       let errorMsg = err.response?.data?.message || err.message;
//       if (/email/i.test(errorMsg)) {
//         errorMsg = 'The email address is invalid or already in use. Please use a different email.';
//       }
//       setError(errorMsg);
//       if (err.response?.status === 401) handleLogout();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleEditUser = async (e) => {
//     e.preventDefault();
//     setError(null);

//     if (!editingUser.name.trim() || !editingUser.role || !editingUser.email.trim()) {
//       setError('Please fill all required fields');
//       return;
//     }

//     if (!validateEmail(editingUser.email)) {
//       setError('Please enter a valid email address (e.g., user@example.com)');
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const userData = {
//         name: editingUser.name.trim(),
//         role: editingUser.role,
//         email: editingUser.email.trim().toLowerCase(),
//         timezone: 'America/New_York'
//       };

//       const response = await api.put(`/users/${editingUser.id}`, userData);
      
//       const updatedUsers = allUsers.map(user => 
//         user.id === editingUser.id ? response.data.user : user
//       );
      
//       setAllUsers(updatedUsers);
//       setEditingUser(null);
//     } catch (err) {
//       console.error('Edit user error:', err.response || err);
//       let errorMsg = err.response?.data?.message || err.message;
//       if (/email/i.test(errorMsg)) {
//         errorMsg = 'The email address is invalid or already in use. Please use a different email.';
//       }
//       setError(errorMsg);
//       if (err.response?.status === 401) handleLogout();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleDeleteUser = async (userId) => {
//     if (!window.confirm('Are you sure you want to delete this user?')) return;

//     setIsLoading(true);
//     setError(null);

//     try {
//       await api.delete(`/users/${userId}`);
      
//       const updatedUsers = allUsers.filter(user => user.id !== userId);
//       setAllUsers(updatedUsers);
//       setTotalItems(updatedUsers.length);
      
//       if (viewingUser?.id === userId) setViewingUser(null);
//       if (editingUser?.id === userId) setEditingUser(null);
      
//       if (updatedUsers.length <= (currentPage - 1) * itemsPerPage && currentPage > 1) {
//         setCurrentPage(currentPage - 1);
//       }
//     } catch (err) {
//       console.error('Delete user error:', err.response || err);
//       setError(err.response?.data?.message || err.message);
//       if (err.response?.status === 401) handleLogout();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleStatusChange = async (userId, newStatus) => {
//     if (userRole === 'manager') return; // Managers cannot change status
    
//     setIsLoading(true);
//     setError(null);

//     try {
//       await api.patch(`/users/${userId}/status`, { status: newStatus });
      
//       const updatedUsers = allUsers.map(user => 
//         user.id === userId ? { ...user, status: newStatus } : user
//       );
      
//       setAllUsers(updatedUsers);
      
//       // If we're currently viewing or editing this user, update that state too
//       if (viewingUser?.id === userId) {
//         setViewingUser(prev => ({ ...prev, status: newStatus }));
//       }
//       if (editingUser?.id === userId) {
//         setEditingUser(prev => ({ ...prev, status: newStatus }));
//       }
//     } catch (err) {
//       console.error('Status change error:', err.response || err);
//       setError(err.response?.data?.message || err.message);
//       if (err.response?.status === 401) handleLogout();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const totalPages = Math.ceil(totalItems / itemsPerPage);

//   const UserDetailView = ({ user, onClose }) => {
//     return (
//       <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-semibold">User Details</h2>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600"
//             disabled={isLoading}
//           >
//             <FiX className="text-2xl" />
//           </button>
//         </div>
        
//         <div className="space-y-4">
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Full Name</h3>
//             <p className="mt-1 text-lg">{user.name}</p>
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Role</h3>
//             <p className="mt-1 text-lg capitalize">{user.role}</p>
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Email</h3>
//             <p className="mt-1 text-lg">{user.email}</p>
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Status</h3>
//             <div className="mt-1 flex items-center">
//               <button
//                 onClick={() => handleStatusChange(
//                   user.id, 
//                   user.status === 'active' ? 'inactive' : 'active'
//                 )}
//                 disabled={userRole === 'manager' || isLoading}
//                 className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                   user.status === 'active' 
//                     ? 'bg-green-100 text-green-800 hover:bg-green-200' 
//                     : 'bg-red-100 text-red-800 hover:bg-red-200'
//                 } ${userRole === 'manager' ? 'cursor-not-allowed' : 'cursor-pointer'}`}
//               >
//                 {user.status === 'active' ? 'Active' : 'Inactive'}
//               </button>
//             </div>
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Account Created</h3>
//             <p className="mt-1 text-lg">
//               {new Date(user.created_at).toLocaleDateString('en-US', {
//                 year: 'numeric',
//                 month: 'long',
//                 day: 'numeric'
//               })}
//             </p>
//           </div>
//         </div>
        
//         <div className="mt-6 flex justify-end space-x-3">
//           <button
//             onClick={() => {
//               setEditingUser(user);
//               setViewingUser(null);
//             }}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
//             disabled={userRole === 'manager'}
//           >
//             <FiEdit2 /> Edit User
//           </button>
//           <button
//             onClick={onClose}
//             className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
//           >
//             Back to List
//           </button>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
//         <div className="flex items-center gap-4">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">User List</h1>
//             <p className="text-gray-500 mt-1">List of all users and their details</p>
//           </div>
//         </div>

//         <button
//           onClick={() => {
//             setShowForm(true);
//             setEditingUser(null);
//             setViewingUser(null);
//           }}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 h-fit disabled:bg-gray-400 disabled:cursor-not-allowed"
//           disabled={isLoading || userRole === 'manager'}
//         >
//           <FiPlus /> Add User
//         </button>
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

//       {showForm && !editingUser && (
//         <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-xl font-semibold">Add New User</h2>
//             <button
//               onClick={() => setShowForm(false)}
//               className="text-gray-400 hover:text-gray-600"
//               disabled={isLoading}
//             >
//               <FiX className="text-2xl" />
//             </button>
//           </div>

//           <form onSubmit={handleSubmit}>
//             <div className="mb-4">
//               <label className="block text-gray-700 mb-2">Full Name *</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={newUser.name}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 required
//                 disabled={isLoading}
//               />
//             </div>

//             <div className="mb-4">
//               <label className="block text-gray-700 mb-2">Role *</label>
//               <select
//                 name="role"
//                 value={newUser.role}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 required
//                 disabled={isLoading}
//               >
//                 <option value="">Select Role</option>
//                 <option value="admin">Admin</option>
//                 <option value="manager">Manager</option>
//                 <option value="team-lead">Team Lead</option>
//                 <option value="senior-analytics">Senior Analytics</option>
//                 <option value="analytics">Analytics</option>
//               </select>
//             </div>

//             <div className="mb-6">
//               <label className="block text-gray-700 mb-2">Email *</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={newUser.email}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 required
//                 disabled={isLoading}
//                 placeholder="example@domain.com"
//               />
//               <p className="text-sm text-gray-500 mt-1">Must be a valid email address</p>
//             </div>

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
//                 {isLoading ? 'Processing...' : 'Add User'}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {editingUser && (
//         <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-xl font-semibold">Edit User</h2>
//             <button
//               onClick={() => setEditingUser(null)}
//               className="text-gray-400 hover:text-gray-600"
//               disabled={isLoading}
//             >
//               <FiX className="text-2xl" />
//             </button>
//           </div>

//           <form onSubmit={handleEditUser}>
//             <div className="mb-4">
//               <label className="block text-gray-700 mb-2">Full Name *</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={editingUser.name}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 required
//                 disabled={isLoading}
//               />
//             </div>

//             <div className="mb-4">
//               <label className="block text-gray-700 mb-2">Role *</label>
//               <select
//                 name="role"
//                 value={editingUser.role}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 required
//                 disabled={isLoading}
//               >
//                 <option value="">Select Role</option>
//                 <option value="admin">Admin</option>
//                 <option value="manager">Manager</option>
//                 <option value="team-lead">Team Lead</option>
//                 <option value="senior-analytics">Senior Analytics</option>
//                 <option value="analytics">Analytics</option>
//               </select>
//             </div>

//             <div className="mb-6">
//               <label className="block text-gray-700 mb-2">Email *</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={editingUser.email}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 required
//                 disabled={isLoading}
//                 placeholder="example@domain.com"
//               />
//               <p className="text-sm text-gray-500 mt-1">Must be a valid email address</p>
//             </div>

//             <div className="flex justify-end space-x-3">
//               <button
//                 type="button"
//                 onClick={() => setEditingUser(null)}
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
//                 {isLoading ? 'Saving...' : 'Save Changes'}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {viewingUser ? (
//         <UserDetailView 
//           user={viewingUser} 
//           onClose={() => setViewingUser(null)} 
//         />
//       ) : (
//         <div className="bg-white rounded-xl shadow-sm p-6">
//           {isLoading && users.length === 0 ? (
//             <div className="flex justify-center items-center py-8">
//               <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//             </div>
//           ) : users.length > 0 ? (
//             <>
//               <div className="overflow-x-auto">
//                 <table className="min-w-full divide-y divide-gray-200">
//                   <thead className="bg-gray-100">
//                     <tr>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">#</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
//                       <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-200">
//                     {users.map((user, index) => (
//                       <tr key={user.id} className="hover:bg-gray-50">
//                         <td className="px-6 py-4 whitespace-nowrap">{(currentPage - 1) * itemsPerPage + index + 1}</td>
//                         <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
//                         <td className="px-6 py-4 whitespace-nowrap capitalize">{user.role}</td>
//                         <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <button
//                             onClick={() => handleStatusChange(
//                               user.id, 
//                               user.status === 'active' ? 'inactive' : 'active'
//                             )}
//                             disabled={userRole === 'manager' || isLoading}
//                             className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                               user.status === 'active' 
//                                 ? 'bg-green-100 text-green-800 hover:bg-green-200' 
//                                 : 'bg-red-100 text-red-800 hover:bg-red-200'
//                             } ${userRole === 'manager' ? 'cursor-not-allowed' : 'cursor-pointer'}`}
//                           >
//                             {user.status === 'active' ? 'Active' : 'Inactive'}
//                           </button>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-right">
//                           <div className="flex justify-end space-x-2">
//                             <button
//                               onClick={() => setViewingUser(user)}
//                               className="text-blue-600 hover:text-blue-808 p-1 rounded"
//                               title="View"
//                             >
//                               <FiEye />
//                             </button>
//                             <button
//                               onClick={() => {
//                                 setEditingUser(user);
//                                 setShowForm(false);
//                               }}
//                               className="text-green-600 hover:text-green-808 p-1 rounded"
//                               title="Edit"
//                               disabled={userRole === 'manager'}
//                             >
//                               <FiEdit2 />
//                             </button>
//                             <button
//                               onClick={() => handleDeleteUser(user.id)}
//                               className="text-red-600 hover:text-red-808 p-1 rounded"
//                               title="Delete"
//                               disabled={isLoading || userRole === 'manager'}
//                             >
//                               <FiTrash2 />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               <div className="flex items-center justify-between mt-4 px-4 py-3 bg-white border-t border-gray-200">
//                 <div className="flex items-center space-x-4">
//                   <div className="text-sm text-gray-700">
//                     Showing <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
//                     <span className="font-medium">
//                       {Math.min(currentPage * itemsPerPage, totalItems)}
//                     </span>{' '}
//                     of <span className="font-medium">{totalItems}</span> users
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     <span className="text-sm text-gray-700">Rows per page:</span>
//                     <select
//                       value={itemsPerPage}
//                       onChange={(e) => {
//                         setItemsPerPage(Number(e.target.value));
//                         setCurrentPage(1);
//                       }}
//                       className="border rounded px-2 py-1 text-sm"
//                     >
//                       <option value={10}>10</option>
//                       <option value={20}>20</option>
//                       <option value={50}>50</option>
//                       <option value={100}>100</option>
//                     </select>
//                   </div>
//                 </div>
//                 <div className="flex space-x-2">
//                   <button
//                     onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//                     disabled={currentPage === 1}
//                     className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     <FiChevronLeft className="mr-1" /> Previous
//                   </button>
//                   <button
//                     onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//                     disabled={currentPage === totalPages}
//                     className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     Next <FiChevronRight className="ml-1" />
//                   </button>
//                 </div>
//               </div>
//             </>
//           ) : (
//             <div className="text-center py-8">
//               <p className="text-gray-500 mb-4">No users found</p>
//               <button
//                 onClick={() => {
//                   setShowForm(true);
//                   setEditingUser(null);
//                   setViewingUser(null);
//                 }}
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 mx-auto disabled:bg-gray-400 disabled:cursor-not-allowed"
//                 disabled={userRole === 'manager'}
//               >
//                 <FiPlus /> Add User
//               </button>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default NewUserTable;




// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { FiPlus, FiX, FiChevronLeft, FiChevronRight, FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';

// const NewUserTable = () => {
//   const [users, setUsers] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [estTime, setEstTime] = useState('--:--:-- EST');
//   const [dstStatus, setDstStatus] = useState('Loading time...');
//   const [newUser, setNewUser] = useState({
//     name: '',
//     role: '',
//     email: ''
//   });
//   const [editingUser, setEditingUser] = useState(null);
//   const [viewingUser, setViewingUser] = useState(null);
//   const [userRole, setUserRole] = useState('');

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [totalItems, setTotalItems] = useState(0);
//   const [allUsers, setAllUsers] = useState([]);

//   useEffect(() => {
//     // Get current user's role from localStorage
//     const role = localStorage.getItem('role');
//     setUserRole(role);
//   }, []);

//   const api = axios.create({
//     baseURL: 'https://demo2.enhancor.com/public/api',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${localStorage.getItem('token')}`
//     }
//   });

//   const isDST = (date = new Date()) => {
//     const year = date.getFullYear();
//     const start = new Date(Date.UTC(year, 2, 8));
//     const end = new Date(Date.UTC(year, 10, 1));

//     while (start.getUTCDay() !== 0) start.setUTCDate(start.getUTCDate() + 1);
//     start.setUTCDate(start.getUTCDate() + 7);

//     while (end.getUTCDay() !== 0) end.setUTCDate(end.getUTCDate() + 1);

//     return date >= start && date < end;
//   };

//   const updateEstClock = () => {
//     const now = new Date();
//     const estOffset = isDST(now) ? -4 : -5;
//     const estTime = new Date(now.getTime() + estOffset * 60 * 60 * 1000);

//     const hours = estTime.getUTCHours().toString().padStart(2, '0');
//     const minutes = estTime.getUTCMinutes().toString().padStart(2, '0');
//     const seconds = estTime.getUTCSeconds().toString().padStart(2, '0');

//     setEstTime(`${hours}:${minutes}:${seconds} ${isDST(now) ? 'EDT' : 'EST'}`);
//     setDstStatus(
//       isDST(now)
//         ? "Daylight Saving Time (EDT) is active ☀️"
//         : "Standard Time (EST) is active 🍂"
//     );
//   };

//   useEffect(() => {
//     updateEstClock();
//     const clockInterval = setInterval(updateEstClock, 1000);

//     const fetchUsers = async () => {
//       setIsLoading(true);
//       setError(null);
//       try {
//         const response = await api.get('/users');
//         const allUsersData = response.data.data || response.data;
//         setAllUsers(allUsersData);
//         setTotalItems(allUsersData.length);
        
//         // Calculate paginated data
//         const indexOfLastItem = currentPage * itemsPerPage;
//         const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//         const currentUsers = allUsersData.slice(indexOfFirstItem, indexOfLastItem);
//         setUsers(currentUsers);
//       } catch (err) {
//         console.error('Fetch users error:', err.response || err);
//         setError(err.response?.data?.message || err.message);
//         if (err.response?.status === 401) handleLogout();
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchUsers();

//     return () => clearInterval(clockInterval);
//   }, [currentPage, itemsPerPage]);

//   useEffect(() => {
//     if (allUsers.length > 0) {
//       const indexOfLastItem = currentPage * itemsPerPage;
//       const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//       const currentUsers = allUsers.slice(indexOfFirstItem, indexOfLastItem);
//       setUsers(currentUsers);
//     }
//   }, [currentPage, allUsers, itemsPerPage]);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('role');
//     window.location.href = '/login';
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     if (editingUser) {
//       setEditingUser(prev => ({ ...prev, [name]: value }));
//     } else {
//       setNewUser(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   const validateEmail = (email) => {
//     const re = /^[a-zA-Z00-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//     return re.test(String(email).toLowerCase());
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     if (!newUser.name.trim() || !newUser.role || !newUser.email.trim()) {
//       setError('Please fill all required fields');
//       return;
//     }

//     if (!validateEmail(newUser.email)) {
//       setError('Please enter a valid email address (e.g., user@example.com)');
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const userData = {
//         name: newUser.name.trim(),
//         role: newUser.role,
//         email: newUser.email.trim().toLowerCase(),
//         status: 'active', // Always set to 'active' for new users
//         timezone: 'America/New_York'
//       };

//       const response = await api.post('/users', userData);
//       const updatedUsers = [response.data.user, ...allUsers];
//       setAllUsers(updatedUsers);
//       setTotalItems(updatedUsers.length);
//       setNewUser({ name: '', role: '', email: '' });
//       setShowForm(false);
//       setCurrentPage(1);
//     } catch (err) {
//       console.error('Create user error:', err.response || err);
//       let errorMsg = err.response?.data?.message || err.message;
//       if (/email/i.test(errorMsg)) {
//         errorMsg = 'The email address is invalid or already in use. Please use a different email.';
//       }
//       setError(errorMsg);
//       if (err.response?.status === 401) handleLogout();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleEditUser = async (e) => {
//     e.preventDefault();
//     setError(null);

//     if (!editingUser.name.trim() || !editingUser.role || !editingUser.email.trim()) {
//       setError('Please fill all required fields');
//       return;
//     }

//     if (!validateEmail(editingUser.email)) {
//       setError('Please enter a valid email address (e.g., user@example.com)');
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const userData = {
//         name: editingUser.name.trim(),
//         role: editingUser.role,
//         email: editingUser.email.trim().toLowerCase(),
//         timezone: 'America/New_York'
//       };

//       const response = await api.put(`/users/${editingUser.id}`, userData);
      
//       const updatedUsers = allUsers.map(user => 
//         user.id === editingUser.id ? response.data.user : user
//       );
      
//       setAllUsers(updatedUsers);
//       setEditingUser(null);
//     } catch (err) {
//       console.error('Edit user error:', err.response || err);
//       let errorMsg = err.response?.data?.message || err.message;
//       if (/email/i.test(errorMsg)) {
//         errorMsg = 'The email address is invalid or already in use. Please use a different email.';
//       }
//       setError(errorMsg);
//       if (err.response?.status === 401) handleLogout();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleDeleteUser = async (userId) => {
//     if (!window.confirm('Are you sure you want to delete this user?')) return;

//     setIsLoading(true);
//     setError(null);

//     try {
//       await api.delete(`/users/${userId}`);
      
//       const updatedUsers = allUsers.filter(user => user.id !== userId);
//       setAllUsers(updatedUsers);
//       setTotalItems(updatedUsers.length);
      
//       if (viewingUser?.id === userId) setViewingUser(null);
//       if (editingUser?.id === userId) setEditingUser(null);
      
//       if (updatedUsers.length <= (currentPage - 1) * itemsPerPage && currentPage > 1) {
//         setCurrentPage(currentPage - 1);
//       }
//     } catch (err) {
//       console.error('Delete user error:', err.response || err);
//       setError(err.response?.data?.message || err.message);
//       if (err.response?.status === 401) handleLogout();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleStatusChange = async (userId, newStatus) => {
//     if (userRole === 'manager') return; // Managers cannot change status
    
//     setIsLoading(true);
//     setError(null);

//     try {
//       await api.patch(`/users/${userId}/status`, { status: newStatus });
      
//       const updatedUsers = allUsers.map(user => 
//         user.id === userId ? { ...user, status: newStatus } : user
//       );
      
//       setAllUsers(updatedUsers);
      
//       // If we're currently viewing or editing this user, update that state too
//       if (viewingUser?.id === userId) {
//         setViewingUser(prev => ({ ...prev, status: newStatus }));
//       }
//       if (editingUser?.id === userId) {
//         setEditingUser(prev => ({ ...prev, status: newStatus }));
//       }
//     } catch (err) {
//       console.error('Status change error:', err.response || err);
//       setError(err.response?.data?.message || err.message);
//       if (err.response?.status === 401) handleLogout();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const totalPages = Math.ceil(totalItems / itemsPerPage);

//   const UserDetailView = ({ user, onClose }) => {
//     return (
//       <div className="bg-white rounded-xl shadow-sm p-6 mb-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-semibold" style={{ fontFamily: 'inherit' }}>User Details</h2>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600"
//             disabled={isLoading}
//           >
//             <FiX className="text-2xl" />
//           </button>
//         </div>
        
//         <div className="space-y-4">
//           <div>
//             <h3 className="text-sm font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Full Name</h3>
//             <p className="mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.name}</p>
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Role</h3>
//             <p className="mt-1 capitalize" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.role}</p>
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email</h3>
//             <p className="mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.email}</p>
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status</h3>
//             <div className="mt-1 flex items-center">
//               <button
//                 onClick={() => handleStatusChange(
//                   user.id, 
//                   user.status === 'active' ? 'inactive' : 'active'
//                 )}
//                 disabled={userRole === 'manager' || isLoading}
//                 className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                   user.status === 'active' 
//                     ? 'bg-green-100 text-green-800 hover:bg-green-200' 
//                     : 'bg-red-100 text-red-800 hover:bg-red-200'
//                 } ${userRole === 'manager' ? 'cursor-not-allowed' : 'cursor-pointer'}`}
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               >
//                 {user.status === 'active' ? 'Active' : 'Inactive'}
//               </button>
//             </div>
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Account Created</h3>
//             <p className="mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//               {new Date(user.created_at).toLocaleDateString('en-US', {
//                 year: 'numeric',
//                 month: 'long',
//                 day: 'numeric'
//               })}
//             </p>
//           </div>
//         </div>
        
//         <div className="mt-6 flex justify-end space-x-3">
//           <button
//             onClick={() => {
//               setEditingUser(user);
//               setViewingUser(null);
//             }}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
//             disabled={userRole === 'manager'}
//             style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//           >
//             <FiEdit2 /> Edit User
//           </button>
//           <button
//             onClick={onClose}
//             className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
//             style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//           >
//             Back to List
//           </button>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//       <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
//         <div className="flex items-center gap-4">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'inherit' }}>User List</h1>
//             <p className="text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>List of all users and their details</p>
//           </div>
//         </div>

//         <button
//           onClick={() => {
//             setShowForm(true);
//             setEditingUser(null);
//             setViewingUser(null);
//           }}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 h-fit disabled:bg-gray-400 disabled:cursor-not-allowed"
//           disabled={isLoading || userRole === 'manager'}
//           style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//         >
//           <FiPlus /> Add User
//         </button>
//       </div>

//       {error && (
//         <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//           <p>{error}</p>
//           {error.includes('Unauthorized') && (
//             <button onClick={handleLogout} className="mt-2 text-blue-600 hover:underline" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//               Please login again
//             </button>
//           )}
//         </div>
//       )}

//       {showForm && !editingUser && (
//         <div className="bg-white rounded-xl shadow-sm p-6 mb-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-xl font-semibold" style={{ fontFamily: 'inherit' }}>Add New User</h2>
//             <button
//               onClick={() => setShowForm(false)}
//               className="text-gray-400 hover:text-gray-600"
//               disabled={isLoading}
//             >
//               <FiX className="text-2xl" />
//             </button>
//           </div>

//           <form onSubmit={handleSubmit}>
//             <div className="mb-4">
//               <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Full Name *</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={newUser.name}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 required
//                 disabled={isLoading}
//               />
//             </div>

//             <div className="mb-4">
//               <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Role *</label>
//               <select
//                 name="role"
//                 value={newUser.role}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 required
//                 disabled={isLoading}
//               >
//                 <option value="">Select Role</option>
//                 <option value="admin">Admin</option>
//                 <option value="manager">Manager</option>
//                 <option value="team-lead">Team Lead</option>
//                 <option value="senior-analytics">Senior Analyst</option>
//                 <option value="analytics">Analyst</option>
//               </select>
//             </div>

//             <div className="mb-6">
//               <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email *</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={newUser.email}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 required
//                 disabled={isLoading}
//                 placeholder="example@domain.com"
//               />
//               <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Must be a valid email address</p>
//             </div>

//             <div className="flex justify-end space-x-3">
//               <button
//                 type="button"
//                 onClick={() => setShowForm(false)}
//                 className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
//                 disabled={isLoading}
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
//                 disabled={isLoading}
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               >
//                 {isLoading ? 'Processing...' : 'Add User'}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {editingUser && (
//         <div className="bg-white rounded-xl shadow-sm p-6 mb-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-xl font-semibold" style={{ fontFamily: 'inherit' }}>Edit User</h2>
//             <button
//               onClick={() => setEditingUser(null)}
//               className="text-gray-400 hover:text-gray-600"
//               disabled={isLoading}
//             >
//               <FiX className="text-2xl" />
//             </button>
//           </div>

//           <form onSubmit={handleEditUser}>
//             <div className="mb-4">
//               <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Full Name *</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={editingUser.name}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 required
//                 disabled={isLoading}
//               />
//             </div>

//             <div className="mb-4">
//               <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Role *</label>
//               <select
//                 name="role"
//                 value={editingUser.role}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 required
//                 disabled={isLoading}
//               >
//                 <option value="">Select Role</option>
//                 <option value="admin">Admin</option>
//                 <option value="manager">Manager</option>
//                 <option value="team-lead">Team Lead</option>
//                 <option value="senior-analytics">Senior Analyst</option>
//                 <option value="analytics">Analyst</option>
//               </select>
//             </div>

//             <div className="mb-6">
//               <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email *</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={editingUser.email}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                 required
//                 disabled={isLoading}
//                 placeholder="example@domain.com"
//               />
//               <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Must be a valid email address</p>
//             </div>

//             <div className="flex justify-end space-x-3">
//               <button
//                 type="button"
//                 onClick={() => setEditingUser(null)}
//                 className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
//                 disabled={isLoading}
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
//                 disabled={isLoading}
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               >
//                 {isLoading ? 'Saving...' : 'Save Changes'}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {viewingUser ? (
//         <UserDetailView 
//           user={viewingUser} 
//           onClose={() => setViewingUser(null)} 
//         />
//       ) : (
//         <div className="bg-white rounded-xl shadow-sm p-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
//           {isLoading && users.length === 0 ? (
//             <div className="flex justify-center items-center py-8">
//               <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//             </div>
//           ) : users.length > 0 ? (
//             <>
//               <div className="overflow-x-auto">
//                 <table className="min-w-full divide-y divide-gray-200">
//                   <thead className="bg-gray-100">
//                     <tr>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>#</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Name</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Role</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email</th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status</th>
//                       <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-200">
//                     {users.map((user, index) => (
//                       <tr key={user.id} className="hover:bg-gray-50">
//                         <td className="px-6 py-4 whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{(currentPage - 1) * itemsPerPage + index + 1}</td>
//                         <td className="px-6 py-4 whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.name}</td>
//                         <td className="px-6 py-4 whitespace-nowrap capitalize" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.role}</td>
//                         <td className="px-6 py-4 whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.email}</td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <button
//                             onClick={() => handleStatusChange(
//                               user.id, 
//                               user.status === 'active' ? 'inactive' : 'active'
//                             )}
//                             disabled={userRole === 'manager' || isLoading}
//                             className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                               user.status === 'active' 
//                                 ? 'bg-green-100 text-green-800 hover:bg-green-200' 
//                                 : 'bg-red-100 text-red-800 hover:bg-red-200'
//                             } ${userRole === 'manager' ? 'cursor-not-allowed' : 'cursor-pointer'}`}
//                             style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                           >
//                             {user.status === 'active' ? 'Active' : 'Inactive'}
//                           </button>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-right">
//   <div className="flex justify-end space-x-2">
//     <button
//       onClick={() => setViewingUser(user)}
//       className="text-blue-600 hover:text-blue-800 p-1 rounded"
//       title="View"
//     >
//       <FiEye />
//     </button>
//     <button
//       onClick={() => {
//         setEditingUser(user);
//         setShowForm(false);
//       }}
//       className="text-green-600 hover:text-green-800 p-1 rounded"
//       title="Edit"
//       disabled={userRole === 'manager'}
//     >
//       <FiEdit2 />
//     </button>
//     <button
//       onClick={() => handleDeleteUser(user.id)}
//       className={`p-1 rounded ${
//         userRole !== 'admin' 
//           ? 'text-gray-400 cursor-not-allowed' 
//           : 'text-red-600 hover:text-red-800'
//       }`}
//       title={userRole !== 'admin' ? 'Delete permission required' : 'Delete'}
//       disabled={isLoading || userRole !== 'admin'}
//     >
//       <FiTrash2 />
//     </button>
//   </div>
// </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               <div className="flex items-center justify-between mt-4 px-4 py-3 bg-white border-t border-gray-200">
//                 <div className="flex items-center space-x-4">
//                   <div className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
//                     Showing <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
//                     <span className="font-medium">
//                       {Math.min(currentPage * itemsPerPage, totalItems)}
//                     </span>{' '}
//                     of <span className="font-medium">{totalItems}</span> users
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     <span className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Rows per page:</span>
//                     <select
//                       value={itemsPerPage}
//                       onChange={(e) => {
//                         setItemsPerPage(Number(e.target.value));
//                         setCurrentPage(1);
//                       }}
//                       className="border rounded px-2 py-1 text-sm"
//                       style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                     >
//                       <option value={10}>10</option>
//                       <option value={20}>20</option>
//                       <option value={50}>50</option>
//                       <option value={100}>100</option>
//                     </select>
//                   </div>
//                 </div>
//                 <div className="flex space-x-2">
//                   <button
//                     onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//                     disabled={currentPage === 1}
//                     className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                     style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                   >
//                     <FiChevronLeft className="mr-1" /> Previous
//                   </button>
//                   <button
//                     onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//                     disabled={currentPage === totalPages}
//                     className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                     style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//                   >
//                     Next <FiChevronRight className="ml-1" />
//                   </button>
//                 </div>
//               </div>
//             </>
//           ) : (
//             <div className="text-center py-8">
//               <p className="text-gray-500 mb-4" style={{ fontFamily: 'inherit', fontSize: '11px' }}>No users found</p>
//               <button
//                 onClick={() => {
//                   setShowForm(true);
//                   setEditingUser(null);
//                   setViewingUser(null);
//                 }}
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 mx-auto disabled:bg-gray-400 disabled:cursor-not-allowed"
//                 disabled={userRole === 'manager'}
//                 style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
//               >
//                 <FiPlus /> Add User
//               </button>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default NewUserTable;




import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiPlus, FiX, FiChevronLeft, FiChevronRight, FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';

const NewUserTable = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [estTime, setEstTime] = useState('--:--:-- EST');
  const [dstStatus, setDstStatus] = useState('Loading time...');
  const [newUser, setNewUser] = useState({
    name: '',
    role: '',
    email: ''
  });
  const [editingUser, setEditingUser] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);
  const [userRole, setUserRole] = useState('');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    // Get current user's role from localStorage
    const role = localStorage.getItem('role');
    setUserRole(role);
  }, []);

  const api = axios.create({
    baseURL: 'https://demo2.enhancor.com/public/api',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });

  // Function to format role for display
  const formatRoleForDisplay = (role) => {
    switch (role) {
      case 'analytics':
        return 'analyst';
      case 'senior-analytics':
        return 'senior-analyst';
      default:
        return role;
    }
  };

  const isDST = (date = new Date()) => {
    const year = date.getFullYear();
    const start = new Date(Date.UTC(year, 2, 8));
    const end = new Date(Date.UTC(year, 10, 1));

    while (start.getUTCDay() !== 0) start.setUTCDate(start.getUTCDate() + 1);
    start.setUTCDate(start.getUTCDate() + 7);

    while (end.getUTCDay() !== 0) end.setUTCDate(end.getUTCDate() + 1);

    return date >= start && date < end;
  };

  const updateEstClock = () => {
    const now = new Date();
    const estOffset = isDST(now) ? -4 : -5;
    const estTime = new Date(now.getTime() + estOffset * 60 * 60 * 1000);

    const hours = estTime.getUTCHours().toString().padStart(2, '0');
    const minutes = estTime.getUTCMinutes().toString().padStart(2, '0');
    const seconds = estTime.getUTCSeconds().toString().padStart(2, '0');

    setEstTime(`${hours}:${minutes}:${seconds} ${isDST(now) ? 'EDT' : 'EST'}`);
    setDstStatus(
      isDST(now)
        ? "Daylight Saving Time (EDT) is active ☀️"
        : "Standard Time (EST) is active 🍂"
    );
  };

  useEffect(() => {
    updateEstClock();
    const clockInterval = setInterval(updateEstClock, 1000);

    const fetchUsers = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await api.get('/users');
        const allUsersData = response.data.data || response.data;
        setAllUsers(allUsersData);
        setTotalItems(allUsersData.length);
        
        // Calculate paginated data
        const indexOfLastItem = currentPage * itemsPerPage;
        const indexOfFirstItem = indexOfLastItem - itemsPerPage;
        const currentUsers = allUsersData.slice(indexOfFirstItem, indexOfLastItem);
        setUsers(currentUsers);
      } catch (err) {
        console.error('Fetch users error:', err.response || err);
        setError(err.response?.data?.message || err.message);
        if (err.response?.status === 401) handleLogout();
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();

    return () => clearInterval(clockInterval);
  }, [currentPage, itemsPerPage]);

  useEffect(() => {
    if (allUsers.length > 0) {
      const indexOfLastItem = currentPage * itemsPerPage;
      const indexOfFirstItem = indexOfLastItem - itemsPerPage;
      const currentUsers = allUsers.slice(indexOfFirstItem, indexOfLastItem);
      setUsers(currentUsers);
    }
  }, [currentPage, allUsers, itemsPerPage]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    window.location.href = '/login';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (editingUser) {
      setEditingUser(prev => ({ ...prev, [name]: value }));
    } else {
      setNewUser(prev => ({ ...prev, [name]: value }));
    }
  };

  const validateEmail = (email) => {
    const re = /^[a-zA-Z00-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!newUser.name.trim() || !newUser.role || !newUser.email.trim()) {
      setError('Please fill all required fields');
      return;
    }

    if (!validateEmail(newUser.email)) {
      setError('Please enter a valid email address (e.g., user@example.com)');
      return;
    }

    setIsLoading(true);

    try {
      const userData = {
        name: newUser.name.trim(),
        role: newUser.role,
        email: newUser.email.trim().toLowerCase(),
        status: 'active', // Always set to 'active' for new users
        timezone: 'America/New_York'
      };

      const response = await api.post('/users', userData);
      const updatedUsers = [response.data.user, ...allUsers];
      setAllUsers(updatedUsers);
      setTotalItems(updatedUsers.length);
      setNewUser({ name: '', role: '', email: '' });
      setShowForm(false);
      setCurrentPage(1);
    } catch (err) {
      console.error('Create user error:', err.response || err);
      let errorMsg = err.response?.data?.message || err.message;
      if (/email/i.test(errorMsg)) {
        errorMsg = 'The email address is invalid or already in use. Please use a different email.';
      }
      setError(errorMsg);
      if (err.response?.status === 401) handleLogout();
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditUser = async (e) => {
    e.preventDefault();
    setError(null);

    if (!editingUser.name.trim() || !editingUser.role || !editingUser.email.trim()) {
      setError('Please fill all required fields');
      return;
    }

    if (!validateEmail(editingUser.email)) {
      setError('Please enter a valid email address (e.g., user@example.com)');
      return;
    }

    setIsLoading(true);

    try {
      const userData = {
        name: editingUser.name.trim(),
        role: editingUser.role,
        email: editingUser.email.trim().toLowerCase(),
        timezone: 'America/New_York'
      };

      const response = await api.put(`/users/${editingUser.id}`, userData);
      
      const updatedUsers = allUsers.map(user => 
        user.id === editingUser.id ? response.data.user : user
      );
      
      setAllUsers(updatedUsers);
      setEditingUser(null);
    } catch (err) {
      console.error('Edit user error:', err.response || err);
      let errorMsg = err.response?.data?.message || err.message;
      if (/email/i.test(errorMsg)) {
        errorMsg = 'The email address is invalid or already in use. Please use a different email.';
      }
      setError(errorMsg);
      if (err.response?.status === 401) handleLogout();
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    setIsLoading(true);
    setError(null);

    try {
      await api.delete(`/users/${userId}`);
      
      const updatedUsers = allUsers.filter(user => user.id !== userId);
      setAllUsers(updatedUsers);
      setTotalItems(updatedUsers.length);
      
      if (viewingUser?.id === userId) setViewingUser(null);
      if (editingUser?.id === userId) setEditingUser(null);
      
      if (updatedUsers.length <= (currentPage - 1) * itemsPerPage && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    } catch (err) {
      console.error('Delete user error:', err.response || err);
      setError(err.response?.data?.message || err.message);
      if (err.response?.status === 401) handleLogout();
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (userId, newStatus) => {
    if (userRole === 'manager') return; // Managers cannot change status
    
    setIsLoading(true);
    setError(null);

    try {
      await api.patch(`/users/${userId}/status`, { status: newStatus });
      
      const updatedUsers = allUsers.map(user => 
        user.id === userId ? { ...user, status: newStatus } : user
      );
      
      setAllUsers(updatedUsers);
      
      // If we're currently viewing or editing this user, update that state too
      if (viewingUser?.id === userId) {
        setViewingUser(prev => ({ ...prev, status: newStatus }));
      }
      if (editingUser?.id === userId) {
        setEditingUser(prev => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      console.error('Status change error:', err.response || err);
      setError(err.response?.data?.message || err.message);
      if (err.response?.status === 401) handleLogout();
    } finally {
      setIsLoading(false);
    }
  };

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const UserDetailView = ({ user, onClose }) => {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold" style={{ fontFamily: 'inherit' }}>User Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            disabled={isLoading}
          >
            <FiX className="text-2xl" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Full Name</h3>
            <p className="mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.name}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Role</h3>
            <p className="mt-1 capitalize" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{formatRoleForDisplay(user.role)}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email</h3>
            <p className="mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.email}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status</h3>
            <div className="mt-1 flex items-center">
              <button
                onClick={() => handleStatusChange(
                  user.id, 
                  user.status === 'active' ? 'inactive' : 'active'
                )}
                disabled={userRole === 'manager' || isLoading}
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  user.status === 'active' 
                    ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                    : 'bg-red-100 text-red-800 hover:bg-red-200'
                } ${userRole === 'manager' ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                {user.status === 'active' ? 'Active' : 'Inactive'}
              </button>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Account Created</h3>
            <p className="mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
              {new Date(user.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>
        
        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={() => {
              setEditingUser(user);
              setViewingUser(null);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
            disabled={userRole === 'manager'}
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
          >
            <FiEdit2 /> Edit User
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
          >
            Back to List
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'inherit' }}>User List</h1>
            <p className="text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>List of all users and their details</p>
          </div>
        </div>

        <button
          onClick={() => {
            setShowForm(true);
            setEditingUser(null);
            setViewingUser(null);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 h-fit disabled:bg-gray-400 disabled:cursor-not-allowed"
          disabled={isLoading || userRole === 'manager'}
          style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
        >
          <FiPlus /> Add User
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
          <p>{error}</p>
          {error.includes('Unauthorized') && (
            <button onClick={handleLogout} className="mt-2 text-blue-600 hover:underline" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
              Please login again
            </button>
          )}
        </div>
      )}

      {showForm && !editingUser && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold" style={{ fontFamily: 'inherit' }}>Add New User</h2>
            <button
              onClick={() => setShowForm(false)}
              className="text-gray-400 hover:text-gray-600"
              disabled={isLoading}
            >
              <FiX className="text-2xl" />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Full Name *</label>
              <input
                type="text"
                name="name"
                value={newUser.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                required
                disabled={isLoading}
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Role *</label>
              <select
                name="role"
                value={newUser.role}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                required
                disabled={isLoading}
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="team-lead">Team Lead</option>
                <option value="senior-analytics">Senior Analyst</option>
                <option value="analytics">Analyst</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email *</label>
              <input
                type="email"
                name="email"
                value={newUser.email}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                required
                disabled={isLoading}
                placeholder="example@domain.com"
              />
              <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Must be a valid email address</p>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
                disabled={isLoading}
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
                disabled={isLoading}
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                {isLoading ? 'Processing...' : 'Add User'}
              </button>
            </div>
          </form>
        </div>
      )}

      {editingUser && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold" style={{ fontFamily: 'inherit' }}>Edit User</h2>
            <button
              onClick={() => setEditingUser(null)}
              className="text-gray-400 hover:text-gray-600"
              disabled={isLoading}
            >
              <FiX className="text-2xl" />
            </button>
          </div>

          <form onSubmit={handleEditUser}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Full Name *</label>
              <input
                type="text"
                name="name"
                value={editingUser.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                required
                disabled={isLoading}
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Role *</label>
              <select
                name="role"
                value={editingUser.role}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                required
                disabled={isLoading}
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="team-lead">Team Lead</option>
                <option value="senior-analytics">Senior Analyst</option>
                <option value="analytics">Analyst</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email *</label>
              <input
                type="email"
                name="email"
                value={editingUser.email}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                required
                disabled={isLoading}
                placeholder="example@domain.com"
              />
              <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Must be a valid email address</p>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
                disabled={isLoading}
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
                disabled={isLoading}
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                {isLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {viewingUser ? (
        <UserDetailView 
          user={viewingUser} 
          onClose={() => setViewingUser(null)} 
        />
      ) : (
        <div className="bg-white rounded-xl shadow-sm p-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
          {isLoading && users.length === 0 ? (
            <div className="flex justify-center items-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : users.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>#</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Role</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {users.map((user, index) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                        <td className="px-6 py-4 whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap capitalize" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{formatRoleForDisplay(user.role)}</td>
                        <td className="px-6 py-4 whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{user.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => handleStatusChange(
                              user.id, 
                              user.status === 'active' ? 'inactive' : 'active'
                            )}
                            disabled={userRole === 'manager' || isLoading}
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              user.status === 'active' 
                                ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                                : 'bg-red-100 text-red-800 hover:bg-red-200'
                            } ${userRole === 'manager' ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                          >
                            {user.status === 'active' ? 'Active' : 'Inactive'}
                          </button>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => setViewingUser(user)}
                              className="text-blue-600 hover:text-blue-800 p-1 rounded"
                              title="View"
                            >
                              <FiEye />
                            </button>
                            <button
                              onClick={() => {
                                setEditingUser(user);
                                setShowForm(false);
                              }}
                              className="text-green-600 hover:text-green-800 p-1 rounded"
                              title="Edit"
                              disabled={userRole === 'manager'}
                            >
                              <FiEdit2 />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user.id)}
                              className={`p-1 rounded ${
                                userRole !== 'admin' 
                                  ? 'text-gray-400 cursor-not-allowed' 
                                  : 'text-red-600 hover:text-red-800'
                              }`}
                              title={userRole !== 'admin' ? 'Delete permission required' : 'Delete'}
                              disabled={isLoading || userRole !== 'admin'}
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between mt-4 px-4 py-3 bg-white border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                    Showing <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
                    <span className="font-medium">
                      {Math.min(currentPage * itemsPerPage, totalItems)}
                    </span>{' '}
                    of <span className="font-medium">{totalItems}</span> users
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
                    <FiChevronLeft className="mr-1" /> Previous
                  </button>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  >
                    Next <FiChevronRight className="ml-1" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4" style={{ fontFamily: 'inherit', fontSize: '11px' }}>No users found</p>
              <button
                onClick={() => {
                  setShowForm(true);
                  setEditingUser(null);
                  setViewingUser(null);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 mx-auto disabled:bg-gray-400 disabled:cursor-not-allowed"
                disabled={userRole === 'manager'}
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                <FiPlus /> Add User
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NewUserTable;