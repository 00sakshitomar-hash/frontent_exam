
import { useState } from 'react'

import portfolio1 from '../assets/portfolio-1.jpg'
import portfolio2 from '../assets/portfolio-2.jpg'
import portfolio3 from '../assets/portfolio-3.jpg'
import portfolio4 from '../assets/portfolio-4.jpg'
import portfolio5 from '../assets/portfolio-5.jpg'
import portfolio6 from '../assets/portfolio-6.jpg'
import portfolio7 from '../assets/portfolio-7.jpg'
import portfolio8 from '../assets/portfolio-8.jpg'
import portfolio9 from '../assets/portfolio-9.jpg'

const projects = [
  { image: portfolio1, category: 'APP' },
  { image: portfolio2, category: 'WEB' },
  { image: portfolio3, category: 'APP' },
  { image: portfolio4, category: 'CARDS' },
  { image: portfolio5, category: 'WEB' },
  { image: portfolio6, category: 'CARDS' },
  { image: portfolio7, category: 'APP' },
  { image: portfolio8, category: 'WEB' },
  { image: portfolio9, category: 'CARDS' }
]

function Portfolio() {

  const [category, setCategory] = useState('ALL')

  const filteredProjects = category === 'ALL'
    ? projects
    : projects.filter(project => project.category === category)

  return (
    <section className="section" id="portfolio">

      <div className="section-title">
        <h2>PORTFOLIO</h2>
        <p>
          Magnam dolores commodi suscipit eius consequatur ex aliquid fuga eum quidem
        </p>
      </div>

      <div className="portfolio-filters">

        {['ALL', 'APP', 'CARDS', 'WEB'].map(item => (
          <button
            key={item}
            className={category === item ? 'active-filter' : ''}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}

      </div>

      <div className="portfolio-container">

        {filteredProjects.map((project, index) => (
          <div className="portfolio-card" key={index}>

            <img src={project.image} alt="Portfolio project" />

            <div className="portfolio-overlay">
              <h3>{project.category}</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Portfolio
