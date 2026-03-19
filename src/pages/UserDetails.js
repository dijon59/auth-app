import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import '../styles/UserDetails.css';

const UserDetails = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const fetchUserDetails = async () => {
    try {
      const userData = await authService.getUserDetails();
      setUser(userData);
    } catch (err) {
      setError('Failed to load user details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="user-details-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-details-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="user-details-container">
      <div className="user-details-card">
        <div className="user-details-header">
          <div className="user-avatar">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <h1>User Profile</h1>
        </div>

        <div className="user-info-grid">
          <div className="info-item">
            <label>First Name</label>
            <div className="info-value">{user?.firstName}</div>
          </div>

          <div className="info-item">
            <label>Last Name</label>
            <div className="info-value">{user?.lastName}</div>
          </div>

          <div className="info-item full-width">
            <label>Email Address</label>
            <div className="info-value">{user?.email}</div>
          </div>
        </div>

        <div className="user-actions">
          <button onClick={handleLogout} className="logout-button">
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
