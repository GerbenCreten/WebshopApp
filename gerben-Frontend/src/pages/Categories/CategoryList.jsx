// src/pages/categories/CategoryList.jsx
import { useState, useMemo, useEffect } from 'react';
import useSWR from 'swr';
import { SimpleGrid } from '@chakra-ui/react';
import Category from '../../components/categories/Category';
import { getAll } from '../../api';
import { CATEGORY_DATA } from '../../api/mock_data';
import AsyncData from '../../components/AsyncData';

const CategoryList = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true); // 👈 1

  const {
    data: categoriesData = {},
    isLoading,
    error,
  } = useSWR('categories', getAll);

  const categories = categoriesData.items || [];
  console.log('Categories data:', categories); // 👈 Update this line for debugging

  const sortedCategories = Array.isArray(categories) ? categories.sort((a, b) =>
    a.name.toUpperCase().localeCompare(b.name.toUpperCase())
  ) : [];

  return (
    <AsyncData loading={isLoading} error={error}>
      <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(400px, 1fr))'>
        {sortedCategories.map((c) => (
          <div className='col' key={c.id}>
            <Category {...c} />
          </div>
        ))}
      </SimpleGrid>
    </AsyncData>
  );
};

export default CategoryList;
