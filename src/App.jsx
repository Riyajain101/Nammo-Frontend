

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { ProductProvider } from './context/ProductProvider';
import AppRoutes from './routes/AppRoutes';

function App() {

  return <ProductProvider>
      <AppRoutes />
    </ProductProvider>;

}

export default App