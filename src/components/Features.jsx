
import { useState } from 'react'

import whyUsImage from '../assets/why-us.jpg'

const features = [
  {
    title: 'Modi sit es',
    text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dignissimos.'
  },
  {
    title: 'Undepraetendum sed',
    text: 'Lorem ipsum dolor sit amet consectetur.'
  },
  {
    title: 'Pariatur explicabo vel',
    text: 'Lorem ipsum dolor sit amet consectetur.'
  },
  {
    title: 'Norstrum qui quasi',
    text: 'Lorem ipsum dolor sit amet consectetur dolor sit amet consectetur.'
  }
]

const questions = [
  {
    question: 'Non consectetur nam at lectus urna duis?',
    answer: 'Feugiat pretium nibh ipsum consequat. Tempus iaculis urna id volutpat lacus laoreet non curabitur gravida. Venenatis lectus magna fringilla urna porttitor rhoncus dolor purus non.'
  },
  {
    question: 'Feugiat scelerisque varius morbi enim nunc?',
    answer: 'Dolor sit amet consectetur adipiscing elit pellentesque habitant morbi. Id interdum velit laoreet id donec ultrices. Fringilla phasellus faucibus scelerisque eleifend donec pretium.'
  },
  {
    question: 'Dolor sit amet consectetur adipiscing elit?',
    answer: 'Eleifend mi in nulla posuere sollicitudin aliquam ultrices sagittis orci. Faucibus pulvinar elementum integer enim. Sem nulla pharetra diam sit amet nisl suscipit.'
  }
]

function Features() {

  const [activeQuestion, setActiveQuestion] = useState(0)

  return (
    <>

      <section className="features-section">

        <div className="container">

          <div className="features-grid">

            {features.map((feature, index) => (
              <div className="feature-item" key={index}>

                <span>✓</span>

                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>

              </div>
            ))}

          </div>

          <div className="why-container">

            <div>
              <img src={whyUsImage} alt="Why choose us" />
            </div>

            <div className="why-content">

              <h3>
                Eum ipsam laborum deleniti velit pariatur architecto aut nihil
              </h3>

              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Duis aute irure dolor in reprehenderit.
              </p>

              <div className="faq-list">

                {questions.map((item, index) => (
                  <div className="faq-item" key={index}>

                    <button
                      onClick={() => setActiveQuestion(
                        activeQuestion === index ? -1 : index
                      )}
                    >
                      <span>0{index + 1}</span>
                      {item.question}
                      <span className="faq-arrow">
                        {activeQuestion === index ? '−' : '+'}
                      </span>
                    </button>

                    {activeQuestion === index && (
                      <p>{item.answer}</p>
                    )}

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  )
}

export default Features
