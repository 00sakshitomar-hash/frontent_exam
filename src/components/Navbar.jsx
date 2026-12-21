import { useState } from 'react'

import logo from '../assets/logo.png'

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="navbar">

      <div className="nav-container">

        <a href="#home" className="logo" onClick={closeMenu}>
          <img src={logo} alt="Night Studio logo" />
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={menuOpen ? 'nav-links show-menu' : 'nav-links'}>

          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
          <a href="#team" onClick={closeMenu}>Team</a>

          <a href="#contact" onClick={closeMenu}>Contact</a>

        </nav>

      </div>

    </header>
  )
}

export default Navbar
