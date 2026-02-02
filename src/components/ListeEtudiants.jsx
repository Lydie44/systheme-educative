// src/components/ListeEtudiants.jsx
import React from 'react';

const ListeEtudiants = () => {
  // Données simulées d'étudiants
  const etudiants = [
    { id: 1, nom: 'Dayane', prenom: 'Jeanne', email: 'jeanne.dupont@example.com', classe: '3ème année' },
    { id: 2, nom: 'Marthe', prenom: 'Mone', email: 'mone.martin@example.com', classe: '2ème année' },
    { id: 3, nom: 'Dony', prenom: 'Piene', email: 'piene.durand@example.com', classe: '1ère année' },
    { id: 4, nom: 'Sert', prenom: 'Sane', email: 'sane.lefebvre@example.com', classe: '3ème année' },
    
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Liste des Étudiants</h1>
        <button style={styles.addButton}>+ Ajouter un étudiant</button>
      </div>

      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Nom</th>
              <th style={styles.th}>Prénom</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Classe</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {etudiants.map((etudiant) => (
              <tr key={etudiant.id} style={styles.tableRow}>
                <td style={styles.td}>{etudiant.id}</td>
                <td style={styles.td}>{etudiant.nom}</td>
                <td style={styles.td}>{etudiant.prenom}</td>
                <td style={styles.td}>{etudiant.email}</td>
                <td style={styles.td}>
                  <span style={styles.badge}>{etudiant.classe}</span>
                </td>
                <td style={styles.td}>
                  <div style={styles.actions}>
                    
                    <button style={styles.deleteButton}>Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.pagination}>
        
        <div style={styles.paginationControls}>
          <button style={styles.pageButton} disabled>‹</button>
          <button style={styles.pageButtonActive}>1</button>
          <button style={styles.pageButton}>›</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  title: {
    margin: 0,
    color: '#2c3e50',
    fontSize: '28px',
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  tableContainer: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    backgroundColor: '#f8f9fa',
  },
  th: {
    padding: '16px 20px',
    textAlign: 'left',
    color: '#6c757d',
    fontSize: '14px',
    fontWeight: '600',
    borderBottom: '2px solid #e9ecef',
  },
  tableRow: {
    borderBottom: '1px solid #e9ecef',
    transition: 'background-color 0.2s',
  },
  td: {
    padding: '16px 20px',
    color: '#495057',
    fontSize: '14px',
  },
  badge: {
    backgroundColor: '#e3f2fd',
    color: '#1976d2',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
  },
  actions: {
    display: 'flex',
    gap: '8px',
  },
  editButton: {
    backgroundColor: '#ffc107',
    color: '#212529',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  deleteButton: {
    backgroundColor: '#693439ff',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '30px',
    paddingTop: '20px',
    borderTop: '1px solid #e9ecef',
  },
  paginationInfo: {
    color: '#6c757d',
    fontSize: '14px',
  },
  paginationControls: {
    display: 'flex',
    gap: '8px',
  },
  pageButton: {
    backgroundColor: 'white',
    border: '1px solid #dee2e6',
    color: '#495057',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.3s',
  },
  pageButtonActive: {
    backgroundColor: '#25465dff',
    border: '1px solid #163143ff',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
  },
};

export default ListeEtudiants;