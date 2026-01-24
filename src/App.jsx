import React from 'react'
import "./index.css"
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from "./pages/Home.jsx"
import TopicPage from './pages/TopicPage.jsx'
import PracticePage from './pages/PracticePage.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Profile from './pages/Profile.jsx'
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import KeyboardShortcuts from './components/KeyboardShortcuts';
import LoadingTransition from './components/LoadingTransition';

const App = () => {
  return (
   <AuthProvider>
    <ThemeProvider>
     <div className="font-sans antialiased transition-colors duration-300 flex flex-col min-h-screen">
      <LoadingTransition />
      <Navbar/>
     <div className="pt-0 flex-grow"> {/* Padding top handled by specific pages or global layout if needed */}
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/topic/:topicId" element={<TopicPage />} />
       <Route path="/practice" element={<PracticePage />} />
     </Routes>
    </div>
    <Footer />
    <ScrollToTop />
    <KeyboardShortcuts />
   </div>
   </ThemeProvider>
   </AuthProvider>
  )
}

export default App