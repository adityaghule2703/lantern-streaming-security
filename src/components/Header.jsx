// import { useState, useEffect } from 'react';
// import { FiBell, FiMenu, FiX } from 'react-icons/fi';
// import { motion } from 'framer-motion';
// import axios from 'axios';

// const Header = ({ toggleSidebar, isSidebarOpen }) => {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [isNotificationOpen, setIsNotificationOpen] = useState(false);
//   const [user, setUser] = useState({
//     name: '',
//     role: '',
//     email: 'demouser@securityhub.com',
//     avatar: '/dashboard/src/assets/avatar.png',
//   });
//   const [estTime, setEstTime] = useState('--:--:-- EST');
//   const [notifications, setNotifications] = useState([]);
//   const [unreadCount, setUnreadCount] = useState(0);

//   const api = axios.create({
//     baseURL: 'https://demo2.enhancor.com/public/api',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${localStorage.getItem('token')}`
//     }
//   });

  
//   const isDST = (date = new Date()) => {
//     const year = date.getFullYear();
    
//     const march = new Date(year, 2, 8);
//     while (march.getDay() !== 0) march.setDate(march.getDate() + 1);
//     march.setDate(march.getDate() + 7);
    
   
//     const november = new Date(year, 10, 1);
//     while (november.getDay() !== 0) november.setDate(november.getDate() + 1);
    
//     return date >= march && date < november;
//   };

//   useEffect(() => {
//     setUser((prev) => ({
//       ...prev,
//       name: localStorage.getItem('name') || 'Guest',
//       role: localStorage.getItem('role') || 'User',
//     }));

//     const updateEstClock = () => {
//       const now = new Date();
      
//       const offset = isDST(now) ? -4 : -5; 
//       const estTime = new Date(now.getTime() + offset * 60 * 60 * 1000);

//       const hours = estTime.getUTCHours().toString().padStart(2, '0');
//       const minutes = estTime.getUTCMinutes().toString().padStart(2, '0');
//       const seconds = estTime.getUTCSeconds().toString().padStart(2, '0');

//       setEstTime(`${hours}:${minutes}:${seconds} EST`);
//     };

//     updateEstClock();
//     const clockInterval = setInterval(updateEstClock, 1000);

//     const fetchNotifications = async () => {
//   console.group('[Header] Fetching Notifications');
//   try {
//     console.log('Fetching data from API...');
//     const [incidentsResponse, emailAlertsResponse, propertiesResponse, usersResponse] = await Promise.all([
//       api.get('/incidents'),
//       api.get('/email-alerts'),
//       api.get('/properties'),
//       api.get('/users')
//     ]);

//     console.log('API Responses:', {
//       incidents: incidentsResponse.data,
//       emailAlerts: emailAlertsResponse.data,
//       properties: propertiesResponse.data,
//       users: usersResponse.data
//     });

    
//     const incidents = incidentsResponse.data.data || [];
//     const emailAlerts = emailAlertsResponse.data.data || [];
//     const properties = Array.isArray(propertiesResponse.data) ? 
//       propertiesResponse.data : 
//       propertiesResponse.data?.data || [];
//     const users = Array.isArray(usersResponse.data) ?
//       usersResponse.data :
//       usersResponse.data?.data || [];

//     const incidentNotifications = incidents.slice(0, 5).map(item => {
//       let action = 'created';
//       if (item.created_at && item.updated_at) {
//         const created = new Date(item.created_at);
//         const updated = new Date(item.updated_at);
//         action = (updated - created) < 5 * 60 * 1000 ? 'created' : 'updated';
//       }
//       if (item.deleted_at) action = 'deleted';

//       return {
//         id: `incident-${item.id}`,
//         type: item.category?.toLowerCase() || 'incident',
//         message: `New ${item.category} at ${item.property_name}`,
//         subCategories: item.sub_category?.join(', ') || 'None',
//         severity: item.incident_severity,
//         date: new Date(item.updated_at || item.created_at),
//         action,
//         read: false
//       };
//     });

//     const emailAlertNotifications = emailAlerts.slice(0, 3).map(item => ({
//       id: `email-alert-${item.id}`,
//       type: 'email-alert',
//       message: `New Email Alert at ${item.property}`,
//       details: `Type: ${item.email_alert}`,
//       date: new Date(item.created_at || item.updated_at),
//       read: false
//     }));

//     const now = new Date();
    
//     const propertyNotifications = properties
//       .sort((a, b) => new Date(b.created_at || b.updated_at) - new Date(a.created_at || a.updated_at))
//       .slice(0, 3)
//       .map(property => {
//         const propDate = new Date(property.created_at || property.updated_at);
//         return {
//           id: `property-${property.id}`,
//           type: 'property',
//           message: `New Property: ${property.property_name}`,
//           date: propDate,
//           read: false,
//           hoursOld: Math.round((now - propDate) / (60 * 60 * 1000))
//         };
//       })
//       .filter(notification => notification.hoursOld < 24);

//     const userNotifications = users
//       .sort((a, b) => new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at))
//       .slice(0, 5)
//       .map(user => {
//         const userDate = new Date(user.updated_at || user.created_at);
//         const isDeleted = !!user.deleted_at;
//         const isUpdated = user.updated_at && 
//           new Date(user.updated_at).getTime() !== new Date(user.created_at).getTime();

//         let message = `New User: ${user.name}`;
//         if (isDeleted) message = `User Deleted: ${user.name}`;
//         else if (isUpdated) message = `User Updated: ${user.name}`;

//         return {
//           id: `user-${user.id}-${user.updated_at || user.created_at}`,
//           type: 'user',
//           message,
//           details: `Role: ${user.role}`,
//           date: isDeleted ? new Date(user.deleted_at) : userDate,
//           read: false,
//           hoursOld: Math.round((now - userDate) / (60 * 60 * 1000)),
//           action: isDeleted ? 'deleted' : isUpdated ? 'updated' : 'created'
//         };
//       })
//       .filter(notification => notification.hoursOld < 24);

//     const newNotifications = [
//       ...incidentNotifications,
//       ...emailAlertNotifications,
//       ...propertyNotifications,
//       ...userNotifications
//     ].sort((a, b) => b.date - a.date);

//     console.log('Final notifications:', newNotifications);
//     setNotifications(newNotifications);
//     setUnreadCount(newNotifications.filter(n => !n.read).length);

//   } catch (error) {
//     console.error('Notification fetch error:', error);
//   } finally {
//     console.groupEnd();
//   }
// };

//     fetchNotifications();
//     const notificationInterval = setInterval(fetchNotifications, 30000);

//     return () => {
//       clearInterval(clockInterval);
//       clearInterval(notificationInterval);
//     };
//   }, []);

//   const handleSignOut = async () => {
//     try {
//       await api.post('/management/logout');
//       localStorage.clear();
//       window.location.href = '/';
//     } catch (error) {
//       console.error('Logout failed:', error);
//     }
//   };

//   const toggleNotifications = () => {
//     if (isNotificationOpen) {
//       setNotifications(prev => prev.map(n => ({ ...n, read: true })));
//       setUnreadCount(0);
//     }
//     setIsNotificationOpen(!isNotificationOpen);
//   };

//   const formatNotificationTime = (date) => {
//     if (!date) return 'Just now';
//     const diff = Math.floor((new Date() - date) / 1000);
//     if (diff < 60) return 'Just now';
//     if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
//     if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
//     return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
//   };

//   return (
//     <header className="bg-white shadow-sm px-4 md:px-6 flex items-center justify-between sticky top-0 z-10 h-18">
//       <div className="flex items-center min-w-fit mr-4">
//         <button onClick={toggleSidebar} className="text-gray-600 hover:text-gray-900 mr-4 focus:outline-none">
//           {isSidebarOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
//         </button>
//         <div className="relative h-15 w-42 overflow-hidden"> 
//           <img
//             src="/dashboard/src/assets/logo.png"
//             alt="Logo"
//             className="absolute h-full w-full object-contain scale-125" 
//             style={{ transform: 'scale(2)' }} 
//           />
//         </div>
//       </div>

//       <div className="flex items-center space-x-5 ml-6">
//         <div className="hidden md:flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-md">
//           <div className="text-md font-mono font-medium" style={{ color: '#1447E6' }}>
//             {estTime}
//           </div>
//         </div>

//         <div className="relative">
//           <button 
//             className="text-gray-600 hover:text-gray-900 relative"
//             onClick={toggleNotifications}
//           >
//             <FiBell className="h-5 w-5" />
//             {unreadCount > 0 && (
//               <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
//             )}
//           </button>

//           {isNotificationOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-xl py-1 z-50 border border-gray-100"
//             >
//               <div className="px-4 py-3 border-b flex justify-between items-center">
//                 <div>
//                   <div className="font-medium text-gray-900">Notifications</div>
//                   <div className="text-xs text-gray-500">
//                     {notifications.length > 0 ? `${unreadCount} unread` : 'No new notifications'}
//                   </div>
//                 </div>
//                 <button 
//                   onClick={toggleNotifications}
//                   className="text-gray-400 hover:text-gray-500"
//                 >
//                   <FiX className="h-4 w-4" />
//                 </button>
//               </div>
              
//               {notifications.length > 0 ? (
//                 <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
//                   {notifications.map((notification) => (
//                     <div 
//                       key={notification.id} 
//                       className={`px-4 py-3 hover:bg-gray-50 cursor-pointer ${!notification.read ? 'bg-blue-50' : ''}`}
//                     >
//                       <div className="flex items-start">
//                         <div className={`flex-shrink-0 h-2 w-2 mt-1 rounded-full ${
//                           notification.type === 'incident' ? 
//                             notification.severity === 'Critical' ? 'bg-red-500' :
//                             notification.severity === 'High' ? 'bg-orange-500' :
//                             'bg-blue-500' : 
//                           notification.type === 'property' ? 'bg-green-500' :
//                           notification.type === 'user' ? 
//                             notification.action === 'deleted' ? 'bg-gray-500' :
//                             'bg-purple-500' :
//                           'bg-blue-500'
//                         }`}></div>
//                         <div className="ml-3 flex-1">
//                           <p className="text-sm text-gray-800">{notification.message}</p>
//                           {notification.details && (
//                             <p className="text-xs text-gray-500 mt-1">{notification.details}</p>
//                           )}
//                           {notification.subCategories && (
//                             <p className="text-xs text-gray-500 mt-1">
//                               {notification.subCategories} • {notification.severity}
//                             </p>
//                           )}
//                           {notification.action === 'deleted' && notification.type === 'user' && (
//                             <p className="text-xs text-gray-500 mt-1">User account removed</p>
//                           )}
//                           {notification.action === 'updated' && notification.type === 'user' && (
//                             <p className="text-xs text-gray-500 mt-1">User details modified</p>
//                           )}
//                           <p className="text-xs text-gray-400 mt-1">
//                             {formatNotificationTime(notification.date)}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <div className="px-4 py-3 text-sm text-gray-500">
//                   No new notifications
//                 </div>
//               )}
              
//               <div className="border-t">
//                 <a 
//                   href="/incidents" 
//                   className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-center font-medium"
//                 >
//                   View All
//                 </a>
//               </div>
//             </motion.div>
//           )}
//         </div>

//         <div className="relative">
//           <button 
//             onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
//             className="flex items-center focus:outline-none"
//           >
//             <img 
//               src={user.avatar} 
//               alt="User" 
//               className="h-8 w-8 rounded-full object-cover border-2 border-blue-500" 
//             />
//             <div className="ml-2 text-left hidden md:block">
//               <div className="text-sm font-medium text-gray-900">{user.name}</div>
//               <div className="text-xs text-gray-500 capitalize">{user.role}</div>
//             </div>
//           </button>

//           {isDropdownOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-xl py-1 z-50 border border-gray-100"
//             >
//               <div className="px-4 py-3 border-b">
//                 <div className="font-medium text-gray-900">{user.name}</div>
//                 <div className="text-xs text-gray-500 capitalize">{user.role}</div>
//               </div>
//               <div className="border-t">
//                 <button
//                   onClick={handleSignOut}
//                   className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
//                 >
//                   Sign Out
//                 </button>
//               </div>
//             </motion.div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


import { useState, useEffect } from 'react';
import { FiBell, FiMenu, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';
import axios from 'axios';

const Header = ({ toggleSidebar, isSidebarOpen }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [user, setUser] = useState({
    name: '',
    role: '',
    email: 'demouser@securityhub.com',
    avatar: '/dashboard/src/assets/avatar.png',
  });
  const [estTime, setEstTime] = useState('--:--:-- EST');
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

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
    
    const march = new Date(year, 2, 8);
    while (march.getDay() !== 0) march.setDate(march.getDate() + 1);
    march.setDate(march.getDate() + 7);
    
   
    const november = new Date(year, 10, 1);
    while (november.getDay() !== 0) november.setDate(november.getDate() + 1);
    
    return date >= march && date < november;
  };

  useEffect(() => {
    const userName = localStorage.getItem('name') || 'Guest';
    const userRole = localStorage.getItem('role') || 'User';
    
    setUser((prev) => ({
      ...prev,
      name: userName,
      role: userRole,
    }));

    const updateEstClock = () => {
      const now = new Date();
      
      const offset = isDST(now) ? -4 : -5; 
      const estTime = new Date(now.getTime() + offset * 60 * 60 * 1000);

      const hours = estTime.getUTCHours().toString().padStart(2, '0');
      const minutes = estTime.getUTCMinutes().toString().padStart(2, '0');
      const seconds = estTime.getUTCSeconds().toString().padStart(2, '0');

      setEstTime(`${hours}:${minutes}:${seconds} EST`);
    };

    updateEstClock();
    const clockInterval = setInterval(updateEstClock, 1000);

    const fetchNotifications = async () => {
  console.group('[Header] Fetching Notifications');
  try {
    console.log('Fetching data from API...');
    const [incidentsResponse, emailAlertsResponse, propertiesResponse, usersResponse] = await Promise.all([
      api.get('/incidents'),
      api.get('/email-alerts'),
      api.get('/properties'),
      api.get('/users')
    ]);

    console.log('API Responses:', {
      incidents: incidentsResponse.data,
      emailAlerts: emailAlertsResponse.data,
      properties: propertiesResponse.data,
      users: usersResponse.data
    });

    
    const incidents = incidentsResponse.data.data || [];
    const emailAlerts = emailAlertsResponse.data.data || [];
    const properties = Array.isArray(propertiesResponse.data) ? 
      propertiesResponse.data : 
      propertiesResponse.data?.data || [];
    const users = Array.isArray(usersResponse.data) ?
      usersResponse.data :
      usersResponse.data?.data || [];

    const incidentNotifications = incidents.slice(0, 5).map(item => {
      let action = 'created';
      if (item.created_at && item.updated_at) {
        const created = new Date(item.created_at);
        const updated = new Date(item.updated_at);
        action = (updated - created) < 5 * 60 * 1000 ? 'created' : 'updated';
      }
      if (item.deleted_at) action = 'deleted';

      return {
        id: `incident-${item.id}`,
        type: item.category?.toLowerCase() || 'incident',
        message: `New ${item.category} at ${item.property_name}`,
        subCategories: item.sub_category?.join(', ') || 'None',
        severity: item.incident_severity,
        date: new Date(item.updated_at || item.created_at),
        action,
        read: false
      };
    });

    const emailAlertNotifications = emailAlerts.slice(0, 3).map(item => ({
      id: `email-alert-${item.id}`,
      type: 'email-alert',
      message: `New Email Alert at ${item.property}`,
      details: `Type: ${item.email_alert}`,
      date: new Date(item.created_at || item.updated_at),
      read: false
    }));

    const now = new Date();
    
    const propertyNotifications = properties
      .sort((a, b) => new Date(b.created_at || b.updated_at) - new Date(a.created_at || a.updated_at))
      .slice(0, 3)
      .map(property => {
        const propDate = new Date(property.created_at || property.updated_at);
        return {
          id: `property-${property.id}`,
          type: 'property',
          message: `New Property: ${property.property_name}`,
          date: propDate,
          read: false,
          hoursOld: Math.round((now - propDate) / (60 * 60 * 1000))
        };
      })
      .filter(notification => notification.hoursOld < 24);

    const userNotifications = users
      .sort((a, b) => new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at))
      .slice(0, 5)
      .map(user => {
        const userDate = new Date(user.updated_at || user.created_at);
        const isDeleted = !!user.deleted_at;
        const isUpdated = user.updated_at && 
          new Date(user.updated_at).getTime() !== new Date(user.created_at).getTime();

        let message = `New User: ${user.name}`;
        if (isDeleted) message = `User Deleted: ${user.name}`;
        else if (isUpdated) message = `User Updated: ${user.name}`;

        return {
          id: `user-${user.id}-${user.updated_at || user.created_at}`,
          type: 'user',
          message,
          details: `Role: ${formatRoleForDisplay(user.role)}`,
          date: isDeleted ? new Date(user.deleted_at) : userDate,
          read: false,
          hoursOld: Math.round((now - userDate) / (60 * 60 * 1000)),
          action: isDeleted ? 'deleted' : isUpdated ? 'updated' : 'created'
        };
      })
      .filter(notification => notification.hoursOld < 24);

    const newNotifications = [
      ...incidentNotifications,
      ...emailAlertNotifications,
      ...propertyNotifications,
      ...userNotifications
    ].sort((a, b) => b.date - a.date);

    console.log('Final notifications:', newNotifications);
    setNotifications(newNotifications);
    setUnreadCount(newNotifications.filter(n => !n.read).length);

  } catch (error) {
    console.error('Notification fetch error:', error);
  } finally {
    console.groupEnd();
  }
};

    fetchNotifications();
    const notificationInterval = setInterval(fetchNotifications, 30000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(notificationInterval);
    };
  }, []);

  const handleSignOut = async () => {
    try {
      await api.post('/management/logout');
      localStorage.clear();
      window.location.href = '/';
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const toggleNotifications = () => {
    if (isNotificationOpen) {
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      setUnreadCount(0);
    }
    setIsNotificationOpen(!isNotificationOpen);
  };

  const formatNotificationTime = (date) => {
    if (!date) return 'Just now';
    const diff = Math.floor((new Date() - date) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <header className="bg-white shadow-sm px-4 md:px-6 flex items-center justify-between sticky top-0 z-10 h-18">
      <div className="flex items-center min-w-fit mr-4">
        <button onClick={toggleSidebar} className="text-gray-600 hover:text-gray-900 mr-4 focus:outline-none">
          {isSidebarOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
        </button>
        <div className="relative h-15 w-42 overflow-hidden"> 
          <img
            src="/dashboard/src/assets/logo.png"
            alt="Logo"
            className="absolute h-full w-full object-contain scale-125" 
            style={{ transform: 'scale(2)' }} 
          />
        </div>
      </div>

      <div className="flex items-center space-x-5 ml-6">
        <div className="hidden md:flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-md">
          <div className="text-md font-mono font-medium" style={{ color: '#1447E6' }}>
            {estTime}
          </div>
        </div>

        <div className="relative">
          <button 
            className="text-gray-600 hover:text-gray-900 relative"
            onClick={toggleNotifications}
          >
            <FiBell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
            )}
          </button>

          {isNotificationOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-xl py-1 z-50 border border-gray-100"
            >
              <div className="px-4 py-3 border-b flex justify-between items-center">
                <div>
                  <div className="font-medium text-gray-900">Notifications</div>
                  <div className="text-xs text-gray-500">
                    {notifications.length > 0 ? `${unreadCount} unread` : 'No new notifications'}
                  </div>
                </div>
                <button 
                  onClick={toggleNotifications}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>
              
              {notifications.length > 0 ? (
                <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div 
                      key={notification.id} 
                      className={`px-4 py-3 hover:bg-gray-50 cursor-pointer ${!notification.read ? 'bg-blue-50' : ''}`}
                    >
                      <div className="flex items-start">
                        <div className={`flex-shrink-0 h-2 w-2 mt-1 rounded-full ${
                          notification.type === 'incident' ? 
                            notification.severity === 'Critical' ? 'bg-red-500' :
                            notification.severity === 'High' ? 'bg-orange-500' :
                            'bg-blue-500' : 
                          notification.type === 'property' ? 'bg-green-500' :
                          notification.type === 'user' ? 
                            notification.action === 'deleted' ? 'bg-gray-500' :
                            'bg-purple-500' :
                          'bg-blue-500'
                        }`}></div>
                        <div className="ml-3 flex-1">
                          <p className="text-sm text-gray-800">{notification.message}</p>
                          {notification.details && (
                            <p className="text-xs text-gray-500 mt-1">{notification.details}</p>
                          )}
                          {notification.subCategories && (
                            <p className="text-xs text-gray-500 mt-1">
                              {notification.subCategories} • {notification.severity}
                            </p>
                          )}
                          {notification.action === 'deleted' && notification.type === 'user' && (
                            <p className="text-xs text-gray-500 mt-1">User account removed</p>
                          )}
                          {notification.action === 'updated' && notification.type === 'user' && (
                            <p className="text-xs text-gray-500 mt-1">User details modified</p>
                          )}
                          <p className="text-xs text-gray-400 mt-1">
                            {formatNotificationTime(notification.date)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="px-4 py-3 text-sm text-gray-500">
                  No new notifications
                </div>
              )}
              
              <div className="border-t">
                <a 
                  href="/incidents" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-center font-medium"
                >
                  View All
                </a>
              </div>
            </motion.div>
          )}
        </div>

        <div className="relative">
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
            className="flex items-center focus:outline-none"
          >
            <img 
              src={user.avatar} 
              alt="User" 
              className="h-8 w-8 rounded-full object-cover border-2 border-blue-500" 
            />
            <div className="ml-2 text-left hidden md:block">
              <div className="text-sm font-medium text-gray-900">{user.name}</div>
              <div className="text-xs text-gray-500 capitalize">{formatRoleForDisplay(user.role)}</div>
            </div>
          </button>

          {isDropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-xl py-1 z-50 border border-gray-100"
            >
              <div className="px-4 py-3 border-b">
                <div className="font-medium text-gray-900">{user.name}</div>
                <div className="text-xs text-gray-500 capitalize">{formatRoleForDisplay(user.role)}</div>
              </div>
              <div className="border-t">
                <button
                  onClick={handleSignOut}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;