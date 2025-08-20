import React from 'react';
import { Link } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  return (
    <aside className={`bg-gray-100 w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-200 ease-in-out`}>
      <nav>
        <ul>
          <li><Link to="/admin" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-600 hover:text-white">Dashboard</Link></li>
          <li><Link to="/admin/sunbeds" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-600 hover:text-white">Sun Beds</Link></li>
          <li><Link to="/admin/reviews" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-600 hover:text-white">Reviews</Link></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
