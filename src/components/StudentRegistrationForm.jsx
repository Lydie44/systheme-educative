import { NavLink } from 'react-router-dom';
import { FaHome, FaUserPlus, FaUsers, FaFileAlt, FaSignOutAlt, FaSchool } from 'react-icons/fa';

function Sidebar() {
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
        <ul style={styles.navList}>
          <li style={styles.navItem}>
            <NavLink 
              to="/dashboard" 
              style={({ isActive }) => ({
                ...styles.navLink,
                ...(isActive ? styles.activeLink : {})
              })}
            >
              <FaHome style={styles.navIcon} />
              <span style={styles.navLabel}>Dashboard</span>
            </NavLink>
          </li>
          <li style={styles.navItem}>
            <NavLink 
              to="/dashboard/register" 
              style={({ isActive }) => ({
                ...styles.navLink,
                ...(isActive ? styles.activeLink : {})
              })}
            >
              <FaUserPlus style={styles.navIcon} />
              <span style={styles.navLabel}>Inscrire un étudiant</span>
            </NavLink>
          </li>
          <li style={styles.navItem}>
            <NavLink 
              to="/dashboard/students" 
              style={({ isActive }) => ({
                ...styles.navLink,
                ...(isActive ? styles.activeLink : {})
              })}
            >
              <FaUsers style={styles.navIcon} />
              <span style={styles.navLabel}>Liste des étudiants</span>
            </NavLink>
          </li>
          <li style={styles.navItem}>
            <NavLink 
              to="/dashboard/reports" 
              style={({ isActive }) => ({
                ...styles.navLink,
                ...(isActive ? styles.activeLink : {})
              })}
            >
              <FaFileAlt style={styles.navIcon} />
              <span style={styles.navLabel}>Bulletins</span>
            </NavLink>
          </li>
        </ul>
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

// Les styles restent les mêmes que dans la version précédente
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
    padding: '12px 20px',
    color: '#bdc3c7',
    textDecoration: 'none',
    transition: 'all 0.3s',
    borderLeft: '4px solid transparent',
    gap: '12px',
  },
  activeLink: {
    backgroundColor: '#34495e',
    color: '#3498db',
    borderLeft: '4px solid #3498db',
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
    backgroundColor: '#5c3b37ff',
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