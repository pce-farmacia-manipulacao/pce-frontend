import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AreaCliente.css';

export default function AreaCliente() {
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Pega os dados do usuário salvos no login
    const userJson = localStorage.getItem('@Homeo:user');
    if (userJson) {
      const user = JSON.parse(userJson);
      setUserName(user.name.split(' ')[0]); // Pega só o primeiro nome
    } else {
      // Se não tiver usuário logado, volta pro login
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
        <div className="logo">
          <h1>Homeofórmula</h1>
        </div>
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

        {/* Alerta de Receita (Mockup) */}
        <div className="alert-receita">
          <p>⚠️ Sua receita vence em 5 dias. Já pensou em renovar?</p>
          <button>Renovar agora</button>
        </div>

        {/* Grid de Cards */}
        <div className="cards-grid">
          
          <div className="card" onClick={() => navigate('/cupons')}>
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