import { FaHome, FaUserPlus, FaUsers, FaFileAlt, FaSignOutAlt, FaSchool } from 'react-icons/fa';

function Sidebar({ onOpenRegistration }) {
  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <div style={styles.sidebar}>
      <div style={styles.logo}>
        <FaSchool style={styles.logoIcon} />
        <h2 style={styles.logoText}>Étudiant</h2>
      </div>
      
      <nav style={styles.nav}>
        <div style={styles.menuSection}>
          <h3 style={styles.menuTitle}>MENU</h3>
          <ul style={styles.navList}>
            <li style={styles.navItem}>
              <a href="/dashboard" style={styles.navLink}>
                <FaHome style={styles.navIcon} />
                <span style={styles.navLabel}>Dashboard</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <button onClick={onOpenRegistration} style={styles.navButton}>
                <FaUserPlus style={styles.navIcon} />
                <span style={styles.navLabel}>Inscrire un étudiant</span>
              </button>
            </li>
            <li style={styles.navItem}>
              <a href="#" style={styles.navLink}>
                <FaUsers style={styles.navIcon} />
                <span style={styles.navLabel}>Liste des étudiants</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="#" style={styles.navLink}>
                <FaFileAlt style={styles.navIcon} />
                <span style={styles.navLabel}>Bulletins</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>
      
      <div style={styles.footer}>
        <button onClick={handleLogout} style={styles.logoutButton}>
          <FaSignOutAlt style={styles.logoutIcon} />
          Déconnexion
        </button>
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: '250px',
    backgroundColor: '#2c3e50',
    color: 'white',
    height: '100vh',
    position: 'fixed',
    left: 0,
    top: 0,
    display: 'flex',
    flexDirection: 'column',
  },
  logo: {
    padding: '25px 20px',
    textAlign: 'center',
    borderBottom: '1px solid #34495e',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
  },
  logoIcon: {
    fontSize: '28px',
    color: '#3498db',
  },
  logoText: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 'bold',
  },
  nav: {
    flex: 1,
    padding: '20px 0',
  },
  menuSection: {
    padding: '0 20px',
  },
  menuTitle: {
    fontSize: '12px',
    color: '#7f8c8d',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '15px',
  },
  navList: {
    listStyle: 'none',
    padding: 0,
  },
  navItem: {
    marginBottom: '10px',
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 15px',
    color: '#bdc3c7',
    textDecoration: 'none',
    borderRadius: '6px',
    transition: 'all 0.3s',
    gap: '12px',
    width: '100%',
    textAlign: 'left',
    backgroundColor: 'transparent',
    border: 'none',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    cursor: 'pointer',
  },
  navButton: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 15px',
    color: '#bdc3c7',
    textDecoration: 'none',
    borderRadius: '6px',
    transition: 'all 0.3s',
    gap: '12px',
    width: '100%',
    textAlign: 'left',
    backgroundColor: 'transparent',
    border: 'none',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    cursor: 'pointer',
  },
  navIcon: {
    fontSize: '18px',
  },
  navLabel: {
    fontSize: '15px',
  },
  footer: {
    padding: '20px',
    borderTop: '1px solid #34495e',
  },
  logoutButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    width: '100%',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
  },
  logoutIcon: {
    fontSize: '16px',
  },
};

export default Sidebar;