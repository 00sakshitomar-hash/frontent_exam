
import heroLogo from '../assets/hero-logo.png'

function Hero() {
  return (
    <section className="hero" id="home">

      <img src={heroLogo} alt="Knight Studios logo" />

      <h1>Welcome To Knight Studios</h1>

      <p>
        WE ARE TEAM OF TALENTED DESIGNERS MAKING WEBSITES WITH BOOTSTRAP
      </p>

      <a href="#about" className="hero-button">
        GET STARTED
      </a>

    </section>
  )
}

export default Hero
