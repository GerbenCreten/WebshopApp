// src/pages/categories/CategoryList.jsx
import { useState, useMemo, useEffect, useContext } from 'react';
import useSWR from 'swr';
import { SimpleGrid } from '@chakra-ui/react';
import Category from '../../components/categories/Category';
import { getAll } from '../../api';
import AsyncData from '../../components/AsyncData';
import { ThemeContext } from '../../contexts/Theme.context';

const CategoryList = () => {
  const { theme } = useContext(ThemeContext);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true); 

  const {
    data: categoriesData = {},
    isLoading,
    error,
  } = useSWR('categories', getAll);

  const categories = categoriesData.items || [];
  console.log('Categories data:', categories);

  const sortedCategories = Array.isArray(categories) ? categories.sort((a, b) =>
    a.name.toUpperCase().localeCompare(b.name.toUpperCase())
  ) : [];

  return (
    <AsyncData loading={isLoading} error={error}>
      <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(400px, 1fr))' bg={theme === 'dark' ? 'gray.700' : 'gray.100'} textColor={theme === 'dark' ? 'white' : 'black'}>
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
