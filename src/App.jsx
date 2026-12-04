import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import AreaCliente from './pages/AreaCliente';
import Historico from './pages/Historico';
import Cupons from './pages/Cupons';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/area-cliente" element={<AreaCliente />} />
        <Route path="/historico" element={<Historico />} />
        <Route path="/cupons" element={<Cupons />} />
      </Routes>
    </BrowserRouter>
  );
}