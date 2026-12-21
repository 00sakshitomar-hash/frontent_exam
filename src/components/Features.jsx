import { useState } from 'react'

import whyUsImage from '../assets/why-us.jpg'

const features = [
  {
    title: 'Simple Design',
    text: 'Our pages are clean so visitors find things quickly.'
  },
  {
    title: 'Works on Mobile',
    text: 'Every website is checked on phone, tablet and laptop.'
  },
  {
    title: 'On Time Work',
    text: 'We share a plan first and follow the dates.'
  },
  {
    title: 'Friendly Support',
    text: 'You can message us anytime if something is not working.'
  }
]

const questions = [
  {
    question: 'How much time does a website take?',
    answer: 'A small website takes around two weeks. Bigger websites can take one month or more.'
  },
  {
    question: 'Can I change the content later?',
    answer: 'Yes, you can send us the new text or photos and we will update it for you.'
  },
  {
    question: 'Will my website work on phone?',
    answer: 'Yes, we check every page on small and big screens before we make it live.'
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
                Why should you work with our studio?
              </h3>

              <p>
                Many people ask us the same things before starting.
                So here are the answers of some common questions.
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
