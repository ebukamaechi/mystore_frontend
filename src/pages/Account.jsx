import React, { useState } from 'react'
import TopHead from '../components/TopHead'
// import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const BACKEND_API = import.meta.env.VITE_API_BASE_URL;
const Account = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError]=useState(null);
  const [success, setSuccess]=useState(null);
  // const navigate = useNavigate();

  const handleLogout = async() => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${BACKEND_API}/api/auth/logout`,{},{withCredentials:true});
      console.log(response.data.message);
      setSuccess(response.data.message);
      setTimeout(() => {
        window.location.href = '/login'; // Redirect to login page after logout, i'm not using the useNavigate hook to refresh the page and make sure the cookie is deleted
      }, 1000);

    } catch (error) {
      console.error(error);
      setError(error.response.data.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      <TopHead pageName="My Account" bottomText="Manage your account details and preferences." />
      {error && <p className='text-sm text-red-400 text-left'>{error}</p>}
      {success && <p className='text-sm text-green-400 text-left'>{success}</p>}
      <button
      disabled={loading}
      onClick={handleLogout}
      className='bg-gray-300 rounded p-2 hover:bg-gray-700 transition-all duration-300'
      >
        {loading ? "logging out..." : "log out"}
      </button>
    </>
  )
}

export default Account