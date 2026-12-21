import servicesImage from '../assets/services.jpg'

const services = [
  {
    title: 'Website Design',
    text: 'We design clean pages which match the style of your business.'
  },
  {
    title: 'Website Making',
    text: 'We build fast websites with React that work on every screen.'
  },
  {
    title: 'Logo and Branding',
    text: 'We make logos and pick colors that people can remember.'
  },
  {
    title: 'Help and Updates',
    text: 'We fix problems and update your website when you need it.'
  }
]

function Services() {
  return (
    <section className="section" id="services">

      <div className="section-title">
        <h2>SERVICES</h2>
        <p>
          Things we can do for your business
        </p>
      </div>

      <div className="services-container">

        <div className="service-list">

          {services.map((service, index) => (
            <div className="service-item" key={index}>

              <div className="service-icon">▣</div>

              <div>
                <h3>{service.title}</h3>

                <p>{service.text}</p>
              </div>

            </div>
          ))}

        </div>

        <div>
          <img
            src={servicesImage}
            alt="Working on services"
            className="services-image"
          />
        </div>

      </div>

    </section>
  )
}

export default Services
