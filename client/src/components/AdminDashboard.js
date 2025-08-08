import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    fetchApplicants();
  }, []);

  const fetchApplicants = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/applicants');
      setApplicants(response.data);
    } catch (error) {
      console.error('Error fetching applicants:', error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/applicants/${id}/status`, { status });
      fetchApplicants(); // Refresh data
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const deleteApplicant = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/applicants/${id}`);
      fetchApplicants(); // Refresh data
    } catch (error) {
      console.error('Error deleting applicant:', error);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Admin Dashboard</h2>
      {applicants.length === 0 ? (
        <p>No applications found.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Sr. No.</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Phone</th>
              <th style={styles.th}>Message</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applicants.map((applicant,index) => (
              <tr key={applicant._id}>

                <td style={styles.td}>{index + 1}</td>
                <td style={styles.td}>{applicant.name}</td>
                <td style={styles.td}>{applicant.email}</td>
                <td style={styles.td}>{applicant.phone}</td>
                <td style={styles.tdMessage}>{applicant.message}</td>
                <td style={styles.td}>{applicant.status}</td>
                <td style={styles.td}>
                  <button onClick={() => updateStatus(applicant._id, 'Approved')} style={styles.buttonApprove}>Approve</button>
                  <button onClick={() => updateStatus(applicant._id, 'Rejected')} style={styles.buttonReject}>Reject</button>
                  <button onClick={() => deleteApplicant(applicant._id)} style={styles.buttonDelete}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: '40px',
    minHeight: '80vh',
    backgroundColor: '#f0f4f8',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  },
  th: {
    padding: '12px',
    textAlign: 'left',
    border: '1px solid #ddd',
    backgroundColor: '#f4f4f4',
  },
  td: {
    padding: '12px',
    border: '1px solid #ddd',
  },
  tdMessage: {
  padding: '12px',
  border: '1px solid #ddd',
  maxWidth: '200px',
  wordBreak: 'break-word',
  whiteSpace: 'pre-wrap',
},
  buttonApprove: {
    marginRight: '8px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    padding: '6px 10px',
    cursor: 'pointer',
  },
  buttonReject: {
    marginRight: '8px',
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    padding: '6px 10px',
    cursor: 'pointer',
  },
  buttonDelete: {
    backgroundColor: '#555',
    color: 'white',
    border: 'none',
    padding: '6px 10px',
    cursor: 'pointer',
  },
};

export default AdminDashboard;

