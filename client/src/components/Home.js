import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Welcome to Volunteer Application</h1>
      <p style={styles.subtext}>Please choose an option below:</p>
      <div style={styles.buttonContainer}>
        <Link to="/register">
          <button style={styles.button}>Register as Volunteer</button>
        </Link>
        <Link to="/adminLogin">
          <button style={styles.button}>Admin Login</button>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '80px',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    minHeight: '70vh',
  },
  heading: {
    fontSize: '2.5rem',
    color: '#333',
    marginTop: '5%',
  },
  subtext: {
    fontSize: '1.2rem',
    color: '#666',
    marginBottom: '30px',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap',
  },
  button: {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#4CAF50',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
};

export default Home;
