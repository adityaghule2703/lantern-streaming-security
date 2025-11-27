// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { FiSearch, FiChevronDown, FiChevronUp } from 'react-icons/fi';
// import UserDetails from './UserDetails';

// const FrequentTenants = ({ isSidebarOpen }) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [users, setUsers] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [isDetailsOpen, setIsDetailsOpen] = useState(false);
//   const [expandedTenants, setExpandedTenants] = useState({});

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
//         // Extract the incidents array from the response data
//         const incidents = response.data.data || [];
        
//         // Filter out incidents without tenant names
//         const incidentsWithTenants = incidents.filter(incident => 
//           incident.tenants_name && incident.tenants_name.trim() !== ''
//         );
//         setUsers(incidentsWithTenants);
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

//   // Group users by tenant name
//   const groupByTenant = () => {
//     const tenantGroups = {};
    
//     users.forEach(user => {
//       const tenantName = user.tenants_name;
//       if (!tenantGroups[tenantName]) {
//         tenantGroups[tenantName] = [];
//       }
//       tenantGroups[tenantName].push(user);
//     });

//     return tenantGroups;
//   };

//   // Filter tenants who appear more than twice
//   const getFrequentTenants = () => {
//     const tenantGroups = groupByTenant();
//     const frequentTenants = {};
    
//     Object.keys(tenantGroups).forEach(tenant => {
//       if (tenantGroups[tenant].length > 2) {
//         frequentTenants[tenant] = tenantGroups[tenant];
//       }
//     });

//     return frequentTenants;
//   };

//   // Toggle expanded state for a tenant
//   const toggleTenantExpansion = (tenantName) => {
//     setExpandedTenants(prev => ({
//       ...prev,
//       [tenantName]: !prev[tenantName]
//     }));
//   };

//   // Handle view user details
//   const handleViewUser = (user) => {
//     setSelectedUser(user);
//     setIsDetailsOpen(true);
//   };

//   // Filter frequent tenants based on search term
//   const filteredTenants = () => {
//     const frequentTenants = getFrequentTenants();
//     const filtered = {};
    
//     Object.keys(frequentTenants).forEach(tenant => {
//       if (tenant.toLowerCase().includes(searchTerm.toLowerCase())) {
//         filtered[tenant] = frequentTenants[tenant];
//       }
//     });

//     return filtered;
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

//   // Sort incidents by date (newest first)
//   const sortIncidentsByDate = (incidents) => {
//     return [...incidents].sort((a, b) => {
//       return new Date(b.incident_date) - new Date(a.incident_date);
//     });
//   };

//   return (
//     <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-0' : 'ml-0'} p-8 bg-gray-50 min-h-screen`}>
//       <div className="flex justify-between items-center mb-8">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900 font-sans">Repeat Offenders</h1>
//           <p className="text-gray-500 mt-1">Offenders with multiple incidents (3 or more)</p>
//         </div>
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
//             placeholder="Search tenants..."
//             className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
        
//         {isLoading ? (
//           <div className="flex justify-center items-center py-8">
//             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Offender Name</th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Total Incidents</th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Latest Incident</th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {Object.entries(filteredTenants()).map(([tenantName, tenantIncidents]) => {
//                   const sortedIncidents = sortIncidentsByDate(tenantIncidents);
//                   const latestIncident = sortedIncidents[0];
                  
//                   return (
//                     <React.Fragment key={tenantName}>
//                       <tr className="hover:bg-gray-50">
//                         <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                           {tenantName}
//                         </td>
//                         <td className="px-4 py-4 text-sm text-gray-500">
//                           {tenantIncidents.length}
//                         </td>
//                         <td className="px-4 py-4 text-sm text-gray-500">
//                           {formatDate(latestIncident.incident_date)} - {latestIncident.category}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap">
//                           <div className="flex flex-wrap gap-1">
//                             <button
//                               onClick={() => toggleTenantExpansion(tenantName)}
//                               className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50 transition-colors flex items-center"
//                               title="View All Incidents"
//                             >
//                               {expandedTenants[tenantName] ? (
//                                 <>
//                                   <FiChevronUp className="mr-1" /> Hide Incidents
//                                 </>
//                               ) : (
//                                 <>
//                                   <FiChevronDown className="mr-1" /> View Incidents
//                                 </>
//                               )}
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
                      
//                       {/* Expanded section with date-wise incidents */}
//                       {expandedTenants[tenantName] && (
//                         <tr>
//                           <td colSpan="4" className="px-4 py-4">
//                             <div className="bg-gray-50 rounded-lg p-4">
//                               <h4 className="font-medium text-gray-700 mb-3">All Incidents for {tenantName}</h4>
//                               <div className="space-y-3">
//                                 {sortedIncidents.map((incident, index) => (
//                                   <div 
//                                     key={`${tenantName}-${index}`} 
//                                     className="bg-white p-3 rounded-md shadow-xs border border-gray-100 hover:bg-blue-50 cursor-pointer"
//                                     onClick={() => handleViewUser(incident)}
//                                   >
//                                     <div className="flex justify-between items-center">
//                                       <div>
//                                         <span className="font-medium">{formatDate(incident.incident_date)}</span>
//                                         <span className="mx-2">•</span>
//                                         <span className="text-gray-600">{incident.category}</span>
//                                       </div>
//                                       <div className="flex space-x-2">
//                                         <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                                           ${incident.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
//                                             incident.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
//                                             incident.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//                                             'bg-green-100 text-green-800'}`}>
//                                           {incident.incident_severity || 'Medium'}
//                                         </span>
//                                         <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
//                                           ${incident.status === 'Completed' ? 'bg-green-100 text-green-800' : 
//                                             incident.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
//                                             'bg-blue-100 text-blue-800'}`}>
//                                           {incident.status || 'Pending'}
//                                         </span>
//                                       </div>
//                                     </div>
//                                     <div className="mt-1 text-sm text-gray-600">
//                                       {incident.property_name} - {incident.unit_no}
//                                     </div>
//                                     <div className="mt-1 text-sm text-gray-600 line-clamp-2">
//                                       {incident.description}
//                                     </div>
//                                   </div>
//                                 ))}
//                               </div>
//                             </div>
//                           </td>
//                         </tr>
//                       )}
//                     </React.Fragment>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {!isLoading && Object.keys(filteredTenants()).length === 0 && (
//           <div className="text-center py-4 text-gray-500">
//             {users.length === 0 
//               ? "No incidents with tenant names found" 
//               : "No tenants with 3 or more incidents found"}
//           </div>
//         )}
//       </div>
      
//       {isDetailsOpen && selectedUser && (
//         <UserDetails 
//           user={selectedUser}
//           onClose={() => setIsDetailsOpen(false)}
//           onDownloadPDF={() => {}}
//           onDownloadExcel={() => {}}
//           isGeneratingPDF={false}
//           isGeneratingExcel={false}
//         />
//       )}
//     </div>
//   );
// };

// export default FrequentTenants;



import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiSearch, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import UserDetails from './UserDetails';

const FrequentTenants = ({ isSidebarOpen }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [repeatOffenders, setRepeatOffenders] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [expandedTenants, setExpandedTenants] = useState({});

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
        // Fetch repeat offenders and incidents
        const [offendersResponse, incidentsResponse] = await Promise.all([
          api.get('/incident-reports/repeat-offenders'),
          api.get('/incidents')
        ]);
        
        const offenders = offendersResponse.data.data || [];
        const allIncidents = incidentsResponse.data.data || [];
        
        setRepeatOffenders(offenders);
        setIncidents(allIncidents);
        
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        console.error('Error fetching data:', err);
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('role');
          window.location.href = '/login';
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Get repeat offender incidents for a specific unit
  const getRepeatOffenderIncidentsForUnit = (unitNo) => {
    return incidents.filter(incident => 
      incident.unit_no === unitNo && incident.repeat_offender === "Yes"
    );
  };

  // Toggle expansion for tenant unit
  const toggleTenantExpansion = (unitNo) => {
    setExpandedTenants(prev => ({
      ...prev,
      [unitNo]: !prev[unitNo]
    }));
  };

  // Handle viewing a specific incident
  const handleViewIncident = (incident) => {
    setSelectedUser(incident);
    setIsDetailsOpen(true);
  };

  // Filter repeat offenders based on search term
  const filteredOffenders = () => {
    return repeatOffenders.filter(offender => 
      offender.unit_no.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  // Sort incidents by date (most recent first)
  const sortIncidentsByDate = (incidents) => {
    return [...incidents].sort((a, b) => {
      return new Date(b.incident_date) - new Date(a.incident_date);
    });
  };

  return (
    <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-0' : 'ml-0'} p-8 bg-gray-50 min-h-screen`} style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'inherit' }}>Repeat Offenders</h1>
          <p className="text-gray-500 mt-1" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Offenders with multiple incidents (3 or more)</p>
        </div>
      </div>
      
      {error && (
        <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 whitespace-pre-line" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
          {error}
        </div>
      )}
      
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <div className="relative max-w-md mb-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search tenant units..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Tenant's Unit</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Total Incidents</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Latest Incident</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider" style={{ fontFamily: 'inherit', fontSize: '11px' }}>Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredOffenders().map((offender) => {
                  // Get ONLY repeat offender incidents for this specific unit
                  const repeatOffenderIncidents = getRepeatOffenderIncidentsForUnit(offender.unit_no);
                  const sortedIncidents = sortIncidentsByDate(repeatOffenderIncidents);
                  const latestIncident = sortedIncidents[0];
                  
                  return (
                    <React.Fragment key={offender.unit_no}>
                      <tr className="hover:bg-gray-50">
                        <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          Unit {offender.unit_no}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {offender.total_incidents}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                          {latestIncident ? (
                            <>
                              {formatDate(latestIncident.incident_date)} - {latestIncident.category}
                            </>
                          ) : (
                            formatDate(offender.latest_incident)
                          )}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap">
                          <button
                            onClick={() => toggleTenantExpansion(offender.unit_no)}
                            className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50 transition-colors flex items-center"
                            title="View All Incidents"
                            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                          >
                            {expandedTenants[offender.unit_no] ? (
                              <>
                                <FiChevronUp className="mr-1" /> Hide Incidents
                              </>
                            ) : (
                              <>
                                <FiChevronDown className="mr-1" /> View Incidents
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                      
                      {/* Expanded details section - Only shows repeat offender incidents for this unit */}
                      {expandedTenants[offender.unit_no] && (
                        <tr>
                          <td colSpan="4" className="px-4 py-4">
                            <div className="bg-gray-50 rounded-lg p-4">
                              <h4 className="font-medium text-gray-700 mb-3" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                                Repeat Offender Incidents for Unit {offender.unit_no}
                              </h4>
                              {sortedIncidents.length > 0 ? (
                                <div className="space-y-3">
                                  {sortedIncidents.map((incident, index) => (
                                    <div 
                                      key={`${offender.unit_no}-${incident.id || index}`} 
                                      className="bg-white p-3 rounded-md shadow-xs border border-gray-100 hover:bg-blue-50 cursor-pointer"
                                      onClick={() => handleViewIncident(incident)}
                                    >
                                      <div className="flex justify-between items-center">
                                        <div>
                                          <span className="font-medium" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{formatDate(incident.incident_date)}</span>
                                          <span className="mx-2">•</span>
                                          <span className="text-gray-600" style={{ fontFamily: 'inherit', fontSize: '11px' }}>{incident.category}</span>
                                        </div>
                                        <div className="flex space-x-2">
                                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                            ${incident.incident_severity === 'Critical' ? 'bg-red-100 text-red-800' : 
                                              incident.incident_severity === 'High' ? 'bg-orange-100 text-orange-800' :
                                              incident.incident_severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                              'bg-green-100 text-green-800'}`}
                                            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
                                            {incident.incident_severity || 'Medium'}
                                          </span>
                                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                            ${incident.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                                              incident.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                                              'bg-blue-100 text-blue-800'}`}
                                            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
                                            {incident.status || 'Pending'}
                                          </span>
                                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800"
                                            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
                                            Repeat Offender
                                          </span>
                                        </div>
                                      </div>
                                      <div className="mt-1 text-sm text-gray-600" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                                        {incident.property_name} - {incident.unit_no}
                                      </div>
                                      {incident.tenants_name && (
                                        <div className="mt-1 text-sm text-gray-600" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                                          Tenant: {incident.tenants_name}
                                        </div>
                                      )}
                                      <div className="mt-1 text-sm text-gray-600 line-clamp-2" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                                        {incident.description}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="text-center py-4 text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
                                  No repeat offender incidents found for this unit
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {!isLoading && filteredOffenders().length === 0 && (
          <div className="text-center py-4 text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
            {repeatOffenders.length === 0 
              ? "No repeat offenders found" 
              : "No tenant units matching your search"}
          </div>
        )}
      </div>
      
      {isDetailsOpen && selectedUser && (
        <UserDetails 
          user={selectedUser}
          onClose={() => setIsDetailsOpen(false)}
          onDownloadPDF={() => {}}
          onDownloadExcel={() => {}}
          isGeneratingPDF={false}
          isGeneratingExcel={false}
        />
      )}
    </div>
  );
};

export default FrequentTenants;