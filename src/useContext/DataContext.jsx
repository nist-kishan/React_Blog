import React, { createContext, useContext, useEffect, useState } from 'react';

const DataContext = createContext(null);

export default function DataProvider({ children }) {
  const [newBlog, setNewBlog] = useState([]);
  const [allBlog, setAllBlog] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/data/blog.json')
      .then((response) => response.json())
      .then((data) => {
        setAllBlog(data);
        setError('');
      })
      .catch((fetchError) => {
        console.error(fetchError);
        setError('Unable to load blog posts.');
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <DataContext.Provider value={{ newBlog, setNewBlog, allBlog, setAllBlog, isLoading, error }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
