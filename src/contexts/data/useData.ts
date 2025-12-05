import { useContext } from 'react';
import type { DataContextType } from './DataContext';
import DataContext from './DataContext';

const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};

export default useData;
