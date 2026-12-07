import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Cupons.css';

export default function Cupons() {
  const [coupons, setCoupons] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const token = localStorage.getItem('@Homeo:token');
        const response = await api.get('/coupons', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCoupons(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCoupons();
  }, []);

  const handleAtivarCupom = (couponCode) => {
    localStorage.setItem('@Homeo:activeCoupon', couponCode);
    alert(`Cupom ${couponCode} ativado para sua próxima compra!`);
  };

  return (
    <div className="cupons-container">
      <header className="header">
        <button className="btn-back" onClick={() => navigate('/area-cliente')}>← Voltar</button>
        <h1>Homeofórmula</h1>
        <div style={{ width: '60px' }}></div>
      </header>

      <main className="cupons-content">
        <h2>Promoções e Cupons</h2>
        <p>Veja descontos e promoções exclusivas para você.</p>

        <div className="coupons-grid">
          {coupons.map((coupon) => (
            <div key={coupon.id} className="coupon-card">
              <div className="coupon-info">
                <h3>{coupon.code}</h3>
                <p>Desconto de {coupon.discount}%</p>
                <span>Válido até: {new Date(coupon.expiresAt).toLocaleDateString('pt-BR')}</span>
              </div>
              <div className="coupon-icon">🎟️</div>
              <button onClick={() => handleAtivarCupom(coupon.code)}>Ativar</button>
            </div>
          ))}
          {coupons.length === 0 && <p>Nenhum cupom disponível no momento.</p>}
        </div>
      </main>
    </div>
  );
}