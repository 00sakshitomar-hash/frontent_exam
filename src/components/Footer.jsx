import logo from '../assets/hero-logo.png'

function Footer() {
  return (
    <footer className="footer">

      <img src={logo} alt="Night Studio logo" />

      <h2>Night Studio</h2>

      <p>
        We make simple websites for small businesses.
      </p>

      <form
        className="subscribe-form"
        onSubmit={(event) => event.preventDefault()}
      >
        <input type="email" placeholder="Your Email" required />

        <button type="submit">
          Subscribe
        </button>
      </form>

      <div className="social-links">

        <a href="#home">f</a>
        <a href="#home">X</a>
        <a href="#home">◎</a>
        <a href="#home">in</a>
        <a href="#home">▶</a>

      </div>

      <div className="copyright">

        © Copyright <strong>Night Studio</strong>. All Rights Reserved

      </div>

    </footer>
  )
}

export default Footer
