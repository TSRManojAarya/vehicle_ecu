import React, { useState } from 'react';
import { 
  Cpu, 
  Plus,
  Clock,
  AlertTriangle,
  CheckCircle,
  MoreHorizontal,
  X
} from 'lucide-react';
import { ECUJob, JobStatus, ECUServiceType } from '../types';

const MOCK_JOBS: ECUJob[] = [
  { id: 'J-101', vehicleId: '1', vehicleName: 'BMW 320d', serviceType: ECUServiceType.REMAPPING, status: JobStatus.IN_PROGRESS, technicianName: 'Alex', description: 'Stage 1 Remap for better fuel efficiency', cost: 350, createdAt: '2023-10-25', dueDate: '2023-10-27', priority: 'Medium' },
  { id: 'J-102', vehicleId: '3', vehicleName: 'Mercedes C220d', serviceType: ECUServiceType.REPAIR, status: JobStatus.DIAGNOSING, technicianName: 'Sarah', description: 'ECU Water Damage assessment', cost: 0, createdAt: '2023-10-26', dueDate: '2023-10-28', priority: 'High' },
  { id: 'J-103', vehicleId: '2', vehicleName: 'Audi A6', serviceType: ECUServiceType.DIAGNOSTICS, status: JobStatus.RECEIVED, description: 'Intermittent starting issues', cost: 90, createdAt: '2023-10-27', dueDate: '2023-10-27', priority: 'Low' },
  { id: 'J-104', vehicleId: '5', vehicleName: 'Ford Ranger', serviceType: ECUServiceType.REMAPPING, status: JobStatus.TESTING, technicianName: 'Alex', description: 'Stage 2 performance tune', cost: 500, createdAt: '2023-10-24', dueDate: '2023-10-26', priority: 'Medium' },
  { id: 'J-105', vehicleId: '4', vehicleName: 'VW Golf GTI', serviceType: ECUServiceType.REPAIR, status: JobStatus.COMPLETED, technicianName: 'Mike', description: 'Mosfet replacement', cost: 250, createdAt: '2023-10-20', dueDate: '2023-10-22', priority: 'High' },
];

const COLUMNS = [
  { id: JobStatus.RECEIVED, title: 'Received', color: 'bg-gray-100 border-gray-200' },
  { id: JobStatus.DIAGNOSING, title: 'Diagnosing', color: 'bg-yellow-50 border-yellow-100' },
  { id: JobStatus.IN_PROGRESS, title: 'Repair / Tuning', color: 'bg-blue-50 border-blue-100' },
  { id: JobStatus.TESTING, title: 'Testing / QA', color: 'bg-purple-50 border-purple-100' },
  { id: JobStatus.COMPLETED, title: 'Completed', color: 'bg-green-50 border-green-100' },
];

export const ECURepair: React.FC = () => {
  const [jobs, setJobs] = useState<ECUJob[]>(MOCK_JOBS);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Partial<ECUJob>>({
    vehicleName: '',
    serviceType: ECUServiceType.REPAIR,
    priority: 'Medium',
    description: '',
    dueDate: new Date().toISOString().split('T')[0],
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.vehicleName) return;

    const newJob: ECUJob = {
      id: `J-${100 + jobs.length + 1}`,
      vehicleId: 'temp',
      vehicleName: formData.vehicleName || '',
      serviceType: (formData.serviceType as ECUServiceType) || ECUServiceType.REPAIR,
      status: JobStatus.RECEIVED,
      description: formData.description || '',
      cost: 0,
      createdAt: new Date().toISOString(),
      dueDate: formData.dueDate || new Date().toISOString(),
      priority: (formData.priority as any) || 'Medium',
      technicianName: 'Unassigned'
    };

    setJobs([...jobs, newJob]);
    setIsModalOpen(false);
    setFormData({
      vehicleName: '',
      serviceType: ECUServiceType.REPAIR,
      priority: 'Medium',
      description: '',
      dueDate: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ECU Repair & Service Board</h1>
          <p className="mt-1 text-sm text-gray-500">Track repair jobs, remapping services, and diagnostics.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Job
        </button>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex h-full min-w-[1200px] space-x-4 pb-4">
          {COLUMNS.map((column) => {
            const columnJobs = jobs.filter(j => j.status === column.id);
            return (
              <div key={column.id} className={`flex-1 flex flex-col rounded-xl border ${column.color} min-w-[280px]`}>
                <div className="p-4 flex items-center justify-between border-b border-gray-200/50">
                  <h3 className="font-semibold text-gray-700 flex items-center">
                    {column.title}
                    <span className="ml-2 bg-white px-2 py-0.5 rounded-full text-xs border border-gray-200 text-gray-500">
                      {columnJobs.length}
                    </span>
                  </h3>
                </div>
                
                <div className="p-3 flex-1 overflow-y-auto space-y-3">
                  {columnJobs.map((job) => (
                    <div key={job.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-mono text-xs text-gray-400">#{job.id}</span>
                        <button className="text-gray-300 hover:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <h4 className="font-medium text-gray-900 mb-1">{job.vehicleName}</h4>
                      <p className="text-sm text-gray-500 mb-3 line-clamp-2">{job.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                         <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${getPriorityColor(job.priority)}`}>
                           {job.priority}
                         </span>
                         <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                           {job.serviceType}
                         </span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-50">
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          <span>{new Date(job.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                        </div>
                        {job.technicianName && (
                          <div className="flex items-center" title="Assigned Technician">
                             <div className="h-5 w-5 rounded-full bg-gray-200 flex items-center justify-center text-[9px] font-bold text-gray-600">
                               {job.technicianName.charAt(0)}
                             </div>
                             <span className="ml-1.5">{job.technicianName}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {columnJobs.length === 0 && (
                    <div className="h-32 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-sm">
                      No Jobs
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

       {/* Add Job Modal */}
       {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={() => setIsModalOpen(false)}></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">New Repair Job</h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-500">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Vehicle Name *</label>
                    <input type="text" name="vehicleName" value={formData.vehicleName} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" placeholder="e.g. BMW 320d" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Service Type</label>
                      <select name="serviceType" value={formData.serviceType} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white">
                        {Object.values(ECUServiceType).map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Priority</label>
                      <select name="priority" value={formData.priority} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white">
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Due Date</label>
                    <input type="date" name="dueDate" value={formData.dueDate} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" />
                  </div>
                   <div>
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea name="description" rows={3} value={formData.description} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" placeholder="Describe the issue..." />
                  </div>
                  <div className="mt-5 sm:mt-6">
                    <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none sm:text-sm">
                      Create Job
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};