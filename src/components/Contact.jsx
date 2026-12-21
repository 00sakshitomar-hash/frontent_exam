function Contact() {

  function sendMesage(event) {
    event.preventDefault()
    alert('Your message has been sent!')
  }

  return (
    <section className="contact-section" id="contact">

      <div className="section-title">
        <h2>CONTACT</h2>
        <p>
          Send us a message and we will reply soon
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <div className="contact-item">
            <span>⌖</span>
            <div>
              <h3>Location:</h3>
              <p>Sector 18, Noida, Uttar Pradesh</p>
            </div>
          </div>

          <div className="contact-item">
            <span>✉</span>
            <div>
              <h3>Email:</h3>
              <p>nightstudio@example.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>◷</span>
            <div>
              <h3>Open Hours:</h3>
              <p>All days, 11 am to 8 pm</p>
            </div>
          </div>

        </div>

        <form className="contact-form" onSubmit={sendMesage}>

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
