import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Preview from './pages/Preview'
import Editor from './pages/Editor'
export default function App() {
  return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/preview/:id" element={<Preview/>}/><Route path="/editor/:id" element={<Editor/>}/></Routes></>
}
