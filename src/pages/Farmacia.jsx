import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Farmacia.css';

export default function Farmacia() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  const fetchAllOrders = async () => {
    try {
      const token = localStorage.getItem('@Homeo:token');
      const response = await api.get('/orders/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchAllOrders(); }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('@Homeo:token');
      await api.patch(`/orders/${orderId}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAllOrders();
    } catch (err) {
      alert('Erro ao atualizar o pedido.');
    }
  };

  const handleLogout = () => { localStorage.clear(); navigate('/'); };

  // Separa os pedidos por coluna
  const pendentes = orders.filter(o => o.status === 'PENDENTE');
  const aprovados = orders.filter(o => o.status === 'APROVADO');
  const entregues = orders.filter(o => o.status === 'ENTREGUE');

  const renderCard = (order, nextStatus, btnLabel, btnColor) => (
    <div key={order.id} className="kanban-card">
      <h4>#{order.id.substring(0, 4)} - {order.user.name}</h4>
      <p>{order.items.length} itens - R$ {order.total.toFixed(2)}</p>
      {nextStatus && (
        <button style={{ backgroundColor: btnColor }} onClick={() => handleStatusChange(order.id, nextStatus)}>
          {btnLabel}
        </button>
      )}
    </div>
  );

  return (
    <div className="farmacia-container">
      <header className="header-farmacia">
        <h1>Painel do Farmacêutico (Kanban)</h1>
        <button onClick={handleLogout} className="btn-logout">Sair</button>
      </header>

      <div className="kanban-board">
        {/* Coluna Pendentes */}
        <div className="kanban-column">
          <h3>⏳ Pendentes ({pendentes.length})</h3>
          {pendentes.map(o => renderCard(o, 'APROVADO', 'Aprovar', '#4a7c22'))}
        </div>

        {/* Coluna Aprovados */}
        <div className="kanban-column">
          <h3>✅ Aprovados ({aprovados.length})</h3>
          {aprovados.map(o => renderCard(o, 'ENTREGUE', 'Marcar como Entregue', '#f39c12'))}
        </div>

        {/* Coluna Entregues */}
        <div className="kanban-column">
          <h3>📦 Entregues ({entregues.length})</h3>
          {entregues.map(o => renderCard(o, null, null, null))}
        </div>
      </div>
    </div>
  );
}