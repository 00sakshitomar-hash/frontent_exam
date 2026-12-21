import heroLogo from '../assets/hero-logo.png'

function Hero() {
  return (
    <section className="hero" id="home">

      <img src={heroLogo} alt="Night Studio logo" />

      <h1>Welcome To Night Studio</h1>

      <p>
        We design and build simple websites for small businesses
      </p>

      <a href="#about" className="hero-button">
        GET STARTED
      </a>

    </section>
  )
}

export default Hero
