
import team1 from '../assets/team-1.jpg'
import team2 from '../assets/team-2.jpg'
import team3 from '../assets/team-3.jpg'

const members = [
  {
    name: 'Watler White',
    role: 'CHIEF EXECUTIVE OFFICER',
    image: team1,
    description: 'Animi est delectus alias quam repellendus nihil nobis dolor. Est sapiente occaecati et dolore. Omnis aut ut nesciunt explicabo qui. Eius nam deleniti ut omnis'
  },
  {
    name: 'Sarah Jhonson',
    role: 'PRODUCT MANAGER',
    image: team2,
    description: 'Aspernatur iste esse aliquam enim et corporis. Molestiae voluptatem aut eligendi quis aut. Libero vel amet voluptatem eos rerum non doloremque'
  },
  {
    name: 'William Anderson',
    role: 'CTO',
    image: team3,
    description: 'Ut enim possimus nihil cupiditate beatae. Veniam facere quae non qui necessitatibus rerum eos vero. Maxime sit sunt quo dolor autem est qui quaerat'
  }
]

function Team() {
  return (
    <section className="section" id="team">

      <div className="section-title">
        <h2>Team Members</h2>
      </div>

      <div className="team-container">

        {members.map((member, index) => (
          <div className="team-card" key={index}>

            <img src={member.image} alt={member.name} />

            <h3>{member.name}</h3>

            <span>{member.role}</span>

            <p>{member.description}</p>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Team
