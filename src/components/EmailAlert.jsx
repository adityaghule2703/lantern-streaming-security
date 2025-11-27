// import { useState, useEffect } from 'react';
// import { FiPlus, FiSearch, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
// import { motion } from 'framer-motion';
// import axios from 'axios';

// const EmailAlert = ({ isSidebarOpen }) => {
//   const [isFormOpen, setIsFormOpen] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [alerts, setAlerts] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [properties, setProperties] = useState([]);
//   const [formData, setFormData] = useState({
//     property: '',
//     email_alert: '',
//     actual_incident: '',
//     shift: 'shift 1',
//     datetime: '',
//   });

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10); // Changed default to 10

//   const api = axios.create({
//     baseURL: 'https://demo2.enhancor.com/public/api',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${localStorage.getItem('token')}`
//     }
//   });

//   useEffect(() => {
//     const fetchData = async () => {
//       setIsLoading(true);
//       setError(null);
//       try {
//         // Fetch properties first
//         const propertiesResponse = await api.get('/properties');
//         const propertyList = 
//           Array.isArray(propertiesResponse.data) ? propertiesResponse.data :
//           Array.isArray(propertiesResponse.data.properties) ? propertiesResponse.data.properties :
//           Array.isArray(propertiesResponse.data.data) ? propertiesResponse.data.data : [];
//         setProperties(propertyList);

//         // Then fetch alerts
//         const alertsResponse = await api.get('/email-alerts');
//         const formattedAlerts = alertsResponse.data.map(alert => ({
//           ...alert,
//           datetime: alert.datetime ? new Date(alert.datetime).toLocaleString() : '-'
//         }));

//         setAlerts(formattedAlerts);
//       } catch (err) {
//         setError(err.response?.data?.message || err.message);
//         if (err.response?.status === 401) {
//           localStorage.removeItem('token');
//           window.location.href = '/login';
//         }
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleAddAlert = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError(null);

//     try {
//       const alertData = {
//         ...formData,
//         datetime: new Date(formData.datetime).toISOString(),
//         by_whom: localStorage.getItem('username') || 'Admin'
//       };

//       const response = await api.post('/email-alerts', alertData);
      
//       const newAlert = {
//         ...response.data.data,
//         datetime: new Date(formData.datetime).toLocaleString()
//       };
      
//       setAlerts([newAlert, ...alerts]);
//       setIsFormOpen(false);
//       setFormData({ 
//         property: '', 
//         email_alert: '', 
//         actual_incident: '',
//         shift: 'shift 1',
//         datetime: '',
//       });
//       setCurrentPage(1); // Reset to first page after adding new alert
//     } catch (err) {
//       setError(err.response?.data?.message || err.message);
//       if (err.response?.status === 401) {
//         localStorage.removeItem('token');
//         window.location.href = '/login';
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleItemsPerPageChange = (e) => {
//     const newItemsPerPage = parseInt(e.target.value);
//     setItemsPerPage(newItemsPerPage);
//     setCurrentPage(1); // Reset to first page when changing items per page
//   };

//   // Filter alerts based on search term
//   const filteredAlerts = alerts.filter(alert =>
//     (alert.email_alert?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     (alert.actual_incident?.toLowerCase().includes(searchTerm.toLowerCase())) ||
//     (alert.property?.toLowerCase().includes(searchTerm.toLowerCase())) ||
//     (alert.shift?.toLowerCase().includes(searchTerm.toLowerCase())) ||
//     (alert.datetime?.toLowerCase().includes(searchTerm.toLowerCase())) ||
//     (alert.by_whom?.toLowerCase().includes(searchTerm.toLowerCase()))
//   ));

//   // Pagination logic
//   const totalPages = Math.ceil(filteredAlerts.length / itemsPerPage);
//   const indexOfLastAlert = currentPage * itemsPerPage;
//   const indexOfFirstAlert = indexOfLastAlert - itemsPerPage;
//   const currentAlerts = filteredAlerts.slice(indexOfFirstAlert, indexOfLastAlert);

//   // Get latest 20 alerts (sorted by datetime in descending order)
//   const latestAlerts = [...alerts]
//     .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
//     .slice(0, 20);

//   return (
//     <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-0' : 'ml-0'} p-8 bg-gray-50 min-h-screen`}>
//       <div className="flex justify-between items-center mb-8">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900 font-sans">Email Alerts</h1>
//           <p className="text-gray-500 mt-1">List of email alerts</p>
//         </div>
//         {!isFormOpen && (
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => setIsFormOpen(true)}
//             className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-3 rounded-lg shadow-md flex items-center space-x-2"
//           >
//             <FiPlus className="text-lg" />
//             <span className="font-medium">New Alert</span>
//           </motion.button>
//         )}
//       </div>

//       {error && (
//         <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700">
//           <p>{error}</p>
//         </div>
//       )}

//       {isFormOpen ? (
//         <div className="space-y-6">
//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <div className="flex justify-between items-center mb-6">
//               <h3 className="text-2xl font-semibold text-gray-800">New Email Alert</h3>
//               <button
//                 onClick={() => setIsFormOpen(false)}
//                 className="text-gray-400 hover:text-gray-600 transition-colors"
//                 disabled={isLoading}
//               >
//                 <FiX className="text-2xl" />
//               </button>
//             </div>

//             <form onSubmit={handleAddAlert} className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Property *</label>
//                   <select
//                     name="property"
//                     value={formData.property}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     disabled={isLoading}
//                   >
//                     <option value="">Select Property</option>
//                     {properties.map((property, idx) => (
//                       <option key={idx} value={property.property_name || property.name}>
//                         {property.property_name || property.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Shift *</label>
//                   <select
//                     name="shift"
//                     value={formData.shift}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     disabled={isLoading}
//                   >
//                     <option value="shift 1">Shift 1</option>
//                     <option value="shift 2">Shift 2</option>
//                     <option value="shift 3">Shift 3</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Email Alert *</label>
//                   <input
//                     type="number"
//                     name="email_alert"
//                     value={formData.email_alert}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     disabled={isLoading}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Actual Incident *</label>
//                   <input
//                     type="number"
//                     name="actual_incident"
//                     value={formData.actual_incident}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     disabled={isLoading}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time *</label>
//                   <input
//                     type="datetime-local"
//                     name="datetime"
//                     value={formData.datetime}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     disabled={isLoading}
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end space-x-4 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => setIsFormOpen(false)}
//                   className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
//                   disabled={isLoading}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 >
//                   {isLoading ? 'Creating...' : 'Create Alert'}
//                 </button>
//               </div>
//             </form>
//           </div>

          
//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <h3 className="text-xl font-semibold text-gray-800 mb-6">Recent Alerts</h3>
            
//             {latestAlerts.length > 0 ? (
//               <div className="w-full overflow-x-auto">
//                 <table className="min-w-full divide-y divide-gray-200 table-fixed">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-16">Alert ID</th>
//                       <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Email Alert</th>
//                       <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-64">Actual Incident</th>
//                       <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Property</th>
//                       <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-32">Shift</th>
//                       <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Date & Time</th>
//                       <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-40">Added By</th>
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white divide-y divide-gray-200">
//                     {latestAlerts.map((alert) => (
//                       <tr key={alert.id}>
//                         <td className="px-4 py-2 text-sm text-gray-900">{alert.id || '-'}</td>
//                         <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
//                           {alert.email_alert || '-'}
//                         </td>
//                         <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
//                           {alert.actual_incident || '-'}
//                         </td>
//                         <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
//                           {alert.property || 'Not specified'}
//                         </td>
//                         <td className="px-4 py-2 text-sm text-gray-900">
//                           {alert.shift || '-'}
//                         </td>
//                         <td className="px-4 py-2 text-sm text-gray-900">
//                           {alert.datetime || '-'}
//                         </td>
//                         <td className="px-4 py-2 text-sm text-gray-900">
//                           {alert.by_whom || '-'}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             ) : (
//               <div className="text-center py-4 text-gray-500">
//                 No alerts added yet
//               </div>
//             )}
//           </div>
//         </div>
//       ) : (
//         <div className="bg-white rounded-xl shadow-sm p-6">
//           <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
//             <div className="relative max-w-md w-full">
//               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                 <FiSearch className="text-gray-400" />
//               </div>
//               <input
//                 type="text"
//                 placeholder="Search alerts..."
//                 className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
            
//             <div className="flex flex-col sm:flex-row items-center gap-4">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-700">Items per page:</span>
//                 <select
//                   value={itemsPerPage}
//                   onChange={handleItemsPerPageChange}
//                   className="border border-gray-300 rounded px-2 py-1 text-sm"
//                   disabled={isLoading}
//                 >
//                   {[5, 10, 20, 50, 100].map(size => (
//                     <option key={size} value={size}>{size}</option>
//                   ))}
//                 </select>
//               </div>
              
              
//               {filteredAlerts.length > 0 && (
//                 <div className="text-sm text-gray-600">
//                   Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
//                   {Math.min(currentPage * itemsPerPage, filteredAlerts.length)} of {filteredAlerts.length} alerts
//                 </div>
//               )}
//             </div>
//           </div>

//           {isLoading ? (
//             <div className="flex justify-center items-center py-8">
//               <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//             </div>
//           ) : (
//             <div className="w-full overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200 table-fixed">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-16">Alert ID</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Email Alert</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-64">Actual Incident</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Property</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-32">Shift</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Date & Time</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-40">Added By</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {currentAlerts.length > 0 ? (
//                     currentAlerts.map((alert) => (
//                       <tr key={alert.id}>
//                         <td className="px-4 py-2 text-sm text-gray-900">{alert.id || '-'}</td>
//                         <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
//                           {alert.email_alert || '-'}
//                         </td>
//                         <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
//                           {alert.actual_incident || '-'}
//                         </td>
//                         <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
//                           {alert.property || 'Not specified'}
//                         </td>
//                         <td className="px-4 py-2 text-sm text-gray-900">
//                           {alert.shift || '-'}
//                         </td>
//                         <td className="px-4 py-2 text-sm text-gray-900">
//                           {alert.datetime || '-'}
//                         </td>
//                         <td className="px-4 py-2 text-sm text-gray-900">
//                           {alert.by_whom || '-'}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="7" className="px-4 py-4 text-center text-sm text-gray-500">
//                         {alerts.length === 0 ? 'Loading alerts...' : 'No alerts found matching your search'}
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>

             
//               {filteredAlerts.length > itemsPerPage && (
//                 <div className="flex flex-col sm:flex-row items-center justify-between mt-4 px-4 py-3 bg-gray-50 border-t border-gray-200 gap-4">
//                   <div className="text-sm text-gray-700">
//                     Page {currentPage} of {totalPages}
//                   </div>
//                   <div className="flex space-x-2">
//                     <button
//                       onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//                       disabled={currentPage === 1}
//                       className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       <FiChevronLeft className="mr-1" /> Previous
//                     </button>
//                     <button
//                       onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//                       disabled={currentPage === totalPages}
//                       className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Next <FiChevronRight className="ml-1" />
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EmailAlert;



import { useState, useEffect } from 'react';
import { FiPlus, FiSearch, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { motion } from 'framer-motion';
import axios from 'axios';

const EmailAlert = ({ isSidebarOpen }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [properties, setProperties] = useState([]);
  const [formData, setFormData] = useState({
    property: '',
    email_alert: '',
    actual_incident: '',
    shift: 'shift 1',
    datetime: '',
  });

  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10); 

  const api = axios.create({
    baseURL: 'https://demo2.enhancor.com/public/api',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        
        const propertiesResponse = await api.get('/properties');
        const propertyList = 
          Array.isArray(propertiesResponse.data) ? propertiesResponse.data :
          Array.isArray(propertiesResponse.data.properties) ? propertiesResponse.data.properties :
          Array.isArray(propertiesResponse.data.data) ? propertiesResponse.data.data : [];
        setProperties(propertyList);

       
        const alertsResponse = await api.get('/email-alerts');
        const formattedAlerts = alertsResponse.data.map(alert => ({
          ...alert,
          datetime: alert.datetime ? new Date(alert.datetime).toLocaleString() : '-'
        }));

        setAlerts(formattedAlerts);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddAlert = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const alertData = {
        ...formData,
        datetime: new Date(formData.datetime).toISOString(),
        by_whom: localStorage.getItem('username') || 'Admin'
      };

      const response = await api.post('/email-alerts', alertData);
      
      const newAlert = {
        ...response.data.data,
        datetime: new Date(formData.datetime).toLocaleString()
      };
      
      setAlerts([newAlert, ...alerts]);
      setIsFormOpen(false);
      setFormData({ 
        property: '', 
        email_alert: '', 
        actual_incident: '',
        shift: 'shift 1',
        datetime: '',
      });
      setCurrentPage(1); 
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleItemsPerPageChange = (e) => {
    const newItemsPerPage = parseInt(e.target.value);
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); 
  };

 
  const filteredAlerts = alerts.filter(alert =>
    (alert.email_alert?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (alert.actual_incident?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (alert.property?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (alert.shift?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (alert.datetime?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (alert.by_whom?.toLowerCase().includes(searchTerm.toLowerCase()))
  ));

  
  const totalPages = Math.ceil(filteredAlerts.length / itemsPerPage);
  const indexOfLastAlert = currentPage * itemsPerPage;
  const indexOfFirstAlert = indexOfLastAlert - itemsPerPage;
  const currentAlerts = filteredAlerts.slice(indexOfFirstAlert, indexOfLastAlert);

  
  const latestAlerts = [...alerts]
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .slice(0, 20);

  return (
    <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-0' : 'ml-0'} p-8 bg-gray-50 min-h-screen`} style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'inherit' }}>Email Alerts</h1>
          <p className="text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>List of email alerts</p>
        </div>
        {!isFormOpen && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsFormOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-3 rounded-lg shadow-md flex items-center space-x-2"
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
          >
            <FiPlus className="text-lg" />
            <span className="font-medium">New Alert</span>
          </motion.button>
        )}
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
          <p>{error}</p>
        </div>
      )}

      {isFormOpen ? (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-semibold text-gray-800" style={{ fontFamily: 'inherit' }}>New Email Alert</h3>
              <button
                onClick={() => setIsFormOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                disabled={isLoading}
              >
                <FiX className="text-2xl" />
              </button>
            </div>

            <form onSubmit={handleAddAlert} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property *</label>
                  <select
                    name="property"
                    value={formData.property}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Shift *</label>
                  <select
                    name="shift"
                    value={formData.shift}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                    disabled={isLoading}
                  >
                    <option value="shift 1">Shift 1</option>
                    <option value="shift 2">Shift 2</option>
                    <option value="shift 3">Shift 3</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email Alert *</label>
                  <input
                    type="number"
                    name="email_alert"
                    value={formData.email_alert}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Actual Incident *</label>
                  <input
                    type="number"
                    name="actual_incident"
                    value={formData.actual_incident}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Date & Time *</label>
                  <input
                    type="datetime-local"
                    name="datetime"
                    value={formData.datetime}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                    disabled={isLoading}
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  disabled={isLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating...' : 'Create Alert'}
                </button>
              </div>
            </form>
          </div>

          
          <div className="bg-white rounded-xl shadow-sm p-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
            <h3 className="text-xl font-semibold text-gray-800 mb-6" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Recent Alerts</h3>
            
            {latestAlerts.length > 0 ? (
              <div className="w-full overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 table-fixed">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-16" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Alert ID</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email Alert</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-64" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Actual Incident</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-32" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Shift</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Date & Time</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-40" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Added By</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {latestAlerts.map((alert) => (
                      <tr key={alert.id}>
                        <td className="px-4 py-2 text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{alert.id || '-'}</td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.email_alert || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.actual_incident || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.property || 'Not specified'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.shift || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.datetime || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.by_whom || '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-4 text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                No alerts added yet
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm p-6" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div className="relative max-w-md w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search alerts..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Items per page:</span>
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  disabled={isLoading}
                >
                  {[5, 10, 20, 50, 100].map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
              
              
              {filteredAlerts.length > 0 && (
                <div className="text-sm text-gray-600" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                  Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                  {Math.min(currentPage * itemsPerPage, filteredAlerts.length)} of {filteredAlerts.length} alerts
                </div>
              )}
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 table-fixed">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-16" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Alert ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email Alert</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-64" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Actual Incident</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-32" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Shift</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Date & Time</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-40" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Added By</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentAlerts.length > 0 ? (
                    currentAlerts.map((alert) => (
                      <tr key={alert.id}>
                        <td className="px-4 py-2 text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{alert.id || '-'}</td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.email_alert || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.actual_incident || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.property || 'Not specified'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.shift || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.datetime || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.by_whom || '-'}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="px-4 py-4 text-center text-sm text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                        {alerts.length === 0 ? 'Loading alerts...' : 'No alerts found matching your search'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

             
              {filteredAlerts.length > itemsPerPage && (
                <div className="flex flex-col sm:flex-row items-center justify-between mt-4 px-4 py-3 bg-gray-50 border-t border-gray-200 gap-4">
                  <div className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                    Page {currentPage} of {totalPages}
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
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EmailAlert;



{/*import { useState, useEffect } from 'react';
import { FiPlus, FiSearch, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { motion } from 'framer-motion';
import axios from 'axios';

const EmailAlert = ({ isSidebarOpen }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [properties, setProperties] = useState([]);
  const [formData, setFormData] = useState({
    property: '',
    email_alert: '',
    actual_incident: '',
    shift: 'shift 1',
    datetime: '',
  });
  const [totalEmailAlerts, setTotalEmailAlerts] = useState(0);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10); // Changed default to 10

  const api = axios.create({
    baseURL: 'https://demo2.enhancor.com/public/api',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Fetch properties first
        const propertiesResponse = await api.get('/properties');
        const propertyList = 
          Array.isArray(propertiesResponse.data) ? propertiesResponse.data :
          Array.isArray(propertiesResponse.data.properties) ? propertiesResponse.data.properties :
          Array.isArray(propertiesResponse.data.data) ? propertiesResponse.data.data : [];
        setProperties(propertyList);

        // Then fetch alerts
        const alertsResponse = await api.get('/email-alerts');
        const formattedAlerts = alertsResponse.data.map(alert => ({
          ...alert,
          datetime: alert.datetime ? new Date(alert.datetime).toLocaleString() : '-'
        }));

        setAlerts(formattedAlerts);
        setTotalEmailAlerts(formattedAlerts.length);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddAlert = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const alertData = {
        ...formData,
        datetime: new Date(formData.datetime).toISOString(),
        by_whom: localStorage.getItem('username') || 'Admin'
      };

      const response = await api.post('/email-alerts', alertData);
      
      const newAlert = {
        ...response.data.data,
        datetime: new Date(formData.datetime).toLocaleString()
      };
      
      setAlerts([newAlert, ...alerts]);
      setTotalEmailAlerts(prev => prev + 1);
      setIsFormOpen(false);
      setFormData({ 
        property: '', 
        email_alert: '', 
        actual_incident: '',
        shift: 'shift 1',
        datetime: '',
      });
      setCurrentPage(1); // Reset to first page after adding new alert
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleItemsPerPageChange = (e) => {
    const newItemsPerPage = parseInt(e.target.value);
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  // Filter alerts based on search term
  const filteredAlerts = alerts.filter(alert =>
    (alert.email_alert?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (alert.actual_incident?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (alert.property?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (alert.shift?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (alert.datetime?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (alert.by_whom?.toLowerCase().includes(searchTerm.toLowerCase()))
  ));

  // Pagination logic
  const totalPages = Math.ceil(filteredAlerts.length / itemsPerPage);
  const indexOfLastAlert = currentPage * itemsPerPage;
  const indexOfFirstAlert = indexOfLastAlert - itemsPerPage;
  const currentAlerts = filteredAlerts.slice(indexOfFirstAlert, indexOfLastAlert);

  // Get latest 20 alerts (sorted by datetime in descending order)
  const latestAlerts = [...alerts]
    .sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    .slice(0, 20);

  return (
    <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-0' : 'ml-0'} p-8 bg-gray-50 min-h-screen`}>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 font-sans">Email Alerts</h1>
          <p className="text-gray-500 mt-1">List of email alerts</p>
        </div>
        {!isFormOpen && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsFormOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-3 rounded-lg shadow-md flex items-center space-x-2"
          >
            <FiPlus className="text-lg" />
            <span className="font-medium">New Alert</span>
          </motion.button>
        )}
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700">
          <p>{error}</p>
        </div>
      )}

      Total Email Alerts Card 
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 font-medium">Total Email Alerts</p>
              <h3 className="text-2xl font-bold text-gray-900">{totalEmailAlerts}</h3>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {isFormOpen ? (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-semibold text-gray-800">New Email Alert</h3>
              <button
                onClick={() => setIsFormOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                disabled={isLoading}
              >
                <FiX className="text-2xl" />
              </button>
            </div>

            <form onSubmit={handleAddAlert} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Property *</label>
                  <select
                    name="property"
                    value={formData.property}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Shift *</label>
                  <select
                    name="shift"
                    value={formData.shift}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                  >
                    <option value="shift 1">Shift 1</option>
                    <option value="shift 2">Shift 2</option>
                    <option value="shift 3">Shift 3</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Alert *</label>
                  <input
                    type="number"
                    name="email_alert"
                    value={formData.email_alert}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Actual Incident *</label>
                  <input
                    type="number"
                    name="actual_incident"
                    value={formData.actual_incident}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time *</label>
                  <input
                    type="datetime-local"
                    name="datetime"
                    value={formData.datetime}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                  disabled={isLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating...' : 'Create Alert'}
                </button>
              </div>
            </form>
          </div>

          Display the latest 20 alerts below the form
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Recent Alerts</h3>
            
            {latestAlerts.length > 0 ? (
              <div className="w-full overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 table-fixed">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-16">Sr No.</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Email Alert</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-64">Actual Incident</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Property</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-32">Shift</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Date & Time</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-40">Added By</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {latestAlerts.map((alert, index) => (
                      <tr key={alert.id || index}>
                        <td className="px-4 py-2 text-sm text-gray-900">{index + 1}</td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
                          {alert.email_alert || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
                          {alert.actual_incident || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
                          {alert.property || 'Not specified'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900">
                          {alert.shift || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900">
                          {alert.datetime || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900">
                          {alert.by_whom || '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-4 text-gray-500">
                No alerts added yet
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div className="relative max-w-md w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search alerts..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700">Items per page:</span>
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                  disabled={isLoading}
                >
                  {[5, 10, 20, 50, 100].map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
              
               Pagination info 
              {filteredAlerts.length > 0 && (
                <div className="text-sm text-gray-600">
                  Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                  {Math.min(currentPage * itemsPerPage, filteredAlerts.length)} of {filteredAlerts.length} alerts
                </div>
              )}
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 table-fixed">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-16">Sr No.</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Email Alert</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-64">Actual Incident</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Property</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-32">Shift</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-48">Date & Time</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[#101828] uppercase w-40">Added By</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentAlerts.length > 0 ? (
                    currentAlerts.map((alert, index) => (
                      <tr key={alert.id}>
                        <td className="px-4 py-2 text-sm text-gray-900">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
                          {alert.email_alert || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
                          {alert.actual_incident || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900 whitespace-normal break-words">
                          {alert.property || 'Not specified'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900">
                          {alert.shift || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900">
                          {alert.datetime || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900">
                          {alert.by_whom || '-'}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="px-4 py-4 text-center text-sm text-gray-500">
                        {alerts.length === 0 ? 'Loading alerts...' : 'No alerts found matching your search'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

               Pagination controls 
              {filteredAlerts.length > itemsPerPage && (
                <div className="flex flex-col sm:flex-row items-center justify-between mt-4 px-4 py-3 bg-gray-50 border-t border-gray-200 gap-4">
                  <div className="text-sm text-gray-700">
                    Page {currentPage} of {totalPages}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <FiChevronLeft className="mr-1" /> Previous
                    </button>
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1 border rounded flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next <FiChevronRight className="ml-1" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EmailAlert;*/}