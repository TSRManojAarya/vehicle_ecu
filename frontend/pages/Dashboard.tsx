import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Wrench, 
  Car, 
  CalendarCheck, 
  DollarSign, 
  TrendingUp, 
  Activity
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const data = [
  { name: 'Mon', revenue: 4000, jobs: 4 },
  { name: 'Tue', revenue: 3000, jobs: 3 },
  { name: 'Wed', revenue: 5000, jobs: 6 },
  { name: 'Thu', revenue: 2780, jobs: 4 },
  { name: 'Fri', revenue: 6890, jobs: 8 },
  { name: 'Sat', revenue: 4390, jobs: 5 },
  { name: 'Sun', revenue: 3490, jobs: 3 },
];

const serviceData = [
  { name: 'Stage 1 Tuning', value: 35, color: '#3b82f6' },
  { name: 'ECU Repair', value: 25, color: '#8b5cf6' },
  { name: 'Diagnostics', value: 20, color: '#10b981' },
  { name: 'DPF/EGR', value: 15, color: '#f59e0b' },
  { name: 'Other', value: 5, color: '#6b7280' },
];

const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
  <div className="bg-white overflow-hidden rounded-xl shadow-sm border border-gray-100 p-6">
    <div className="flex items-center">
      <div className={`p-3 rounded-lg ${color} bg-opacity-10 mr-4`}>
        <Icon className={`h-6 w-6 ${color.replace('bg-', 'text-')}`} />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 truncate">{title}</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
    {trend && (
      <div className="mt-4 flex items-center text-sm">
        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
        <span className="text-green-500 font-medium">{trend}</span>
        <span className="text-gray-400 ml-2">vs last month</span>
      </div>
    )}
  </div>
);

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">Overview of your workshop performance.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button 
            onClick={() => navigate('/ecu-repair')}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Activity className="h-4 w-4 mr-2" />
            New ECU Job
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Active Repairs" 
          value="12" 
          icon={Wrench} 
          color="bg-blue-500" 
          trend="+2.5%"
        />
        <StatCard 
          title="Total Vehicles" 
          value="148" 
          icon={Car} 
          color="bg-purple-500" 
          trend="+12%"
        />
        <StatCard 
          title="Pending Bookings" 
          value="8" 
          icon={CalendarCheck} 
          color="bg-yellow-500" 
          trend="-5%"
        />
        <StatCard 
          title="Monthly Revenue" 
          value="$24,500" 
          icon={DollarSign} 
          color="bg-green-500" 
          trend="+18.2%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Revenue Overview</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  formatter={(value) => [`$${value}`, 'Revenue']}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Service Type Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={serviceData} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e5e7eb"/>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-900">Recent ECU Activities</h3>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Technician</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {[
                { id: 'JOB-2023-001', vehicle: 'BMW 320d (2018)', service: 'Stage 1 Remap', status: 'In Progress', tech: 'Mike Ross' },
                { id: 'JOB-2023-002', vehicle: 'Audi A4 (2016)', service: 'ECU Repair', status: 'Completed', tech: 'Sarah Connor' },
                { id: 'JOB-2023-003', vehicle: 'VW Golf GTI (2020)', service: 'Diagnostics', status: 'Pending', tech: 'John Wick' },
                { id: 'JOB-2023-004', vehicle: 'Ford Transit (2019)', service: 'AdBlue Delete', status: 'Testing', tech: 'Mike Ross' },
              ].map((job) => (
                <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{job.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{job.vehicle}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{job.service}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${job.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                        job.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        job.status === 'Testing' ? 'bg-purple-100 text-purple-800' :
                        'bg-yellow-100 text-yellow-800'}`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{job.tech}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};