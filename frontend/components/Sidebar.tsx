import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Car, 
  Cpu, 
  Calendar, 
  Users, 
  Package, 
  BarChart2, 
  Settings,
  LogOut
} from 'lucide-react';
import { AuthContext } from '../App';
import { UserRole } from '../types';

export const Sidebar: React.FC = () => {
  const { user, logout } = React.useContext(AuthContext);

  const navItems = [
    { 
      to: '/dashboard', 
      icon: LayoutDashboard, 
      label: 'Dashboard', 
      roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.TECHNICIAN, UserRole.CUSTOMER] 
    },
    { 
      to: '/vehicles', 
      icon: Car, 
      label: 'Vehicles', 
      roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.TECHNICIAN, UserRole.CUSTOMER] 
    },
    { 
      to: '/ecu-repair', 
      icon: Cpu, 
      label: 'ECU Repair & Maps', 
      roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.TECHNICIAN] 
    },
    { 
      to: '/bookings', 
      icon: Calendar, 
      label: 'Bookings', 
      roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.TECHNICIAN, UserRole.CUSTOMER] 
    },
    { 
      to: '/customers', 
      icon: Users, 
      label: 'Customers', 
      roles: [UserRole.ADMIN, UserRole.MANAGER] 
    },
    { 
      to: '/inventory', 
      icon: Package, 
      label: 'Inventory', 
      roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.TECHNICIAN] 
    },
    { 
      to: '/reports', 
      icon: BarChart2, 
      label: 'Reports', 
      roles: [UserRole.ADMIN, UserRole.MANAGER] 
    },
    { 
      to: '/settings', 
      icon: Settings, 
      label: 'Settings', 
      roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.TECHNICIAN, UserRole.CUSTOMER] 
    },
  ];

  const filteredItems = navItems.filter(item => 
    user && item.roles.includes(user.role)
  );

  return (
    <div className="h-full flex flex-col bg-slate-900 text-white shadow-xl">
      <div className="h-16 flex items-center px-6 bg-slate-950">
        <Cpu className="h-8 w-8 text-blue-500 mr-3" />
        <span className="text-xl font-bold tracking-tight">ECU Master</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
          Main Menu
        </div>
        {filteredItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <item.icon className="h-5 w-5 mr-3" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="flex w-full items-center px-4 py-3 text-slate-300 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-colors"
        >
          <LogOut className="h-5 w-5 mr-3" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};