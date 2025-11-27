import React, { useState, useEffect } from "react";
import { BellIcon } from "@heroicons/react/24/outline";
import axios from "axios";

const Notification = () => {
  const [notificationCount, setNotificationCount] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [lastChecked, setLastChecked] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);

  const api = axios.create({
    baseURL: "https://demo2.enhancor.com/public/api",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  
  const fetchNewNotifications = async () => {
    try {
      setIsLoading(true);
      const [incidentsRes, emailAlertsRes] = await Promise.all([
        api.get("/incidents"),
        api.get("/email-alerts"),
      ]);

      const allIncidents = incidentsRes.data;
      const allEmailAlerts = emailAlertsRes.data;

      
      const newIncidents = allIncidents.filter(incident => {
        const incidentDate = new Date(incident.incident_date || incident.created_at);
        return incidentDate > lastChecked;
      });

      const newEmailAlerts = allEmailAlerts.filter(alert => {
        const alertDate = new Date(alert.datetime || alert.created_at);
        return alertDate > lastChecked;
      });

     
      const newIncidentNotifications = newIncidents.map(incident => ({
        type: incident.category === "Violation" ? "violation" : "incident",
        message: `New ${incident.category} added`,
        timestamp: new Date(incident.incident_date || incident.created_at),
        id: incident.id,
      }));

      const newAlertNotifications = newEmailAlerts.map(alert => ({
        type: "email",
        message: "New email alert received",
        timestamp: new Date(alert.datetime || alert.created_at),
        id: alert.id,
      }));

      
      const allNewNotifications = [
        ...newIncidentNotifications,
        ...newAlertNotifications,
      ].sort((a, b) => b.timestamp - a.timestamp);


      if (allNewNotifications.length > 0) {
        setNotifications(prev => [
          ...allNewNotifications,
          ...prev,
        ].slice(0, 10)); 
        setNotificationCount(prev => prev + allNewNotifications.length);
      }

      
      setLastChecked(new Date());
    } catch (err) {
      console.error("Error fetching notifications:", err);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    } finally {
      setIsLoading(false);
    }
  };

  
  useEffect(() => {
    fetchNewNotifications();
    
    const interval = setInterval(fetchNewNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    if (notificationCount > 0) {
      setNotificationCount(0);
    }
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const formatTime = (date) => {
    if (!date) return "";
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date) => {
    if (!date) return "";
    return date.toLocaleDateString();
  };

  return (
    <div className="relative">
      <button
        onClick={handleNotificationClick}
        className="p-2 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 relative"
        disabled={isLoading}
      >
        <BellIcon className="h-6 w-6" />
        {notificationCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
            {notificationCount}
          </span>
        )}
        {isLoading && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none transform translate-x-1/2 -translate-y-1/2">
            <svg className="animate-spin h-4 w-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </span>
        )}
      </button>

      {showNotifications && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg overflow-hidden z-10 border border-gray-200">
          <div className="px-4 py-2 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
            <h3 className="text-sm font-medium text-gray-700">Notifications</h3>
            {notifications.length > 0 && (
              <button 
                onClick={clearNotifications}
                className="text-xs text-indigo-600 hover:text-indigo-800"
              >
                Clear All
              </button>
            )}
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`px-4 py-3 border-b border-gray-100 last:border-b-0 flex items-start ${
                    notification.type === "violation"
                      ? "bg-indigo-50"
                      : notification.type === "incident"
                      ? "bg-green-50"
                      : "bg-blue-50"
                  }`}
                >
                  <div className="flex-shrink-0 pt-0.5">
                    {notification.type === "violation" && (
                      <div className="h-3 w-3 rounded-full bg-indigo-500"></div>
                    )}
                    {notification.type === "incident" && (
                      <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    )}
                    {notification.type === "email" && (
                      <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                    )}
                  </div>
                  <div className="ml-3 flex-1">
                    <p className="text-sm font-medium text-gray-800">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(notification.timestamp)} at {formatTime(notification.timestamp)}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-4 py-8 text-center">
                <p className="text-sm text-gray-500">No new notifications</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Notification;