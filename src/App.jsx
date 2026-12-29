import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Preview from './pages/Preview'
import Editor from './pages/Editor'
import Invite from './pages/Invite'
import Published from './pages/Published'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import { getUser } from './lib/auth'
function Protected({children}) { const location=useLocation(); return getUser()?children:<Navigate to="/auth" replace state={{from:location.pathname}}/> }
export default function App() { const {pathname}=useLocation(); return <>{!/^\/(u|i)\//.test(pathname)&&<Navbar/>}<Routes><Route path="/i/:pid" element={<Published/>}/><Route path="/u/:id" element={<Invite/>}/><Route path="/" element={<Home/>}/><Route path="/preview/:id" element={<Preview/>}/><Route path="/auth" element={<Auth/>}/><Route path="/dashboard" element={<Protected><Dashboard/></Protected>}/><Route path="/editor/:id" element={<Protected><Editor/></Protected>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></> }
