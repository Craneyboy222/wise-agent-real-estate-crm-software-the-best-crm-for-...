import Layout from '../components/Layout';

const AdminDashboard = () => {
  return (
    <Layout>
      <div className="p-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p>Welcome to the admin dashboard. Use the navigation to manage users, products, and orders.</p>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
