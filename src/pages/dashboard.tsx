import React from 'react';
import { useSelector } from 'react-redux';
import Link from 'next/link';

const DashboardPage: React.FC = () => {
  const user = useSelector((state) => state.user);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 p-4 text-white">
        <h1 className="text-xl font-bold">Dashboard</h1>
      </header>
      <main className="p-6">
        <h2 className="text-2xl font-bold mb-4">Hello, {user.name}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-4 shadow-md rounded">
            <h3 className="text-lg font-bold">Contacts</h3>
            <p>Manage your contacts effectively</p>
            <Link href="/contacts"><a className="text-blue-500">Go to Contacts</a></Link>
          </div>
          <div className="bg-white p-4 shadow-md rounded">
            <h3 className="text-lg font-bold">Leads</h3>
            <p>Track your leads status</p>
            <Link href="/leads"><a className="text-blue-500">Go to Leads</a></Link>
          </div>
          <div className="bg-white p-4 shadow-md rounded">
            <h3 className="text-lg font-bold">Tasks</h3>
            <p>Manage your tasks and schedule</p>
            <Link href="/tasks"><a className="text-blue-500">Go to Tasks</a></Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;