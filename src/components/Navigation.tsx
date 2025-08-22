import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="flex space-x-4">
      <NavLink to="/dashboard" activeClassName="text-blue-500" className="hover:underline">Dashboard</NavLink>
      <NavLink to="/contacts" activeClassName="text-blue-500" className="hover:underline">Contacts</NavLink>
      <NavLink to="/leads" activeClassName="text-blue-500" className="hover:underline">Leads</NavLink>
      <NavLink to="/tasks" activeClassName="text-blue-500" className="hover:underline">Tasks</NavLink>
      <NavLink to="/email" activeClassName="text-blue-500" className="hover:underline">Email Marketing</NavLink>
    </nav>
  );
};

export default Navigation;