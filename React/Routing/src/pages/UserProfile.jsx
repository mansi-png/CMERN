import React from 'react';
import { useParams } from 'react-router-dom';
export default function UserProfile() {
  var { userId } = useParams();
  return (
    <div>
      <h1>User Profile</h1>
      <p>User ID: {userId}</p>
    </div>
  );
}