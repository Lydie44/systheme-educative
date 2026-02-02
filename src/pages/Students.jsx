import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaSearch, FaUserPlus, FaFilter, FaDownload,
  FaEdit, FaTrash, FaEye, FaEnvelope, FaTimes, FaCheck,
  FaGraduationCap, FaFileAlt, FaChartLine, FaPlus, FaPrint,
  FaHome, FaUserCircle, FaSignOutAlt, FaUser, FaCaretDown, FaBell,
  FaArrowLeft, FaFilePdf
} from 'react-icons/fa';

function Students() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFiliere, setSelectedFiliere] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showNotesForm, setShowNotesForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showBulletin, setShowBulletin] = useState(false);
  const [newStudent, setNewStudent] = useState({
    nom: '',
    prenom: '',
    filiere: 'Informatique',
    email: '',
    dateNaissance: '',
    anneeEtude: '1'
  });

  // États pour le profil
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [userData, setUserData] = useState(null);
  const [notificationCount, setNotificationCount] = useState(3);

  // État pour le modal des bulletins
  const [showBulletinModal, setShowBulletinModal] = useState(false);
  const [bulletinFilter, setBulletinFilter] = useState({
    filiere: 'all',
    lot: 'all'
  });

  const bulletinRef = useRef();

  useEffect(() => {
    // Récupérer les données utilisateur
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/');
    } else {
      const parsedUser = JSON.parse(user);
      setUserData(parsedUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleMenuItemClick = (itemPath) => {
    navigate(itemPath);
  };

  // Données par défaut pour l'utilisateur
  const defaultUser = {
    nomComplet: 'Administrateur',
    role: 'Admin',
    email: 'admin@systeme-educatif.com',
    avatarColor: '#3498db'
  };

  const currentUser = userData || defaultUser;

  // Données simulées des bulletins
  const [bulletinsData] = useState([
    { id: 1, etudiant: 'Jean Dupont', filiere: 'Informatique', lot: '2023-2024', moyenne: 15.5, date: '15/12/2023' },
    { id: 2, etudiant: 'Marie Martin', filiere: 'Mathématiques', lot: '2023-2024', moyenne: 14.2, date: '15/12/2023' },
    { id: 3, etudiant: 'Pierre Bernard', filiere: 'Physique', lot: '2023-2024', moyenne: 16.8, date: '15/12/2023' },
    { id: 4, etudiant: 'Sophie Thomas', filiere: 'Informatique', lot: '2022-2023', moyenne: 17.1, date: '15/06/2023' },
    { id: 5, etudiant: 'Luc Petit', filiere: 'Chimie', lot: '2023-2024', moyenne: 13.7, date: '15/12/2023' },
    
  ]);

  // Matières disponibles par filière
  const matieresParFiliere = {
    'Informatique': ['Algorithmique', 'Programmation', 'Bases de données', 'Réseaux', 'Systèmes d\'exploitation', 'Mathématiques'],
    'Mathématiques': ['Algèbre', 'Analyse', 'Probabilités', 'Statistiques', 'Géométrie', 'Calcul différentiel'],
    'Physique': ['Mécanique', 'Électromagnétisme', 'Thermodynamique', 'Optique', 'Physique quantique', 'Physique nucléaire'],
    'Chimie': ['Chimie organique', 'Chimie inorganique', 'Biochimie', 'Chimie analytique', 'Chimie physique', 'Chimie des matériaux'],
    'Biologie': ['Biologie cellulaire', 'Génétique', 'Biochimie', 'Physiologie', 'Écologie', 'Microbiologie'],
    'Économie': ['Microéconomie', 'Macroéconomie', 'Économétrie', 'Finance', 'Comptabilité', 'Management'],
    'Droit': ['Droit civil', 'Droit pénal', 'Droit administratif', 'Droit constitutionnel', 'Droit des affaires', 'Droit international'],
    'Lettres': ['Littérature française', 'Littérature comparée', 'Linguistique', 'Philosophie', 'Histoire littéraire', 'Stylistique'],
    'Histoire': ['Histoire ancienne', 'Histoire médiévale', 'Histoire moderne', 'Histoire contemporaine', 'Historiographie', 'Histoire des arts']
  };

  // Données simulées des étudiants universitaires avec notes
  const [studentsData, setStudentsData] = useState([
    { 
      id: 1, 
      nom: 'Dupont', 
      prenom: 'Jean', 
      filiere: 'Informatique', 
      email: 'jean.dupont@univ.fr', 
      dateNaissance: '15/03/2000', 
      anneeEtude: '3',
      notes: [
        { matiere: 'Algorithmique', note: 15, coefficient: 2, date: '15/10/2023' },
        { matiere: 'Programmation', note: 17, coefficient: 3, date: '20/10/2023' },
        { matiere: 'Bases de données', note: 14, coefficient: 2, date: '25/10/2023' }
      ]
    },
    
    { 
      id: 2, 
      nom: 'Bernard', 
      prenom: 'Pierre', 
      filiere: 'Physique', 
      email: 'pierre.bernard@univ.fr', 
      dateNaissance: '10/11/1999', 
      anneeEtude: '4',
      notes: [
        { matiere: 'Mécanique', note: 18, coefficient: 2, date: '12/10/2023' },
        { matiere: 'Électromagnétisme', note: 15, coefficient: 3, date: '18/10/2023' }
      ]
    },
    { 
      id: 3, 
      nom: 'Thomas', 
      prenom: 'Sophie', 
      filiere: 'Informatique', 
      email: 'sophie.thomas@univ.fr', 
      dateNaissance: '03/05/2000', 
      anneeEtude: '3',
      notes: [
        { matiere: 'Algorithmique', note: 19, coefficient: 2, date: '15/10/2023' },
        { matiere: 'Réseaux', note: 16, coefficient: 2, date: '22/10/2023' }
      ]
    },
    { 
      id: 4, 
      nom: 'Petit', 
      prenom: 'Luc', 
      filiere: 'Chimie', 
      email: 'luc.petit@univ.fr', 
      dateNaissance: '18/09/2001', 
      anneeEtude: '2',
      notes: []
    },
    { 
      id: 5, 
      nom: 'Robert', 
      prenom: 'Julie', 
      filiere: 'Biologie', 
      email: 'julie.robert@univ.fr', 
      dateNaissance: '29/01/2002', 
      anneeEtude: '1',
      notes: [
        { matiere: 'Biologie cellulaire', note: 14, coefficient: 2, date: '10/10/2023' }
      ]
    },
    
    
  ]);

  // État pour la gestion des notes
  const [newNote, setNewNote] = useState({
    matiere: '',
    note: '',
    coefficient: '1',
    date: new Date().toISOString().split('T')[0]
  });

  // Filières universitaires disponibles pour le filtre
  const filieres = ['all', 'Informatique', 'Mathématiques', 'Physique', 'Chimie', 'Biologie', 'Économie', 'Droit', 'Lettres', 'Histoire'];

  // Années d'étude disponibles
  const anneesEtude = ['1', '2', '3', '4', '5'];

  // Lots disponibles pour les bulletins
  const lots = ['all', '2023-2024', '2022-2023', '2021-2022'];

  // Filtrer les étudiants
  const filteredStudents = studentsData.filter(student => {
    const fullName = `${student.prenom} ${student.nom}`.toLowerCase();
    const matchesSearch = fullName.includes(searchTerm.toLowerCase()) || 
                         student.filiere.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFiliere = selectedFiliere === 'all' || student.filiere === selectedFiliere;
    return matchesSearch && matchesFiliere;
  });

  // Filtrer les bulletins
  const filteredBulletins = bulletinsData.filter(bulletin => {
    const matchesFiliere = bulletinFilter.filiere === 'all' || bulletin.filiere === bulletinFilter.filiere;
    const matchesLot = bulletinFilter.lot === 'all' || bulletin.lot === bulletinFilter.lot;
    return matchesFiliere && matchesLot;
  });

  // Calculer la moyenne d'un étudiant
  const calculerMoyenne = (notes) => {
    if (!notes || notes.length === 0) return null;
    
    const totalPoints = notes.reduce((sum, n) => sum + (n.note * n.coefficient), 0);
    const totalCoefficients = notes.reduce((sum, n) => sum + n.coefficient, 0);
    
    return totalCoefficients > 0 ? (totalPoints / totalCoefficients).toFixed(2) : null;
  };

  // Fonction d'impression du bulletin (pour un étudiant spécifique)
  const handlePrintBulletin = () => {
    const printWindow = window.open('', '_blank');
    const student = selectedStudent;
    const moyenne = calculerMoyenne(student.notes);
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Bulletin - ${student.prenom} ${student.nom}</title>
        <style>
          body {
            font-family: 'Arial', sans-serif;
            margin: 40px;
            color: #333;
          }
          .header {
            text-align: center;
            border-bottom: 3px solid #34dba1ff;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .header h1 {
            color: #2c3e50;
            margin: 0;
          }
          .header h2 {
            color: #7f8c8d;
            margin: 10px 0;
          }
          .student-info {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 30px;
          }
          .student-info h3 {
            margin-top: 0;
            color: #2c3e50;
          }
          .info-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
          }
          .info-item {
            margin-bottom: 10px;
          }
          .info-label {
            font-weight: bold;
            color: #7f8c8d;
          }
          .grades-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
          }
          .grades-table th {
            background: #69db34ff;
            color: white;
            padding: 12px;
            text-align: left;
          }
          .grades-table td {
            padding: 10px;
            border-bottom: 1px solid #eee;
          }
          .grades-table tr:nth-child(even) {
            background: #f9f9f9;
          }
          .moyenne-container {
            text-align: center;
            margin: 30px 0;
            padding: 20px;
            background: #f8f9fa;
            border-radius: 8px;
          }
          .moyenne {
            font-size: 32px;
            font-weight: bold;
            color: #2ecc71;
          }
          .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 2px solid #eee;
            text-align: center;
            color: #7f8c8d;
            font-size: 12px;
          }
          .print-date {
            margin-bottom: 20px;
            text-align: right;
            color: #7f8c8d;
            font-size: 14px;
          }
          @media print {
            body {
              margin: 20px;
            }
            .no-print {
              display: none !important;
            }
          }
        </style>
      </head>
      <body>
        <div class="print-date">Imprimé le ${new Date().toLocaleDateString('fr-FR')}</div>
        
        <div class="header">
          <h1>UNIVERSITÉ - BULLETIN DE NOTES</h1>
          <h2>Année Universitaire 2023-2024</h2>
        </div>
        
        <div class="student-info">
          <h3>Informations de l'étudiant</h3>
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Nom & Prénom</div>
              <div>${student.prenom} ${student.nom}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Filière</div>
              <div>${student.filiere}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Année d'étude</div>
              <div>${student.anneeEtude}ère année</div>
            </div>
            <div class="info-item">
              <div class="info-label">Email</div>
              <div>${student.email}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Date de naissance</div>
              <div>${student.dateNaissance || 'Non renseignée'}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Date d'impression</div>
              <div>${new Date().toLocaleDateString('fr-FR')}</div>
            </div>
          </div>
        </div>
        
        <div class="moyenne-container">
          <div>MOYENNE GÉNÉRALE</div>
          <div class="moyenne">${moyenne || 'N/A'}/20</div>
        </div>
        
        <table class="grades-table">
          <thead>
            <tr>
              <th>Matière</th>
              <th>Note</th>
              <th>Coefficient</th>
              <th>Note pondérée</th>
              <th>Date d'évaluation</th>
            </tr>
          </thead>
          <tbody>
            ${student.notes.length > 0 ? student.notes.map(note => `
              <tr>
                <td>${note.matiere}</td>
                <td>${note.note}/20</td>
                <td>${note.coefficient}</td>
                <td>${(note.note * note.coefficient).toFixed(1)}</td>
                <td>${note.date}</td>
              </tr>
            `).join('') : `
              <tr>
                <td colspan="5" style="text-align: center; padding: 20px;">Aucune note enregistrée</td>
              </tr>
            `}
          </tbody>
          ${student.notes.length > 0 ? `
            <tfoot>
              <tr style="background: #f8f9fa; font-weight: bold;">
                <td>TOTAL</td>
                <td></td>
                <td>${student.notes.reduce((sum, n) => sum + n.coefficient, 0)}</td>
                <td>${student.notes.reduce((sum, n) => sum + (n.note * n.coefficient), 0).toFixed(1)}</td>
                <td></td>
              </tr>
            </tfoot>
          ` : ''}
        </table>
        
        <div class="footer">
          <p>Université - Système de Gestion des Étudiants</p>
          <p>Ce bulletin est généré automatiquement et a valeur officielle</p>
          <p>© 2024 - Tous droits réservés</p>
        </div>
        
        <script>
          window.onload = function() {
            window.print();
            setTimeout(() => {
              window.close();
            }, 1000);
          }
        </script>
      </body>
      </html>
    `);
    
    printWindow.document.close();
  };

  // Fonction d'impression de la liste des bulletins
  const handlePrintBulletinsList = () => {
    const printWindow = window.open('', '_blank');
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Liste des bulletins</title>
        <style>
          body {
            font-family: 'Arial', sans-serif;
            margin: 40px;
            color: #333;
          }
          .header {
            text-align: center;
            border-bottom: 3px solid #3498db;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .header h1 {
            color: #2c3e50;
            margin: 0;
          }
          .filters {
            margin: 20px 0;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
          }
          .filters span {
            font-weight: bold;
            color: #d5db34ff;
          }
          .bulletin-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
          }
          .bulletin-table th {
            background: #3498db;
            color: white;
            padding: 12px;
            text-align: left;
          }
          .bulletin-table td {
            padding: 10px;
            border-bottom: 1px solid #eee;
          }
          .bulletin-table tr:nth-child(even) {
            background: #f9f9f9;
          }
          .moyenne-cell {
            font-weight: bold;
            color: #87cc2eff;
          }
          .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 2px solid #eee;
            text-align: center;
            color: #7f8c8d;
            font-size: 12px;
          }
          .print-date {
            margin-bottom: 20px;
            text-align: right;
            color: #7f8c8d;
            font-size: 14px;
          }
          @media print {
            body {
              margin: 20px;
            }
            .no-print {
              display: none !important;
            }
          }
        </style>
      </head>
      <body>
        <div class="print-date">Imprimé le ${new Date().toLocaleDateString('fr-FR')}</div>
        
        <div class="header">
          <h1>LISTE DES BULLETINS</h1>
          <h2>Université - Année Universitaire 2023-2024</h2>
        </div>
        
        <div class="filters">
          Filtres appliqués : 
          <span>${bulletinFilter.filiere === 'all' ? 'Toutes filières' : bulletinFilter.filiere}</span> | 
          <span>${bulletinFilter.lot === 'all' ? 'Tous les lots' : bulletinFilter.lot}</span>
        </div>
        
        <table class="bulletin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Étudiant</th>
              <th>Filière</th>
              <th>Lot</th>
              <th>Moyenne</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            ${filteredBulletins.map(bulletin => `
              <tr>
                <td>${bulletin.id}</td>
                <td>${bulletin.etudiant}</td>
                <td>${bulletin.filiere}</td>
                <td>${bulletin.lot}</td>
                <td class="moyenne-cell">${bulletin.moyenne}/20</td>
                <td>${bulletin.date}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div class="footer">
          <p>Total des bulletins : ${filteredBulletins.length}</p>
          <p>Université - Système de Gestion des Étudiants</p>
          <p>© 2024 - Tous droits réservés</p>
        </div>
        
        <script>
          window.onload = function() {
            window.print();
            setTimeout(() => {
              window.close();
            }, 1000);
          }
        </script>
      </body>
      </html>
    `);
    
    printWindow.document.close();
  };

  const handleAddStudent = () => {
    setShowAddForm(true);
  };

  const handleCancelAdd = () => {
    setShowAddForm(false);
    setNewStudent({
      nom: '',
      prenom: '',
      filiere: 'Informatique',
      email: '',
      dateNaissance: '',
      anneeEtude: '1'
    });
  };

  const handleSubmitAdd = () => {
    if (!newStudent.nom || !newStudent.prenom || !newStudent.email) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const newId = studentsData.length > 0 ? Math.max(...studentsData.map(s => s.id)) + 1 : 1;
    const studentToAdd = {
      id: newId,
      ...newStudent,
      notes: []
    };

    setStudentsData([...studentsData, studentToAdd]);
    
    setNewStudent({
      nom: '',
      prenom: '',
      filiere: 'Informatique',
      email: '',
      dateNaissance: '',
      anneeEtude: '1'
    });
    
    setShowAddForm(false);
    
    alert(`Étudiant ${newStudent.prenom} ${newStudent.nom} inscrit avec succès !`);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewStudent({
      ...newStudent,
      [name]: value
    });
  };

  const handleExport = () => {
    console.log('Exporter les données');
  };

  const handleDeleteStudent = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet étudiant ?')) {
      setStudentsData(studentsData.filter(student => student.id !== id));
    }
  };

  // Gestion des notes
  const handleOpenNotesForm = (student) => {
    setSelectedStudent(student);
    setShowNotesForm(true);
    setNewNote({
      matiere: matieresParFiliere[student.filiere][0] || '',
      note: '',
      coefficient: '1',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const handleCloseNotesForm = () => {
    setShowNotesForm(false);
    setSelectedStudent(null);
    setShowBulletin(false);
  };

  const handleNoteInputChange = (e) => {
    const { name, value } = e.target;
    setNewNote({
      ...newNote,
      [name]: value
    });
  };

  const handleAddNote = () => {
    if (!newNote.matiere || !newNote.note) {
      alert('Veuillez sélectionner une matière et saisir une note');
      return;
    }

    const noteValue = parseFloat(newNote.note);
    if (isNaN(noteValue) || noteValue < 0 || noteValue > 20) {
      alert('La note doit être un nombre entre 0 et 20');
      return;
    }

    const updatedStudents = studentsData.map(student => {
      if (student.id === selectedStudent.id) {
        const noteToAdd = {
          matiere: newNote.matiere,
          note: noteValue,
          coefficient: parseInt(newNote.coefficient) || 1,
          date: newNote.date
        };
        
        // Vérifier si une note existe déjà pour cette matière
        const existingNoteIndex = student.notes.findIndex(n => n.matiere === newNote.matiere);
        
        if (existingNoteIndex >= 0) {
          // Mettre à jour la note existante
          const updatedNotes = [...student.notes];
          updatedNotes[existingNoteIndex] = noteToAdd;
          return { ...student, notes: updatedNotes };
        } else {
          // Ajouter une nouvelle note
          return { ...student, notes: [...student.notes, noteToAdd] };
        }
      }
      return student;
    });

    setStudentsData(updatedStudents);
    
    // Réinitialiser le formulaire de note
    setNewNote({
      matiere: matieresParFiliere[selectedStudent.filiere][0] || '',
      note: '',
      coefficient: '1',
      date: new Date().toISOString().split('T')[0]
    });
    
    alert('Note ajoutée/modifiée avec succès !');
  };

  const handleRemoveNote = (matiere) => {
    if (window.confirm(`Supprimer la note pour ${matiere} ?`)) {
      const updatedStudents = studentsData.map(student => {
        if (student.id === selectedStudent.id) {
          return {
            ...student,
            notes: student.notes.filter(note => note.matiere !== matiere)
          };
        }
        return student;
      });
      
      setStudentsData(updatedStudents);
    }
  };

  const handleShowBulletin = () => {
    setShowBulletin(true);
  };

  // Calculer la moyenne générale de tous les étudiants
  const moyenneGenerale = () => {
    const toutesLesNotes = studentsData.flatMap(student => student.notes);
    if (toutesLesNotes.length === 0) return '0.00';
    
    const totalPoints = toutesLesNotes.reduce((sum, n) => sum + (n.note * n.coefficient), 0);
    const totalCoefficients = toutesLesNotes.reduce((sum, n) => sum + n.coefficient, 0);
    
    return (totalPoints / totalCoefficients).toFixed(2);
  };

  return (
    <div style={styles.container}>
      {/* Barre de navigation supérieure */}
      <div style={styles.navbar}>
        <div style={styles.navLeft}>
          <h1 style={styles.logo}></h1>
          
          {/* Bouton retour vers dashboard */}
          <button 
            onClick={() => navigate('/dashboard')}
            style={styles.dashboardButton}
          >
            <FaArrowLeft style={{ marginRight: '8px' }} />
            Retour Dashboard
          </button>
          
          {/* Bouton Bulletin */}
          <button 
            onClick={() => setShowBulletinModal(true)}
            style={styles.bulletinNavButton}
          >
            <FaFilePdf style={{ marginRight: '8px' }} />
            Bulletin
          </button>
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
                  backgroundColor: currentUser.avatarColor || '#3498db'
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
                    backgroundColor: currentUser.avatarColor || '#3498db'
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
                
                <button 
                  onClick={() => handleMenuItemClick('/dashboard')}
                  style={styles.dropdownItem}
                >
                  <FaHome style={styles.dropdownIcon} />
                  <span>Tableau de bord</span>
                </button>
                
                <button 
                  onClick={() => handleMenuItemClick('/dashboard?tab=profile')}
                  style={styles.dropdownItem}
                >
                  <FaUser style={styles.dropdownIcon} />
                  <span>Mon profil</span>
                </button>
                
                <button 
                  onClick={() => handleMenuItemClick('/dashboard?tab=settings')}
                  style={styles.dropdownItem}
                >
                  <FaUserCircle style={styles.dropdownIcon} />
                  <span>Paramètres</span>
                </button>
                
                <div style={styles.dropdownDivider}></div>
                
                <button 
                  style={{...styles.dropdownItem, color: '#e73c94ff'}}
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
      
      {/* Modal des bulletins */}
      {showBulletinModal && (
        <div style={styles.overlay}>
          <div style={styles.bulletinModal}>
            <div style={styles.bulletinModalHeader}>
              <h3>Gestion bulletins</h3>
              <button 
                onClick={() => setShowBulletinModal(false)}
                style={styles.closeButton}
              >
                <FaTimes />
              </button>
            </div>
            
            <div style={styles.bulletinModalContent}>
              {/* Filtres */}
              <div style={styles.bulletinFilters}>
                <div style={styles.filterGroup}>
                  <label style={styles.label}>Filtrer</label>
                  <select
                    value={bulletinFilter.filiere}
                    onChange={(e) => setBulletinFilter({
                      ...bulletinFilter,
                      filiere: e.target.value
                    })}
                    style={styles.select}
                  >
                    <option value="all">Toutes les filières</option>
                    {filieres.filter(f => f !== 'all').map(filiere => (
                      <option key={filiere} value={filiere}>{filiere}</option>
                    ))}
                  </select>
                </div>
                
                <div style={styles.filterGroup}>
                  <label style={styles.label}>Filtrage</label>
                  <select
                    value={bulletinFilter.lot}
                    onChange={(e) => setBulletinFilter({
                      ...bulletinFilter,
                      lot: e.target.value
                    })}
                    style={styles.select}
                  >
                    {lots.map(lot => (
                      <option key={lot} value={lot}>
                        {lot === 'all' ? 'Tous les lots' : lot}
                      </option>
                    ))}
                  </select>
                </div>
                
               
              </div>
              
              {/* Liste des bulletins */}
              <div style={styles.bulletinList}>
                <h4>Liste des bulletins ({filteredBulletins.length})</h4>
                
                {filteredBulletins.length > 0 ? (
                  <div style={styles.bulletinTable}>
                    <div style={styles.bulletinTableHeader}>
                      <div style={styles.bulletinTableCell}>ID</div>
                      <div style={styles.bulletinTableCell}>Étudiant</div>
                      <div style={styles.bulletinTableCell}>Filière</div>
                      <div style={styles.bulletinTableCell}>Lot</div>
                      <div style={styles.bulletinTableCell}>Moyenne</div>
                      <div style={styles.bulletinTableCell}>Date</div>
                      <div style={styles.bulletinTableCell}>Actions</div>
                    </div>
                    
                    {filteredBulletins.map(bulletin => (
                      <div key={bulletin.id} style={styles.bulletinTableRow}>
                        <div style={styles.bulletinTableCell}>{bulletin.id}</div>
                        <div style={styles.bulletinTableCell}>{bulletin.etudiant}</div>
                        <div style={styles.bulletinTableCell}>
                          <span style={{
                            ...styles.filiereBadge,
                            backgroundColor: getFiliereColor(bulletin.filiere).bg,
                            color: getFiliereColor(bulletin.filiere).text
                          }}>
                            {bulletin.filiere}
                          </span>
                        </div>
                        <div style={styles.bulletinTableCell}>{bulletin.lot}</div>
                        <div style={styles.bulletinTableCell}>
                          <span style={{
                            ...styles.moyenneBadge,
                            backgroundColor: bulletin.moyenne >= 15 ? '#2ecc7120' : 
                                          bulletin.moyenne >= 12 ? '#f39c1220' : '#e74c3c20',
                            color: bulletin.moyenne >= 15 ? '#2ecc71' : 
                                  bulletin.moyenne >= 12 ? '#251d10ff' : '#e74c3c',
                          }}>
                            {bulletin.moyenne}/20
                          </span>
                        </div>
                        <div style={styles.bulletinTableCell}>{bulletin.date}</div>
                        <div style={styles.bulletinTableCell}>
                          <button 
                            style={styles.bulletinActionButton}
                            onClick={() => {
                              // Simuler l'impression d'un bulletin individuel
                              const printWindow = window.open('', '_blank');
                              printWindow.document.write(`
                                <h1>Bulletin de ${bulletin.etudiant}</h1>
                                <p>Filière: ${bulletin.filiere}</p>
                                <p>Lot: ${bulletin.lot}</p>
                                <p>Moyenne: ${bulletin.moyenne}/20</p>
                                <p>Date: ${bulletin.date}</p>
                                <script>
                                  window.onload = function() {
                                    window.print();
                                    setTimeout(() => window.close(), 1000);
                                  }
                                </script>
                              `);
                              printWindow.document.close();
                            }}
                          >
                            <FaPrint />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={styles.noBulletins}>
                    <p>Aucun bulletin trouvé avec les filtres sélectionnés</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Formulaire d'ajout d'étudiant */}
      {showAddForm && (
        <div style={styles.overlay}>
          <div style={styles.formContainer}>
            <div style={styles.formHeader}>
              <h3>Inscrire étudiant</h3>
              <button onClick={handleCancelAdd} style={styles.closeButton}>
                <FaTimes />
              </button>
            </div>
            
            <div style={styles.formContent}>
              <div style={styles.formGrid}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Prénom *</label>
                  <input
                    type="text"
                    name="prenom"
                    value={newStudent.prenom}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="Jean"
                  />
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>Nom *</label>
                  <input
                    type="text"
                    name="nom"
                    value={newStudent.nom}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="Dupont"
                  />
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>Filière *</label>
                  <select
                    name="filiere"
                    value={newStudent.filiere}
                    onChange={handleInputChange}
                    style={styles.select}
                  >
                    {filieres.filter(f => f !== 'all').map(filiere => (
                      <option key={filiere} value={filiere}>{filiere}</option>
                    ))}
                  </select>
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>Année d'étude *</label>
                  <select
                    name="anneeEtude"
                    value={newStudent.anneeEtude}
                    onChange={handleInputChange}
                    style={styles.select}
                  >
                    {anneesEtude.map(annee => (
                      <option key={annee} value={annee}>{annee}ère année</option>
                    ))}
                  </select>
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>Email universitaire *</label>
                  <input
                    type="email"
                    name="email"
                    value={newStudent.email}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="jean.dupont@univ.fr"
                  />
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>Date de naissance</label>
                  <input
                    type="date"
                    name="dateNaissance"
                    value={newStudent.dateNaissance}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>
              </div>
              
              <div style={styles.formFooter}>
                <button onClick={handleCancelAdd} style={styles.cancelButton}>
                  Annuler
                </button>
                <button onClick={handleSubmitAdd} style={styles.submitButton}>
                  <FaCheck style={{ marginRight: '8px' }} />
                  Inscrire l'étudiant
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Formulaire de gestion des notes */}
      {showNotesForm && selectedStudent && (
        <div style={styles.overlay}>
          <div style={styles.formContainer}>
            <div style={styles.formHeader}>
              <h3>Gestion notes - {selectedStudent.prenom} {selectedStudent.nom}</h3>
              <button onClick={handleCloseNotesForm} style={styles.closeButton}>
                <FaTimes />
              </button>
            </div>
            
            <div style={styles.formContent}>
              <div style={styles.studentInfoHeader}>
                <div style={styles.avatarLarge}>
                  {selectedStudent.prenom.charAt(0)}{selectedStudent.nom.charAt(0)}
                </div>
                <div>
                  <h4>{selectedStudent.prenom} {selectedStudent.nom}</h4>
                  <p style={styles.studentDetails}>
                    {selectedStudent.filiere} • {selectedStudent.anneeEtude}ère année
                  </p>
                </div>
              </div>

              {/* Formulaire d'ajout de note */}
              <div style={styles.noteForm}>
                <h4>Ajouter/Modifier une note</h4>
                <div style={styles.noteFormGrid}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Matière</label>
                    <select
                      name="matiere"
                      value={newNote.matiere}
                      onChange={handleNoteInputChange}
                      style={styles.select}
                    >
                      {matieresParFiliere[selectedStudent.filiere]?.map(matiere => (
                        <option key={matiere} value={matiere}>{matiere}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Note (0-20)</label>
                    <input
                      type="number"
                      name="note"
                      value={newNote.note}
                      onChange={handleNoteInputChange}
                      style={styles.input}
                      min="0"
                      max="20"
                      step="0.1"
                      placeholder="15.5"
                    />
                  </div>
                  
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Coefficient</label>
                    <select
                      name="coefficient"
                      value={newNote.coefficient}
                      onChange={handleNoteInputChange}
                      style={styles.select}
                    >
                      {[1, 2, 3, 4, 5].map(coef => (
                        <option key={coef} value={coef}>{coef}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Date</label>
                    <input
                      type="date"
                      name="date"
                      value={newNote.date}
                      onChange={handleNoteInputChange}
                      style={styles.input}
                    />
                  </div>
                </div>
                
                <button onClick={handleAddNote} style={styles.addNoteButton}>
                  <FaPlus style={{ marginRight: '8px' }} />
                  {selectedStudent.notes.some(n => n.matiere === newNote.matiere) ? 'Modifier la note' : 'Ajouter la note'}
                </button>
              </div>

              {/* Liste des notes existantes */}
              <div style={styles.notesList}>
                <h4>Notes existantes</h4>
                {selectedStudent.notes.length > 0 ? (
                  <div style={styles.notesTable}>
                    <div style={styles.notesTableHeader}>
                      <div style={styles.notesTableCell}>Matière</div>
                      <div style={styles.notesTableCell}>Note</div>
                      <div style={styles.notesTableCell}>Coefficient</div>
                      <div style={styles.notesTableCell}>Date</div>
                      <div style={styles.notesTableCell}>Actions</div>
                    </div>
                    {selectedStudent.notes.map((note, index) => (
                      <div key={index} style={styles.notesTableRow}>
                        <div style={styles.notesTableCell}>{note.matiere}</div>
                        <div style={styles.notesTableCell}>
                          <span style={{
                            ...styles.noteBadge,
                            backgroundColor: note.note >= 15 ? '#2ecc7120' : 
                                          note.note >= 12 ? '#f39c1220' : '#e74c3c20',
                            color: note.note >= 15 ? '#cc2e63ff' : 
                                  note.note >= 12 ? '#12f328ff' : '#d93ce7ff',
                          }}>
                            {note.note}/20
                          </span>
                        </div>
                        <div style={styles.notesTableCell}>{note.coefficient}</div>
                        <div style={styles.notesTableCell}>{note.date}</div>
                        <div style={styles.notesTableCell}>
                          <button 
                            onClick={() => handleRemoveNote(note.matiere)}
                            style={styles.removeNoteButton}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={styles.noNotes}>Aucune note enregistrée</p>
                )}
              </div>

              {/* Boutons d'action */}
              <div style={styles.notesActions}>
                <button onClick={handleShowBulletin} style={styles.bulletinButton}>
                  <FaFileAlt style={{ marginRight: '8px' }} />
                  Aperçu du bulletin
                </button>
              </div>

              {/* Aperçu du bulletin */}
              {showBulletin && (
                <div ref={bulletinRef} style={styles.bulletinPreview}>
                  <div style={styles.bulletinHeader}>
                    <div>
                      <h4>Bulletin de notes</h4>
                      <p><strong>Étudiant:</strong> {selectedStudent.prenom} {selectedStudent.nom}</p>
                      <p><strong>Filière:</strong> {selectedStudent.filiere}</p>
                      <p><strong>Année:</strong> {selectedStudent.anneeEtude}ère année</p>
                    </div>
                    <div style={styles.moyenneContainer}>
                      <h3>Moyenne: {calculerMoyenne(selectedStudent.notes) || 'N/A'}</h3>
                    </div>
                  </div>
                  
                  {selectedStudent.notes.length > 0 ? (
                    <div style={styles.bulletinTable}>
                      <div style={styles.bulletinTableHeader}>
                        <div style={styles.bulletinTableCell}>Matière</div>
                        <div style={styles.bulletinTableCell}>Note</div>
                        <div style={styles.bulletinTableCell}>Coefficient</div>
                        <div style={styles.bulletinTableCell}>Note pondérée</div>
                      </div>
                      {selectedStudent.notes.map((note, index) => (
                        <div key={index} style={styles.bulletinTableRow}>
                          <div style={styles.bulletinTableCell}>{note.matiere}</div>
                          <div style={styles.bulletinTableCell}>{note.note}/20</div>
                          <div style={styles.bulletinTableCell}>{note.coefficient}</div>
                          <div style={styles.bulletinTableCell}>{(note.note * note.coefficient).toFixed(1)}</div>
                        </div>
                      ))}
                      <div style={styles.bulletinTableFooter}>
                        <div style={styles.bulletinTableCell}>Total</div>
                        <div style={styles.bulletinTableCell}></div>
                        <div style={styles.bulletinTableCell}>
                          {selectedStudent.notes.reduce((sum, n) => sum + n.coefficient, 0)}
                        </div>
                        <div style={styles.bulletinTableCell}>
                          {selectedStudent.notes.reduce((sum, n) => sum + (n.note * n.coefficient), 0).toFixed(1)}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p style={styles.noNotes}>Aucune note à afficher</p>
                  )}
                  
                  {/* Bouton d'impression */}
                  <div style={styles.printActions}>
                    
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Contenu principal */}
      <main style={styles.main}>
        {/* En-tête de la page */}
        <div style={styles.pageHeader}>
          <div>
            <h2>Gestion des Étudiants Universitaires</h2>
            
          </div>
          <button onClick={handleAddStudent} style={styles.addButton}>
            <FaUserPlus style={{ marginRight: '8px' }} />
            Enregistrement etudiant
          </button>
        </div>
        
        {/* Barre de recherche et filtres */}
        <div style={styles.toolbar}>
          <div style={styles.searchContainer}>
            <FaSearch style={styles.searchIcon} />
            <input
              type="text"
              placeholder="Rechercher un étudiant..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
            />
          </div>
          
          <div style={styles.filters}>
            <div style={styles.filterGroup}>
              <FaFilter style={{ marginRight: '8px', color: '#7f8c8d' }} />
              <select 
                value={selectedFiliere}
                onChange={(e) => setSelectedFiliere(e.target.value)}
                style={styles.selectInput}
              >
                {filieres.map(filiere => (
                  <option key={filiere} value={filiere}>
                    {filiere === 'all' ? 'Toutes les filières' : filiere}
                  </option>
                ))}
              </select>
            </div>
            
            <button onClick={handleExport} style={styles.exportButton}>
              <FaDownload style={{ marginRight: '8px' }} />
              Exporter
            </button>
          </div>
        </div>
        
        {/* Statistiques universitaires */}
        <div style={styles.stats}>
          <div style={styles.statBox}>
            <h3>{studentsData.length}</h3>
            <p>Étudiants inscrits</p>
          </div>
          <div style={styles.statBox}>
            <h3>{filteredStudents.length}</h3>
            <p>Étudiants filtrés</p>
          </div>
          <div style={styles.statBox}>
            <h3>{filieres.length - 1}</h3>
            <p>Filières disponibles</p>
          </div>
          <div style={styles.statBox}>
            <h3><FaChartLine /> {moyenneGenerale()}</h3>
            <p>Moyenne générale</p>
          </div>
        </div>
        
        {/* Tableau des étudiants */}
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Nom & Prénom</th>
                <th style={styles.th}>Filière</th>
                <th style={styles.th}>Année</th>
                <th style={styles.th}>Moyenne</th>
                <th style={styles.th}>Email universitaire</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => {
                const moyenne = calculerMoyenne(student.notes);
                return (
                  <tr key={student.id} style={styles.tableRow}>
                    <td style={styles.td}>{student.id}</td>
                    <td style={styles.td}>
                      <div style={styles.studentInfo}>
                        <div style={styles.avatar}>
                          {student.prenom.charAt(0)}{student.nom.charAt(0)}
                        </div>
                        <div>
                          <strong>{student.prenom} {student.nom}</strong>
                          <div style={styles.subText}>
                            {student.dateNaissance && `Né(e) le ${student.dateNaissance}`}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={styles.td}>
                      <span style={{
                        ...styles.filiereBadge,
                        backgroundColor: getFiliereColor(student.filiere).bg,
                        color: getFiliereColor(student.filiere).text
                      }}>
                        {student.filiere}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.anneeContainer}>
                        <span style={styles.anneeBadge}>
                          {student.anneeEtude}ère année
                        </span>
                      </div>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.gradeContainer}>
                        {moyenne ? (
                          <span style={{
                            ...styles.grade,
                            backgroundColor: moyenne >= 15 ? '#2ecc7120' : 
                                          moyenne >= 12 ? '#f39c1220' : '#e74c3c20',
                            color: moyenne >= 15 ? '#2ecc71' : 
                                  moyenne >= 12 ? '#f39c12' : '#e74c3c',
                          }}>
                            {moyenne}/20
                          </span>
                        ) : (
                          <span style={styles.noGrade}>N/A</span>
                        )}
                      </div>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.emailContainer}>
                        <FaEnvelope style={{ marginRight: '8px', color: '#3498db' }} />
                        {student.email}
                      </div>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.actionButtons}>
                        <button 
                          style={styles.notesButton} 
                          title="Gérer les notes"
                          onClick={() => handleOpenNotesForm(student)}
                        >
                          <FaFileAlt />
                        </button>
                        
                        
                        <button 
                          style={styles.deleteButton} 
                          title="Delete"
                          onClick={() => handleDeleteStudent(student.id)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          
          {filteredStudents.length === 0 && (
            <div style={styles.emptyState}>
              
              <button onClick={handleAddStudent} style={styles.addEmptyButton}>
                <FaUserPlus style={{ marginRight: '8px' }} />
                Inscrire votre premier étudiant
              </button>
            </div>
          )}
        </div>
        
        
        
      </main>
      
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

// Fonction pour obtenir une couleur selon la filière
const getFiliereColor = (filiere) => {
  const colors = {
    'Informatique': { bg: '#e3f2fd', text: '#1565c0' },
    'Mathématiques': { bg: '#f3e5f5', text: '#7b1fa2' },
    
    'Droit': { bg: '#fce4ec', text: '#c2185b' },
    'Lettres': { bg: '#e1f5fe', text: '#bdb002ff' },
    'Histoire': { bg: '#f3e5f5', text: '#1b9a26ff' }
  };
  
  return colors[filiere] || { bg: '#f5f5f5', text: '#616161' };
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f7fa',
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
  logo: {
    margin: 0,
    color: '#2c3e50',
    fontSize: '1.5rem',
  },
  dashboardButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    transition: 'background-color 0.2s',
    fontSize: '14px',
  },
  bulletinNavButton: {
    backgroundColor: '#59b683ff',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    transition: 'background-color 0.2s',
    fontSize: '14px',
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
    backgroundColor: '#e74c3c',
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
  // Styles pour le modal des bulletins
  bulletinModal: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
    width: '100%',
    maxWidth: '1200px',
    maxHeight: '90vh',
    overflowY: 'auto',
  },
  bulletinModalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 30px',
    borderBottom: '1px solid #eee',
  },
  bulletinModalContent: {
    padding: '30px',
  },
  bulletinFilters: {
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-end',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '1px solid #eee',
  },
  printAllButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    transition: 'background-color 0.2s',
    height: '40px',
  },
  bulletinList: {
    marginTop: '20px',
  },
  bulletinTable: {
    border: '1px solid #eee',
    borderRadius: '8px',
    overflow: 'hidden',
    marginTop: '15px',
  },
  bulletinTableHeader: {
    display: 'grid',
    gridTemplateColumns: '0.5fr 2fr 1.5fr 1fr 1fr 1fr 0.5fr',
    backgroundColor: '#f8f9fa',
    padding: '15px',
    fontWeight: '600',
    color: '#2c3e50',
  },
  bulletinTableRow: {
    display: 'grid',
    gridTemplateColumns: '0.5fr 2fr 1.5fr 1fr 1fr 1fr 0.5fr',
    padding: '15px',
    borderBottom: '1px solid #eee',
    alignItems: 'center',
  },
  bulletinTableCell: {
    padding: '5px',
  },
  moyenneBadge: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600',
    display: 'inline-block',
  },
  bulletinActionButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    width: '30px',
    height: '30px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
  },
  noBulletins: {
    textAlign: 'center',
    padding: '40px',
    color: '#7f8c8d',
  },
  // Styles existants de Students.jsx
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000,
    padding: '20px',
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
    width: '100%',
    maxWidth: '900px',
    maxHeight: '90vh',
    overflowY: 'auto',
  },
  formHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 30px',
    borderBottom: '1px solid #eee',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    color: '#7f8c8d',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
  },
  formContent: {
    padding: '30px',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '8px',
    fontWeight: '600',
    color: '#2c3e50',
    fontSize: '14px',
  },
  input: {
    padding: '12px 15px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  select: {
    padding: '12px 15px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '16px',
    outline: 'none',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  formFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '15px',
    paddingTop: '20px',
    borderTop: '1px solid #eee',
  },
  cancelButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.2s',
  },
  submitButton: {
    backgroundColor: '#2ecc71',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    transition: 'background-color 0.2s',
  },
  // Styles pour le formulaire de notes
  studentInfoHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '1px solid #eee',
  },
  avatarLarge: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    backgroundColor: '#3498db',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '24px',
  },
  studentDetails: {
    color: '#7f8c8d',
    fontSize: '14px',
    marginTop: '5px',
  },
  noteForm: {
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '1px solid #eee',
  },
  noteFormGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
    marginBottom: '20px',
  },
  addNoteButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    transition: 'background-color 0.2s',
  },
  notesList: {
    marginBottom: '30px',
  },
  notesTable: {
    border: '1px solid #eee',
    borderRadius: '8px',
    overflow: 'hidden',
    marginTop: '15px',
  },
  notesTableHeader: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1fr 0.5fr',
    backgroundColor: '#f8f9fa',
    padding: '15px',
    fontWeight: '600',
    color: '#2c3e50',
  },
  notesTableRow: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1fr 0.5fr',
    padding: '15px',
    borderBottom: '1px solid #eee',
    alignItems: 'center',
  },
  notesTableCell: {
    padding: '5px',
  },
  noteBadge: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600',
    display: 'inline-block',
  },
  removeNoteButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    width: '30px',
    height: '30px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
  },
  noNotes: {
    textAlign: 'center',
    color: '#7f8c8d',
    padding: '20px',
  },
  notesActions: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  bulletinButton: {
    backgroundColor: '#9b59b6',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    transition: 'background-color 0.2s',
  },
  bulletinPreview: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    border: '1px solid #eee',
  },
  bulletinHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  moyenneContainer: {
    textAlign: 'center',
  },
  printActions: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '30px',
    paddingTop: '20px',
    borderTop: '1px solid #eee',
  },
  printButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    transition: 'background-color 0.2s',
  },
  main: {
    flex: 1,
    padding: '30px',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  pageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  addButton: {
    backgroundColor: '#2ecc71',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    transition: 'background-color 0.2s',
  },
  toolbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '20px',
  },
  searchContainer: {
    position: 'relative',
    flex: 1,
    maxWidth: '400px',
  },
  searchIcon: {
    position: 'absolute',
    left: '15px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#7f8c8d',
  },
  searchInput: {
    width: '100%',
    padding: '12px 20px 12px 45px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  filters: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  filterGroup: {
    display: 'flex',
    alignItems: 'center',
  },
  selectInput: {
    padding: '12px 20px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '16px',
    outline: 'none',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  exportButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    transition: 'background-color 0.2s',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  statBox: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    textAlign: 'center',
  },
  tableContainer: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    overflow: 'hidden',
    marginBottom: '30px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    backgroundColor: '#f8f9fa',
  },
  th: {
    padding: '20px',
    textAlign: 'left',
    borderBottom: '1px solid #eee',
    fontWeight: '600',
    color: '#2c3e50',
  },
  tableRow: {
    borderBottom: '1px solid #eee',
    transition: 'background-color 0.2s',
  },
  td: {
    padding: '20px',
    verticalAlign: 'middle',
  },
  studentInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#3498db',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  subText: {
    fontSize: '12px',
    color: '#7f8c8d',
    marginTop: '4px',
  },
  filiereBadge: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '500',
    display: 'inline-block',
  },
  anneeContainer: {
    display: 'flex',
    alignItems: 'center',
  },
  anneeBadge: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600',
    backgroundColor: '#e3f2fd',
    color: '#1565c0',
  },
  gradeContainer: {
    display: 'flex',
    alignItems: 'center',
  },
  grade: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600',
  },
  noGrade: {
    color: '#7f8c8d',
    fontStyle: 'italic',
  },
  emailContainer: {
    display: 'flex',
    alignItems: 'center',
    color: '#3498db',
  },
  actionButtons: {
    display: 'flex',
    gap: '10px',
  },
  notesButton: {
    backgroundColor: '#9b59b6',
    color: 'white',
    border: 'none',
    width: '36px',
    height: '36px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
  },
  viewButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    width: '36px',
    height: '36px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
  },
  editButton: {
    backgroundColor: '#f39c12',
    color: 'white',
    border: 'none',
    width: '36px',
    height: '36px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    width: '36px',
    height: '36px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
  },
  emptyState: {
    padding: '60px 20px',
    textAlign: 'center',
    color: '#7f8c8d',
  },
  addEmptyButton: {
    backgroundColor: '#2ecc71',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    marginTop: '20px',
    transition: 'background-color 0.2s',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '30px',
  },
  paginationButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  paginationInfo: {
    color: '#2c3e50',
  },
  footer: {
    textAlign: 'center',
    color: '#7f8c8d',
    padding: '20px',
    marginTop: '40px',
    borderTop: '1px solid #e9ecef',
  },
};

export default Students;