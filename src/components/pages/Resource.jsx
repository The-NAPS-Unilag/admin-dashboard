import { useState } from 'react';
import { Search, ChevronDown, ChevronUp, SlidersVertical, X, Check, ChevronRight } from 'lucide-react';
import { Input } from '../ui/input';
import { Link } from 'react-router-dom';

const Resource = () => {
  const [resources, setResources] = useState([
    { id: 1, name: 'Jane Adelaja', email: 'xyz@example.com', matricNumber: '24/yycdr4', level: 200, status: 'Approved', department: 'Computer Science', phone: '080-123-4567', address: '123 Campus Road', joinDate: '12/09/2023' },
    { id: 2, name: 'Jane Adelaja', email: 'xyz@example.com', matricNumber: '24/yycdr4', level: 200, status: 'Approved', department: 'Computer Science', phone: '080-123-4567', address: '123 Campus Road', joinDate: '12/09/2023' },
    { id: 3, name: 'Jane Adelaja', email: 'xyz@example.com', matricNumber: '24/yycdr4', level: 200, status: 'Pending', department: 'Computer Science', phone: '080-123-4567', address: '123 Campus Road', joinDate: '12/09/2023' },
    { id: 4, name: 'Jane Adelaja', email: 'xyz@example.com', matricNumber: '24/yycdr4', level: 200, status: 'Approved', department: 'Computer Science', phone: '080-123-4567', address: '123 Campus Road', joinDate: '12/09/2023' },
    { id: 5, name: 'Jane Adelaja', email: 'xyz@example.com', matricNumber: '24/yycdr4', level: 200, status: 'Rejected', department: 'Computer Science', phone: '080-123-4567', address: '123 Campus Road', joinDate: '12/09/2023' },
    { id: 6, name: 'Jane Adelaja', email: 'xyz@example.com', matricNumber: '24/yycdr4', level: 200, status: 'Approved', department: 'Computer Science', phone: '080-123-4567', address: '123 Campus Road', joinDate: '12/09/2023' },
    { id: 7, name: 'Jane Adelaja', email: 'xyz@example.com', matricNumber: '24/yycdr4', level: 200, status: 'Rejected', department: 'Computer Science', phone: '080-123-4567', address: '123 Campus Road', joinDate: '12/09/2023' },
    { id: 8, name: 'Jane Adelaja', email: 'xyz@example.com', matricNumber: '24/yycdr4', level: 200, status: 'Approved', department: 'Computer Science', phone: '080-123-4567', address: '123 Campus Road', joinDate: '12/09/2023' },
    { id: 9, name: 'Jane Adelaja', email: 'xyz@example.com', matricNumber: '24/yycdr4', level: 200, status: 'Pending', department: 'Computer Science', phone: '080-123-4567', address: '123 Campus Road', joinDate: '12/09/2023' },
    { id: 10, name: 'Jane Adelaja', email: 'xyz@example.com', matricNumber: '24/yycdr4', level: 200, status: 'Approved', department: 'Computer Science', phone: '080-123-4567', address: '123 Campus Road', joinDate: '12/09/2023' },
  ]);

  // State for managing selected items
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  
  // State for expanded student details
  const [expandedStudent, setExpandedStudent] = useState(null);

  // Handle select all checkbox
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedItems([]);
    } else {
      setSelectedItems(resources.map(resource => resource.id));
    }
    setSelectAll(!selectAll);
  };

  // Handle individual item selection
  const handleSelectItem = (id) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(item => item !== id));
      setSelectAll(false);
    } else {
      setSelectedItems([...selectedItems, id]);
      if (selectedItems.length + 1 === resources.length) {
        setSelectAll(true);
      }
    }
  };

  // Toggle expanded student details
  const toggleStudentDetails = (id) => {
    if (expandedStudent === id) {
      setExpandedStudent(null);
    } else {
      setExpandedStudent(id);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
        return 'text-green-600';
      case 'Pending':
        return 'text-amber-500';
      case 'Rejected':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusDot = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-600';
      case 'Pending':
        return 'bg-amber-500';
      case 'Rejected':
        return 'bg-red-600';
      default:
        return 'bg-gray-600';
    }
  };

  return (
    <>
      <div className="flex h-screen bg-gray-100">

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="flex justify-between items-center px-6 py-4 bg-white border-b border-gray-200">
            <div className="text-2xl font-bold text-blue-600">Resource Management</div>
            <div className="relative inline-block">
              <Link to={"upload"} className="bg-blue-600  hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center mx-auto">
                <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4 4m4-4v12" />
                </svg>
                Upload Resources
              </Link>
            </div>
          </header>

          <main className="flex-1 overflow-auto bg-white">
            {/* Search Bar */}
            <div className="px-6 py-4 flex items-center border-b border-gray-200 gap-4">
  {/* Search Input */}
  <div className="relative flex-1">
    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
      <Search className="h-5 w-5 text-blue-600 cursor-pointer" />
    </div>
    <Input 
      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
      placeholder="Search for User by Name, Email Address, Matric Number..."
    />
  </div>

  {/* Filter Button */}
  <div className="border border-gray-300 rounded-md">
    <button className="flex items-center gap-2 px-4 py-1  hover:bg-gray-100 text-gray-700 rounded-md transition">
      Filter search <SlidersVertical size={16} />
    </button>
  </div>

  {/* Selected Items Display */}
  {selectedItems.length > 0 && (
    <div className="text-sm text-gray-600">
      {selectedItems.length} item{selectedItems.length !== 1 ? 's' : ''} selected
    </div>
  )}
</div>


            {/* Table */}
            <div className="px-6 py-4">
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                  <thead>
                    <tr className="bg-gray-100 text-left text-gray-600 text-sm">
                      <th className="py-3 px-4 font-medium w-10 relative">
                        <div className="flex items-center justify-center">
                          <input 
                            type="checkbox" 
                            className="rounded" 
                            checked={selectAll}
                            onChange={handleSelectAll}
                          />
                          {selectAll && (
                            <Check className="h-4 w-4 text-blue-600 absolute" />
                          )}
                        </div>
                      </th>
                      <th className="py-3 px-4 font-medium">Name</th>
                      <th className="py-3 px-4 font-medium">Email address</th>
                      <th className="py-3 px-4 font-medium">Matric Number</th>
                      <th className="py-3 px-4 font-medium">Level</th>
                      <th className="py-3 px-4 font-medium">Status</th>
                      <th className="py-3 px-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {resources.map((resource) => (
                      <>
                        <tr key={resource.id} className={`hover:bg-gray-50 ${expandedStudent === resource.id ? 'bg-blue-50' : ''}`}>
                          <td className="py-3 px-4 relative">
                            <div className="flex items-center justify-center">
                              <input 
                                type="checkbox" 
                                className="rounded" 
                                checked={selectedItems.includes(resource.id)}
                                onChange={() => handleSelectItem(resource.id)}
                              />
                              {selectedItems.includes(resource.id) && (
                                <Check className="h-4 w-4 text-blue-600 absolute" />
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4">{resource.name}</td>
                          <td className="py-3 px-4">{resource.email}</td>
                          <td className="py-3 px-4">{resource.matricNumber}</td>
                          <td className="py-3 px-4">{resource.level}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center">
                              <div className={`w-2 h-2 rounded-full ${getStatusDot(resource.status)} mr-2`}></div>
                              <span className={getStatusColor(resource.status)}>{resource.status}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <button 
                              onClick={() => toggleStudentDetails(resource.id)}
                              className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                            >
                              {expandedStudent === resource.id ? 'Hide Details' : 'View More'}
                              <ChevronRight className={`h-4 w-4 ml-1 transition-transform ${expandedStudent === resource.id ? 'rotate-90' : ''}`} />
                            </button>
                          </td>
                        </tr>
                        {expandedStudent === resource.id && (
                          <tr>
                            <td colSpan="7" className="bg-blue-50 px-8 py-4">
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <div>
                                  <div className="text-sm font-medium text-gray-500">Department</div>
                                  <div className="mt-1">{resource.department}</div>
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-gray-500">Phone</div>
                                  <div className="mt-1">{resource.phone}</div>
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-gray-500">Address</div>
                                  <div className="mt-1">{resource.address}</div>
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-gray-500">Join Date</div>
                                  <div className="mt-1">{resource.joinDate}</div>
                                </div>
                                <div className="col-span-2">
                                  <div className="text-sm font-medium text-gray-500">Student ID</div>
                                  <div className="mt-1">STU-{resource.id.toString().padStart(4, '0')}</div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 flex justify-between items-center border-t border-gray-200">
              <div className="text-sm text-gray-600">
                Showing {resources.length} resources
              </div>
              <div className="flex">
                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-md mr-2">
                  <ChevronUp className="h-4 w-4 text-gray-500" />
                </button>
                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-md">
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default Resource;