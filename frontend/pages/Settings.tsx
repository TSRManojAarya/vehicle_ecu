import React, { useState } from 'react';
import { 
  User, 
  Bell, 
  Shield, 
  Database,
  Save,
  Check
} from 'lucide-react';

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'data', label: 'Data & Maps', icon: Database },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="mt-1 text-sm text-gray-500">Manage your account settings and system preferences.</p>
        </div>
        <button 
          onClick={handleSave}
          className={`mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white focus:outline-none transition-colors ${showSuccess ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {showSuccess ? <Check className="h-4 w-4 mr-2" /> : <Save className="h-4 w-4 mr-2" />}
          {showSuccess ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-4 min-h-[400px]">
          <div className="bg-gray-50 p-4 border-b md:border-b-0 md:border-r border-gray-100">
             <nav className="space-y-1">
               {tabs.map((tab) => (
                 <button
                   key={tab.id}
                   onClick={() => setActiveTab(tab.id)}
                   className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                     activeTab === tab.id
                       ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-200'
                       : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                   }`}
                 >
                   <tab.icon className={`flex-shrink-0 -ml-1 mr-3 h-5 w-5 ${activeTab === tab.id ? 'text-blue-600' : 'text-gray-400'}`} />
                   <span className="truncate">{tab.label}</span>
                 </button>
               ))}
             </nav>
          </div>
          
          <div className="p-6 md:col-span-3 space-y-6">
             {/* Profile Section */}
             {activeTab === 'profile' && (
               <div>
                 <h3 className="text-lg leading-6 font-medium text-gray-900">Profile Information</h3>
                 <p className="mt-1 text-sm text-gray-500">Update your account's profile information and email address.</p>
                 
                 <div className="mt-6 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                   <div className="sm:col-span-3">
                     <label className="block text-sm font-medium text-gray-700">First name</label>
                     <input type="text" defaultValue="Alex" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" />
                   </div>
                   <div className="sm:col-span-3">
                     <label className="block text-sm font-medium text-gray-700">Last name</label>
                     <input type="text" defaultValue="Technician" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" />
                   </div>
                   <div className="sm:col-span-4">
                     <label className="block text-sm font-medium text-gray-700">Email address</label>
                     <input type="email" defaultValue="admin@ecumaster.com" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" />
                   </div>
                   <div className="sm:col-span-6">
                     <label className="block text-sm font-medium text-gray-700">Bio</label>
                     <div className="mt-1">
                       <textarea rows={3} className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border border-gray-300 rounded-md text-gray-900 bg-white" defaultValue="Master technician with 10 years of experience in ECU tuning and diagnostics." />
                     </div>
                     <p className="mt-2 text-sm text-gray-500">Brief description for your profile.</p>
                   </div>
                 </div>
               </div>
             )}

             {/* Notifications Section */}
             {activeTab === 'notifications' && (
               <div>
                 <h3 className="text-lg leading-6 font-medium text-gray-900">Notification Preferences</h3>
                 <div className="mt-4 space-y-4">
                   <div className="flex items-start">
                     <div className="flex items-center h-5">
                       <input id="offers" name="offers" type="checkbox" defaultChecked className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded" />
                     </div>
                     <div className="ml-3 text-sm">
                       <label htmlFor="offers" className="font-medium text-gray-700">Email Notifications</label>
                       <p className="text-gray-500">Get notified when a new booking is made.</p>
                     </div>
                   </div>
                   <div className="flex items-start">
                     <div className="flex items-center h-5">
                       <input id="sms" name="sms" type="checkbox" className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded" />
                     </div>
                     <div className="ml-3 text-sm">
                       <label htmlFor="sms" className="font-medium text-gray-700">SMS Alerts</label>
                       <p className="text-gray-500">Receive urgent system alerts via SMS.</p>
                     </div>
                   </div>
                 </div>
               </div>
             )}

             {/* Security Section */}
             {activeTab === 'security' && (
               <div>
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Security Settings</h3>
                  <div className="mt-4 space-y-4">
                    <div>
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">Change Password</button>
                    </div>
                    <div>
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">Enable Two-Factor Authentication</button>
                    </div>
                  </div>
               </div>
             )}

             {/* Data Section */}
             {activeTab === 'data' && (
               <div>
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Data Management</h3>
                  <p className="mt-1 text-sm text-gray-500">Manage your local storage and cached map files.</p>
                  <div className="mt-4">
                    <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-red-600 hover:bg-red-50">Clear Cache</button>
                  </div>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};