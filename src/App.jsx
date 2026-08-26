import React from 'react'
import { Routes, Route, Link, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Donors from './pages/Donors'
import AddDonor from './pages/AddDonor'
import BloodRequests from './pages/BloodRequests'
import AddBloodRequest from './pages/AddBloodRequest'
import Donations from './pages/Donations'
import AddDonation from './pages/AddDonation'
import { DropletIcon, HeartPulseIcon } from './components/Icons'

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <div className="brand-mark">
            <DropletIcon />
          </div>
          <div>
            <p className="eyebrow">Blood Donation Management</p>
            <h1>LifeLink Network</h1>
            <p className="topbar-copy">
              Coordinating donors, urgent requests, and safe donations with clarity and speed.
            </p>
          </div>
        </div>
        <div className="topbar-actions">
          <Link className="button button-primary" to="/donors/add">
            <DropletIcon title="" />
            Register donor
          </Link>
          <Link className="button button-secondary" to="/requests/add">
            <HeartPulseIcon title="" />
            Create request
          </Link>
        </div>
      </header>

      <nav className="nav">
        <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/">Dashboard</NavLink>
        <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/donors">Donors</NavLink>
        <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/requests">Blood Requests</NavLink>
        <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/donations">Donations</NavLink>
      </nav>

      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/donors" element={<Donors />} />
          <Route path="/donors/add" element={<AddDonor />} />
          <Route path="/donors/edit/:id" element={<AddDonor />} />
          <Route path="/requests" element={<BloodRequests />} />
          <Route path="/requests/add" element={<AddBloodRequest />} />
          <Route path="/requests/edit/:id" element={<AddBloodRequest />} />
          <Route path="/donations" element={<Donations />} />
          <Route path="/donations/add" element={<AddDonation />} />
          <Route path="/donations/edit/:id" element={<AddDonation />} />
        </Routes>
      </main>
    </div>
  )
}
