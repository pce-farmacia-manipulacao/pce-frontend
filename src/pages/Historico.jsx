import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Historico.css';

export default function Historico() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Estados para o Modal de Repetição
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [repeatError, setRepeatError] = useState('');
  const [repeatSuccess, setRepeatSuccess] = useState('');
  
  const navigate = useNavigate();

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem('@Homeo:token');
      if (!token) return navigate('/');

      const response = await api.get('/orders/history', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data);
    } catch (err) {
      setError('Erro ao carregar o histórico.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [navigate]);

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('pt-BR');
  const formatCurrency = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  // Função para confirmar a repetição no Backend
    const handleRepeatOrder = async () => {
    setRepeatError('');
    setRepeatSuccess('');
    
    try {
      const token = localStorage.getItem('@Homeo:token');
      
      // Pega o cupom que foi ativado na tela de Cupons
      const activeCoupon = localStorage.getItem('@Homeo:activeCoupon'); 

      // Envia o cupom no corpo da requisição
      const response = await api.post(`/orders/${selectedOrder.id}/repeat`, 
        { couponCode: activeCoupon }, // <-- Enviando o cupom
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      // Limpa o cupom do navegador, pois já foi usado
      localStorage.removeItem('@Homeo:activeCoupon');

      setRepeatSuccess(`Pedido repetido com sucesso! ${activeCoupon ? 'Cupom aplicado.' : ''}`);
      
      setTimeout(() => {
        setSelectedOrder(null);
        setRepeatSuccess('');
        fetchHistory();
      }, 3000);
      
    } catch (err) {
      setRepeatError(err.response?.data?.error || 'Erro ao repetir pedido.');
    }
  };

  return (
    <div className="historico-container">
      <header className="header">
        <button className="btn-back" onClick={() => navigate('/area-cliente')}>
          ← Voltar
        </button>
        <h1>Homeofórmula</h1>
        <div style={{ width: '60px' }}></div>
      </header>

      <main className="historico-content">
        <div className="historico-header">
          <h2>Histórico de Compras</h2>
          <p>Acompanhe seus pedidos anteriores e valide suas receitas.</p>
        </div>

        {loading && <p className="loading">Carregando pedidos...</p>}
        {error && <p className="error">{error}</p>}

        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Pedido #{order.id.substring(0, 4)}</h3>
                  <span className="order-date">{formatDate(order.createdAt)}</span>
                </div>
                <span className={`status-badge ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item.id} className="item-row">
                    <span>{item.quantity}x {item.productName}</span>
                    <span>{formatCurrency(item.price)}</span>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div className="order-total">
                  Total: <strong>{formatCurrency(order.total)}</strong>
                </div>
                <button 
                  className="btn-repeat"
                  onClick={() => setSelectedOrder(order)} // Abre o modal com esse pedido
                >
                  Repetir Pedido
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* MODAL DE REPETIÇÃO (T05) */}
      {selectedOrder && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Repetir Pedido #{selectedOrder.id.substring(0, 4)}</h2>
            <p>Revise os itens abaixo para o seu novo pedido.</p>

            <div className="modal-items">
              {selectedOrder.items.map((item) => (
                <div key={item.id} className="modal-item-row">
                  <div className="item-info">
                    <strong>{item.productName}</strong>
                    <span>Qtd: {item.quantity}</span>
                  </div>
                  <span>{formatCurrency(item.price)}</span>
                </div>
              ))}
            </div>

            <div className="modal-alert">
              <p>⚠️ <strong>Atenção à Receita:</strong> O farmacêutico fará a validação antes do envio.</p>
            </div>

            {repeatError && <div className="error-message">{repeatError}</div>}
            {repeatSuccess && <div className="success-message">{repeatSuccess}</div>}

            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => { setSelectedOrder(null); setRepeatError(''); }}>
                Cancelar
              </button>
              <button 
                className="btn-confirm" 
                onClick={handleRepeatOrder}
                disabled={repeatSuccess !== ''}
              >
                Confirmar Novo Pedido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}