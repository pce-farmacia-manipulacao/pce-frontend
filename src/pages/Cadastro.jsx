import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Login.css'; // Reutiliza o mesmo CSS do login

export default function Cadastro() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', { name, email, password, lgpdConsent: true });
      alert('Conta criada com sucesso! Faça login.');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao criar conta.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="logo-area">
          <h1>Homeofórmula</h1>
          <h2>Farmácia & Laboratório</h2>
        </div>
        <div className="text-area">
          <h3>Junte-se a nós e tenha suas fórmulas na palma da mão.</h3>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2>Crie sua conta</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleRegister}>
            <div className="input-group">
              <label>Nome Completo</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="input-group">
              <label>E-mail</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="input-group">
              <label>Senha</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn-primary">Cadastrar</button>
          </form>
          <button className="btn-secondary" style={{ marginTop: '15px' }} onClick={() => navigate('/')}>
            Voltar para o Login
          </button>
        </div>
      </div>
    </div>
  );
}