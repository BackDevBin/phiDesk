
import "./About.css";
import mehedi from "../../assets/mehedi.jpg";
import tishan from "../../assets/tishan.jpeg";
import habib from "../../assets/habib.jpg";


const teamMembers = [
  {
    name: "Mehedi Hasan",
    role: "Founder & CEO",
    image: mehedi,
  },
  {
    name: "Habibur Rahman",
    role: "Strategy Manager",
    image: habib,
  },
 {
    name: "Tishan Sarker",
    role: "Full Stack Developer",
    image: tishan,
  },
  {
    name: "Emily Carter",
    role: "Data Researcher",
    image: "https://i.pravatar.cc/400?img=44",
  },
];

function About() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-container about-hero-content">


          <h1>
            Remote Work.
            <br />
            <span>Real Connection.</span>
          </h1>

          <h2>
            With phiDESK
          </h2>
          <br />

          <a href="#about-story" className="about-btn">
            Discover Our Story →
          </a>

        </div>

        <div className="about-hero-decoration">
          <div className="decoration-circle circle-one"></div>
          <div className="decoration-circle circle-two"></div>
        </div>
      </section>


      {/* About phiDESK */}
      <section className="about-intro">
        <div className="about-container">

          <div className="about-intro-grid">

            <div className="about-intro-left">
              <span className="about-tag">
                WHO WE ARE
              </span>

              <h2>
                About <span>phiDESK</span>
              </h2>

              <h3>
                We take the busy work off your plate.
              </h3>
            </div>

            <div className="about-intro-right">
              <p>
                Running a business means a lot of small jobs
                that eat up your day. Emails to sort. Leads to
                find. Data to clean up. A website that needs
                fixing.
              </p>

              <p>
                We handle those jobs so you can spend your
                time on the work that grows your business.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* Our Story */}
      <section className="about-story" id="about-story">
        <div className="about-container">

          <div className="about-story-grid">

            <div className="about-story-image">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
                alt="Team working together"
              />

              <div className="story-experience">
                <strong>6+</strong>
                <span>Years of Experience</span>
              </div>
            </div>

            <div className="about-story-content">

              <span className="about-tag">
                OUR STORY
              </span>

              <h2>
                Built on experience.
                <br />
                <span>Driven by people.</span>
              </h2>

              <p>
                phiDESK started from years of hands-on work.
                Our founder has spent more than six years
                helping businesses as a virtual assistant,
                lead generation specialist, and data researcher.
              </p>

              <p>
                Over that time, one thing kept showing up.
                Good business owners were stuck doing tasks
                that someone else could do for them, and
                doing them well.
              </p>

              <p>
                So we built phiDESK to fix that. Today we're
                a small team that works with clients all over
                the world.
              </p>

              <p>
                We keep things simple: we listen first, we
                explain our prices up front, and we do what
                we say we'll do.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* Our Values */}
      <section className="about-values">
        <div className="about-container">

          <div className="about-section-heading">
            <span className="about-tag">WHAT WE BELIEVE</span>

            <h2>
              Simple values. <span>Real results.</span>
            </h2>

            <p>
              The way we work matters just as much as the
              work we deliver.
            </p>
          </div>

          <div className="about-values-grid">

            <div className="about-value-card">
              <div className="value-icon">01</div>
              <h3>People First</h3>
              <p>
                Real communication and genuine relationships
                are at the heart of everything we do.
              </p>
            </div>

            <div className="about-value-card">
              <div className="value-icon">02</div>
              <h3>Honest Work</h3>
              <p>
                Clear pricing, realistic expectations, and
                no unnecessary surprises.
              </p>
            </div>

            <div className="about-value-card">
              <div className="value-icon">03</div>
              <h3>Reliable Support</h3>
              <p>
                We take responsibility for our work and
                focus on getting things done right.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* Team Section */}
      <section id="team" className="about-team">
        <div className="about-container">

          <div className="about-section-heading">
            <span className="about-tag">THE PEOPLE BEHIND PHIDESK</span>

            <h2>
              Meet the <span>team</span>
            </h2>

            <p>
              Good work starts with good people.
              Get to know the people who make phiDESK happen.
            </p>
          </div>

          <div className="about-team-grid">

            {teamMembers.map((member, index) => (
              <div className="about-team-card" key={index}>

                <div className="team-image">
                  <img
                    src={member.image}
                    alt={member.name}
                  />

                  
                </div>

                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
}

export default About;
