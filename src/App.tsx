import { DataProvider } from '@/contexts/data';
import { Home } from '@/pages';

function App() {
  return (
    <DataProvider>
      <Home />
    </DataProvider>
  );
}

export default App;
