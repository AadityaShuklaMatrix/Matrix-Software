import matrixLogo from "../assets/matrix-logo.png";

const principles = [
  {
    number: "01",
    title: "Start with real needs.",
    description: "Understand the work people want to make easier.",
  },
  {
    number: "02",
    title: "Use AI where it helps.",
    description: "Choose technology for its value, not for its own sake.",
  },
  {
    number: "03",
    title: "Make the useful thing.",
    description: "Shape simple, thoughtful software around everyday work.",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path
        d="M3.5 12.5 12 4m0 0H5m7 0v7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function App() {
  return (
    <div className="site-shell" id="top">
      <header className="site-header frame">
        <a className="brand" href="#top" aria-label="Matrix Software home">
          <img className="brand__mark" src={matrixLogo} alt="" />
          <span>Matrix Software</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#principles">Our principles</a>
          <a href="#approach">How we work</a>
          <a className="site-nav__action" href="#survey">
            Share your needs
          </a>
        </nav>
      </header>

      <main>
        <section className="opening frame" aria-labelledby="page-title">
          <h1 id="page-title">
            Tell us about your work, your challenges, and the tools you wish
            existed.
          </h1>
          <p className="opening__description">
            Matrix Software is an AI-first software studio for individuals and
            businesses. We begin with real needs and look for useful ways to
            simplify work.
          </p>
          <a className="text-action" href="#survey">
            Share what you need <ArrowIcon />
          </a>
        </section>

        <section
          className="principles frame"
          id="principles"
          aria-labelledby="principles-title"
        >
          <h2 id="principles-title">A useful response starts here.</h2>
          <ol className="principles__route">
            {principles.map((principle) => (
              <li className="principles__step" key={principle.number}>
                <span className="principles__number" aria-hidden="true">
                  {principle.number}
                </span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="survey frame"
          id="survey"
          aria-labelledby="survey-title"
        >
          <div className="survey__copy">
            <h2 id="survey-title">What would you like a tool to make easier?</h2>
            <p>
              We are gathering everyday challenges to understand what useful
              software could help with.
            </p>
          </div>
          <div className="survey__action">
            <button
              className="button button--disabled"
              type="button"
              disabled
              aria-describedby="survey-note"
            >
              Survey link coming soon
            </button>
            <p className="survey__note" id="survey-note">
              This action will be available when the Google Form is ready.
            </p>
          </div>
        </section>

        <section
          className="approach frame"
          id="approach"
          aria-labelledby="approach-title"
        >
          <h2 id="approach-title">
            Useful software starts with the work, not the technology.
          </h2>
          <div className="approach__copy">
            <p>
              We start by understanding real challenges, then explore how
              thoughtful software—and AI where it delivers value—can make
              everyday work simpler.
            </p>
            <a className="text-action" href="#top">
              Back to the beginning <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer frame">
        <p>© {new Date().getFullYear()} Matrix Software</p>
        <p>Less busy. More living.</p>
      </footer>
    </div>
  );
}

export default App;
