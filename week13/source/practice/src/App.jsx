import RegistrationWizard from './components/RegistrationWizard.jsx';
import BioCounter from './components/BioCounter.jsx';
import ContactForm from './components/ContactForm.jsx';
import SkillPicker from './components/SkillPicker.jsx';
import CourseFeedback from './components/CourseFeedback.jsx';

// One entry per exercise. `from` says where in the course material it came from.
export const demos = [
  { id: 'wizard', from: 'Code challenge', title: 'Multi-step registration', Demo: RegistrationWizard,
    note: 'Three steps with validation. Next stays disabled until the step is valid, Previous keeps the data, and the final submit logs the object.' },
  { id: 'bio-counter', from: 'Study guide · Exercise 1', title: 'Live character counter', Demo: BioCounter,
    note: 'A controlled textarea with a 200 character limit that disables itself at the limit.' },
  { id: 'contact', from: 'Study guide · Exercise 2', title: 'Contact form with validation', Demo: ContactForm,
    note: 'Validated on submit, an error next to each field, then a thank-you message and an empty form.' },
  { id: 'skills', from: 'Study guide · Exercise 3', title: 'Skills checklist with counter', Demo: SkillPicker,
    note: 'Six checkboxes, a live count and a warning above three.' },
  { id: 'feedback', from: 'Video lecture challenge', title: 'Course feedback form', Demo: CourseFeedback,
    note: 'Required name, 8-digit student ID and rating; optional topics; comments with a live count; submit disabled while required fields are empty.' },
];

// `?demo=<id>` shows just that one demo with no page chrome. The Week 13 page embeds each
// exercise this way, next to its code.
const only = new URLSearchParams(window.location.search).get('demo');
if (only) document.documentElement.classList.add('embed');

function Section({ demo }) {
  const { id, from, title, note, Demo } = demo;
  if (only) return only === id ? <div className="demo"><Demo /></div> : null;
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <p className="from">{from}</p>
      <h2 id={`${id}-title`}>{title}</h2>
      <p className="note">{note}</p>
      <div className="demo"><Demo /></div>
    </section>
  );
}

function App() {
  return (
    <>
      {!only && (
        <header className="page-head">
          <p className="eyebrow">K0126002 · Week 13 · React forms</p>
          <h1>
            Class <span className="marker">practice</span>
          </h1>
          <p className="lead">The React forms exercises, each one a small component in its own file.</p>
          <nav className="toc" aria-label="Exercises on this page">
            {demos.map((d) => (
              <a key={d.id} href={`#${d.id}`}>{d.title}</a>
            ))}
          </nav>
        </header>
      )}
      {demos.map((d) => (
        <Section key={d.id} demo={d} />
      ))}
    </>
  );
}

export default App;
