import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Order from './pages/order';
import BasicPage from './pages/basic';
import Chungsuc from './pages/chungsuc';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/order" element={<Order />} />
        <Route path="/basic" element={<BasicPage />} />
        <Route path="/chungsuc" element={<Chungsuc />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

