import { useState, useEffect } from 'react';
import { getCategories } from '../utils/api';

const Accessories = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoriesData = await getCategories();
        const accessoriesCat = categoriesData.find(c => c.slug === 'accessories');
        if (accessoriesCat) {
          setCategories([accessoriesCat]);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Accessories
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Complete your eyewear collection with our accessories
          </p>
        </div>

        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Accessories coming soon! Check back later for cases, cleaning kits, and more.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Accessories;
