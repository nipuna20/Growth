import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles.css';

// Navigation bar component used across all pages. It mirrors the
// structure of the static site by providing links to each top‑level
// page. The NavLink component applies an 'active' class when the
// current URL matches the link's destination.
export default function Navbar() {
  return (
    <nav className="nav-container">
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>About</NavLink>
      <NavLink to="/portfolio" className={({ isActive }) => (isActive ? 'active' : '')}>Portfolio</NavLink>
      <NavLink to="/pricing" className={({ isActive }) => (isActive ? 'active' : '')}>Prices</NavLink>
      <NavLink to="/insights" className={({ isActive }) => (isActive ? 'active' : '')}>Insights</NavLink>
    </nav>
  );
}