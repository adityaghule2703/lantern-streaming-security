// import React, { useState, useEffect } from "react";
// import { Pie, Bar, Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   ArcElement,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   PointElement,
//   LineElement,
//   Tooltip,
//   Legend,
// } from "chart.js";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { CalendarIcon } from "@heroicons/react/24/outline";

// ChartJS.register(
//   ArcElement,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   PointElement,
//   LineElement,
//   Tooltip,
//   Legend
// );

// const Dashboard = ({ isSidebarOpen }) => {
//   const navigate = useNavigate();
//   const [timePeriod, setTimePeriod] = useState("today");
//   const [selectedProperty, setSelectedProperty] = useState("all");
//   const [dateRange, setDateRange] = useState([null, null]);
//   const [startDate, endDate] = dateRange;
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [properties, setProperties] = useState([]);
//   const [statsData, setStatsData] = useState({
//     violations: 0,
//     incidents: 0,
//     activeIncidents: 0,
//     totalEmailAlerts: 0,
//     actualIncidents: 0,
//     prevPeriodViolations: 0,
//     prevPeriodIncidents: 0,
//     prevPeriodActiveIncidents: 0,
//     prevPeriodEmailAlerts: 0,
//     prevPeriodActualIncidents: 0,
//   });
//   const [incidents, setIncidents] = useState([]);
//   const [emailAlerts, setEmailAlerts] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);

//   const api = axios.create({
//     baseURL: "https://demo2.enhancor.com/public/api",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${localStorage.getItem("token")}`,
//     },
//   });

//   const handleCardClick = (cardType) => {
//     if (cardType === "incidents" || cardType === "violations") {
//       navigate("/reports", {
//         state: {
//           activeTab: "incidents",
//           categoryFilter: cardType === "incidents" ? "Incident" : "Violation",
//         },
//       });
//     } else if (cardType === "emailAlerts" || cardType === "actualIncidents") {
//       navigate("/reports", {
//         state: {
//           activeTab: "emailAlerts",
//         },
//       });
//     }
//   };

//  const handleBarClick = (event, elements) => {
//   if (elements.length > 0) {
//     const datasetIndex = elements[0].datasetIndex;
//     const dataIndex = elements[0].index;
    
//     // Determine category based on which dataset was clicked
//     const category = datasetIndex === 0 ? "Violation" : "Incident";
//     const dateLabel = timeChartData.labels[dataIndex];
    
//     // Calculate the date range based on the current time period and clicked bar
//     let startDate, endDate;
//     const today = new Date();
    
//     if (timePeriod === "custom" && dateRange[0] && dateRange[1]) {
//       // For custom date range, use the selected dates
//       startDate = new Date(dateRange[0]);
//       endDate = new Date(dateRange[1]);
//     } else if (timePeriod === "today") {
//       // For today - use the current date
//       startDate = new Date(today);
//       endDate = new Date(today);
//     } else if (timePeriod === "7days" || timePeriod === "30days") {
//       // For 7 or 30 days view - calculate the specific day
//       const days = timePeriod === "7days" ? 7 : 30;
//       startDate = new Date(today);
//       startDate.setDate(startDate.getDate() - (days - 1 - dataIndex));
//       endDate = new Date(startDate);
//     } else {
//       // For monthly view (default to current year)
//       const monthIndex = dataIndex;
//       const currentYear = new Date().getFullYear();
//       startDate = new Date(currentYear, monthIndex, 1);
//       endDate = new Date(currentYear, monthIndex + 1, 0);
//     }
    
//     // Format dates for the URL
//     const formatDate = (date) => {
//       return date.toISOString().split('T')[0];
//     };
    
//     navigate("/reports", {
//       state: {
//         activeTab: "incidents",
//         categoryFilter: category,
//         incidentStartDate: formatDate(startDate),
//         incidentEndDate: formatDate(endDate),
//       },
//     });
//   }
// };


// const handleLineClick = (event, elements) => {
//   if (elements.length > 0) {
//     const datasetIndex = elements[0].datasetIndex;
//     const dataIndex = elements[0].index;
    
//     const shift = `shift ${dataIndex + 1}`;
    
//     navigate("/reports", {
//       state: {
//         activeTab: "emailAlerts",
//         shiftFilter: shift,
//       },
//     });
//   }
// };

//   // Fetch properties on component mount
//   useEffect(() => {
//     const fetchProperties = async () => {
//       try {
//         const response = await api.get("/properties");
//         setProperties(response.data);
//       } catch (err) {
//         console.error("Error fetching properties:", err);
//       }
//     };
//     fetchProperties();
//   }, []);

//   const calculatePercentageChange = (current, previous) => {
//     if (previous === 0) {
//       return current === 0 ? 0 : 100;
//     }
//     return Math.round(((current - previous) / previous) * 100);
//   };

//   const getDateRange = (period) => {
//     if (startDate && endDate) {
//       const start = new Date(startDate);
//       start.setHours(0, 0, 0, 0);
//       const end = new Date(endDate);
//       end.setHours(23, 59, 59, 999);
//       return { startDate: start, endDate: end };
//     }

//     const today = new Date();
//     today.setHours(23, 59, 59, 999);

//     let rangeStart = new Date(today);
//     rangeStart.setHours(0, 0, 0, 0);

//     switch (period) {
//       case "7days":
//         rangeStart.setDate(today.getDate() - 6);
//         break;
//       case "30days":
//         rangeStart.setDate(today.getDate() - 29);
//         break;
//       case "today":
//       default:
//         break;
//     }

//     return { startDate: rangeStart, endDate: today };
//   };

//   const getPreviousDateRange = (period) => {
//     const { startDate: currentStart, endDate: currentEnd } = getDateRange(period);
    
//     if (startDate && endDate) {
//       const diff = endDate - startDate;
//       const prevEndDate = new Date(startDate);
//       prevEndDate.setDate(prevEndDate.getDate() - 1);
//       prevEndDate.setHours(23, 59, 59, 999);
      
//       const prevStartDate = new Date(prevEndDate);
//       prevStartDate.setTime(prevEndDate.getTime() - diff);
//       prevStartDate.setHours(0, 0, 0, 0);
      
//       return { startDate: prevStartDate, endDate: prevEndDate };
//     }

//     const diff = currentEnd - currentStart;
//     const prevEndDate = new Date(currentStart);
//     prevEndDate.setDate(prevEndDate.getDate() - 1);
//     prevEndDate.setHours(23, 59, 59, 999);
    
//     const prevStartDate = new Date(prevEndDate);
//     prevStartDate.setTime(prevEndDate.getTime() - diff);
//     prevStartDate.setHours(0, 0, 0, 0);
    
//     return { startDate: prevStartDate, endDate: prevEndDate };
//   };

//   const filterDataByPeriodAndProperty = (
//   data,
//   dateField,
//   { startDate, endDate },
//   propertyName
// ) => {
//   // Handle new API response structure - extract data array if needed
//   const dataArray = Array.isArray(data) ? data : data.data || [];
  
//   return dataArray.filter((item) => {
//     if (!item[dateField]) return false;
//     const itemDate = new Date(item[dateField]);
//     const dateMatch = itemDate >= startDate && itemDate <= endDate;

//     if (propertyName === "all" || !propertyName) return dateMatch;

//     const propertyMatch =
//       (item.property_name && item.property_name === propertyName) ||
//       (item.property && item.property === propertyName) ||
//       (item.property && item.property.property_name === propertyName);

//     return dateMatch && propertyMatch;
//   });
// };

// const fetchDashboardData = async () => {
//   try {
//     setIsLoading(true);
//     const currentRange = getDateRange(timePeriod);
//     const previousRange = getPreviousDateRange(timePeriod);

//     const [incidentsRes, emailAlertsRes, usersRes] = await Promise.all([
//       api.get("/incidents"),
//       api.get("/email-alerts"),
//       api.get("/users"),
//     ]);

//     // Handle both response formats - extract data if it exists
//     const allIncidents = incidentsRes.data.data || incidentsRes.data;
//     const allEmailAlerts = emailAlertsRes.data.data || emailAlertsRes.data;
//     const users = usersRes.data.data || usersRes.data;

//     const currentIncidents = filterDataByPeriodAndProperty(
//       allIncidents,
//       "incident_date",
//       currentRange,
//       selectedProperty === "all" ? null : selectedProperty
//     );

//     const currentViolations = currentIncidents.filter(
//       incident => incident.category === "Violation"
//     ).length;
    
//     const currentIncidentsCount = currentIncidents.filter(
//       incident => incident.category === "Incident"
//     ).length;

//     const currentEmailAlerts = filterDataByPeriodAndProperty(
//       allEmailAlerts,
//       "datetime",
//       currentRange,
//       selectedProperty === "all" ? null : selectedProperty
//     );

//     const prevIncidents = filterDataByPeriodAndProperty(
//       allIncidents,
//       "incident_date",
//       previousRange,
//       selectedProperty === "all" ? null : selectedProperty
//     );

//     const prevViolations = prevIncidents.filter(
//       incident => incident.category === "Violation"
//     ).length;
    
//     const prevIncidentsCount = prevIncidents.filter(
//       incident => incident.category === "Incident"
//     ).length;

//     const prevEmailAlerts = filterDataByPeriodAndProperty(
//       allEmailAlerts,
//       "datetime",
//       previousRange,
//       selectedProperty === "all" ? null : selectedProperty
//     );

//     const activeIncidents = allIncidents.filter((i) => {
//       const propertyMatch =
//         selectedProperty === "all" ||
//         (i.property_name && i.property_name === selectedProperty) ||
//         (i.property && i.property === selectedProperty) ||
//         (i.property && i.property.property_name === selectedProperty);

//       return i.status === "In Progress" && propertyMatch;
//     }).length;

//     const prevActiveIncidents = allIncidents.filter((i) => {
//       const propertyMatch =
//         selectedProperty === "all" ||
//         (i.property_name && i.property_name === selectedProperty) ||
//         (i.property && i.property === selectedProperty) ||
//         (i.property && i.property.property_name === selectedProperty);

//       const dateMatch = new Date(i.incident_date) <= previousRange.endDate;

//       return i.status === "In Progress" && dateMatch && propertyMatch;
//     }).length;

//     setStatsData({
//       violations: currentViolations,
//       incidents: currentIncidentsCount,
//       activeIncidents: activeIncidents,
//       totalEmailAlerts: currentEmailAlerts.length,
//       actualIncidents: currentEmailAlerts.filter((a) =>
//         a.actual_incident?.trim()
//       ).length,
//       prevPeriodViolations: prevViolations,
//       prevPeriodIncidents: prevIncidentsCount,
//       prevPeriodActiveIncidents: prevActiveIncidents,
//       prevPeriodEmailAlerts: prevEmailAlerts.length,
//       prevPeriodActualIncidents: prevEmailAlerts.filter((a) =>
//         a.actual_incident?.trim()
//       ).length,
//     });

//     setIncidents(currentIncidents);
//     setEmailAlerts(currentEmailAlerts);
//     setUsers(users);
//   } catch (err) {
//     console.error("Error fetching dashboard data:", err);
//     if (err.response?.status === 401) {
//       localStorage.removeItem("token");
//       window.location.href = "/login";
//     }
//   } finally {
//     setIsLoading(false);
//   }
// };

//   useEffect(() => {
//     fetchDashboardData();
//     const interval = setInterval(fetchDashboardData, 300000);
//     return () => clearInterval(interval);
//   }, [timePeriod, selectedProperty, dateRange]);

//   const handleDateChange = (dates) => {
//     const [start, end] = dates;
//     setDateRange([start, end]);
//     if (start && end) {
//       setShowDatePicker(false);
//       setTimePeriod("custom");
//     }
//   };

//   const clearDateFilter = () => {
//     setDateRange([null, null]);
//     setTimePeriod("today");
//   };

//   const getUserAlertDistribution = () => {
//     const userAlertCounts = {};

//     emailAlerts.forEach((alert) => {
//       if (alert.by_whom) {
//         if (!userAlertCounts[alert.by_whom]) {
//           userAlertCounts[alert.by_whom] = 0;
//         }
//         userAlertCounts[alert.by_whom]++;
//       }
//     });

//     const sortedUsers = Object.entries(userAlertCounts).sort(
//       (a, b) => b[1] - a[1]
//     );

//     const topUsers = sortedUsers.slice(0, 10);

//     return {
//       labels: topUsers.map(([name]) => name),
//       data: topUsers.map(([_, count]) => count),
//     };
//   };

//   const getShiftAlertDetails = () => {
//     const shifts = {
//       "shift 1": { emailAlerts: 0, incidents: 0 },
//       "shift 2": { emailAlerts: 0, incidents: 0 },
//       "shift 3": { emailAlerts: 0, incidents: 0 },
//     };

//     emailAlerts.forEach((alert) => {
//       const shift = alert.shift?.toLowerCase() || "shift 1";
//       if (shifts[shift]) {
//         shifts[shift].emailAlerts++;
//         if (alert.actual_incident?.trim()) {
//           shifts[shift].incidents++;
//         }
//       }
//     });

//     return shifts;
//   };

//   const getTimeChartData = () => {
//     const { startDate: rangeStart, endDate: rangeEnd } = getDateRange(timePeriod);
    
//     if (startDate && endDate) {
//       const daysDiff = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
//       const dayLabels = [];
//       const dayViolations = new Array(daysDiff).fill(0);
//       const dayIncidents = new Array(daysDiff).fill(0);

//       for (let i = 0; i < daysDiff; i++) {
//         const date = new Date(startDate);
//         date.setDate(date.getDate() + i);
//         dayLabels.push(
//           date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
//         );
//       }

//       incidents.forEach((incident) => {
//         if (incident.incident_date) {
//           const incidentDate = new Date(incident.incident_date);
//           const diffInDays = Math.floor(
//             (incidentDate - startDate) / (1000 * 60 * 60 * 24)
//           );
//           if (diffInDays >= 0 && diffInDays < daysDiff) {
//             if (incident.category === "Violation") {
//               dayViolations[diffInDays]++;
//             } else if (incident.category === "Incident") {
//               dayIncidents[diffInDays]++;
//             }
//           }
//         }
//       });

//       return {
//         labels: dayLabels,
//         violationData: dayViolations,
//         incidentData: dayIncidents,
//         title: "Violations & Incidents",
//       };
//     }

//     const isDailyView = timePeriod === "7days" || timePeriod === "30days";
//     const daysInPeriod = timePeriod === "7days" ? 7 : 30;

//     if (isDailyView) {
//       const dayLabels = [];
//       const dayViolations = new Array(daysInPeriod).fill(0);
//       const dayIncidents = new Array(daysInPeriod).fill(0);

//       for (let i = 0; i < daysInPeriod; i++) {
//         const date = new Date(rangeStart);
//         date.setDate(date.getDate() + i);
//         dayLabels.push(
//           date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
//         );
//       }

//       incidents.forEach((incident) => {
//         if (incident.incident_date) {
//           const incidentDate = new Date(incident.incident_date);
//           const diffInDays = Math.floor(
//             (incidentDate - rangeStart) / (1000 * 60 * 60 * 24)
//           );
//           if (diffInDays >= 0 && diffInDays < daysInPeriod) {
//             if (incident.category === "Violation") {
//               dayViolations[diffInDays]++;
//             } else if (incident.category === "Incident") {
//               dayIncidents[diffInDays]++;
//             }
//           }
//         }
//       });

//       return {
//         labels: dayLabels,
//         violationData: dayViolations,
//         incidentData: dayIncidents,
//         title: timePeriod === "7days" ? "Last 7 Days" : "Last 30 Days",
//       };
//     }

//     const months = [
//       "Jan", "Feb", "Mar", "Apr", "May", "Jun",
//       "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
//     ];
//     const currentYear = new Date().getFullYear();
//     const currentMonth = new Date().getMonth();
//     const monthlyViolations = new Array(currentMonth + 1).fill(0);
//     const monthlyIncidents = new Array(currentMonth + 1).fill(0);

//     incidents.forEach((incident) => {
//       if (incident.incident_date) {
//         const date = new Date(incident.incident_date);
//         if (date.getFullYear() === currentYear) {
//           const month = date.getMonth();
//           if (month <= currentMonth) {
//             if (incident.category === "Violation") {
//               monthlyViolations[month]++;
//             } else if (incident.category === "Incident") {
//               monthlyIncidents[month]++;
//             }
//           }
//         }
//       }
//     });

//     return {
//       labels: months.slice(0, currentMonth + 1),
//       violationData: monthlyViolations,
//       incidentData: monthlyIncidents,
//       title: "Monthly View",
//     };
//   };

//   const handlePieClick = (event, elements) => {
//     if (elements.length > 0) {
//       const clickedIndex = elements[0].index;
//       const clickedUser = userAlertData.labels[clickedIndex];

//       navigate("/reports", {
//         state: {
//           activeTab: "emailAlerts",
//           addedByFilter: clickedUser,
//         },
//       });
//     }
//   };

//   const userAlertData = getUserAlertDistribution();
//   const shiftData = getShiftAlertDetails();
//   const timeChartData = getTimeChartData();

//   const pieData = {
//     labels: userAlertData.labels,
//     datasets: [
//       {
//         data: userAlertData.data,
//         backgroundColor: [
//           "#4F46E5",
//           "#10B981",
//           "#F59E0B",
//           "#EF4444",
//           "#8B5CF6",
//           "#EC4899",
//           "#14B8A6",
//           "#F97316",
//           "#64748B",
//           "#A855F7",
//         ],
//         borderWidth: 0,
//       },
//     ],
//   };

//   const barData = {
//     labels: timeChartData.labels,
//     datasets: [
//       {
//         label: "Violations",
//         data: timeChartData.violationData,
//         backgroundColor: "#4F46E5",
//         borderRadius: 6,
//         borderSkipped: false,
//       },
//       {
//         label: "Incidents",
//         data: timeChartData.incidentData,
//         backgroundColor: "#10B981",
//         borderRadius: 6,
//         borderSkipped: false,
//       },
//     ],
//   };

//   const lineData = {
//     labels: ["Shift 1", "Shift 2", "Shift 3"],
//     datasets: [
//       {
//         label: "Email Alerts",
//         data: [
//           shiftData["shift 1"].emailAlerts,
//           shiftData["shift 2"].emailAlerts,
//           shiftData["shift 3"].emailAlerts,
//         ],
//         borderColor: "#4F46E5",
//         backgroundColor: "rgba(79, 70, 229, 0.2)",
//         borderWidth: 2,
//         tension: 0.1,
//         fill: true,
//         pointBackgroundColor: function (context) {
//           const values = context.dataset.data;
//           const max = Math.max(...values);
//           const min = Math.min(...values);
//           const current = values[context.dataIndex];

//           if (current === max) return "#4F46E5";
//           if (current === min) return "#EF4444";
//           return "#4F46E5";
//         },
//         pointRadius: function (context) {
//           const values = context.dataset.data;
//           const max = Math.max(...values);
//           const min = Math.min(...values);
//           const current = values[context.dataIndex];

//           if (current === max || current === min) return 8;
//           return 4;
//         },
//         pointHoverRadius: function (context) {
//           const values = context.dataset.data;
//           const max = Math.max(...values);
//           const min = Math.min(...values);
//           const current = values[context.dataIndex];

//           if (current === max || current === min) return 10;
//           return 6;
//         },
//       },
//       {
//         label: "Actual Incidents",
//         data: [
//           shiftData["shift 1"].incidents,
//           shiftData["shift 2"].incidents,
//           shiftData["shift 3"].incidents,
//         ],
//         borderColor: "#10B981",
//         backgroundColor: "rgba(16, 185, 129, 0.2)",
//         borderWidth: 2,
//         tension: 0.1,
//         fill: true,
//         pointBackgroundColor: function (context) {
//           const values = context.dataset.data;
//           const max = Math.max(...values);
//           const min = Math.min(...values);
//           const current = values[context.dataIndex];

//           if (current === max) return "#10B981";
//           if (current === min) return "#EF4444";
//           return "#10B981";
//         },
//         pointRadius: function (context) {
//           const values = context.dataset.data;
//           const max = Math.max(...values);
//           const min = Math.min(...values);
//           const current = values[context.dataIndex];

//           if (current === max || current === min) return 8;
//           return 4;
//         },
//         pointHoverRadius: function (context) {
//           const values = context.dataset.data;
//           const max = Math.max(...values);
//           const min = Math.min(...values);
//           const current = values[context.dataIndex];

//           if (current === max || current === min) return 10;
//           return 6;
//         },
//       },
//     ],
//   };

//   const pieOptions = {
//     maintainAspectRatio: false,
//     onClick: handlePieClick,
//     plugins: {
//       legend: {
//         position: "right",
//         labels: {
//           usePointStyle: true,
//           padding: 20,
//         },
//       },
//       tooltip: {
//         callbacks: {
//           label: function (context) {
//             const label = context.label || "";
//             const value = context.raw || 0;
//             const total = context.dataset.data.reduce(
//               (acc, data) => acc + data,
//               0
//             );
//             const percentage = Math.round((value / total) * 100);
//             return `${label}: ${value} (${percentage}%)`;
//           },
//         },
//       },
//     },
//   };

//   const lineOptions = {
//     onClick: handleLineClick,
//     responsive: true,
//     maintainAspectRatio: false,
//     interaction: {
//       mode: "index",
//       intersect: false,
//     },
//     plugins: {
//       legend: {
//         position: "top",
//         labels: {
//           usePointStyle: true,
//         },
//       },
//       tooltip: {
//         callbacks: {
//           label: function (context) {
//             return `${context.dataset.label}: ${context.raw}`;
//           },
//         },
//       },
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         grid: {
//           drawBorder: false,
//         },
//         ticks: {
//           precision: 0,
//           stepSize: 1,
//         },
//       },
//       x: {
//         grid: {
//           display: false,
//         },
//       },
//     },
//   };

//   const barOptions = {
//     onClick: handleBarClick,
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: { 
//         display: true,
//         position: 'top',
//         labels: {
//           usePointStyle: true,
//         }
//       },
//       tooltip: {
//         callbacks: {
//           label: function (context) {
//             return `${context.dataset.label}: ${context.raw}`;
//           },
//         },
//       },
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         grid: {
//           drawBorder: false,
//         },
//         ticks: {
//           precision: 0,
//         },
//       },
//       x: {
//         grid: {
//           display: false,
//         },
//       },
//     },
//   };

//   const formatDateRange = () => {
//     if (startDate && endDate) {
//       return `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`;
//     }
//     return "Select Date Range";
//   };

//   const stats = [
//     {
//       title: "Violations",
//       value: isLoading ? "..." : statsData.violations,
//       change: calculatePercentageChange(
//         statsData.violations,
//         statsData.prevPeriodViolations
//       ),
//       trend:
//         statsData.violations >= statsData.prevPeriodViolations
//           ? "up"
//           : "down",
//       onClick: () => handleCardClick("violations"),
//     },
//     {
//       title: "Incidents",
//       value: isLoading ? "..." : statsData.incidents,
//       change: calculatePercentageChange(
//         statsData.incidents,
//         statsData.prevPeriodIncidents
//       ),
//       trend:
//         statsData.incidents >= statsData.prevPeriodIncidents
//           ? "up"
//           : "down",
//       onClick: () => handleCardClick("incidents"),
//     },
//     {
//       title: "Email Alerts",
//       value: isLoading ? "..." : statsData.totalEmailAlerts,
//       change: calculatePercentageChange(
//         statsData.totalEmailAlerts,
//         statsData.prevPeriodEmailAlerts
//       ),
//       trend:
//         statsData.totalEmailAlerts >= statsData.prevPeriodEmailAlerts
//           ? "up"
//           : "down",
//       onClick: () => handleCardClick("emailAlerts"),
//     },
//     {
//       title: "Actual Incidents",
//       value: isLoading ? "..." : statsData.actualIncidents,
//       change: calculatePercentageChange(
//         statsData.actualIncidents,
//         statsData.prevPeriodActualIncidents
//       ),
//       trend:
//         statsData.actualIncidents >= statsData.prevPeriodActualIncidents
//           ? "up"
//           : "down",
//       onClick: () => handleCardClick("actualIncidents"),
//     },
//   ];

//   return (
//     <div
//       className={`transition-all duration-300 ${
//         isSidebarOpen ? "" : ""
//       } p-6 bg-gray-50 min-h-screen`}
//     >
//       <div className="flex justify-between items-center mb-8">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800">
//             Dashboard Overview
//           </h1>
//           <p className="text-gray-500">
//             Monitor your system metrics and statistics
//           </p>
//         </div>
//         <div className="flex items-center space-x-2">
//           <select
//             className="bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             value={selectedProperty}
//             onChange={(e) => setSelectedProperty(e.target.value)}
//           >
//             <option value="all">All Properties</option>
//             {properties.map((property, idx) => (
//               <option key={property.id} value={property.property_name}>
//                 {property.property_name}
//               </option>
//             ))}
//           </select>
          
//           <div className="relative">
//             <button
//               onClick={() => setShowDatePicker(!showDatePicker)}
//               className="bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 flex items-center"
//             >
//               <CalendarIcon className="h-5 w-5 text-gray-500 mr-1" />
//               {formatDateRange()}
//               {(startDate || endDate) && (
//                 <button 
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     clearDateFilter();
//                   }}
//                   className="ml-2 text-gray-500 hover:text-gray-700"
//                 >
//                   ×
//                 </button>
//               )}
//             </button>
//             {showDatePicker && (
//               <div className="absolute z-10 mt-1 bg-white shadow-lg rounded-md p-2 flex">
//                 <DatePicker
//                   selectsRange={true}
//                   startDate={startDate}
//                   endDate={endDate}
//                   onChange={handleDateChange}
//                   monthsShown={2}
//                   inline
//                   isClearable={true}
//                 />
//               </div>
//             )}
//           </div>
          
//           <select
//             className="bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             value={timePeriod}
//             onChange={(e) => {
//               setTimePeriod(e.target.value);
//               setDateRange([null, null]);
//             }}
//             disabled={startDate !== null || endDate !== null}
//           >
//             <option value="today">Today</option>
//             <option value="7days">Last 7 days</option>
//             <option value="30days">Last 30 days</option>
//           </select>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//         {stats.map((stat, index) => (
//           <div
//             key={index}
//             className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
//             onClick={stat.onClick}
//           >
//             <div className="flex justify-between items-start">
//               <div>
//                 <p className="text-sm font-medium text-gray-500">
//                   {stat.title}
//                 </p>
//                 <h3 className="text-2xl font-bold mt-1 text-gray-800">
//                   {stat.value}
//                 </h3>
//               </div>
//               <span
//                 className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
//                   stat.trend === "up"
//                     ? "bg-green-100 text-green-800"
//                     : "bg-red-100 text-red-800"
//                 }`}
//               >
//                 {stat.change > 0 ? "+" : ""}
//                 {stat.change}%
//               </span>
//             </div>
//             <div className="mt-4">
//               <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
//                 <div
//                   className={`h-full ${
//                     stat.trend === "up" ? "bg-green-500" : "bg-red-500"
//                   }`}
//                   style={{ width: `${Math.min(Math.abs(stat.change), 100)}%` }}
//                 ></div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="text-lg font-semibold text-gray-800">
//               Email Alert Distribution
//             </h3>
//           </div>
//           <div className="h-64">
//             <Pie data={pieData} options={pieOptions} />
//           </div>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//   <div className="flex justify-between items-center mb-4">
//     <h3 className="text-lg font-semibold text-gray-800">
//       Incident vs Violation Graph
//     </h3>
//   </div>
//   <div className="h-64">
//     <Bar data={barData} options={barOptions} />
//   </div>
// </div>
//       </div>

//       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//         <div className="flex justify-between items-center mb-4">
//           <h3 className="text-lg font-semibold text-gray-800">
//            Email Alerts & Actual Incidents by Shift
//           </h3>
//         </div>
//         <div className="h-80">
//           <Line data={lineData} options={lineOptions} />
//         </div>
//         <div className="mt-4 text-sm text-gray-500">
//           <p>
//             Shifts with highest and lowest counts are highlighted. Hover over
//             points to see exact numbers.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;





import React, { useState, useEffect } from "react";
import { Pie, Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { CalendarIcon } from "@heroicons/react/24/outline";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const Dashboard = ({ isSidebarOpen }) => {
  const navigate = useNavigate();
  const [timePeriod, setTimePeriod] = useState("today");
  const [selectedProperty, setSelectedProperty] = useState("all");
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [properties, setProperties] = useState([]);
  const [statsData, setStatsData] = useState({
    violations: 0,
    incidents: 0,
    activeIncidents: 0,
    totalEmailAlerts: 0,
    actualIncidents: 0,
    prevPeriodViolations: 0,
    prevPeriodIncidents: 0,
    prevPeriodActiveIncidents: 0,
    prevPeriodEmailAlerts: 0,
    prevPeriodActualIncidents: 0,
  });
  const [incidents, setIncidents] = useState([]);
  const [emailAlerts, setEmailAlerts] = useState([]);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const api = axios.create({
    baseURL: "https://demo2.enhancor.com/public/api",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  const handleCardClick = (cardType) => {
    if (cardType === "incidents" || cardType === "violations") {
      navigate("/reports", {
        state: {
          activeTab: "incidents",
          categoryFilter: cardType === "incidents" ? "Incident" : "Violation",
        },
      });
    } else if (cardType === "emailAlerts" || cardType === "actualIncidents") {
      navigate("/reports", {
        state: {
          activeTab: "emailAlerts",
        },
      });
    }
  };

  const handleBarClick = (event, elements) => {
    if (elements.length > 0) {
      const datasetIndex = elements[0].datasetIndex;
      const dataIndex = elements[0].index;
      
     
      const category = datasetIndex === 0 ? "Violation" : "Incident";
      const dateLabel = timeChartData.labels[dataIndex];
     
      let startDate, endDate;
      const today = new Date();
      
      if (timePeriod === "custom" && dateRange[0] && dateRange[1]) {
     
        startDate = new Date(dateRange[0]);
        endDate = new Date(dateRange[1]);
      } else if (timePeriod === "today") {
     
        startDate = new Date(today);
        endDate = new Date(today);
      } else if (timePeriod === "7days" || timePeriod === "30days") {
  
        const days = timePeriod === "7days" ? 7 : 30;
        startDate = new Date(today);
        startDate.setDate(startDate.getDate() - (days - 1 - dataIndex));
        endDate = new Date(startDate);
      } else {
     
        const monthIndex = dataIndex;
        const currentYear = new Date().getFullYear();
        startDate = new Date(currentYear, monthIndex, 1);
        endDate = new Date(currentYear, monthIndex + 1, 0);
      }
      

      const formatDate = (date) => {
        return date.toISOString().split('T')[0];
      };
      
      navigate("/reports", {
        state: {
          activeTab: "incidents",
          categoryFilter: category,
          incidentStartDate: formatDate(startDate),
          incidentEndDate: formatDate(endDate),
        },
      });
    }
  };

  const handleLineClick = (event, elements) => {
    if (elements.length > 0) {
      const datasetIndex = elements[0].datasetIndex;
      const dataIndex = elements[0].index;
      
      const shift = `shift ${dataIndex + 1}`;
      
      navigate("/reports", {
        state: {
          activeTab: "emailAlerts",
          shiftFilter: shift,
        },
      });
    }
  };


  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await api.get("/properties");
        setProperties(response.data);
      } catch (err) {
        console.error("Error fetching properties:", err);
      }
    };
    fetchProperties();
  }, []);

  const calculatePercentageChange = (current, previous) => {
    if (previous === 0) {
      return current === 0 ? 0 : 100;
    }
    return Math.round(((current - previous) / previous) * 100);
  };

  const getDateRange = (period) => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      return { startDate: start, endDate: end };
    }

    const today = new Date();
    today.setHours(23, 59, 59, 999);

    let rangeStart = new Date(today);
    rangeStart.setHours(0, 0, 0, 0);

    switch (period) {
      case "7days":
        rangeStart.setDate(today.getDate() - 6);
        break;
      case "30days":
        rangeStart.setDate(today.getDate() - 29);
        break;
      case "today":
      default:
        break;
    }

    return { startDate: rangeStart, endDate: today };
  };

  const getPreviousDateRange = (period) => {
    const { startDate: currentStart, endDate: currentEnd } = getDateRange(period);
    
    if (startDate && endDate) {
      const diff = endDate - startDate;
      const prevEndDate = new Date(startDate);
      prevEndDate.setDate(prevEndDate.getDate() - 1);
      prevEndDate.setHours(23, 59, 59, 999);
      
      const prevStartDate = new Date(prevEndDate);
      prevStartDate.setTime(prevEndDate.getTime() - diff);
      prevStartDate.setHours(0, 0, 0, 0);
      
      return { startDate: prevStartDate, endDate: prevEndDate };
    }

    const diff = currentEnd - currentStart;
    const prevEndDate = new Date(currentStart);
    prevEndDate.setDate(prevEndDate.getDate() - 1);
    prevEndDate.setHours(23, 59, 59, 999);
    
    const prevStartDate = new Date(prevEndDate);
    prevStartDate.setTime(prevEndDate.getTime() - diff);
    prevStartDate.setHours(0, 0, 0, 0);
    
    return { startDate: prevStartDate, endDate: prevEndDate };
  };

  const filterDataByPeriodAndProperty = (
    data,
    dateField,
    { startDate, endDate },
    propertyName
  ) => {
    
    const dataArray = Array.isArray(data) ? data : data.data || [];
    
    return dataArray.filter((item) => {
      if (!item[dateField]) return false;
      const itemDate = new Date(item[dateField]);
      const dateMatch = itemDate >= startDate && itemDate <= endDate;

      if (propertyName === "all" || !propertyName) return dateMatch;

      const propertyMatch =
        (item.property_name && item.property_name === propertyName) ||
        (item.property && item.property === propertyName) ||
        (item.property && item.property.property_name === propertyName);

      return dateMatch && propertyMatch;
    });
  };

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      const currentRange = getDateRange(timePeriod);
      const previousRange = getPreviousDateRange(timePeriod);

      const [incidentsRes, emailAlertsRes, usersRes] = await Promise.all([
        api.get("/incidents"),
        api.get("/email-alerts"),
        api.get("/users"),
      ]);

      
      const allIncidents = incidentsRes.data.data || incidentsRes.data;
      const allEmailAlerts = emailAlertsRes.data.data || emailAlertsRes.data;
      const users = usersRes.data.data || usersRes.data;

      const currentIncidents = filterDataByPeriodAndProperty(
        allIncidents,
        "incident_date",
        currentRange,
        selectedProperty === "all" ? null : selectedProperty
      );

      const currentViolations = currentIncidents.filter(
        incident => incident.category === "Violation"
      ).length;
      
      const currentIncidentsCount = currentIncidents.filter(
        incident => incident.category === "Incident"
      ).length;

      const currentEmailAlerts = filterDataByPeriodAndProperty(
        allEmailAlerts,
        "datetime",
        currentRange,
        selectedProperty === "all" ? null : selectedProperty
      );

      
      const currentEmailAlertSum = currentEmailAlerts.reduce((sum, alert) => {
        const emailAlertValue = parseFloat(alert.email_alert) || 0;
        return sum + emailAlertValue;
      }, 0);

      
      const currentActualIncidentSum = currentEmailAlerts.reduce((sum, alert) => {
        const actualIncidentValue = parseFloat(alert.actual_incident) || 0;
        return sum + actualIncidentValue;
      }, 0);

      const prevIncidents = filterDataByPeriodAndProperty(
        allIncidents,
        "incident_date",
        previousRange,
        selectedProperty === "all" ? null : selectedProperty
      );

      const prevViolations = prevIncidents.filter(
        incident => incident.category === "Violation"
      ).length;
      
      const prevIncidentsCount = prevIncidents.filter(
        incident => incident.category === "Incident"
      ).length;

      const prevEmailAlerts = filterDataByPeriodAndProperty(
        allEmailAlerts,
        "datetime",
        previousRange,
        selectedProperty === "all" ? null : selectedProperty
      );

      
      const prevEmailAlertSum = prevEmailAlerts.reduce((sum, alert) => {
        const emailAlertValue = parseFloat(alert.email_alert) || 0;
        return sum + emailAlertValue;
      }, 0);

      
      const prevActualIncidentSum = prevEmailAlerts.reduce((sum, alert) => {
        const actualIncidentValue = parseFloat(alert.actual_incident) || 0;
        return sum + actualIncidentValue;
      }, 0);

      const activeIncidents = allIncidents.filter((i) => {
        const propertyMatch =
          selectedProperty === "all" ||
          (i.property_name && i.property_name === selectedProperty) ||
          (i.property && i.property === selectedProperty) ||
          (i.property && i.property.property_name === selectedProperty);

        return i.status === "In Progress" && propertyMatch;
      }).length;

      const prevActiveIncidents = allIncidents.filter((i) => {
        const propertyMatch =
          selectedProperty === "all" ||
          (i.property_name && i.property_name === selectedProperty) ||
          (i.property && i.property === selectedProperty) ||
          (i.property && i.property.property_name === selectedProperty);

        const dateMatch = new Date(i.incident_date) <= previousRange.endDate;

        return i.status === "In Progress" && dateMatch && propertyMatch;
      }).length;

      setStatsData({
        violations: currentViolations,
        incidents: currentIncidentsCount,
        activeIncidents: activeIncidents,
        totalEmailAlerts: currentEmailAlertSum, 
        actualIncidents: currentActualIncidentSum,
        prevPeriodViolations: prevViolations,
        prevPeriodIncidents: prevIncidentsCount,
        prevPeriodActiveIncidents: prevActiveIncidents,
        prevPeriodEmailAlerts: prevEmailAlertSum, 
        prevPeriodActualIncidents: prevActualIncidentSum, 
      });

      setIncidents(currentIncidents);
      setEmailAlerts(currentEmailAlerts);
      setUsers(users);
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 300000);
    return () => clearInterval(interval);
  }, [timePeriod, selectedProperty, dateRange]);

  const handleDateChange = (dates) => {
    const [start, end] = dates;
    setDateRange([start, end]);
    if (start && end) {
      setShowDatePicker(false);
      setTimePeriod("custom");
    }
  };

  const clearDateFilter = () => {
    setDateRange([null, null]);
    setTimePeriod("today");
  };

 
  const getUserAlertDistribution = () => {
    const propertyAlertSums = {};

    emailAlerts.forEach((alert) => {
      const propertyName = alert.property || "Unknown Property";
      const emailAlertValue = parseFloat(alert.email_alert) || 0;
      
      if (!propertyAlertSums[propertyName]) {
        propertyAlertSums[propertyName] = 0;
      }
      propertyAlertSums[propertyName] += emailAlertValue;
    });

    const sortedProperties = Object.entries(propertyAlertSums).sort(
      (a, b) => b[1] - a[1]
    );

    const topProperties = sortedProperties.slice(0, 10);

    return {
      labels: topProperties.map(([property]) => property),
      data: topProperties.map(([_, sum]) => sum),
    };
  };

  const getShiftAlertDetails = () => {
    const shifts = {
      "shift 1": { emailAlerts: 0, incidents: 0 },
      "shift 2": { emailAlerts: 0, incidents: 0 },
      "shift 3": { emailAlerts: 0, incidents: 0 },
    };

    emailAlerts.forEach((alert) => {
      const shift = alert.shift?.toLowerCase() || "shift 1";
      if (shifts[shift]) {
        const emailAlertValue = parseFloat(alert.email_alert) || 0;
        const actualIncidentValue = parseFloat(alert.actual_incident) || 0;
        
        shifts[shift].emailAlerts += emailAlertValue;
        shifts[shift].incidents += actualIncidentValue;
      }
    });

    return shifts;
  };

  const getTimeChartData = () => {
    const { startDate: rangeStart, endDate: rangeEnd } = getDateRange(timePeriod);
    
    if (startDate && endDate) {
      const daysDiff = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      const dayLabels = [];
      const dayViolations = new Array(daysDiff).fill(0);
      const dayIncidents = new Array(daysDiff).fill(0);

      for (let i = 0; i < daysDiff; i++) {
        const date = new Date(startDate);
        date.setDate(date.getDate() + i);
        dayLabels.push(
          date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
        );
      }

      incidents.forEach((incident) => {
        if (incident.incident_date) {
          const incidentDate = new Date(incident.incident_date);
          const diffInDays = Math.floor(
            (incidentDate - startDate) / (1000 * 60 * 60 * 24)
          );
          if (diffInDays >= 0 && diffInDays < daysDiff) {
            if (incident.category === "Violation") {
              dayViolations[diffInDays]++;
            } else if (incident.category === "Incident") {
              dayIncidents[diffInDays]++;
            }
          }
        }
      });

      return {
        labels: dayLabels,
        violationData: dayViolations,
        incidentData: dayIncidents,
        title: "Violations & Incidents",
      };
    }

    const isDailyView = timePeriod === "7days" || timePeriod === "30days";
    const daysInPeriod = timePeriod === "7days" ? 7 : 30;

    if (isDailyView) {
      const dayLabels = [];
      const dayViolations = new Array(daysInPeriod).fill(0);
      const dayIncidents = new Array(daysInPeriod).fill(0);

      for (let i = 0; i < daysInPeriod; i++) {
        const date = new Date(rangeStart);
        date.setDate(date.getDate() + i);
        dayLabels.push(
          date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
        );
      }

      incidents.forEach((incident) => {
        if (incident.incident_date) {
          const incidentDate = new Date(incident.incident_date);
          const diffInDays = Math.floor(
            (incidentDate - rangeStart) / (1000 * 60 * 60 * 24)
          );
          if (diffInDays >= 0 && diffInDays < daysInPeriod) {
            if (incident.category === "Violation") {
              dayViolations[diffInDays]++;
            } else if (incident.category === "Incident") {
              dayIncidents[diffInDays]++;
            }
          }
        }
      });

      return {
        labels: dayLabels,
        violationData: dayViolations,
        incidentData: dayIncidents,
        title: timePeriod === "7days" ? "Last 7 Days" : "Last 30 Days",
      };
    }

    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();
    const monthlyViolations = new Array(currentMonth + 1).fill(0);
    const monthlyIncidents = new Array(currentMonth + 1).fill(0);

    incidents.forEach((incident) => {
      if (incident.incident_date) {
        const date = new Date(incident.incident_date);
        if (date.getFullYear() === currentYear) {
          const month = date.getMonth();
          if (month <= currentMonth) {
            if (incident.category === "Violation") {
              monthlyViolations[month]++;
            } else if (incident.category === "Incident") {
              monthlyIncidents[month]++;
            }
          }
        }
      }
    });

    return {
      labels: months.slice(0, currentMonth + 1),
      violationData: monthlyViolations,
      incidentData: monthlyIncidents,
      title: "Monthly View",
    };
  };

  const handlePieClick = (event, elements) => {
    if (elements.length > 0) {
      const clickedIndex = elements[0].index;
      const clickedProperty = userAlertData.labels[clickedIndex];

      navigate("/reports", {
        state: {
          activeTab: "emailAlerts",
          propertyFilter: clickedProperty,
        },
      });
    }
  };

  const userAlertData = getUserAlertDistribution();
  const shiftData = getShiftAlertDetails();
  const timeChartData = getTimeChartData();

  const pieData = {
    labels: userAlertData.labels,
    datasets: [
      {
        data: userAlertData.data,
        backgroundColor: [
          "#4F46E5",
          "#10B981",
          "#F59E0B",
          "#EF4444",
          "#8B5CF6",
          "#EC4899",
          "#14B8A6",
          "#F97316",
          "#64748B",
          "#A855F7",
        ],
        borderWidth: 0,
      },
    ],
  };

  const barData = {
    labels: timeChartData.labels,
    datasets: [
      {
        label: "Violations",
        data: timeChartData.violationData,
        backgroundColor: "#4F46E5",
        borderRadius: 6,
        borderSkipped: false,
      },
      {
        label: "Incidents",
        data: timeChartData.incidentData,
        backgroundColor: "#10B981",
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const lineData = {
    labels: ["Shift 1", "Shift 2", "Shift 3"],
    datasets: [
      {
        label: "Email Alerts",
        data: [
          shiftData["shift 1"].emailAlerts,
          shiftData["shift 2"].emailAlerts,
          shiftData["shift 3"].emailAlerts,
        ],
        borderColor: "#4F46E5",
        backgroundColor: "rgba(79, 70, 229, 0.2)",
        borderWidth: 2,
        tension: 0.1,
        fill: true,
        pointBackgroundColor: function (context) {
          const values = context.dataset.data;
          const max = Math.max(...values);
          const min = Math.min(...values);
          const current = values[context.dataIndex];

          if (current === max) return "#4F46E5";
          if (current === min) return "#EF4444";
          return "#4F46E5";
        },
        pointRadius: function (context) {
          const values = context.dataset.data;
          const max = Math.max(...values);
          const min = Math.min(...values);
          const current = values[context.dataIndex];

          if (current === max || current === min) return 8;
          return 4;
        },
        pointHoverRadius: function (context) {
          const values = context.dataset.data;
          const max = Math.max(...values);
          const min = Math.min(...values);
          const current = values[context.dataIndex];

          if (current === max || current === min) return 10;
          return 6;
        },
      },
      {
        label: "Actual Incidents",
        data: [
          shiftData["shift 1"].incidents,
          shiftData["shift 2"].incidents,
          shiftData["shift 3"].incidents,
        ],
        borderColor: "#10B981",
        backgroundColor: "rgba(16, 185, 129, 0.2)",
        borderWidth: 2,
        tension: 0.1,
        fill: true,
        pointBackgroundColor: function (context) {
          const values = context.dataset.data;
          const max = Math.max(...values);
          const min = Math.min(...values);
          const current = values[context.dataIndex];

          if (current === max) return "#10B981";
          if (current === min) return "#EF4444";
          return "#10B981";
        },
        pointRadius: function (context) {
          const values = context.dataset.data;
          const max = Math.max(...values);
          const min = Math.min(...values);
          const current = values[context.dataIndex];

          if (current === max || current === min) return 8;
          return 4;
        },
        pointHoverRadius: function (context) {
          const values = context.dataset.data;
          const max = Math.max(...values);
          const min = Math.min(...values);
          const current = values[context.dataIndex];

          if (current === max || current === min) return 10;
          return 6;
        },
      },
    ],
  };

  const pieOptions = {
    maintainAspectRatio: false,
    onClick: handlePieClick,
    plugins: {
      legend: {
        position: "right",
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            family: "'Calibri', sans-serif",
            size: 11
          }
        },
      },
      tooltip: {
        bodyFont: {
          family: "'Calibri', sans-serif",
          size: 11
        },
        titleFont: {
          family: "'Calibri', sans-serif",
          size: 11
        },
        callbacks: {
          label: function (context) {
            const label = context.label || "";
            const value = context.raw || 0;
            const total = context.dataset.data.reduce(
              (acc, data) => acc + data,
              0
            );
            const percentage = Math.round((value / total) * 100);
            return `${label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  const lineOptions = {
    onClick: handleLineClick,
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false,
    },
    plugins: {
      legend: {
        position: "top",
        labels: {
          usePointStyle: true,
          font: {
            family: "'Calibri', sans-serif",
            size: 11
          }
        },
      },
      tooltip: {
        bodyFont: {
          family: "'Calibri', sans-serif",
          size: 11
        },
        titleFont: {
          family: "'Calibri', sans-serif",
          size: 11
        },
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ${context.raw}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          drawBorder: false,
        },
        ticks: {
          precision: 0,
          stepSize: 1,
          font: {
            family: "'Calibri', sans-serif",
            size: 11
          }
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            family: "'Calibri', sans-serif",
            size: 11
          }
        },
      },
    },
  };

  const barOptions = {
    onClick: handleBarClick,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        display: true,
        position: 'top',
        labels: {
          usePointStyle: true,
          font: {
            family: "'Calibri', sans-serif",
            size: 11
          }
        }
      },
      tooltip: {
        bodyFont: {
          family: "'Calibri', sans-serif",
          size: 11
        },
        titleFont: {
          family: "'Calibri', sans-serif",
          size: 11
        },
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ${context.raw}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          drawBorder: false,
        },
        ticks: {
          precision: 0,
          font: {
            family: "'Calibri', sans-serif",
            size: 11
          }
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            family: "'Calibri', sans-serif",
            size: 11
          }
        },
      },
    },
  };

  const formatDateRange = () => {
    if (startDate && endDate) {
      return `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`;
    }
    return "Select Date Range";
  };

  const stats = [
    {
      title: "Violations",
      value: isLoading ? "..." : statsData.violations,
      change: calculatePercentageChange(
        statsData.violations,
        statsData.prevPeriodViolations
      ),
      trend:
        statsData.violations >= statsData.prevPeriodViolations
          ? "up"
          : "down",
      onClick: () => handleCardClick("violations"),
    },
    {
      title: "Incidents",
      value: isLoading ? "..." : statsData.incidents,
      change: calculatePercentageChange(
        statsData.incidents,
        statsData.prevPeriodIncidents
      ),
      trend:
        statsData.incidents >= statsData.prevPeriodIncidents
          ? "up"
          : "down",
      onClick: () => handleCardClick("incidents"),
    },
    {
      title: "Email Alerts",
      value: isLoading ? "..." : statsData.totalEmailAlerts,
      change: calculatePercentageChange(
        statsData.totalEmailAlerts,
        statsData.prevPeriodEmailAlerts
      ),
      trend:
        statsData.totalEmailAlerts >= statsData.prevPeriodEmailAlerts
          ? "up"
          : "down",
      onClick: () => handleCardClick("emailAlerts"),
    },
    {
      title: "Actual Incidents",
      value: isLoading ? "..." : statsData.actualIncidents,
      change: calculatePercentageChange(
        statsData.actualIncidents,
        statsData.prevPeriodActualIncidents
      ),
      trend:
        statsData.actualIncidents >= statsData.prevPeriodActualIncidents
          ? "up"
          : "down",
      onClick: () => handleCardClick("actualIncidents"),
    },
  ];

  return (
    <div
      className={`transition-all duration-300 ${
        isSidebarOpen ? "" : ""
      } p-6 bg-gray-50 min-h-screen`}
      style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'inherit' }}>
            Dashboard Overview
          </h1>
          <p className="text-gray-500" style={{ fontFamily: 'inherit', fontSize: '11px' }}>
            Monitor your system metrics and statistics
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            className="bg-white border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
            value={selectedProperty}
            onChange={(e) => setSelectedProperty(e.target.value)}
          >
            <option value="all">All Properties</option>
            {properties.map((property, idx) => (
              <option key={property.id} value={property.property_name}>
                {property.property_name}
              </option>
            ))}
          </select>
          
          <div className="relative">
            <button
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="bg-white border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 flex items-center"
              style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
            >
              <CalendarIcon className="h-5 w-5 text-gray-500 mr-1" />
              {formatDateRange()}
              {(startDate || endDate) && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    clearDateFilter();
                  }}
                  className="ml-2 text-gray-500 hover:text-gray-700"
                  style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
                >
                  ×
                </button>
              )}
            </button>
            {showDatePicker && (
              <div className="absolute z-10 mt-1 bg-white shadow-lg rounded-md p-2 flex">
                <DatePicker
                  selectsRange={true}
                  startDate={startDate}
                  endDate={endDate}
                  onChange={handleDateChange}
                  monthsShown={2}
                  inline
                  isClearable={true}
                />
              </div>
            )}
          </div>
          
          <select
            className="bg-white border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
            value={timePeriod}
            onChange={(e) => {
              setTimePeriod(e.target.value);
              setDateRange([null, null]);
            }}
            disabled={startDate !== null || endDate !== null}
          >
            <option value="today">Today</option>
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
            onClick={stat.onClick}
            style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>
                <h3 className="text-2xl font-bold mt-1 text-gray-800" style={{ fontFamily: 'inherit' }}>
                  {stat.value}
                </h3>
              </div>
              <span
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  stat.trend === "up"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
                style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}
              >
                {stat.change > 0 ? "+" : ""}
                {stat.change}%
              </span>
            </div>
            <div className="mt-4">
              <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    stat.trend === "up" ? "bg-green-500" : "bg-red-500"
                  }`}
                  style={{ width: `${Math.min(Math.abs(stat.change), 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800" style={{ fontFamily: 'inherit' }}>
              Email Alert Distribution
            </h3>
          </div>
          <div className="h-64">
            <Pie data={pieData} options={pieOptions} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800" style={{ fontFamily: 'inherit' }}>
              Incident vs Violation Graph
            </h3>
          </div>
          <div className="h-64">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800" style={{ fontFamily: 'inherit' }}>
           Email Alerts & Actual Incidents by Shift
          </h3>
        </div>
        <div className="h-80">
          <Line data={lineData} options={lineOptions} />
        </div>
        <div className="mt-4 text-sm text-gray-500" style={{ fontFamily: "'Calibri', sans-serif", fontSize: '11px' }}>
          <p>
            Shifts with highest and lowest counts are highlighted. Hover over
            points to see exact numbers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;