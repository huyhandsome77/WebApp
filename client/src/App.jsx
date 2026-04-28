import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Order from './pages/order';
import BasicPage from './pages/basic';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/order" element={<Order />} />
        <Route path="/basic" element={<BasicPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

