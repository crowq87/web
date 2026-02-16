import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Homepage from './Homepage';
import Navbar from './Navbar'
import Footer from './Footer'
import Card from './Card';
import Signin from './Signin';
import Signup from './Signup';
import { SidebarUnfoldableExample } from './Sidebar';
import { NavbarBrandExample } from './Admin';
import './App.css'
import { DashboardContent } from './components/DashboardContent';
import { UserStatusStyle } from './components/UserStatus';
import { Page } from './ReportPage';
import { Settings } from './components/Settings';
import './Dash.css'

// Create page components
function DashboardPage() {
  return (
    <>
      <DashboardContent />
      <Footer />
    </>
  )
}

function UserStatusPage() {
  return (
    <>
      <UserStatusStyle />
      <Footer />
    </>
  )
}

function ReportsPage() {
  return (
    <>
      <Page />
      <Footer />
    </>
  )
}

function SettingsPage() {
  return (
    <>
      <Settings />
      <Footer />
    </>
  )
}

// Admin Layout - shared layout for all admin pages
function AdminLayout() {
  return (
    <div className="dashboard-wrapper">
      <SidebarUnfoldableExample />
      <div className="main-content">
        <Navbar />
        <div className="dashboard-content">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/userstatus" element={<UserStatusPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      {/* Admin routes - all under /admin */}
      <Route path='/admin/*' element={<AdminLayout />} />
      
      {/* Public routes */}
      <Route path='*' element={
        <div className="app-wrapper">
          <Navbar />
          <div className="flex-grow-1 text-center">
            <Routes>
              <Route path='/homepage' element={<Homepage />} />
              <Route path='/home' element={<Home />} />
              <Route path='/about' element={<About />} />
              <Route path='/signin' element={<Signin />} />
              <Route path='/signup' element={<Signup />} />
            </Routes>
          </div>
          <Footer />
        </div>
      } />
    </Routes>
  )
}

export default App