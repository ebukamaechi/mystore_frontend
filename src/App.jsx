// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Route, Routes, Navigate } from 'react-router-dom'
// import axios from 'axios'
import './App.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Login from './pages/Login'
import Register from './pages/Register'
import Account from './pages/Account'
import NotFound from './pages/NotFound'
import { useState } from 'react'
import axios from 'axios'

// const navigate = useNavigate();

const BACKEND_API = import.meta.env.VITE_API_BASE_URL;

function App() {
  const [user, setUser] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);


  const login = async ({email, password}) => {
    try {
      const response = await axios.post(`${BACKEND_API}/api/auth/login`, { email, password }, { withCredentials: true });
      setUser(response.data.user);
      setLoggedIn(true);
      return {
        success: true,
        data: response.data
      }

    } catch (error) {
      console.error(error);
      return {
        success: false,
        message: error?.response?.data?.message || error.message
      }
    }
  };

  return (
    <>
      <Routes>
        {/* Define your routes here */}


        <Route path='/' element={
          <Layout>
            <Home user={user} />
          </Layout>
        } />

        <Route path='/about' element={
          <Layout>
            <AboutUs user={user} />
          </Layout>
        } />

        <Route path='/login' element={loggedIn ? <Navigate to='/my-account' /> :
          <Layout>
            <Login login={login} />
          </Layout>
        } />

        <Route path='/register' element={loggedIn ? <Navigate to='/my-account' /> :
          <Layout>
            <Register user={user} />
          </Layout>
        } />

        <Route path='/my-account' element={!loggedIn ? <Navigate to='/login' /> :
          <Layout>
            <Account user={user} />
          </Layout>
        } />

        <Route path='*' element={
          <Layout>
            <NotFound user={user} />
          </Layout>
        } />


      </Routes>

    </>
  )
}

export default App
