import LinkVsAnchor from './components/LinkVsAnchor.jsx';
import ReviewParams from './components/ReviewParams.jsx';
import ReplaceRedirect from './components/ReplaceRedirect.jsx';
import OutletLayout from './components/OutletLayout.jsx';

const demos = [
  { id: 'link', title: 'Link or anchor', Demo: LinkVsAnchor },
  { id: 'params', title: 'Two URL parameters', Demo: ReviewParams },
  { id: 'replace', title: 'Redirect without going back', Demo: ReplaceRedirect },
  { id: 'outlet', title: 'Outlet', Demo: OutletLayout },
];

// `?demo=<id>` shows just that one demo; the Week 13 page embeds each exercise this way.
const only = new URLSearchParams(window.location.search).get('demo');
if (only) document.documentElement.classList.add('embed');

function App() {
  return (
    <>
      {!only && (
        <header className="page-head">
          <p className="eyebrow">K0126002 · Week 13 · React Router</p>
          <h1>Router <span className="marker">practice</span></h1>
          <p className="lead">The four study-guide exercises as running demos.</p>
        </header>
      )}
      {demos.map(({ id, title, Demo }, i) => {
        if (only) return only === id ? <div className="demo" key={id}><Demo /></div> : null;
        return (
          <section className="section" key={id} id={id}>
            <p className="from">Study guide · Exercise {i + 1}</p>
            <h2>{title}</h2>
            <div className="demo"><Demo /></div>
          </section>
        );
      })}
    </>
  );
}

export default App;
