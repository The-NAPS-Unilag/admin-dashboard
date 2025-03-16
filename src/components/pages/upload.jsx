import { useState } from 'react';
import { Input } from '../ui/input';
import { Search,SlidersVertical } from 'lucide-react';
const Upload = () => {
  const [resourceName, setResourceName] = useState('xyz');
  const [userName, setUserName] = useState('Anabelle Joel');
  
  return (
    <div className="bg-white min-h-screen p-8">
      <h1 className="text-2xl font-bold text-blue-600 mb-6">Resource Management</h1>
      
      {/* Search Bar & input */}
      <div className="px-6 py-4 flex items-center gap-4">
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

 
</div>

      
      {/* Form  */}
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Resource Name</label>
          <input 
            type="text" 
            value={resourceName}
            onChange={(e) => setResourceName(e.target.value)}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        {/* Current Level */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Current Level</label>
          <input 
            type="text" 
            value="200 Level"
            readOnly
            className="w-full border p-2 rounded bg-gray-50 cursor-not-allowed"
          />
        </div>
        
        {/* File Upload Area */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 mb-6 text-center">
          <p className="text-gray-600 mb-4">Drag your documents, photos or videos here to start uploading</p>
          
          <div className="relative inline-block">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center mx-auto hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4 4m4-4v12" />
              </svg>
              Upload Files
            </button>
          </div>
        </div>
        
        {/* User Name Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">User Name</label>
          <input 
            type="text" 
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

export default Upload;