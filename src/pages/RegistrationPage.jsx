import StudentRegistrationForm from '../components/StudentRegistrationForm';

function RegistrationPage() {
  return (
    <div style={styles.page}>
      <StudentRegistrationForm />
    </div>
  );
}

const styles = {
  page: {
    padding: '20px',
  },
};

export default RegistrationPage;