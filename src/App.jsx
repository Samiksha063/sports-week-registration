import './index.css'
import { Routes, Route } from 'react-router'
import Header from "./components/Header/Header"
import Navbar from './components/Navbar/Navbar'
import RegistrationForm from './components/RegistrationForm/RegistrationForm'
import Records from './components/Records/Records'
import Teams from './components/Teams/Teams'
export default function App(){
  return(
    <>
    <Header/>
    <Navbar />
      <Routes>
        <Route path="/" element={<RegistrationForm />} />
        <Route path="/records" element={<Records/>} />
        <Route path="/teams" element={<Teams/>} />
      </Routes>
    </>
  )
}