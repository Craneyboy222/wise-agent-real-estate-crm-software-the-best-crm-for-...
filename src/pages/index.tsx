import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';

const IndexPage: React.FC = () => {
  const router = useRouter();
  const user = useSelector((state) => state.user);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 p-4 text-white">
        <h1 className="text-xl font-bold">Enterprise Application</h1>
      </header>
      <main className="p-6">
        {user ? (
          <>
            <h2 className="text-2xl font-bold mb-4">Welcome, {user.name}</h2>
            <nav>
              <ul className="flex space-x-4">
                <li><Link href="/dashboard"><a className="text-blue-500">Dashboard</a></Link></li>
                <li><Link href="/contacts"><a className="text-blue-500">Contacts</a></Link></li>
                <li><Link href="/leads"><a className="text-blue-500">Leads</a></Link></li>
                <li><Link href="/tasks"><a className="text-blue-500">Tasks</a></Link></li>
              </ul>
            </nav>
          </>
        ) : (
          <div>
            <p>Please <Link href="/login"><a className="text-blue-500">login</a></Link> to access the application.</p>
            <button onClick={() => router.push('/register')} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">Register</button>
          </div>
        )}
      </main>
    </div>
  );
};

export default IndexPage;