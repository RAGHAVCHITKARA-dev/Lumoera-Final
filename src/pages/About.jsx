import Decor from '../components/Decor.jsx'

const features = [
  '💗 Mood Tracking',
  '📖 Personal Journal',
  '🌿 Mindful Breathing',
  '📊 Wellness Insights',
  '✨ Daily Inspiration',
  '🌸 Personal Dashboard',
]

function About() {
  return (
    <div className="page">
      <Decor />

      <section className="section container" style={{ paddingTop: 60 }}>
        <h2 className="section-title">About Lumeora</h2>
        <p className="section-sub">a little light, always within reach</p>

        <div className="about-card">
          <h3>What is Lumeora?</h3>
          <p>
            Lumeora is a cozy mental wellness companion built for the quiet
            moments — when stress creeps in, anxiety gets loud, or your
            thoughts just won’t stop spinning. It’s not a replacement for
            therapy or professional help, but a gentle space to pause,
            breathe and reconnect with yourself.
          </p>
        </div>

        <div className="about-card">
          <h3>What can you do here?</h3>
          <p>
            Track your emotions on the <b>Mood</b> page, find calm through
            <b> Mindful Breathing</b>, and express your thoughts in your
            <b> Personal Journal</b>. Explore your emotional patterns
            through the <b>Wellness Dashboard</b> and discover uplifting
            thoughts with <b>Daily Inspiration</b>.
          </p>
        </div>

        <div className="about-card">
          <h3>Your Wellness Toolkit 🌱</h3>
          <p>
            Discover simple tools designed to help you build healthier
            habits, understand your emotions and make time for yourself.
          </p>

          <div>
            {features.map((item) => (
              <span key={item} className="future-tag">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="about-card">
          <h3>Our Philosophy 🤍</h3>
          <p>
            Wellness is not about being happy all the time. It is about
            understanding your emotions, accepting yourself and taking
            small steps towards a healthier state of mind. Every feeling
            matters, every little step counts, and every journey is unique.
          </p>
        </div>

      </section>
    </div>
  )
}

export default About
