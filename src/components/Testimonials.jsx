
import client1 from '../assets/client-1.png'
import client2 from '../assets/client-2.png'
import client3 from '../assets/client-3.png'
import client4 from '../assets/client-4.png'
import client5 from '../assets/client-5.png'
import client6 from '../assets/client-6.png'

import testimonial1 from '../assets/testimonials-1.jpg'
import testimonial2 from '../assets/testimonials-2.jpg'
import testimonial3 from '../assets/testimonials-3.jpg'
import testimonial4 from '../assets/testimonials-4.jpg'
import testimonial5 from '../assets/testimonials-5.jpg'

const clients = [
  client1, client2, client3,
  client4, client5, client6
]

const testimonials = [
  testimonial1,
  testimonial2,
  testimonial3,
  testimonial4,
  testimonial5
]

function Testimonials() {
  return (
    <section className="testimonials-section">

      <div className="container">

        <div className="client-logos">
          {clients.map((client, index) => (
            <img src={client} alt="Client logo" key={index} />
          ))}
        </div>

        <div className="section-title">
          <h2>TESTIMONIALS</h2>
          <p>
            Magnam dolores commodi suscipit eius consequatur
          </p>
        </div>

        <div className="testimonial-container">

          {testimonials.map((image, index) => (
            <div className="testimonial-card" key={index}>
              <img src={image} alt="Customer" />
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Testimonials
