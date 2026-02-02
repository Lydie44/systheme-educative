import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock } from 'react-icons/fa';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation simple
    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
      return;
    }
    
    console.log('Tentative de connexion avec:', email, password);
    
    // Créer un utilisateur simulé
    const userData = {
      email: email,
      name: email.split('@')[0],
      isLoggedIn: true,
      loginTime: new Date().toISOString()
    };
    
    // Stocker dans localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    console.log('Utilisateur stocké:', userData);
    
    // Rediriger vers le dashboard
    console.log('Redirection vers /dashboard');
    navigate('/dashboard');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>FORMULAIRE DE L'ETUDIANT</h2>
        <p style={styles.subtitle}>Entrez vos identifiants pour continuer</p>
        
        {error && (
          <div style={styles.error}>
             {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <FaUser style={styles.icon} />
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              placeholder="admin@ecole.fr"
              required
            />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <FaLock style={styles.icon} />
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              placeholder="Votre mot de passe"
              required
            />
          </div>
          
          <button type="submit" style={styles.button}>
            Se connecter
          </button>
        </form>
        
        <div style={styles.demoInfo}>
          <p> <strong>Pour tester :</strong> Utilisez un email et mot de passe de votre choix</p>
          <p>Exemple : test@exemple.com / 123456</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #ea66d2ff 0%, #ad82d9ff 100%)',
    padding: '20px',
  },
  card: {
    background: 'white',
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    width: '100%',
    maxWidth: '450px',
  },
  title: {
    textAlign: 'center',
    marginBottom: '10px',
    color: '#417cb7ff',
    fontSize: '28px',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#7f8c8d',
    fontSize: '16px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#555',
    fontSize: '14px',
  },
  icon: {
    color: '#667eea',
  },
  input: {
    padding: '15px',
    border: '2px solid #e1e5e9',
    borderRadius: '8px',
    fontSize: '16px',
    transition: 'all 0.3s',
  },
  button: {
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    padding: '16px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s',
    marginTop: '10px',
  },
  error: {
    backgroundColor: '#fee',
    color: '#c33',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '20px',
    textAlign: 'center',
    border: '1px solid #fcc',
  },
  demoInfo: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#666',
    borderLeft: '4px solid #667eea',
  },
};

export default LoginForm;