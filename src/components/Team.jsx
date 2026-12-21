import team1 from '../assets/team-5.jpg'
import team2 from '../assets/team-4.jpg'
import team3 from '../assets/team-6.jpg'

const studioTeam = [
  {
    name: 'Rohan Mehta',
    role: 'STUDIO HEAD',
    image: team1,
    description: 'Rohan talks to clients and manages every project with the team.'
  },
  {
    name: 'Ananya Kapoor',
    role: 'UI DESIGNER',
    image: team2,
    description: 'Ananya makes the page designs and picks the colors and fonts.'
  },
  {
    name: 'Simran Gill',
    role: 'WEB DEVELOPER',
    image: team3,
    description: 'Simran turns the designs into working websites using React.'
  }
]

function Team() {
  return (
    <section className="section" id="team">

      <div className="section-title">
        <h2>Team Members</h2>
      </div>

      <div className="team-container">

        {studioTeam.map((person, index) => (
          <div className="team-card" key={index}>

            <img src={person.image} alt={person.name} />

            <h3>{person.name}</h3>

            <span>{person.role}</span>

            <p>{person.description}</p>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Team
