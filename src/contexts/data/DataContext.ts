import { createContext } from 'react';

export type DataContextType = {
  data: any;
  dispatchData: (value: any) => void;
};

const DataContext = createContext<DataContextType | undefined>(undefined);
export default DataContext;
