// import React, { useState, useEffect } from 'react';
// import { FiDownload, FiChevronLeft, FiChevronRight, FiEye } from 'react-icons/fi';
// import axios from 'axios';
// import { useLocation } from 'react-router-dom';
// import * as XLSX from 'xlsx';
// import UserDetails from './UserDetails'; // Import the UserDetails component

// const Reports = ({ isSidebarOpen }) => {
//   const location = useLocation();
  
//   const [incidents, setIncidents] = useState([]);
//   const [emailAlerts, setEmailAlerts] = useState([]);
//   const [properties, setProperties] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState(location.state?.activeTab || 'incidents');
//   const [error, setError] = useState(null);
  
//   const [propertyFilter, setPropertyFilter] = useState('');
//   const [nameFilter, setNameFilter] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [categoryFilter, setCategoryFilter] = useState('');
//   const [subcategoryFilter, setSubcategoryFilter] = useState('');
//   const [incidentStartDate, setIncidentStartDate] = useState('');
//   const [incidentEndDate, setIncidentEndDate] = useState('');

//   const [shiftFilter, setShiftFilter] = useState(location.state?.shiftFilter || '');
//   const [addedByFilter, setAddedByFilter] = useState(location.state?.addedByFilter || '');
//   const [alertStartDate, setAlertStartDate] = useState('');
//   const [alertEndDate, setAlertEndDate] = useState('');

//   const [totalIncidents, setTotalIncidents] = useState(0);
//   const [totalViolations, setTotalViolations] = useState(0);
//   const [totalEmailAlerts, setTotalEmailAlerts] = useState(0);

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   // State for selected incident and modal
//   const [selectedIncident, setSelectedIncident] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const subcategoryOptions = {
//     Violation: ['Smoking', 'Noise', 'Parking', 'Pet', 'Property Damage', 'Other'],
//     Incident: ['Assault', 'Theft', 'Vandalism', 'Trespassing', 'Fire', 'Medical', 'Intruder', 'Active Shooter', 'Domestic Violence', 'Other']
//   };

//   const statusOptions = ['Pending', 'In Progress', 'Completed', 'Escalated'];

//   const api = axios.create({
//     baseURL: 'https://demo2.enhancor.com/public/api',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${localStorage.getItem('token')}`
//     }
//   });

//   useEffect(() => {
//     const fetchData = async () => {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         setError('Authorization token not found. Please log in again.');
//         setLoading(false);
//         return;
//       }

//       try {
//         const propertiesRes = await api.get('/properties');
//         const propertyList =
//           Array.isArray(propertiesRes.data) ? propertiesRes.data :
//           Array.isArray(propertiesRes.data.properties) ? propertiesRes.data.properties :
//           Array.isArray(propertiesRes.data.data) ? propertiesRes.data.data : [];
        
//         setProperties(propertyList);

//         const incidentsRes = await api.get('/incidents');
//         const incidentList = 
//           Array.isArray(incidentsRes.data) ? incidentsRes.data :
//           Array.isArray(incidentsRes.data.incidents) ? incidentsRes.data.incidents :
//           Array.isArray(incidentsRes.data.data) ? incidentsRes.data.data : [];
        
//         const formattedIncidents = incidentList.map(incident => ({
//           id: incident.id,
//           property: { 
//             property_name: incident.property_name || 'N/A' 
//           },
//           reportedBy: incident.incident_reported_by || 'N/A',
//           date: incident.incident_date || 'N/A',
//           category: incident.category || 'N/A',
//           sub_category: Array.isArray(incident.sub_category) ? incident.sub_category : 
//                        [incident.sub_category || incident.subcategory || 'N/A'].filter(Boolean),
//           type: incident.incident_location || 'N/A',
//           status: incident.status || 'Pending',
//           description: incident.description || '',
//           resolution: '',
//           persons_involved: incident.persons_involved || 'N/A',
//           cctv_link: incident.cctv_link || 'N/A',
//           cctv_time: incident.cctv_time || 'N/A',
//           incident_severity: incident.incident_severity || 'N/A',
//           report_date: incident.report_date || 'N/A',
//           screenshots: incident.screenshots || [],
//           // Additional fields for the modal
//           property_name: incident.property_name || 'N/A',
//           tenants_name: incident.tenants_name || 'N/A',
//           unit_no: incident.unit_no || 'N/A',
//           incident_date: incident.incident_date || 'N/A',
//           incident_time: incident.incident_time || 'N/A',
//           incident_location: incident.incident_location || 'N/A',
//           incident_reported_by: incident.incident_reported_by || 'N/A'
//         }));

//         setIncidents(formattedIncidents);

//         const incidentsCount = formattedIncidents.filter(
//           incident => incident.category?.toLowerCase() === 'incident'
//         ).length;
//         const violationsCount = formattedIncidents.filter(
//           incident => incident.category?.toLowerCase() === 'violation'
//         ).length;
        
//         setTotalIncidents(incidentsCount);
//         setTotalViolations(violationsCount);

//         const alertsRes = await api.get('/email-alerts');
//         const alertList = 
//           Array.isArray(alertsRes.data) ? alertsRes.data :
//           Array.isArray(alertsRes.data.alerts) ? alertsRes.data.alerts :
//           Array.isArray(alertsRes.data.data) ? alertsRes.data.data : [];
        
//         const formattedAlerts = alertList.map(alert => ({
//           id: alert.id,
//           emailAlert: alert.email_alert || 'N/A',
//           actualIncident: alert.actual_incident || 'N/A',
//           property: alert.property || 'N/A',
//           shift: alert.shift || 'N/A',
//           addedBy: alert.by_whom || 'N/A',
//           date: alert.datetime ? new Date(alert.datetime).toLocaleDateString() : 'N/A',
//           time: alert.datetime ? new Date(alert.datetime).toLocaleTimeString() : 'N/A',
//           datetime: alert.datetime || 'N/A'
//         }));

//         setEmailAlerts(formattedAlerts);
//         setTotalEmailAlerts(formattedAlerts.length);
//         setError(null);
//       } catch (err) {
//         console.error('Error fetching data:', err);
//         setError('Failed to load data. Please try again later.');
//         if (err.response?.status === 401) {
//           localStorage.removeItem('token');
//           window.location.href = '/login';
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleCategoryChange = (e) => {
//     setCategoryFilter(e.target.value);
//     setSubcategoryFilter('');
//     setCurrentPage(1);
//   };

//   const handleItemsPerPageChange = (e) => {
//     const newItemsPerPage = parseInt(e.target.value);
//     setItemsPerPage(newItemsPerPage);
//     setCurrentPage(1);
//   };

//   const filteredIncidents = incidents.filter(incident => {
//     const incidentDate = new Date(incident.date);
//     const start = incidentStartDate ? new Date(incidentStartDate) : new Date(0);
//     const end = incidentEndDate ? new Date(incidentEndDate) : new Date('2100-01-01');
    
//     const dateMatch = incidentDate >= start && incidentDate <= end;
//     const propertyMatch = !propertyFilter || 
//       (incident.property?.property_name?.toLowerCase().includes(propertyFilter.toLowerCase()));
//     const nameMatch = !nameFilter || 
//       incident.reportedBy?.toLowerCase().includes(nameFilter.toLowerCase());
//     const statusMatch = !statusFilter || 
//       incident.status?.toLowerCase() === statusFilter.toLowerCase();
//     const categoryMatch = !categoryFilter || 
//       incident.category?.toLowerCase() === categoryFilter.toLowerCase();
//     const subcategoryMatch = !subcategoryFilter || 
//       (Array.isArray(incident.sub_category) 
//         ? incident.sub_category.some(sc => sc.toLowerCase().includes(subcategoryFilter.toLowerCase()))
//         : incident.sub_category?.toLowerCase().includes(subcategoryFilter.toLowerCase()));
    
//     return dateMatch && propertyMatch && nameMatch && statusMatch && categoryMatch && subcategoryMatch;
//   });

//   const filteredEmailAlerts = emailAlerts.filter(alert => {
//     const alertDate = new Date(alert.datetime);
//     const start = alertStartDate ? new Date(alertStartDate) : new Date(0);
//     const end = alertEndDate ? new Date(alertEndDate) : new Date('2100-01-01');
    
//     const dateMatch = alertDate >= start && alertDate <= end;
//     const shiftMatch = !shiftFilter || 
//       alert.shift?.toLowerCase().includes(shiftFilter.toLowerCase());
//     const addedByMatch = !addedByFilter || 
//       alert.addedBy?.toLowerCase().includes(addedByFilter.toLowerCase());
//     const propertyMatch = !propertyFilter || 
//       alert.property?.toLowerCase().includes(propertyFilter.toLowerCase());
    
//     return dateMatch && shiftMatch && addedByMatch && propertyMatch;
//   });

//   // Pagination logic
//   const currentItems = activeTab === 'incidents' ? filteredIncidents : filteredEmailAlerts;
//   const totalPages = Math.ceil(currentItems.length / itemsPerPage);
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItemsToShow = currentItems.slice(indexOfFirstItem, indexOfLastItem);

//   const handlePageChange = (newPage) => {
//     if (newPage >= 1 && newPage <= totalPages) {
//       setCurrentPage(newPage);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const formatDateTime = (date, time) => {
//     if (!date) return 'N/A';
//     return time ? `${date} ${time}` : date;
//   };

//   const getStatusColor = (status) => {
//     switch (status?.toLowerCase()) {
//       case 'pending':
//         return 'bg-yellow-100 text-yellow-800';
//       case 'in progress':
//         return 'bg-blue-100 text-blue-800';
//       case 'completed':
//         return 'bg-green-100 text-green-800';
//       case 'escalated':
//         return 'bg-red-100 text-red-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   // Function to open modal with incident details
//   const handleViewIncident = (incident) => {
//     setSelectedIncident(incident);
//     setIsModalOpen(true);
//   };

//   // Function to close modal
//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//     setSelectedIncident(null);
//   };

//   const exportToExcel = () => {
//     let headers, data;
    
//     if (activeTab === 'incidents') {
//       headers = [
//         'ID',
//         'Property', 
//         'Reported By', 
//         'Date', 
//         'Category', 
//         'Subcategory', 
//         'Incident Location', 
//         'Status',
//         'Description',
//         'Persons Involved',
//         'CCTV Link',
//         'CCTV Time',
//         'Severity',
//         'Report Date',
//         'Total Incidents',
//         'Total Violations'
//       ];
      
//       data = filteredIncidents.map(item => ({
//         'ID': item.id || 'N/A',
//         'Property': item.property?.property_name || 'N/A',
//         'Reported By': item.reportedBy || 'N/A',
//         'Date': item.date || 'N/A',
//         'Category': item.category || 'N/A',
//         'Subcategory': Array.isArray(item.sub_category) ? item.sub_category.join(', ') : item.sub_category || 'N/A',
//         'Incident Location': item.type || 'N/A',
//         'Status': item.status || 'N/A',
//         'Description': item.description || 'N/A',
//         'Persons Involved': item.persons_involved || 'N/A',
//         'CCTV Link': Array.isArray(item.cctv_link) ? item.cctv_link.join(', ') : item.cctv_link || 'N/A',
//         'CCTV Time': item.cctv_time || 'N/A',
//         'Severity': item.incident_severity || 'N/A',
//         'Report Date': item.report_date || 'N/A',
//         'Total Incidents': totalIncidents,
//         'Total Violations': totalViolations
//       }));
//     } else {
//       headers = [
//         'ID',
//         'Property', 
//         'Email Alert', 
//         'Actual Incident', 
//         'Shift', 
//         'Added By', 
//         'Date & Time',
//         'Total Email Alerts'
//       ];
      
//       data = filteredEmailAlerts.map(item => ({
//         'ID': item.id || 'N/A',
//         'Property': item.property || 'N/A',
//         'Email Alert': item.emailAlert || 'N/A',
//         'Actual Incident': item.actualIncident || 'N/A',
//         'Shift': item.shift || 'N/A',
//         'Added By': item.addedBy || 'N/A',
//         'Date & Time': item.datetime || 'N/A',
//         'Total Email Alerts': totalEmailAlerts
//       }));
//     }

//     const ws = XLSX.utils.json_to_sheet(data);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Report");
//     XLSX.writeFile(wb, `${activeTab}-report.xlsx`);
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-8 bg-gray-50 min-h-screen">
//         <div className="bg-white rounded-xl shadow-sm p-6">
//           <div className="text-red-500 p-4 rounded-md bg-red-50">
//             {error}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-0' : 'ml-0'} p-8 bg-gray-50 min-h-screen`}>
//       <div className="flex justify-between items-center mb-8">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
//           <p className="text-gray-500 mt-1">Comprehensive reports dashboard</p>
//         </div>
//         <div className="flex space-x-4">
//           <button
//             onClick={exportToExcel}
//             className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition flex items-center"
//           >
//             <FiDownload className="mr-2" />
//             Export Excel
//           </button>
//         </div>
//       </div>

//       <div className="mb-6 border-b border-gray-200">
//         <nav className="-mb-px flex space-x-8">
//           <button
//             onClick={() => {
//               setActiveTab('incidents');
//               setCurrentPage(1);
//             }}
//             className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'incidents' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//           >
//             Incident Reports
//           </button>
//           <button
//             onClick={() => {
//               setActiveTab('emailAlerts');
//               setCurrentPage(1);
//             }}
//             className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'emailAlerts' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//           >
//             Email Alert Reports
//           </button>
//         </nav>
//       </div>

//       {activeTab === 'incidents' ? (
//         <>
//           <div className="bg-white rounded-xl shadow-sm p-6 mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//             <div>
//               <label className="block text-gray-700 mb-2">Property</label>
//               <select
//                 value={propertyFilter}
//                 onChange={(e) => {
//                   setPropertyFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               >
//                 <option value="">All Properties</option>
//                 {properties.map((property, idx) => (
//                   <option key={idx} value={property.property_name || property.name}>
//                     {property.property_name || property.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Reported By</label>
//               <input
//                 type="text"
//                 placeholder="Filter by name"
//                 value={nameFilter}
//                 onChange={(e) => {
//                   setNameFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Status</label>
//               <select
//                 value={statusFilter}
//                 onChange={(e) => {
//                   setStatusFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               >
//                 <option value="">All Statuses</option>
//                 {statusOptions.map((status, index) => (
//                   <option key={index} value={status}>{status}</option>
//                 ))}
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Category</label>
//               <select
//                 value={categoryFilter}
//                 onChange={handleCategoryChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               >
//                 <option value="">All Categories</option>
//                 <option value="Violation">Violation</option>
//                 <option value="Incident">Incident</option>
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Subcategory</label>
//               <select
//                 value={subcategoryFilter}
//                 onChange={(e) => {
//                   setSubcategoryFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 disabled={!categoryFilter}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50"
//               >
//                 <option value="">All Subcategories</option>
//                 {categoryFilter && subcategoryOptions[categoryFilter]?.map((option, index) => (
//                   <option key={index} value={option}>{option}</option>
//                 ))}
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Start Date</label>
//               <input
//                 type="date"
//                 value={incidentStartDate}
//                 onChange={(e) => {
//                   setIncidentStartDate(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">End Date</label>
//               <input
//                 type="date"
//                 value={incidentEndDate}
//                 onChange={(e) => {
//                   setIncidentEndDate(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-700">Items per page:</span>
//                 <select
//                   value={itemsPerPage}
//                   onChange={handleItemsPerPageChange}
//                   className="border border-gray-300 rounded px-2 py-1 text-sm"
//                   disabled={loading}
//                 >
//                   {[5, 10, 20, 50, 100].map(size => (
//                     <option key={size} value={size}>{size}</option>
//                   ))}
//                 </select>
//               </div>
              
//               <div className="text-sm text-gray-700">
//                 Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
//                 {Math.min(currentPage * itemsPerPage, filteredIncidents.length)} of {filteredIncidents.length} incidents
//               </div>
//             </div>

//             <div className="overflow-hidden">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Incident ID</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reported By</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subcategory</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Incident Location</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {currentItemsToShow.length > 0 ? (
//                     currentItemsToShow.map((incident) => (
//                       <tr key={incident.id} className="hover:bg-gray-50">
//                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                           {incident.id || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {incident.property?.property_name || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {incident.reportedBy || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {incident.date || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {incident.category || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {Array.isArray(incident.sub_category) ? 
//                            incident.sub_category.join(', ') : 
//                            incident.sub_category || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {incident.type || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(incident.status)}`}>
//                             {incident.status || 'Pending'}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           <button
//                             onClick={() => handleViewIncident(incident)}
//                             className="text-blue-600 hover:text-blue-800 p-1 rounded"
//                             title="View details"
//                           >
//                             <FiEye size={18} />
//                           </button>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="9" className="px-6 py-4 text-center text-sm text-gray-500">
//                         No incidents found matching your filters
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>

//               {totalPages > 1 && (
//                 <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200">
//                   <div className="flex-1 flex justify-between sm:hidden">
//                     <button
//                       onClick={() => handlePageChange(currentPage - 1)}
//                       disabled={currentPage === 1}
//                       className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Previous
//                     </button>
//                     <button
//                       onClick={() => handlePageChange(currentPage + 1)}
//                       disabled={currentPage === totalPages}
//                       className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Next
//                     </button>
//                   </div>
//                   <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
//                     <div>
//                       <p className="text-sm text-gray-700">
//                         Page <span className="font-medium">{currentPage}</span> of{' '}
//                         <span className="font-medium">{totalPages}</span>
//                       </p>
//                     </div>
//                     <div>
//                       <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
//                         <button
//                           onClick={() => handlePageChange(currentPage - 1)}
//                           disabled={currentPage === 1}
//                           className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                           <span className="sr-only">Previous</span>
//                           <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
//                         </button>
//                         <button
//                           onClick={() => handlePageChange(currentPage + 1)}
//                           disabled={currentPage === totalPages}
//                           className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                           <span className="sr-only">Next</span>
//                           <FiChevronRight className="h-5 w-5" aria-hidden="true" />
//                         </button>
//                       </nav>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </>
//       ) : (
//         <>
//           <div className="bg-white rounded-xl shadow-sm p-6 mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//             <div>
//               <label className="block text-gray-700 mb-2">Property</label>
//               <select
//                 value={propertyFilter}
//                 onChange={(e) => {
//                   setPropertyFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               >
//                 <option value="">All Properties</option>
//                 {properties.map((property, idx) => (
//                   <option key={idx} value={property.property_name || property.name}>
//                     {property.property_name || property.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Shift</label>
//               <input
//                 type="text"
//                 placeholder="Filter by shift"
//                 value={shiftFilter}
//                 onChange={(e) => {
//                   setShiftFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Added By</label>
//               <input
//                 type="text"
//                 placeholder="Filter by name"
//                 value={addedByFilter}
//                 onChange={(e) => {
//                   setAddedByFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Start Date</label>
//               <input
//                 type="date"
//                 value={alertStartDate}
//                 onChange={(e) => {
//                   setAlertStartDate(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">End Date</label>
//               <input
//                 type="date"
//                 value={alertEndDate}
//                 onChange={(e) => {
//                   setAlertEndDate(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-700">Items per page:</span>
//                 <select
//                   value={itemsPerPage}
//                   onChange={handleItemsPerPageChange}
//                   className="border border-gray-300 rounded px-2 py-1 text-sm"
//                   disabled={loading}
//                 >
//                   {[5, 10, 20, 50, 100].map(size => (
//                     <option key={size} value={size}>{size}</option>
//                   ))}
//                 </select>
//               </div>
              
//               <div className="text-sm text-gray-700">
//                 Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
//                 {Math.min(currentPage * itemsPerPage, filteredEmailAlerts.length)} of {filteredEmailAlerts.length} alerts
//               </div>
//             </div>

//             <div className="overflow-hidden">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alert ID</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email Alert</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actual Incident</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Shift</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Added By</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {currentItemsToShow.length > 0 ? (
//                     currentItemsToShow.map((alert) => (
//                       <tr key={alert.id} className="hover:bg-gray-50">
//                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                           {alert.id || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {alert.property || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {alert.emailAlert || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {alert.actualIncident || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {alert.shift || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {alert.addedBy || 'N/A'}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {formatDateTime(alert.date, alert.time)}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="7" className="px-6 py-4 text-center text-sm text-gray-500">
//                         No email alerts found matching your filters
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>

//               {totalPages > 1 && (
//                 <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200">
//                   <div className="flex-1 flex justify-between sm:hidden">
//                     <button
//                       onClick={() => handlePageChange(currentPage - 1)}
//                       disabled={currentPage === 1}
//                       className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Previous
//                     </button>
//                     <button
//                       onClick={() => handlePageChange(currentPage + 1)}
//                       disabled={currentPage === totalPages}
//                       className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Next
//                     </button>
//                   </div>
//                   <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
//                     <div>
//                       <p className="text-sm text-gray-700">
//                         Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to{' '}
//                         <span className="font-medium">
//                           {Math.min(indexOfLastItem, currentItems.length)}
//                         </span>{' '}
//                         of <span className="font-medium">{currentItems.length}</span> results
//                       </p>
//                     </div>
//                     <div>
//                       <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
//                         <button
//                           onClick={() => handlePageChange(currentPage - 1)}
//                           disabled={currentPage === 1}
//                           className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                                                 >
//                           <span className="sr-only">Previous</span>
//                           <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
//                         </button>
//                         <button
//                           onClick={() => handlePageChange(currentPage + 1)}
//                           disabled={currentPage === totalPages}
//                           className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                           <span className="sr-only">Next</span>
//                           <FiChevronRight className="h-5 w-5" aria-hidden="true" />
//                         </button>
//                       </nav>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </>
//       )}

//       {/* Modal for viewing incident details */}
//       {isModalOpen && selectedIncident && (
//         <UserDetails
//           user={selectedIncident}
//           onClose={handleCloseModal}
//           onDownloadPDF={() => {
//             // Handle PDF download functionality
//             console.log('Download PDF for incident:', selectedIncident.id);
//           }}
//           onDownloadExcel={() => {
//             // Handle Excel download functionality
//             console.log('Download Excel for incident:', selectedIncident.id);
//           }}
//           isGeneratingPDF={false}
//           isGeneratingExcel={false}
//         />
//       )}
//     </div>
//   );
// };

// export default Reports;



// import React, { useState, useEffect } from 'react';
// import { FiDownload, FiChevronLeft, FiChevronRight, FiEye } from 'react-icons/fi';
// import axios from 'axios';
// import { useLocation } from 'react-router-dom';
// import * as XLSX from 'xlsx';
// import UserDetails from './UserDetails';

// const Reports = ({ isSidebarOpen }) => {
//   const location = useLocation();
  
//   const [incidents, setIncidents] = useState([]);
//   const [emailAlerts, setEmailAlerts] = useState([]);
//   const [properties, setProperties] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState(location.state?.activeTab || 'incidents');
//   const [error, setError] = useState(null);
  
//   const [propertyFilter, setPropertyFilter] = useState('');
//   const [nameFilter, setNameFilter] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [categoryFilter, setCategoryFilter] = useState('');
//   const [subcategoryFilter, setSubcategoryFilter] = useState('');
//   const [incidentStartDate, setIncidentStartDate] = useState('');
//   const [incidentEndDate, setIncidentEndDate] = useState('');

//   const [shiftFilter, setShiftFilter] = useState(location.state?.shiftFilter || '');
//   const [addedByFilter, setAddedByFilter] = useState(location.state?.addedByFilter || '');
//   const [alertStartDate, setAlertStartDate] = useState('');
//   const [alertEndDate, setAlertEndDate] = useState('');

//   const [totalIncidents, setTotalIncidents] = useState(0);
//   const [totalViolations, setTotalViolations] = useState(0);
//   const [totalEmailAlerts, setTotalEmailAlerts] = useState(0);

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   // State for selected incident and modal
//   const [selectedIncident, setSelectedIncident] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const subcategoryOptions = {
//     Violation: ['Smoking In Public Area', 'Noise', 'Parking', 'Pet', 'Property Damage', 'Other'],
//     Incident: ['Assault', 'Theft', 'Vandalism', 'Trespassing', 'Fire', 'Medical', 'Intruder', 'Active Shooter', 'Domestic Violence', 'Other']
//   };

//   const statusOptions = ['Pending', 'In Progress', 'Completed', 'Escalated'];

//   const api = axios.create({
//     baseURL: 'https://demo2.enhancor.com/public/api',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${localStorage.getItem('token')}`
//     }
//   });
//   // In the Reports component
// useEffect(() => {
//   // Set initial filters based on navigation state
//   if (location.state) {
//     if (location.state.activeTab) {
//       setActiveTab(location.state.activeTab);
//     }
//     if (location.state.categoryFilter) {
//       setCategoryFilter(location.state.categoryFilter);
//     }
//     if (location.state.incidentStartDate) {
//       setIncidentStartDate(location.state.incidentStartDate);
//     }
//     if (location.state.incidentEndDate) {
//       setIncidentEndDate(location.state.incidentEndDate);
//     }
//     if (location.state.shiftFilter) {
//       setShiftFilter(location.state.shiftFilter);
//     }
//     if (location.state.addedByFilter) {
//       setAddedByFilter(location.state.addedByFilter);
//     }
//   }
// }, [location.state]);

//   useEffect(() => {
//     const fetchData = async () => {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         setError('Authorization token not found. Please log in again.');
//         setLoading(false);
//         return;
//       }

//       try {
//         const propertiesRes = await api.get('/properties');
//         const propertyList =
//           Array.isArray(propertiesRes.data) ? propertiesRes.data :
//           Array.isArray(propertiesRes.data.properties) ? propertiesRes.data.properties :
//           Array.isArray(propertiesRes.data.data) ? propertiesRes.data.data : [];
        
//         setProperties(propertyList);

//         const incidentsRes = await api.get('/incidents');
//         // Extract the data array from the response
//         const incidentData = incidentsRes.data.data || incidentsRes.data;
//         const incidentList = 
//           Array.isArray(incidentData) ? incidentData :
//           Array.isArray(incidentData.incidents) ? incidentData.incidents : [];
        
//         const formattedIncidents = incidentList.map(incident => ({
//           id: incident.id,
//           property: incident.property || { property_name: incident.property_name || 'N/A' },
//           reportedBy: incident.incident_reported_by || 'N/A',
//           date: incident.incident_date ? new Date(incident.incident_date).toLocaleDateString() : 'N/A',
//           category: incident.category || 'N/A',
//           sub_category: Array.isArray(incident.sub_category) ? incident.sub_category : 
//                        [incident.sub_category || 'N/A'].filter(Boolean),
//           type: incident.incident_location || 'N/A',
//           status: incident.status || 'Pending',
//           description: incident.description || '',
//           resolution: '',
//           persons_involved: incident.persons_involved || 'N/A',
//           cctv_link: incident.cctv_link || 'N/A',
//           cctv_time: incident.cctv_time || 'N/A',
//           incident_severity: incident.incident_severity || 'N/A',
//           report_date: incident.report_date || 'N/A',
//           screenshots: incident.screenshots || [],
//           // Additional fields for the modal
//           property_name: incident.property_name || (incident.property ? incident.property.property_name : 'N/A'),
//           tenants_name: incident.tenants_name || 'N/A',
//           unit_no: incident.unit_no || 'N/A',
//           incident_date: incident.incident_date || 'N/A',
//           incident_time: incident.incident_time || 'N/A',
//           incident_location: incident.incident_location || 'N/A',
//           incident_reported_by: incident.incident_reported_by || 'N/A',
//           // Include the full incident object for the modal
//           fullIncident: incident
//         }));

//         setIncidents(formattedIncidents);

//         const incidentsCount = formattedIncidents.filter(
//           incident => incident.category?.toLowerCase() === 'incident'
//         ).length;
//         const violationsCount = formattedIncidents.filter(
//           incident => incident.category?.toLowerCase() === 'violation'
//         ).length;
        
//         setTotalIncidents(incidentsCount);
//         setTotalViolations(violationsCount);

//         const alertsRes = await api.get('/email-alerts');
//         const alertData = alertsRes.data.data || alertsRes.data;
//         const alertList = 
//           Array.isArray(alertData) ? alertData :
//           Array.isArray(alertData.alerts) ? alertData.alerts : [];
        
//         const formattedAlerts = alertList.map(alert => ({
//           id: alert.id,
//           emailAlert: alert.email_alert || 'N/A',
//           actualIncident: alert.actual_incident || 'N/A',
//           property: alert.property || 'N/A',
//           shift: alert.shift || 'N/A',
//           addedBy: alert.by_whom || 'N/A',
//           date: alert.datetime ? new Date(alert.datetime).toLocaleDateString() : 'N/A',
//           time: alert.datetime ? new Date(alert.datetime).toLocaleTimeString() : 'N/A',
//           datetime: alert.datetime || 'N/A'
//         }));

//         setEmailAlerts(formattedAlerts);
//         setTotalEmailAlerts(formattedAlerts.length);
//         setError(null);
//       } catch (err) {
//         console.error('Error fetching data:', err);
//         setError('Failed to load data. Please try again later.');
//         if (err.response?.status === 401) {
//           localStorage.removeItem('token');
//           window.location.href = '/login';
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleCategoryChange = (e) => {
//     setCategoryFilter(e.target.value);
//     setSubcategoryFilter('');
//     setCurrentPage(1);
//   };

//   const handleItemsPerPageChange = (e) => {
//     const newItemsPerPage = parseInt(e.target.value);
//     setItemsPerPage(newItemsPerPage);
//     setCurrentPage(1);
//   };

//   const filteredIncidents = incidents.filter(incident => {
//   // Get the incident date from the API response (in format like "2025-09-16T18:30:00.000000Z")
//   const incidentDate = new Date(incident.incident_date || incident.date);
  
//   // Create start and end dates for comparison
//   const start = incidentStartDate ? new Date(incidentStartDate) : new Date(0);
//   const end = incidentEndDate ? new Date(incidentEndDate) : new Date('2100-01-01');
  
//   // Set time to beginning/end of day for proper date range comparison
//   start.setHours(0, 0, 0, 0);
//   end.setHours(23, 59, 59, 999);
  
//   const dateMatch = incidentDate >= start && incidentDate <= end;
//   const propertyMatch = !propertyFilter || 
//     (incident.property?.property_name?.toLowerCase().includes(propertyFilter.toLowerCase()));
//   const nameMatch = !nameFilter || 
//     incident.reportedBy?.toLowerCase().includes(nameFilter.toLowerCase());
//   const statusMatch = !statusFilter || 
//     incident.status?.toLowerCase() === statusFilter.toLowerCase();
//   const categoryMatch = !categoryFilter || 
//     incident.category?.toLowerCase() === categoryFilter.toLowerCase();
//   const subcategoryMatch = !subcategoryFilter || 
//     (Array.isArray(incident.sub_category) 
//       ? incident.sub_category.some(sc => sc.toLowerCase().includes(subcategoryFilter.toLowerCase()))
//       : incident.sub_category?.toLowerCase().includes(subcategoryFilter.toLowerCase()));
  
//   return dateMatch && propertyMatch && nameMatch && statusMatch && categoryMatch && subcategoryMatch;
// });

//   const filteredEmailAlerts = emailAlerts.filter(alert => {
//   // Get the alert date from the API response
//   const alertDate = new Date(alert.datetime);
  
//   // Create start and end dates for comparison
//   const start = alertStartDate ? new Date(alertStartDate) : new Date(0);
//   const end = alertEndDate ? new Date(alertEndDate) : new Date('2100-01-01');
  
//   // Set time to beginning/end of day for proper date range comparison
//   start.setHours(0, 0, 0, 0);
//   end.setHours(23, 59, 59, 999);
  
//   const dateMatch = alertDate >= start && alertDate <= end;
//   const shiftMatch = !shiftFilter || 
//     alert.shift?.toLowerCase().includes(shiftFilter.toLowerCase());
//   const addedByMatch = !addedByFilter || 
//     alert.addedBy?.toLowerCase().includes(addedByFilter.toLowerCase());
//   const propertyMatch = !propertyFilter || 
//     alert.property?.toLowerCase().includes(propertyFilter.toLowerCase());
  
//   return dateMatch && shiftMatch && addedByMatch && propertyMatch;
// });

//   // Pagination logic
//   const currentItems = activeTab === 'incidents' ? filteredIncidents : filteredEmailAlerts;
//   const totalPages = Math.ceil(currentItems.length / itemsPerPage);
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItemsToShow = currentItems.slice(indexOfFirstItem, indexOfLastItem);

//   const handlePageChange = (newPage) => {
//     if (newPage >= 1 && newPage <= totalPages) {
//       setCurrentPage(newPage);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const formatDateTime = (date, time) => {
//     if (!date) return 'N/A';
//     return time ? `${date} ${time}` : date;
//   };

//   const getStatusColor = (status) => {
//     switch (status?.toLowerCase()) {
//       case 'pending':
//         return 'bg-yellow-100 text-yellow-800';
//       case 'in progress':
//         return 'bg-blue-100 text-blue-800';
//       case 'completed':
//         return 'bg-green-100 text-green-800';
//       case 'escalated':
//         return 'bg-red-100 text-red-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   // Function to open modal with incident details
//   const handleViewIncident = (incident) => {
//     setSelectedIncident(incident.fullIncident || incident);
//     setIsModalOpen(true);
//   };

//   // Function to close modal
//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//     setSelectedIncident(null);
//   };

//  const exportToExcel = () => {
//   let headers, data;
  
//   if (activeTab === 'incidents') {
//     headers = [
//       'ID',
//       'Property', 
//       'Reported By', 
//       'Date', 
//       'Category', 
//       'Subcategory', 
//       'Incident Location', 
//       'Status',
//       'Description',
//       'Persons Involved',
//       'CCTV Link',
//       'CCTV Time',
//       'Severity',
//       'Report Date',
//       'Tenants Name',
//       'Unit No',
//       'Incident Date',
//       'Incident Time',
//       'Incident Location Details',
//       'Incident Reported By',
//       'Resolution',
//       'Screenshots',
//       'Community Manager Name',
//       'Community Manager Email',
//       'Community Manager Phone',
//       'Assistant Community Manager Name',
//       'Assistant Community Manager Email',
//       'Assistant Community Manager Phone',
//       'Regional Manager Name',
//       'Regional Manager Email',
//       'Regional Manager Phone',
//       'Security Manager Name',
//       'Security Manager Email',
//       'Security Manager Phone',
//       'Security VP Name',
//       'Security VP Email',
//       'Security VP Phone',
//       'Precinct Name',
//       'Precinct Email',
//       'Precinct Phone',
//       'Security Company Name',
//       'Security Company Email',
//       'Security Company Phone'
//     ];
    
//     data = filteredIncidents.map(item => ({
//       'ID': item.id || 'N/A',
//       'Property': item.property?.property_name || item.property_name || 'N/A',
//       'Reported By': item.reportedBy || item.incident_reported_by || 'N/A',
//       'Date': item.date || 'N/A',
//       'Category': item.category || 'N/A',
//       'Subcategory': Array.isArray(item.sub_category) ? item.sub_category.join(', ') : item.sub_category || 'N/A',
//       'Incident Location': item.type || item.incident_location || 'N/A',
//       'Status': item.status || 'N/A',
//       'Description': item.description || 'N/A',
//       'Persons Involved': item.persons_involved || 'N/A',
//       'CCTV Link': Array.isArray(item.cctv_link) ? item.cctv_link.join(', ') : item.cctv_link || 'N/A',
//       'CCTV Time': item.cctv_time || 'N/A',
//       'Severity': item.incident_severity || 'N/A',
//       'Report Date': item.report_date || 'N/A',
//       'Tenants Name': item.tenants_name || 'N/A',
//       'Unit No': item.unit_no || 'N/A',
//       'Incident Date': item.incident_date || 'N/A',
//       'Incident Time': item.incident_time || 'N/A',
//       'Incident Location Details': item.incident_location || 'N/A',
//       'Incident Reported By': item.incident_reported_by || 'N/A',
//       'Resolution': item.resolution || 'N/A',
//       'Screenshots': Array.isArray(item.screenshots) ? item.screenshots.join(', ') : item.screenshots || 'N/A',
//       // Fixed property details access - using optional chaining
//       'Community Manager Name': item.property?.cm?.name || 'N/A',
//       'Community Manager Email': item.property?.cm?.email || 'N/A',
//       'Community Manager Phone': item.property?.cm?.mobile || 'N/A',
//       'Assistant Community Manager Name': item.property?.acm?.name || 'N/A',
//       'Assistant Community Manager Email': item.property?.acm?.email || 'N/A',
//       'Assistant Community Manager Phone': item.property?.acm?.mobile || 'N/A',
//       'Regional Manager Name': item.property?.rm?.name || 'N/A',
//       'Regional Manager Email': item.property?.rm?.email || 'N/A',
//       'Regional Manager Phone': item.property?.rm?.mobile || 'N/A',
//       'Security Manager Name': item.property?.security_manager?.name || 'N/A',
//       'Security Manager Email': item.property?.security_manager?.email || 'N/A',
//       'Security Manager Phone': item.property?.security_manager?.mobile || 'N/A',
//       'Security VP Name': item.property?.security_vp?.name || 'N/A',
//       'Security VP Email': item.property?.security_vp?.email || 'N/A',
//       'Security VP Phone': item.property?.security_vp?.mobile || 'N/A',
//       'Precinct Name': item.property?.precinct?.name || 'N/A',
//       'Precinct Email': item.property?.precinct?.email || 'N/A',
//       'Precinct Phone': item.property?.precinct?.mobile || 'N/A',
//       'Security Company Name': item.property?.security_company?.name || 'N/A',
//       'Security Company Email': item.property?.security_company?.email || 'N/A',
//       'Security Company Phone': item.property?.security_company?.mobile || 'N/A'
//     }));
//   } else {
//     headers = [
//       'ID',
//       'Property', 
//       'Email Alert', 
//       'Actual Incident', 
//       'Shift', 
//       'Added By', 
//       'Date & Time'
//     ];
    
//     data = filteredEmailAlerts.map(item => ({
//       'ID': item.id || 'N/A',
//       'Property': item.property || 'N/A',
//       'Email Alert': item.emailAlert || 'N/A',
//       'Actual Incident': item.actualIncident || 'N/A',
//       'Shift': item.shift || 'N/A',
//       'Added By': item.addedBy || 'N/A',
//       'Date & Time': item.datetime || 'N/A'
//     }));
//   }

//   const ws = XLSX.utils.json_to_sheet(data);
//   const wb = XLSX.utils.book_new();
//   XLSX.utils.book_append_sheet(wb, ws, "Report");
//   XLSX.writeFile(wb, `${activeTab}-report.xlsx`);
// };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-8 bg-gray-50 min-h-screen">
//         <div className="bg-white rounded-xl shadow-sm p-6">
//           <div className="text-red-500 p-4 rounded-md bg-red-50">
//             {error}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-0' : 'ml-0'} p-8 bg-gray-50 min-h-screen`}>
//       <div className="flex justify-between items-center mb-8">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
//           <p className="text-gray-500 mt-1">Comprehensive reports dashboard</p>
//         </div>
//         <div className="flex space-x-4">
//           <button
//             onClick={exportToExcel}
//             className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition flex items-center"
//           >
//             <FiDownload className="mr-2" />
//             Export Excel
//           </button>
//         </div>
//       </div>

//       <div className="mb-6 border-b border-gray-200">
//         <nav className="-mb-px flex space-x-8">
//           <button
//             onClick={() => {
//               setActiveTab('incidents');
//               setCurrentPage(1);
//             }}
//             className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'incidents' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//           >
//             Incident Reports
//           </button>
//           <button
//             onClick={() => {
//               setActiveTab('emailAlerts');
//               setCurrentPage(1);
//             }}
//             className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'emailAlerts' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//           >
//             Email Alert Reports
//           </button>
//         </nav>
//       </div>

//       {activeTab === 'incidents' ? (
//         <>
//           <div className="bg-white rounded-xl shadow-sm p-6 mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//             <div>
//               <label className="block text-gray-700 mb-2">Property</label>
//               <select
//                 value={propertyFilter}
//                 onChange={(e) => {
//                   setPropertyFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               >
//                 <option value="">All Properties</option>
//                 {properties.map((property, idx) => (
//                   <option key={idx} value={property.property_name || property.name}>
//                     {property.property_name || property.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Reported By</label>
//               <input
//                 type="text"
//                 placeholder="Filter by name"
//                 value={nameFilter}
//                 onChange={(e) => {
//                   setNameFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Status</label>
//               <select
//                 value={statusFilter}
//                 onChange={(e) => {
//                   setStatusFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               >
//                 <option value="">All Statuses</option>
//                 {statusOptions.map((status, index) => (
//                   <option key={index} value={status}>{status}</option>
//                 ))}
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Category</label>
//               <select
//                 value={categoryFilter}
//                 onChange={handleCategoryChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               >
//                 <option value="">All Categories</option>
//                 <option value="Violation">Violation</option>
//                 <option value="Incident">Incident</option>
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Subcategory</label>
//               <select
//                 value={subcategoryFilter}
//                 onChange={(e) => {
//                   setSubcategoryFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 disabled={!categoryFilter}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50"
//               >
//                 <option value="">All Subcategories</option>
//                 {categoryFilter && subcategoryOptions[categoryFilter]?.map((option, index) => (
//                   <option key={index} value={option}>{option}</option>
//                 ))}
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Start Date</label>
//               <input
//                 type="date"
//                 value={incidentStartDate}
//                 onChange={(e) => {
//                   setIncidentStartDate(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">End Date</label>
//               <input
//                 type="date"
//                 value={incidentEndDate}
//                 onChange={(e) => {
//                   setIncidentEndDate(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-700">Items per page:</span>
//                 <select
//                   value={itemsPerPage}
//                   onChange={handleItemsPerPageChange}
//                   className="border border-gray-300 rounded px-2 py-1 text-sm"
//                   disabled={loading}
//                 >
//                   {[5, 10, 20, 50, 100].map(size => (
//                     <option key={size} value={size}>{size}</option>
//                   ))}
//                 </select>
//               </div>
              
//               <div className="text-sm text-gray-700">
//                 Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
//                 {Math.min(currentPage * itemsPerPage, filteredIncidents.length)} of {filteredIncidents.length} incidents
//               </div>
//             </div>

//             <div className="overflow-auto">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">ID</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Property</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Reported By</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Category</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Subcategory</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Location</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Status</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap sticky right-0 bg-gray-50 z-10">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {currentItemsToShow.length > 0 ? (
//                     currentItemsToShow.map((incident) => (
//                       <tr key={incident.id} className="hover:bg-gray-50">
//                         <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                           {incident.id || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs">
//                           {incident.property?.property_name || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs">
//                           {incident.reportedBy || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {incident.date || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {incident.category || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs">
//                           {Array.isArray(incident.sub_category) ? 
//                            incident.sub_category.join(', ') : 
//                            incident.sub_category || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs">
//                           {incident.type || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
//                           <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(incident.status)}`}>
//                             {incident.status || 'Pending'}
//                           </span>
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 sticky right-0 bg-white z-10">
//                           <button
//                             onClick={() => handleViewIncident(incident)}
//                             className="text-blue-600 hover:text-blue-800 p-1 rounded"
//                             title="View details"
//                           >
//                             <FiEye size={18} />
//                           </button>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="9" className="px-6 py-4 text-center text-sm text-gray-500">
//                         No incidents found matching your filters
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>

//               {totalPages > 1 && (
//                 <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200">
//                   <div className="flex-1 flex justify-between sm:hidden">
//                     <button
//                       onClick={() => handlePageChange(currentPage - 1)}
//                       disabled={currentPage === 1}
//                       className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Previous
//                     </button>
//                     <button
//                       onClick={() => handlePageChange(currentPage + 1)}
//                       disabled={currentPage === totalPages}
//                       className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Next
//                     </button>
//                   </div>
//                   <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
//                     <div>
//                       <p className="text-sm text-gray-700">
//                         Page <span className="font-medium">{currentPage}</span> of{' '}
//                         <span className="font-medium">{totalPages}</span>
//                       </p>
//                     </div>
//                     <div>
//                       <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
//                         <button
//                           onClick={() => handlePageChange(currentPage - 1)}
//                           disabled={currentPage === 1}
//                           className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                           <span className="sr-only">Previous</span>
//                           <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
//                         </button>
//                         <button
//                           onClick={() => handlePageChange(currentPage + 1)}
//                           disabled={currentPage === totalPages}
//                           className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                           <span className="sr-only">Next</span>
//                           <FiChevronRight className="h-5 w-5" aria-hidden="true" />
//                         </button>
//                       </nav>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </>
//       ) : (
//         <>
//           <div className="bg-white rounded-xl shadow-sm p-6 mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//             <div>
//               <label className="block text-gray-700 mb-2">Property</label>
//               <select
//                 value={propertyFilter}
//                 onChange={(e) => {
//                   setPropertyFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               >
//                 <option value="">All Properties</option>
//                 {properties.map((property, idx) => (
//                   <option key={idx} value={property.property_name || property.name}>
//                     {property.property_name || property.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Shift</label>
//               <input
//                 type="text"
//                 placeholder="Filter by shift"
//                 value={shiftFilter}
//                 onChange={(e) => {
//                   setShiftFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Added By</label>
//               <input
//                 type="text"
//                 placeholder="Filter by name"
//                 value={addedByFilter}
//                 onChange={(e) => {
//                   setAddedByFilter(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">Start Date</label>
//               <input
//                 type="date"
//                 value={alertStartDate}
//                 onChange={(e) => {
//                   setAlertStartDate(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
            
//             <div>
//               <label className="block text-gray-700 mb-2">End Date</label>
//               <input
//                 type="date"
//                 value={alertEndDate}
//                 onChange={(e) => {
//                   setAlertEndDate(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               />
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-700">Items per page:</span>
//                 <select
//                   value={itemsPerPage}
//                   onChange={handleItemsPerPageChange}
//                   className="border border-gray-300 rounded px-2 py-1 text-sm"
//                   disabled={loading}
//                 >
//                   {[5, 10, 20, 50, 100].map(size => (
//                     <option key={size} value={size}>{size}</option>
//                   ))}
//                 </select>
//               </div>
              
//               <div className="text-sm text-gray-700">
//                 Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
//                 {Math.min(currentPage * itemsPerPage, filteredEmailAlerts.length)} of {filteredEmailAlerts.length} alerts
//               </div>
//             </div>

//             <div className="overflow-auto">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Alert ID</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Property</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Email Alert</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Actual Incident</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Shift</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Added By</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date & Time</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {currentItemsToShow.length > 0 ? (
//                     currentItemsToShow.map((alert) => (
//                       <tr key={alert.id} className="hover:bg-gray-50">
//                         <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                           {alert.id || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs">
//                           {alert.property || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs">
//                           {alert.emailAlert || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs">
//                           {alert.actualIncident || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {alert.shift || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs">
//                           {alert.addedBy || 'N/A'}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
//                           {formatDateTime(alert.date, alert.time)}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="7" className="px-6 py-4 text-center text-sm text-gray-500">
//                         No email alerts found matching your filters
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>

//               {totalPages > 1 && (
//                 <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200">
//                   <div className="flex-1 flex justify-between sm:hidden">
//                     <button
//                       onClick={() => handlePageChange(currentPage - 1)}
//                       disabled={currentPage === 1}
//                       className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Previous
//                     </button>
//                     <button
//                       onClick={() => handlePageChange(currentPage + 1)}
//                       disabled={currentPage === totalPages}
//                       className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Next
//                     </button>
//                   </div>
//                   <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
//                     <div>
//                       <p className="text-sm text-gray-700">
//                         Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to{' '}
//                         <span className="font-medium">
//                           {Math.min(indexOfLastItem, currentItems.length)}
//                         </span>{' '}
//                         of <span className="font-medium">{currentItems.length}</span> results
//                       </p>
//                     </div>
//                     <div>
//                       <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
//                         <button
//                           onClick={() => handlePageChange(currentPage - 1)}
//                           disabled={currentPage === 1}
//                           className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                                                 >
//                           <span className="sr-only">Previous</span>
//                           <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
//                         </button>
//                         <button
//                           onClick={() => handlePageChange(currentPage + 1)}
//                           disabled={currentPage === totalPages}
//                           className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                           <span className="sr-only">Next</span>
//                           <FiChevronRight className="h-5 w-5" aria-hidden="true" />
//                         </button>
//                       </nav>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </>
//       )}

//       {/* Modal for viewing incident details */}
//       {isModalOpen && selectedIncident && (
//         <UserDetails
//   user={selectedIncident}
//   onClose={handleCloseModal}
//   onDownloadPDF={(user) => {
//     // This will now work with the implemented PDF functionality
//     console.log('Download PDF for incident:', user.id);
//   }}
//   onDownloadExcel={() => {
//     // Handle Excel download functionality
//     console.log('Download Excel for incident:', selectedIncident.id);
//   }}
//   isGeneratingPDF={false}
//   isGeneratingExcel={false}
// />
//       )}
//     </div>
//   );
// };

// export default Reports;





import React, { useState, useEffect } from 'react';
import { FiDownload, FiChevronLeft, FiChevronRight, FiEye } from 'react-icons/fi';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import * as XLSX from 'xlsx';
import UserDetails from './UserDetails';

const Reports = ({ isSidebarOpen }) => {
  const location = useLocation();
  
  const [incidents, setIncidents] = useState([]);
  const [emailAlerts, setEmailAlerts] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(location.state?.activeTab || 'incidents');
  const [error, setError] = useState(null);
  
  const [propertyFilter, setPropertyFilter] = useState('');
  const [nameFilter, setNameFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [subcategoryFilter, setSubcategoryFilter] = useState('');
  const [incidentStartDate, setIncidentStartDate] = useState('');
  const [incidentEndDate, setIncidentEndDate] = useState('');

  const [shiftFilter, setShiftFilter] = useState(location.state?.shiftFilter || '');
  const [alertStartDate, setAlertStartDate] = useState('');
  const [alertEndDate, setAlertEndDate] = useState('');

  const [totalIncidents, setTotalIncidents] = useState(0);
  const [totalViolations, setTotalViolations] = useState(0);
  const [totalEmailAlerts, setTotalEmailAlerts] = useState(0);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // State for selected incident and modal
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Shift options for dropdown
  const shiftOptions = ['Shift 1', 'Shift 2', 'Shift 3'];

  // Function to format ID as INC00001
const formatIncidentId = (id) => {
  if (!id) return 'N/A';
  const idString = id.toString();
  const paddedId = idString.padStart(5, '0');
  return `INC${paddedId}`;
};

  const subcategoryOptions = {
    Violation: ['Smoking In Public Area', 'Noise', 'Parking', 'Pet', 'Property Damage', 'Other'],
    Incident: ['Assault', 'Theft', 'Vandalism', 'Trespassing', 'Fire', 'Medical', 'Intruder', 'Active Shooter', 'Domestic Violence', 'Other']
  };

  const statusOptions = ['Pending', 'In Progress', 'Completed', 'Escalated'];

  const api = axios.create({
    baseURL: 'https://demo2.enhancor.com/public/api',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });
  // In the Reports component
useEffect(() => {
  // Set initial filters based on navigation state
  if (location.state) {
    if (location.state.activeTab) {
      setActiveTab(location.state.activeTab);
    }
    if (location.state.categoryFilter) {
      setCategoryFilter(location.state.categoryFilter);
    }
    if (location.state.incidentStartDate) {
      setIncidentStartDate(location.state.incidentStartDate);
    }
    if (location.state.incidentEndDate) {
      setIncidentEndDate(location.state.incidentEndDate);
    }
    if (location.state.shiftFilter) {
      setShiftFilter(location.state.shiftFilter);
    }
  }
}, [location.state]);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Authorization token not found. Please log in again.');
        setLoading(false);
        return;
      }

      try {
        const propertiesRes = await api.get('/properties');
        const propertyList =
          Array.isArray(propertiesRes.data) ? propertiesRes.data :
          Array.isArray(propertiesRes.data.properties) ? propertiesRes.data.properties :
          Array.isArray(propertiesRes.data.data) ? propertiesRes.data.data : [];
        
        setProperties(propertyList);

        const incidentsRes = await api.get('/incidents');
        // Extract the data array from the response
        const incidentData = incidentsRes.data.data || incidentsRes.data;
        const incidentList = 
          Array.isArray(incidentData) ? incidentData :
          Array.isArray(incidentData.incidents) ? incidentData.incidents : [];
        
        const formattedIncidents = incidentList.map(incident => ({
  id: incident.id,
  formattedId: formatIncidentId(incident.id), // Add formatted ID
  property: incident.property || { property_name: incident.property_name || 'N/A' },
  reportedBy: incident.incident_reported_by || 'N/A',
  date: incident.incident_date ? new Date(incident.incident_date).toLocaleDateString() : 'N/A',
  category: incident.category || 'N/A',
  sub_category: Array.isArray(incident.sub_category) ? incident.sub_category : 
               [incident.sub_category || 'N/A'].filter(Boolean),
  type: incident.incident_location || 'N/A',
  status: incident.status || 'Pending',
  description: incident.description || '',
  resolution: '',
  persons_involved: incident.persons_involved || 'N/A',
  cctv_link: incident.cctv_link || 'N/A',
  cctv_time: incident.cctv_time || 'N/A',
  incident_severity: incident.incident_severity || 'N/A',
  report_date: incident.report_date || 'N/A',
  screenshots: incident.screenshots || [],
  // Additional fields for the modal
  property_name: incident.property_name || (incident.property ? incident.property.property_name : 'N/A'),
  tenants_name: incident.tenants_name || 'N/A',
  unit_no: incident.unit_no || 'N/A',
  incident_date: incident.incident_date || 'N/A',
  incident_time: incident.incident_time || 'N/A',
  incident_location: incident.incident_location || 'N/A',
  incident_reported_by: incident.incident_reported_by || 'N/A',
  // Include the full incident object for the modal
  fullIncident: incident
}));

        setIncidents(formattedIncidents);

        const incidentsCount = formattedIncidents.filter(
          incident => incident.category?.toLowerCase() === 'incident'
        ).length;
        const violationsCount = formattedIncidents.filter(
          incident => incident.category?.toLowerCase() === 'violation'
        ).length;
        
        setTotalIncidents(incidentsCount);
        setTotalViolations(violationsCount);

        const alertsRes = await api.get('/email-alerts');
        const alertData = alertsRes.data.data || alertsRes.data;
        const alertList = 
          Array.isArray(alertData) ? alertData :
          Array.isArray(alertData.alerts) ? alertData.alerts : [];
        
        const formattedAlerts = alertList.map(alert => ({
          id: alert.id,
          emailAlert: alert.email_alert || 'N/A',
          actualIncident: alert.actual_incident || 'N/A',
          property: alert.property || 'N/A',
          shift: alert.shift || 'N/A',
          date: alert.datetime ? new Date(alert.datetime).toLocaleDateString() : 'N/A',
          time: alert.datetime ? new Date(alert.datetime).toLocaleTimeString() : 'N/A',
          datetime: alert.datetime || 'N/A'
        }));

        setEmailAlerts(formattedAlerts);
        setTotalEmailAlerts(formattedAlerts.length);
        setError(null);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load data. Please try again later.');
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCategoryChange = (e) => {
    setCategoryFilter(e.target.value);
    setSubcategoryFilter('');
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (e) => {
    const newItemsPerPage = parseInt(e.target.value);
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  const filteredIncidents = incidents.filter(incident => {
  // Get the incident date from the API response (in format like "2025-09-16T18:30:00.000000Z")
  const incidentDate = new Date(incident.incident_date || incident.date);
  
  // Create start and end dates for comparison
  const start = incidentStartDate ? new Date(incidentStartDate) : new Date(0);
  const end = incidentEndDate ? new Date(incidentEndDate) : new Date('2100-01-01');
  
  // Set time to beginning/end of day for proper date range comparison
  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);
  
  const dateMatch = incidentDate >= start && incidentDate <= end;
  const propertyMatch = !propertyFilter || 
    (incident.property?.property_name?.toLowerCase().includes(propertyFilter.toLowerCase()));
  const nameMatch = !nameFilter || 
    incident.reportedBy?.toLowerCase().includes(nameFilter.toLowerCase());
  const statusMatch = !statusFilter || 
    incident.status?.toLowerCase() === statusFilter.toLowerCase();
  const categoryMatch = !categoryFilter || 
    incident.category?.toLowerCase() === categoryFilter.toLowerCase();
  const subcategoryMatch = !subcategoryFilter || 
    (Array.isArray(incident.sub_category) 
      ? incident.sub_category.some(sc => sc.toLowerCase().includes(subcategoryFilter.toLowerCase()))
      : incident.sub_category?.toLowerCase().includes(subcategoryFilter.toLowerCase()));
  
  return dateMatch && propertyMatch && nameMatch && statusMatch && categoryMatch && subcategoryMatch;
});

  const filteredEmailAlerts = emailAlerts.filter(alert => {
  // Get the alert date from the API response
  const alertDate = new Date(alert.datetime);
  
  // Create start and end dates for comparison
  const start = alertStartDate ? new Date(alertStartDate) : new Date(0);
  const end = alertEndDate ? new Date(alertEndDate) : new Date('2100-01-01');
  
  // Set time to beginning/end of day for proper date range comparison
  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);
  
  const dateMatch = alertDate >= start && alertDate <= end;
  const shiftMatch = !shiftFilter || 
    alert.shift?.toLowerCase().includes(shiftFilter.toLowerCase());
  const propertyMatch = !propertyFilter || 
    alert.property?.toLowerCase().includes(propertyFilter.toLowerCase());
  
  return dateMatch && shiftMatch && propertyMatch;
});

  // Pagination logic
  const currentItems = activeTab === 'incidents' ? filteredIncidents : filteredEmailAlerts;
  const totalPages = Math.ceil(currentItems.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItemsToShow = currentItems.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const formatDateTime = (date, time) => {
    if (!date) return 'N/A';
    return time ? `${date} ${time}` : date;
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'escalated':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Function to open modal with incident details
  // In the Reports component
const handleViewIncident = (incident) => {
  // Add formatted ID to the incident object before passing to modal
  const incidentWithFormattedId = {
    ...incident.fullIncident || incident,
    formattedId: incident.formattedId || formatIncidentId(incident.id)
  };
  setSelectedIncident(incidentWithFormattedId);
  setIsModalOpen(true);
};

  // Function to close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedIncident(null);
  };

 const exportToExcel = () => {
  let headers, data;
  
  if (activeTab === 'incidents') {
    headers = [
      'ID',
      'Property', 
      'Reported By', 
      'Date', 
      'Category', 
      'Subcategory', 
      'Incident Location', 
      'Status',
      'Description',
      'Persons Involved',
      'CCTV Link',
      'CCTV Time',
      'Severity',
      'Report Date',
      'Tenants Name',
      'Unit No',
      'Incident Date',
      'Incident Time',
      'Incident Location Details',
      'Incident Reported By',
      'Resolution',
      'Screenshots',
      'Community Manager Name',
      'Community Manager Email',
      'Community Manager Phone',
      'Assistant Community Manager Name',
      'Assistant Community Manager Email',
      'Assistant Community Manager Phone',
      'Regional Manager Name',
      'Regional Manager Email',
      'Regional Manager Phone',
      'Security Manager Name',
      'Security Manager Email',
      'Security Manager Phone',
      'Security VP Name',
      'Security VP Email',
      'Security VP Phone',
      'Precinct Name',
      'Precinct Email',
      'Precinct Phone',
      'Security Company Name',
      'Security Company Email',
      'Security Company Phone'
    ];
    
    data = filteredIncidents.map(item => ({
      'ID': item.id || 'N/A',
      'Property': item.property?.property_name || item.property_name || 'N/A',
      'Reported By': item.reportedBy || item.incident_reported_by || 'N/A',
      'Date': item.date || 'N/A',
      'Category': item.category || 'N/A',
      'Subcategory': Array.isArray(item.sub_category) ? item.sub_category.join(', ') : item.sub_category || 'N/A',
      'Incident Location': item.type || item.incident_location || 'N/A',
      'Status': item.status || 'N/A',
      'Description': item.description || 'N/A',
      'Persons Involved': item.persons_involved || 'N/A',
      'CCTV Link': Array.isArray(item.cctv_link) ? item.cctv_link.join(', ') : item.cctv_link || 'N/A',
      'CCTV Time': item.cctv_time || 'N/A',
      'Severity': item.incident_severity || 'N/A',
      'Report Date': item.report_date || 'N/A',
      'Tenants Name': item.tenants_name || 'N/A',
      'Unit No': item.unit_no || 'N/A',
      'Incident Date': item.incident_date || 'N/A',
      'Incident Time': item.incident_time || 'N/A',
      'Incident Location Details': item.incident_location || 'N/A',
      'Incident Reported By': item.incident_reported_by || 'N/A',
      'Resolution': item.resolution || 'N/A',
      'Screenshots': Array.isArray(item.screenshots) ? item.screenshots.join(', ') : item.screenshots || 'N/A',
      // Fixed property details access - using optional chaining
      'Community Manager Name': item.property?.cm?.name || 'N/A',
      'Community Manager Email': item.property?.cm?.email || 'N/A',
      'Community Manager Phone': item.property?.cm?.mobile || 'N/A',
      'Assistant Community Manager Name': item.property?.acm?.name || 'N/A',
      'Assistant Community Manager Email': item.property?.acm?.email || 'N/A',
      'Assistant Community Manager Phone': item.property?.acm?.mobile || 'N/A',
      'Regional Manager Name': item.property?.rm?.name || 'N/A',
      'Regional Manager Email': item.property?.rm?.email || 'N/A',
      'Regional Manager Phone': item.property?.rm?.mobile || 'N/A',
      'Security Manager Name': item.property?.security_manager?.name || 'N/A',
      'Security Manager Email': item.property?.security_manager?.email || 'N/A',
      'Security Manager Phone': item.property?.security_manager?.mobile || 'N/A',
      'Security VP Name': item.property?.security_vp?.name || 'N/A',
      'Security VP Email': item.property?.security_vp?.email || 'N/A',
      'Security VP Phone': item.property?.security_vp?.mobile || 'N/A',
      'Precinct Name': item.property?.precinct?.name || 'N/A',
      'Precinct Email': item.property?.precinct?.email || 'N/A',
      'Precinct Phone': item.property?.precinct?.mobile || 'N/A',
      'Security Company Name': item.property?.security_company?.name || 'N/A',
      'Security Company Email': item.property?.security_company?.email || 'N/A',
      'Security Company Phone': item.property?.security_company?.mobile || 'N/A'
    }));
  } else {
    headers = [
      'ID',
      'Property', 
      'Email Alert', 
      'Actual Incident', 
      'Shift', 
      'Date & Time'
    ];
    
    data = filteredEmailAlerts.map(item => ({
      'ID': item.id || 'N/A',
      'Property': item.property || 'N/A',
      'Email Alert': item.emailAlert || 'N/A',
      'Actual Incident': item.actualIncident || 'N/A',
      'Shift': item.shift || 'N/A',
      'Date & Time': item.datetime || 'N/A'
    }));
  }

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Report");
  XLSX.writeFile(wb, `${activeTab}-report.xlsx`);
};

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="text-red-500 p-4 rounded-md bg-red-50" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-0' : 'ml-0'} p-8 bg-gray-50 min-h-screen`} style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'inherit' }}>Reports</h1>
          <p className="text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Comprehensive reports dashboard</p>
        </div>
        <div className="flex space-x-4">
          <button
            onClick={exportToExcel}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition flex items-center"
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
          >
            <FiDownload className="mr-2" />
            Export Excel
          </button>
        </div>
      </div>

      <div className="mb-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => {
              setActiveTab('incidents');
              setCurrentPage(1);
            }}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'incidents' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
          >
            Incident Reports
          </button>
          <button
            onClick={() => {
              setActiveTab('emailAlerts');
              setCurrentPage(1);
            }}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'emailAlerts' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
          >
            Email Alert Reports
          </button>
        </nav>
      </div>

      {activeTab === 'incidents' ? (
        <>
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property</label>
              <select
                value={propertyFilter}
                onChange={(e) => {
                  setPropertyFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                <option value="">All Properties</option>
                {properties.map((property, idx) => (
                  <option key={idx} value={property.property_name || property.name}>
                    {property.property_name || property.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Reported By</label>
              <input
                type="text"
                placeholder="Filter by name"
                value={nameFilter}
                onChange={(e) => {
                  setNameFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status</label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                <option value="">All Statuses</option>
                {statusOptions.map((status, index) => (
                  <option key={index} value={status}>{status}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Category</label>
              <select
                value={categoryFilter}
                onChange={handleCategoryChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                <option value="">All Categories</option>
                <option value="Violation">Violation</option>
                <option value="Incident">Incident</option>
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Subcategory</label>
              <select
                value={subcategoryFilter}
                onChange={(e) => {
                  setSubcategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
                disabled={!categoryFilter}
                className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                <option value="">All Subcategories</option>
                {categoryFilter && subcategoryOptions[categoryFilter]?.map((option, index) => (
                  <option key={index} value={option}>{option}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Start Date</label>
              <input
                type="date"
                value={incidentStartDate}
                onChange={(e) => {
                  setIncidentStartDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>End Date</label>
              <input
                type="date"
                value={incidentEndDate}
                onChange={(e) => {
                  setIncidentEndDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Items per page:</span>
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  disabled={loading}
                >
                  {[5, 10, 20, 50, 100].map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
              
              <div className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                {Math.min(currentPage * itemsPerPage, filteredIncidents.length)} of {filteredIncidents.length} incidents
              </div>
            </div>

            <div className="overflow-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
  <tr>
    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Incident ID</th>
    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property</th>
    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Reported By</th>
    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Date</th>
    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Category</th>
    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Subcategory</th>
    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Location</th>
    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Status</th>
    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap sticky right-0 bg-gray-50 z-10" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Actions</th>
  </tr>
</thead>
<tbody className="bg-white divide-y divide-gray-200">
  {currentItemsToShow.length > 0 ? (
    currentItemsToShow.map((incident) => (
      <tr key={incident.id} className="hover:bg-gray-50">
        <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
          {incident.formattedId || formatIncidentId(incident.id)}
        </td>
        {/* Rest of the table cells remain the same */}
        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
          {incident.property?.property_name || 'N/A'}
        </td>
        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
          {incident.reportedBy || 'N/A'}
        </td>
        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
          {incident.date || 'N/A'}
        </td>
        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
          {incident.category || 'N/A'}
        </td>
        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
          {Array.isArray(incident.sub_category) ? 
           incident.sub_category.join(', ') : 
           incident.sub_category || 'N/A'}
        </td>
        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
          {incident.type || 'N/A'}
        </td>
        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
          <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(incident.status)}`} style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
            {incident.status || 'Pending'}
          </span>
        </td>
        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 sticky right-0 bg-white z-10">
          <button
            onClick={() => handleViewIncident(incident)}
            className="text-blue-600 hover:text-blue-800 p-1 rounded"
            title="View details"
          >
            <FiEye size={18} />
          </button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="9" className="px-6 py-4 text-center text-sm text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
        No incidents found matching your filters
      </td>
    </tr>
  )}
</tbody>
              </table>

              {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200">
                  <div className="flex-1 flex justify-between sm:hidden">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                    >
                      Next
                    </button>
                  </div>
                  <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                        Page <span className="font-medium">{currentPage}</span> of{' '}
                        <span className="font-medium">{totalPages}</span>
                      </p>
                    </div>
                    <div>
                      <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                        >
                          <span className="sr-only">Previous</span>
                          <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                        >
                          <span className="sr-only">Next</span>
                          <FiChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </nav>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property</label>
              <select
                value={propertyFilter}
                onChange={(e) => {
                  setPropertyFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                <option value="">All Properties</option>
                {properties.map((property, idx) => (
                  <option key={idx} value={property.property_name || property.name}>
                    {property.property_name || property.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Shift</label>
              <select
                value={shiftFilter}
                onChange={(e) => {
                  setShiftFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                <option value="">All Shifts</option>
                {shiftOptions.map((shift, index) => (
                  <option key={index} value={shift}>{shift}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Start Date</label>
              <input
                type="date"
                value={alertStartDate}
                onChange={(e) => {
                  setAlertStartDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>End Date</label>
              <input
                type="date"
                value={alertEndDate}
                onChange={(e) => {
                  setAlertEndDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Items per page:</span>
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                  disabled={loading}
                >
                  {[5, 10, 20, 50, 100].map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
              
              <div className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                {Math.min(currentPage * itemsPerPage, filteredEmailAlerts.length)} of {filteredEmailAlerts.length} alerts
              </div>
            </div>

            <div className="overflow-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Alert ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Property</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Email Alert</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Actual Incident</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Shift</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Date & Time</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentItemsToShow.length > 0 ? (
                    currentItemsToShow.map((alert) => (
                      <tr key={alert.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.id || 'N/A'}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.property || 'N/A'}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.emailAlert || 'N/A'}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-xs" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.actualIncident || 'N/A'}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {alert.shift || 'N/A'}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {formatDateTime(alert.date, alert.time)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                        No email alerts found matching your filters
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200">
                  <div className="flex-1 flex justify-between sm:hidden">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                    >
                      Next
                    </button>
                  </div>
                  <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-700" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                        Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to{' '}
                        <span className="font-medium">
                          {Math.min(indexOfLastItem, currentItems.length)}
                        </span>{' '}
                        of <span className="font-medium">{currentItems.length}</span> results
                      </p>
                    </div>
                    <div>
                      <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                        >
                          <span className="sr-only">Previous</span>
                          <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                        >
                          <span className="sr-only">Next</span>
                          <FiChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </nav>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Modal for viewing incident details */}
      {isModalOpen && selectedIncident && (
        <UserDetails
          user={selectedIncident}
          onClose={handleCloseModal}
          onDownloadPDF={(user) => {
            // This will use the formatted ID from the UserDetails component
            console.log('Download PDF for incident:', user.id);
          }}
          onDownloadExcel={() => {
            // Handle Excel download functionality
            console.log('Download Excel for incident:', selectedIncident.id);
          }}
          isGeneratingPDF={false}
          isGeneratingExcel={false}
        />
      )}
    </div>
  );
};

export default Reports;