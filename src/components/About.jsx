
import aboutImage from '../assets/about.jpg'

function About() {
  return (
    <section className="section" id="about">

      <div className="section-title">
        <h2>ABOUT US</h2>
        <p>Magnam dolores commodi suscipit eius consequatur</p>
      </div>

      <div className="about-container">

        <div>
          <img
            src={aboutImage}
            alt="People working together"
            className="about-image"
          />
        </div>

        <div className="about-content">

          <h3>
            Voluptatem dignissimos provident quasi corporis
          </h3>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <ul>
            <li>
              Ullamco laboris nisi ut aliquip ex ea commodo consequat
            </li>

            <li>
              Duis aute irure dolor in reprehenderit in voluptate velit
            </li>

            <li>
              Ullamco laboris nisi ut aliquip ex ea commodo consequat.
              Duis aute irure dolor in reprehenderit in voluptate
              trideta storacalaperda mastiro dolore eu fugiat nulla pariatur.
            </li>
          </ul>

          <p>
            Ullamco laboris nisi ut aliquip ex ea commodo consequat.
            Duis aute irure dolor in reprehenderit in voluptate velit
            esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
            occaecat cupidatat non proident, sunt in culpa qui officia
            deserunt mollit anim id est laborum.
          </p>

        </div>

      </div>

    </section>
  )
}

export default About
