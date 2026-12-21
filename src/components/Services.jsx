
import servicesImage from '../assets/services.jpg'

const services = [
  'Est labore ad',
  'Harum esse qui',
  'Aut occaecati',
  'Beatae veritatis'
]

function Services() {
  return (
    <section className="section" id="services">

      <div className="section-title">
        <h2>SERVICES</h2>
        <p>
          Magnam dolores commodi suscipit eius consequatur ex aliquid fuga eum quidem
        </p>
      </div>

      <div className="services-container">

        <div className="service-list">

          {services.map((service, index) => (
            <div className="service-item" key={index}>

              <div className="service-icon">▣</div>

              <div>
                <h3>{service}</h3>

                <p>
                  Consequuntur sunt aut quasi enim aliquam quae harum
                  pariatur laboris nisi ut aliquip
                </p>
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
