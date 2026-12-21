
function Contact() {

  function handleSubmit(event) {
    event.preventDefault()
    alert('Your message has been sent!')
  }

  return (
    <section className="contact-section" id="contact">

      <div className="section-title">
        <h2>CONTACT</h2>
        <p>
          Magnam dolores commodi suscipit eius consequatur ex aliquid fuga eum quidem
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <div className="contact-item">
            <span>⌖</span>
            <div>
              <h3>Location:</h3>
              <p>A108 Adam Street, New York, NY 535022</p>
            </div>
          </div>

          <div className="contact-item">
            <span>✉</span>
            <div>
              <h3>Email:</h3>
              <p>info@example.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>◷</span>
            <div>
              <h3>Lorem Ipsum</h3>
              <p>Voluptatum deleniti atque corrupti t</p>
            </div>
          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <div className="form-row">

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

          </div>

          <input
            type="text"
            placeholder="Subject"
            required
          />

          <textarea
            rows="6"
            placeholder="Message"
            required
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  )
}

export default Contact
