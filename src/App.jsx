import { Routes, Route, Outlet, useLocation, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Properties from './pages/Properties'
import Contact from './pages/Contact'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import Brochures from './pages/Brochures'
function Public(){
 const {pathname}=useLocation(); useEffect(()=>window.scrollTo(0,0),[pathname])
 return <><Header/><main><Outlet/></main><Footer/></>}
export default function App(){
 return <Routes>
  <Route element={<Public/>}>
   <Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/>
   <Route path="/properties" element={<Properties/>}/><Route path="/contact" element={<Contact/>}/>
   <Route path="/brochures" element={<Brochures/>}/>
  </Route>
  <Route path="/admin/login" element={<Login/>}/><Route path="/admin" element={<Dashboard/>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>}
