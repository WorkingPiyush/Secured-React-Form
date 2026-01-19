import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './components/JSX/Login';
import Signup from './components/JSX/Signup'
import Home from './components/JSX/Home'
import ForgetPassword from './components/JSX/ForgetPassword';
import OtpFace from './components/JSX/OtpFace';
import UpdatePassword from './components/JSX/UpdatePassword';

function App() {

  return (
    <div className='main'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/forgot-password' element={<ForgetPassword />} />
        <Route path='/verifyOtp' element={<OtpFace />} />
        <Route path='/updatePassword' element={<UpdatePassword />} />
      </Routes>
    </div>
  )
}

export default App
