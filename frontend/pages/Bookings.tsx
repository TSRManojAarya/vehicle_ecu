import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  Check, 
  X,
  ChevronLeft,
  ChevronRight,
  Plus
} from 'lucide-react';
import { Booking } from '../types';

const MOCK_BOOKINGS: Booking[] = [
  { id: '1', customerName: 'John Doe', serviceType: 'Stage 1 Remap', date: '2023-10-26', time: '09:00', status: 'Confirmed', vehicleInfo: 'BMW 330i' },
  { id: '2', customerName: 'Jane Smith', serviceType: 'Diagnostics', date: '2023-10-26', time: '11:30', status: 'Pending', vehicleInfo: 'Audi Q5' },
  { id: '3', customerName: 'Robert Johnson', serviceType: 'DPF Delete', date: '2023-10-26', time: '14:00', status: 'Pending', vehicleInfo: 'Ford Transit' },
  { id: '4', customerName: 'Emily Davis', serviceType: 'Maintenance', date: '2023-10-27', time: '10:00', status: 'Confirmed', vehicleInfo: 'VW Golf' },
];

export const Bookings: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date('2023-10-26'));
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Partial<Booking>>({
    customerName: '',
    serviceType: '',
    date: selectedDate.toISOString().split('T')[0],
    time: '09:00',
    vehicleInfo: '',
  });

  const bookingsForDate = bookings.filter(
    b => b.date === selectedDate.toISOString().split('T')[0]
  );

  const handleStatusChange = (id: string, newStatus: 'Confirmed' | 'Cancelled') => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customerName || !formData.date) return;

    const newBooking: Booking = {
      id: Date.now().toString(),
      customerName: formData.customerName || '',
      serviceType: formData.serviceType || 'Diagnostics',
      date: formData.date || '',
      time: formData.time || '09:00',
      status: 'Pending',
      vehicleInfo: formData.vehicleInfo || '',
    };

    setBookings([...bookings, newBooking]);
    setIsModalOpen(false);
    setFormData({
      customerName: '',
      serviceType: '',
      date: selectedDate.toISOString().split('T')[0],
      time: '09:00',
      vehicleInfo: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bookings & Appointments</h1>
          <p className="mt-1 text-sm text-gray-500">Manage customer appointments and workshop schedule.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
           <div className="flex items-center bg-white border border-gray-300 rounded-md p-1 shadow-sm">
             <button 
               onClick={() => setSelectedDate(new Date(selectedDate.setDate(selectedDate.getDate() - 1)))}
               className="p-1 hover:bg-gray-100 rounded"
             >
               <ChevronLeft className="h-5 w-5 text-gray-500" />
             </button>
             <span className="px-3 font-medium text-gray-700 min-w-[120px] text-center">
               {selectedDate.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
             </span>
             <button 
               onClick={() => setSelectedDate(new Date(selectedDate.setDate(selectedDate.getDate() + 1)))}
               className="p-1 hover:bg-gray-100 rounded"
             >
               <ChevronRight className="h-5 w-5 text-gray-500" />
             </button>
           </div>
           <button 
             onClick={() => setIsModalOpen(true)}
             className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
           >
            <CalendarIcon className="h-4 w-4 mr-2" />
            New Booking
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Simple Calendar Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Calendar</h3>
            <div className="bg-gray-50 rounded-lg p-4 text-center text-gray-500 text-sm">
              [Full Calendar Widget Placeholder]
            </div>
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Waitlist</h4>
              <div className="space-y-3">
                 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                   <div>
                     <p className="text-sm font-medium text-gray-900">David Brown</p>
                     <p className="text-xs text-gray-500">Stage 2 Remap</p>
                   </div>
                   <button className="text-blue-600 text-xs font-medium hover:underline">Assign</button>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Schedule */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
             <div className="p-6 border-b border-gray-100">
               <h3 className="text-lg font-semibold text-gray-900">Schedule for {selectedDate.toLocaleDateString()}</h3>
             </div>
             
             <div className="divide-y divide-gray-100">
               {bookingsForDate.length === 0 ? (
                 <div className="p-8 text-center text-gray-500">
                   No bookings scheduled for this date.
                 </div>
               ) : (
                 bookingsForDate.map((booking) => (
                   <div key={booking.id} className="p-6 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row gap-4">
                     <div className="flex-shrink-0 w-24 flex flex-col items-center justify-center border-r border-gray-100 pr-4">
                       <span className="text-lg font-bold text-gray-900">{booking.time}</span>
                       <span className="text-xs text-gray-500">60 mins</span>
                     </div>
                     
                     <div className="flex-1">
                       <div className="flex items-center justify-between mb-2">
                         <h4 className="text-lg font-medium text-blue-600">{booking.serviceType}</h4>
                         <span className={`px-2 py-1 text-xs font-semibold rounded-full
                           ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                             booking.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                             'bg-yellow-100 text-yellow-800'}`}>
                           {booking.status}
                         </span>
                       </div>
                       
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                         <div className="flex items-center">
                           <User className="h-4 w-4 mr-2 text-gray-400" />
                           {booking.customerName}
                         </div>
                         <div className="flex items-center">
                           <CalendarIcon className="h-4 w-4 mr-2 text-gray-400" />
                           {booking.vehicleInfo}
                         </div>
                         <div className="flex items-center">
                           <Phone className="h-4 w-4 mr-2 text-gray-400" />
                           +1 (555) 123-4567
                         </div>
                       </div>
                     </div>
                     
                     {booking.status === 'Pending' && (
                       <div className="flex sm:flex-col gap-2 justify-center pl-4 border-l border-gray-100">
                         <button 
                           onClick={() => handleStatusChange(booking.id, 'Confirmed')}
                           className="p-2 bg-green-50 text-green-600 rounded-full hover:bg-green-100 transition-colors"
                           title="Confirm"
                         >
                           <Check className="h-5 w-5" />
                         </button>
                         <button 
                           onClick={() => handleStatusChange(booking.id, 'Cancelled')}
                           className="p-2 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition-colors"
                           title="Decline"
                         >
                           <X className="h-5 w-5" />
                         </button>
                       </div>
                     )}
                   </div>
                 ))
               )}
             </div>
          </div>
        </div>
      </div>

       {/* Add Booking Modal */}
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
                  <h3 className="text-lg leading-6 font-medium text-gray-900">New Booking</h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-500">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                   <div>
                    <label className="block text-sm font-medium text-gray-700">Customer Name *</label>
                    <input type="text" name="customerName" value={formData.customerName} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Service Type</label>
                    <input type="text" name="serviceType" value={formData.serviceType} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" placeholder="e.g. Stage 1 Remap" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Date *</label>
                      <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Time</label>
                      <input type="time" name="time" value={formData.time} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" />
                    </div>
                  </div>
                   <div>
                    <label className="block text-sm font-medium text-gray-700">Vehicle Info</label>
                    <input type="text" name="vehicleInfo" value={formData.vehicleInfo} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" placeholder="e.g. 2018 BMW 320d" />
                  </div>
                  <div className="mt-5 sm:mt-6">
                    <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none sm:text-sm">
                      Confirm Booking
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