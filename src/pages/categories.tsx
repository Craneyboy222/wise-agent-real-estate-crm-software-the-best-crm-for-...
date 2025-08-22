import { useEffect, useState } from 'react';
import axios from 'axios';
import { Category } from '../types';
import Layout from '../components/Layout';
import Loading from '../components/Loading';
import Error from '../components/Error';
import Link from 'next/link';

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/api/categories')
      .then(response => setCategories(response.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <Layout>
      <div className="p-4">
        <h1 className="text-2xl font-bold">Categories</h1>
        <ul>
          {categories.map(category => (
            <li key={category.id}>
              <Link href={`/categories/${category.id}`}>
                <a className="text-blue-500">{category.name}</a>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
};

export default Categories;
