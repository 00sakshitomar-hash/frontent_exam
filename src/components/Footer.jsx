
import logo from '../assets/logo.png'


function Footer() {
  return (
    <footer className="footer">

      <img src={logo} alt="Night logo" />

      <h2>Night</h2>

      <p>
        Et aut eum quis fuga eos sunt ipsa nihil.
        Labore corporis magni eligendi fuga maxime saepe commodi placeat.
      </p>

      <form
        className="subscribe-form"
        onSubmit={(event) => event.preventDefault()}
      >
        <input type="email" required />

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

        © Copyright <strong>Knight</strong>. All Rights Reserved

        <br />

        Designed by <span>BootstrapMade</span>

      </div>

    </footer>
  )
}

export default Footer
