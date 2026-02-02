import { useEffect, useState } from 'react';
import { FaUserCircle, FaBell } from 'react-icons/fa';

function Navbar() {
  const [user, setUser] = useState(null);
  const [time, setTime] = useState('');

  useEffect(() => {
    // Récupérer l'utilisateur
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    
    // Mettre à jour l'heure
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000); // Mise à jour chaque minute
    
    return () => clearInterval(interval);
  }, []);

  if (!user) return null;

  return (
    <div style={styles.navbar}>
      <div style={styles.left}>
        <h2 style={styles.title}>Tableau de bord</h2>
      </div>
      
      <div style={styles.right}>
        <div style={styles.time}>
          <span style={styles.timeText}>{time}</span>
        </div>
        
        <div style={styles.notification}>
          <FaBell style={styles.notificationIcon} />
        </div>
        
        <div style={styles.user}>
          <FaUserCircle style={styles.userIcon} />
          <div style={styles.userInfo}>
            <span style={styles.userName}>{user.name}</span>
            <span style={styles.userEmail}>{user.email}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: '0 30px',
    height: '70px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'fixed',
    top: 0,
    right: 0,
    left: '250px',
    zIndex: 100,
  },
  left: {
    flex: 1,
  },
  title: {
    margin: 0,
    color: '#2c3e50',
    fontSize: '24px',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '25px',
  },
  time: {
    backgroundColor: '#f8f9fa',
    padding: '8px 15px',
    borderRadius: '20px',
    border: '1px solid #e9ecef',
  },
  timeText: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#2c3e50',
  },
  notification: {
    fontSize: '20px',
    color: '#7f8c8d',
    cursor: 'pointer',
  },
  notificationIcon: {
    fontSize: '20px',
  },
  user: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  userIcon: {
    fontSize: '36px',
    color: '#3498db',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  userName: {
    fontWeight: 'bold',
    fontSize: '14px',
    color: '#2c3e50',
  },
  userEmail: {
    fontSize: '12px',
    color: '#7f8c8d',
  },
};

export default Navbar;