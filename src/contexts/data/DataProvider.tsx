import { dataReducer, defaultData } from '@/reducers/data';
import DataContext from './DataContext';
import { useReducer } from 'react';

export default function DataProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [data, dispatchData] = useReducer(dataReducer, defaultData);

  return (
    <DataContext.Provider value={{ data, dispatchData }}>
      {children}
    </DataContext.Provider>
  );
}
