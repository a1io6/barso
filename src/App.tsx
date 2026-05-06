import { AppRoutes } from './routes/AppRoutes';
import { useScrollToTop } from './hooks/useScrollToTop';
import './App.scss';

function App() {
  useScrollToTop();

  return <AppRoutes />;
}

export default App;
