import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaUsers, FaSchool, FaChartLine, FaTrophy, 
  FaHome, FaUserGraduate, FaChalkboardTeacher, 
  FaBook, FaCalendarAlt, FaCog, FaBars, FaTimes,
  FaUserCircle, FaSignOutAlt, FaUser, FaCaretDown, FaBell
} from 'react-icons/fa';

function Dashboard() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [userData, setUserData] = useState(null);
  const [notificationCount, setNotificationCount] = useState(3);

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté et récupérer ses données
    const user = localStorage.getItem('user');
    
    if (!user) {
      console.log('Aucun utilisateur connecté, redirection vers /');
      navigate('/');
    } else {
      const parsedUser = JSON.parse(user);
      console.log('Utilisateur connecté:', parsedUser);
      setUserData(parsedUser);
      
      // Si l'utilisateur n'a pas de nom complet, utiliser le nom d'utilisateur
      if (!parsedUser.nomComplet && parsedUser.username) {
        setUserData({
          ...parsedUser,
          nomComplet: parsedUser.username.charAt(0).toUpperCase() + parsedUser.username.slice(1)
        });
      }
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FaHome />, path: '/dashboard' },
    { id: 'students', label: 'Students', icon: <FaUserGraduate />, path: '/students' },
    { id: 'teachers', label: 'Professeur', icon: <FaChalkboardTeacher />, path: '/teachers' },
    
  ];

  const handleMenuItemClick = (itemId, itemPath) => {
    setActiveMenu(itemId);
    navigate(itemPath);
  };

  // Données par défaut si l'utilisateur n'est pas défini
  const defaultUser = {
    nomComplet: 'Administrateur',
    role: 'Admin',
    email: 'admin@systeme-educatif.com',
    avatarColor: '#34db7aff'
  };

  const currentUser = userData || defaultUser;

  return (
    <div style={styles.container}>
      {/* Barre de navigation supérieure */}
      <div style={styles.navbar}>
        <div style={styles.navLeft}>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
            style={styles.menuToggle}
          >
            {isSidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
          <h1 style={styles.logo}>Gestion De l'Etudiant</h1>
        </div>
        
        {/* Section droite avec notifications et profil */}
        <div style={styles.navRight}>
          {/* Bouton notifications */}
          <div style={styles.notificationContainer}>
            <button style={styles.notificationButton}>
              <FaBell />
              {notificationCount > 0 && (
                <span style={styles.notificationBadge}>{notificationCount}</span>
              )}
            </button>
          </div>
          
          {/* Profil utilisateur avec menu déroulant */}
          <div style={styles.profileContainer}>
            <button 
              style={styles.profileButton}
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <div style={styles.profileInfo}>
                <div style={{
                  ...styles.profileAvatar,
                  backgroundColor: currentUser.avatarColor || '#db34acff'
                }}>
                  {currentUser.nomComplet ? currentUser.nomComplet.charAt(0).toUpperCase() : 'A'}
                </div>
                <div style={styles.profileText}>
                  <span style={styles.profileName}>
                    {currentUser.nomComplet}
                  </span>
                  <span style={styles.profileRole}>
                    {currentUser.role || 'Utilisateur'}
                  </span>
                </div>
                <FaCaretDown style={{
                  marginLeft: '10px',
                  color: '#7f8c8d',
                  transition: 'transform 0.3s',
                  transform: showUserMenu ? 'rotate(180deg)' : 'rotate(0deg)'
                }} />
              </div>
            </button>
            
            {/* Menu déroulant utilisateur */}
            {showUserMenu && (
              <div style={styles.dropdownMenu}>
                <div style={styles.dropdownHeader}>
                  <div style={{
                    ...styles.dropdownAvatar,
                    backgroundColor: currentUser.avatarColor || '#794776ff'
                  }}>
                    {currentUser.nomComplet ? currentUser.nomComplet.charAt(0).toUpperCase() : 'A'}
                  </div>
                  <div>
                    <h4 style={styles.dropdownName}>{currentUser.nomComplet}</h4>
                    <p style={styles.dropdownEmail}>
                      {currentUser.email || 'email@exemple.com'}
                    </p>
                  </div>
                </div>
                
                <div style={styles.dropdownDivider}></div>
                
                <button style={styles.dropdownItem}>
                  <FaUser style={styles.dropdownIcon} />
                  <span>Mon profil</span>
                </button>
                <button style={styles.dropdownItem}>
                  <FaCog style={styles.dropdownIcon} />
                  <span>Paramètres</span>
                </button>
                
                <div style={styles.dropdownDivider}></div>
                
                <button 
                  style={{...styles.dropdownItem, color: '#382a29ff'}}
                  onClick={handleLogout}
                >
                  <FaSignOutAlt style={styles.dropdownIcon} />
                  <span>Déconnexion</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Contenu principal avec sidebar */}
      <div style={styles.mainContent}>
        {/* Sidebar */}
        <aside style={{
          ...styles.sidebar,
          width: isSidebarOpen ? '250px' : '0px',
          padding: isSidebarOpen ? '20px' : '0px',
          overflow: 'hidden',
        }}>
          {isSidebarOpen && (
            <>
              {/* En-tête sidebar */}
              <div style={styles.sidebarHeader}>
                <div style={styles.userInfo}>
                  <div style={styles.avatar}>
                    <FaUserCircle style={{ fontSize: '40px', color: currentUser.avatarColor || '#3498db' }} />
                  </div>
                  <div>
                    <h4 style={styles.userName}>{currentUser.nomComplet}</h4>
                    <p style={styles.userRole}>{currentUser.role || 'Utilisateur'}</p>
                  </div>
                </div>
              </div>
              
              {/* Menu */}
              <nav style={styles.menu}>
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    style={{
                      ...styles.menuItem,
                      ...(activeMenu === item.id ? styles.activeMenuItem : {})
                    }}
                    onClick={() => handleMenuItemClick(item.id, item.path)}
                  >
                    <span style={styles.menuIcon}>{item.icon}</span>
                    <span style={styles.menuLabel}>{item.label}</span>
                  </button>
                ))}
              </nav>
              
              {/* Footer sidebar */}
              <div style={styles.sidebarFooter}>
                <div style={styles.systemInfo}>
                  <p style={styles.systemStatus}>
                    Système: <span style={styles.statusOnline}>● En ligne</span>
                  </p>
                  <p style={styles.systemVersion}>v1.0.0</p>
                </div>
              </div>
            </>
          )}
        </aside>
        
        {/* Contenu principal */}
        <main style={{
          ...styles.main,
          marginLeft: isSidebarOpen ? '250px' : '0px',
          transition: 'margin-left 0.3s ease',
        }}>
          <div style={styles.header}>
            <h2>Tableau de Bord</h2>
            <p>Bienvenue, {currentUser.nomComplet} ! Gestion Etudiant</p>
          </div>
          
          {/* Statistiques */}
          <div style={styles.statsGrid}>
          
          </div>
          
          {/* Sections */}
          <div style={styles.sections}>
            <div style={styles.section}>
              <h3> Actions Rapides</h3>
              <div style={styles.actions}>
                <button 
                  onClick={() => navigate('/students')}
                  style={styles.actionButton}
                >
                  Gérer les étudiants
                </button>
                <button style={styles.actionButton}>Générer le bulletin</button>
                <button style={styles.actionButton}>Voir les statistiques</button>
                
              </div>
            </div>
            
            <div style={styles.section}>
              <h3> Prochaines Échéances</h3>
              <ul style={styles.list}>
                <li style={styles.listItem}>Examens de mathématiques - 20 JANVIER</li>
                <li style={styles.listItem}>Réunion des professeurs - 16 JANVIER</li>
                <li style={styles.listItem}>Publication des bulletins - 26 JANVIER</li>
              </ul>
            </div>
          </div>
          
          {/* Activités récentes */}
          <div style={styles.section}>
            <h3> Activités Récentes</h3>
            <div style={styles.activities}>
              <div style={styles.activityItem}>
                <div style={styles.activityIcon}>👤</div>
                <div style={styles.activityContent}>
                  <p><strong>Marielle</strong> a été ajouté(e) en  A</p>
                  <span style={styles.activityTime}>Il y a 2 heures</span>
                </div>
              </div>
              <div style={styles.activityItem}>
                <div style={styles.activityIcon}></div>
                <div style={styles.activityContent}>
                  <p>Notes de mathématiques mises à jour pour le 2ème trimestre</p>
                  <span style={styles.activityTime}>Il y a 4 heures</span>
                </div>
              </div>
              <div style={styles.activityItem}>
                <div style={styles.activityIcon}>📅</div>
                <div style={styles.activityContent}>
                  <p>Réunion parents-professeurs planifiée pour le 20 décembre</p>
                  <span style={styles.activityTime}>Il y a 1 jour</span>
                </div>
              </div>
            </div>
          </div>
          
          <div style={styles.footer}>
            <p>Système de Gestion Étudiant </p>
          </div>
        </main>
      </div>
      
      {/* Overlay pour fermer le menu utilisateur en cliquant à l'extérieur */}
      {showUserMenu && (
        <div 
          style={styles.overlay}
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f7fa',
    display: 'flex',
    flexDirection: 'column',
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    backgroundColor: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    zIndex: 1000,
    position: 'sticky',
    top: 0,
  },
  navLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  menuToggle: {
    background: 'none',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    color: '#2c3e50',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    transition: 'background-color 0.2s',
  },
  logo: {
    margin: 0,
    color: '#2c3e50',
    fontSize: '1.5rem',
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  notificationContainer: {
    position: 'relative',
  },
  notificationButton: {
    background: 'none',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    color: '#2c3e50',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: '5px',
    right: '5px',
    backgroundColor: '#b28985ff',
    color: 'white',
    borderRadius: '50%',
    width: '18px',
    height: '18px',
    fontSize: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
  },
  profileContainer: {
    position: 'relative',
  },
  profileButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '5px',
    borderRadius: '8px',
    transition: 'background-color 0.2s',
  },
  profileInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  profileAvatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '18px',
  },
  profileText: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  profileName: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#2c3e50',
  },
  profileRole: {
    fontSize: '12px',
    color: '#7f8c8d',
  },
  dropdownMenu: {
    position: 'absolute',
    top: '100%',
    right: 0,
    width: '280px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 5px 20px rgba(0,0,0,0.15)',
    zIndex: 1001,
    overflow: 'hidden',
    marginTop: '10px',
  },
  dropdownHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
  },
  dropdownAvatar: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '20px',
  },
  dropdownName: {
    margin: 0,
    fontSize: '16px',
    fontWeight: '600',
    color: '#2c3e50',
  },
  dropdownEmail: {
    margin: '5px 0 0 0',
    fontSize: '12px',
    color: '#7f8c8d',
  },
  dropdownDivider: {
    height: '1px',
    backgroundColor: '#eee',
    margin: '0',
  },
  dropdownItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    width: '100%',
    padding: '15px 20px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
    fontSize: '14px',
    color: '#2c3e50',
    transition: 'background-color 0.2s',
  },
  dropdownIcon: {
    fontSize: '16px',
    color: '#7f8c8d',
  },
  mainContent: {
    display: 'flex',
    flex: 1,
    position: 'relative',
  },
  sidebar: {
    backgroundColor: 'white',
    boxShadow: '2px 0 10px rgba(0,0,0,0.05)',
    position: 'fixed',
    top: '70px',
    left: 0,
    bottom: 0,
    overflowY: 'auto',
    transition: 'all 0.3s ease',
    zIndex: 900,
  },
  sidebarHeader: {
    padding: '20px 0',
    borderBottom: '1px solid #eee',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  avatar: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#3498db',
  },
  userName: {
    margin: 0,
    fontSize: '16px',
    fontWeight: '600',
  },
  userRole: {
    margin: 0,
    fontSize: '12px',
    color: '#7f8c8d',
  },
  menu: {
    padding: '20px 0',
  },
  menuItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    width: '100%',
    padding: '15px 20px',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
    fontSize: '16px',
    color: '#2c3e50',
    transition: 'all 0.2s',
    borderRadius: '8px',
    marginBottom: '5px',
  },
  activeMenuItem: {
    backgroundColor: '#3498db15',
    color: '#b7db34ff',
    fontWeight: '600',
  },
  menuIcon: {
    fontSize: '18px',
    width: '24px',
  },
  menuLabel: {
    flex: 1,
  },
  sidebarFooter: {
    marginTop: 'auto',
    padding: '20px 0',
    borderTop: '1px solid #eee',
  },
  systemInfo: {
    fontSize: '12px',
    color: '#7f8c8d',
  },
  systemStatus: {
    margin: '0 0 5px 0',
  },
  statusOnline: {
    color: '#2e70ccff',
    fontWeight: '600',
  },
  systemVersion: {
    margin: 0,
  },
  main: {
    flex: 1,
    padding: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
    transition: 'margin-left 0.3s ease',
  },
  header: {
    textAlign: 'left',
    marginBottom: '40px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  statCard: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  statIcon: {
    width: '60px',
    height: '60px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
  },
  sections: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
    marginBottom: '40px',
  },
  section: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    marginBottom: '30px',
  },
  actions: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
    marginTop: '20px',
  },
  actionButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '15px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    marginTop: '20px',
  },
  listItem: {
    padding: '12px 0',
    borderBottom: '1px solid #eee',
  },
  activities: {
    marginTop: '20px',
  },
  activityItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '15px',
    padding: '15px 0',
    borderBottom: '1px solid #eee',
  },
  activityIcon: {
    fontSize: '20px',
    width: '40px',
    height: '40px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityContent: {
    flex: 1,
  },
  activityTime: {
    fontSize: '12px',
    color: '#7f8c8d',
  },
  footer: {
    textAlign: 'center',
    color: '#7f8c8d',
    padding: '20px',
    marginTop: '40px',
    borderTop: '1px solid #e9ecef',
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
    backgroundColor: 'transparent',
  },
};

export default Dashboard;