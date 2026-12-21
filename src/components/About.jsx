import aboutImage from '../assets/about.jpg'

function About() {
  return (
    <section className="section" id="about">

      <div className="section-title">
        <h2>ABOUT US</h2>
        <p>Know more about our studio and how we work</p>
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
            We make websites that are simple and easy to use
          </h3>

          <p>
            Night Studio is a small team of designers and developers.
            We help shops and cafes to get thier first website.
          </p>

          <ul>
            <li>First we ask what your shop or cafe needs</li>
            <li>We design pages that look good on phone and laptop</li>
            <li>We help you even after the website is live</li>
          </ul>

          <p>
            We started with one small project for a friend and now we work
            with many local businesses. We keep the design clean and we
            always try to finish the work on time.
          </p>

        </div>

      </div>

    </section>
  )
}

export default About
