import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await api.post('/auth/login', { email, password });
      
      // Salva o token e os dados do usuário no navegador
      localStorage.setItem('@Homeo:token', response.data.token);
      localStorage.setItem('@Homeo:user', JSON.stringify(response.data.user));

     // Verifica o papel do usuário e redireciona para a tela correta
      if (response.data.user.role === 'FARMACEUTICO') {
        navigate('/painel-farmaceutico');
      } else {
        navigate('/area-cliente');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao fazer login. Tente novamente.');
    }
  };

  return (
    <div className="login-container">
      {/* Lado Esquerdo - Verde */}
      <div className="login-left">
        <div className="logo-area">
          <h1>Homeofórmula</h1>
          <h2>Farmácia & Laboratório</h2>
        </div>
        <div className="text-area">
          <h3>Suas fórmulas, seus pedidos e seu histórico em um só lugar.</h3>
          <ul>
            <li>✓ Repetição de pedidos em poucos cliques</li>
            <li>✓ Histórico completo e seguro</li>
            <li>✓ Validação de receitas integrada</li>
          </ul>
        </div>
      </div>

      {/* Lado Direito - Amarelo */}
      <div className="login-right">
        <div className="login-card">
          <h2>Acesse sua conta</h2>
          <p>Entre com seu e-mail e senha para continuar.</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>E-mail</label>
              <input 
                type="email" 
                placeholder="voce@exemplo.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Senha</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <a href="#" className="forgot-password">Esqueci minha senha</a>

            <button type="submit" className="btn-primary">Entrar</button>
          </form>

          <div className="divider">
            <span>ou</span>
          </div>

          {/* O botão de criar conta pode levar para uma futura Tela de Cadastro */}
          <button className="btn-secondary" onClick={() => navigate('/cadastro')}>
            Criar conta
          </button>

          <p className="lgpd-text">
            Ao entrar, você concorda com a Política de Privacidade e o tratamento de dados conforme a LGPD.
          </p>
        </div>
        
        <a href="#" className="pharmacist-link">É farmacêutico? Acessar painel profissional</a>
      </div>
    </div>
  );
}