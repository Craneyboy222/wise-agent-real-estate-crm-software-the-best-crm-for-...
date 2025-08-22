import { useEffect, useState } from 'react';
import axios from 'axios';
import { User } from '../../types';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Error from '../../components/Error';

const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/api/users')
      .then(response => setUsers(response.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <Layout>
      <div className="p-4">
        <h1 className="text-2xl font-bold">User Management</h1>
        <ul>
          {users.map(user => (
            <li key={user.id}>
              <p>{user.name} ({user.email})</p>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
};

export default AdminUsers;
