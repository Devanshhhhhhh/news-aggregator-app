// src/pages/ProfilePage.jsx
import React from 'react';

const ProfilePage = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>My Profile</h1>
      <p>This page is protected. You can only see it if you are logged in.</p>
      {/* You could add a call to /api/auth/me here to fetch user data */}
    </div>
  );
};

export default ProfilePage;