import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import AreaCliente from './pages/AreaCliente';
import Historico from './pages/Historico';
import Cupons from './pages/Cupons';
import Farmacia from './pages/Farmacia';


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/area-cliente" element={<AreaCliente />} />
        <Route path="/historico" element={<Historico />} />
        <Route path="/cupons" element={<Cupons />} />
        <Route path="/painel-farmaceutico" element={<Farmacia />} />
        <Route path="/cadastro" element={<Cadastro />} />
      </Routes>
    </BrowserRouter>
  );
}