import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  AlertCircle,
  Users,
  FileText,
  BarChart2,
  ClipboardList,
  UserX, // Added UserX icon
} from 'lucide-react';
import { useEffect, useState } from 'react';

const Sidebar = () => {
  const [role, setRole] = useState('');

  useEffect(() => {
    const userRole = localStorage.getItem('role');
    setRole(userRole);
  }, []);

  const hasAccess = (section) => {
    if (role === 'admin') return true;

    if (['team-lead'].includes(role)) {
      return section !== 'users';
    }

    if (['manager'].includes(role)) {
      return section !== 'reports';
    }

    if (['analytics', 'senior-analytics'].includes(role)) {
      return section !== 'users' && section !== 'property';
    }

    return false;
  };

  // Admin and manager can access reports
  const hasReportsAccess = () => {
    return role === 'admin' || role === 'manager';
  };

  return (
    <aside className="w-72 bg-black text-white h-screen fixed shadow-xl">
      <div className="p-6">
        <div className="flex items-center text-center space-x-3">
          {/*<h1 className="text-3xl font-bold font-sans">Admin Panel</h1>*/}
        </div>
      </div>
      <nav className="px-4">
        <ul className="space-y-1">
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-gray-700 hover:bg-opacity-50'
                }`
              }
            >
              <LayoutDashboard size={20} className="flex-shrink-0" />
              <span className="text-sm font-bold">Dashboard</span>
            </NavLink>
          </li>

          {hasAccess('users') && (
            <li>
              <NavLink
                to="/user"
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-gray-700 hover:bg-opacity-50'
                  }`
                }
              >
                <AlertCircle size={20} className="flex-shrink-0" />
                <span className="text-sm font-bold">User</span>
              </NavLink>
            </li>
          )}

          {hasAccess('property') && (
            <li>
              <NavLink
                to="/property"
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-gray-700 hover:bg-opacity-50'
                  }`
                }
              >
                <FileText size={20} className="flex-shrink-0" />
                <span className="text-sm font-bold">Property</span>
              </NavLink>
            </li>
          )}

          <li>
            <NavLink
              to="/incidents"
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-gray-700 hover:bg-opacity-50'
                }`
              }
            >
              <Users size={20} className="flex-shrink-0" />
              <span className="text-sm font-bold">Incidents</span>
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/emailalert"
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-gray-700 hover:bg-opacity-50'
                }`
              }
            >
              <BarChart2 size={20} className="flex-shrink-0" />
              <span className="text-sm font-bold">Email Alert</span>
            </NavLink>
          </li>
          
          <li>
            <NavLink
              to="/tenants"
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-gray-700 hover:bg-opacity-50'
                }`
              }
            >
              <UserX size={20} className="flex-shrink-0" /> {/* Changed from BarChart2 to UserX */}
              <span className="text-sm font-bold">Repeat Offenders</span>
            </NavLink>
          </li>

          {/* Show Reports for admin and manager users */}
          {hasReportsAccess() && (
            <li>
              <NavLink
                to="/reports"
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-gray-700 hover:bg-opacity-50'
                  }`
                }
              >
                <ClipboardList size={20} className="flex-shrink-0" />
                <span className="text-sm font-bold">Reports</span>
              </NavLink>
            </li>
          )}

          {/* Excel link commented out as in original */}
          {/*<li>
            <NavLink
              to="/excel"
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-gray-700 hover:bg-opacity-50'
                }`
              }
            >
              <ClipboardList size={20} className="flex-shrink-0" />
              <span className="text-sm font-bold">Excel</span>
            </NavLink>
          </li> */}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;