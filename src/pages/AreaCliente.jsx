import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AreaCliente.css';

export default function AreaCliente() {
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const userJson = localStorage.getItem('@Homeo:user');
    if (userJson) {
      const user = JSON.parse(userJson);
      setUserName(user.name.split(' ')[0]);
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="area-container">
      <header className="header">
        <div className="logo"><h1>Homeofórmula</h1></div>
        <div className="user-info">
          <span>Olá, {userName}</span>
          <button onClick={handleLogout} className="btn-logout">Sair</button>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-text">
          <h2>Área do Cliente</h2>
          <p>O que você precisa hoje?</p>
        </div>

        {/* Banner Alterado */}
        <div className="alert-receita">
          <p>👋 Olá, seja sempre bem-vindo, {userName}!</p>
          <button onClick={() => alert('Fluxo de Nova Solicitação em construção!')}>Nova solicitação</button>
        </div>

        <div className="cards-grid">
          {/* Card Repetir Pedido -> Vai para Histórico */}
          <div className="card" onClick={() => navigate('/historico')}>
            <div className="card-icon yellow"></div>
            <h3>Repetir Pedido</h3>
            <p>Refaça um pedido anterior em poucos cliques.</p>
          </div>

          <div className="card" onClick={() => navigate('/historico')}>
            <div className="card-icon light-green"></div>
            <h3>Histórico</h3>
            <p>Acompanhe suas compras e receitas validadas.</p>
          </div>

          <div className="card" onClick={() => navigate('/cupons')}>
            <div className="card-icon dark-green"></div>
            <h3>Cupons</h3>
            <p>Veja descontos e promoções exclusivas.</p>
          </div>
        </div>
      </main>
    </div>
  );
}