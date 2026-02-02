// Fonction pour initialiser les données d'exemple
export const initializeSampleData = () => {
  if (!localStorage.getItem('students')) {
    const sampleStudents = [
      {
        id: 1,
        firstName: "Jean",
        lastName: "Dupont",
        birthDate: "2005-03-15",
        className: "Terminale A",
        email: "jean.dupont@ecole.fr",
        phone: "0123456789",
        address: "123 Rue de Paris, 75001 Paris",
        registrationDate: new Date().toISOString(),
        grades: [
          { subject: 'Mathématiques', score: 16, coefficient: 4 },
          { subject: 'Français', score: 14, coefficient: 3 },
          { subject: 'Histoire', score: 15, coefficient: 2 },
          { subject: 'Anglais', score: 18, coefficient: 2 },
          { subject: 'Physique', score: 12, coefficient: 3 },
          { subject: 'Chimie', score: 17, coefficient: 2 },
        ],
        average: 15.2,
        appreciation: "Très bien"
      },
      {
        id: 2,
        firstName: "Marie",
        lastName: "Martin",
        birthDate: "2005-07-22",
        className: "Terminale B",
        email: "marie.martin@ecole.fr",
        phone: "0987654321",
        address: "456 Avenue des Champs, 75008 Paris",
        registrationDate: new Date().toISOString(),
        grades: [
          { subject: 'Mathématiques', score: 12, coefficient: 4 },
          { subject: 'Français', score: 17, coefficient: 3 },
          { subject: 'Histoire', score: 13, coefficient: 2 },
          { subject: 'Anglais', score: 16, coefficient: 2 },
          { subject: 'Physique', score: 14, coefficient: 3 },
          { subject: 'Chimie', score: 15, coefficient: 2 },
        ],
        average: 14.5,
        appreciation: "Bien"
      }
    ];
    
    localStorage.setItem('students', JSON.stringify(sampleStudents));
  }
};

// Fonction pour obtenir tous les étudiants
export const getStudents = () => {
  return JSON.parse(localStorage.getItem('students') || '[]');
};

// Fonction pour ajouter un étudiant
export const addStudent = (student) => {
  const students = getStudents();
  const newStudent = {
    id: students.length + 1,
    ...student
  };
  students.push(newStudent);
  localStorage.setItem('students', JSON.stringify(students));
  return newStudent;
};