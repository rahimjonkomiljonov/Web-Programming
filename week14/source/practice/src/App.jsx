import RepoExplorer from './components/RepoExplorer.jsx';
import EffectAsync from './components/EffectAsync.jsx';
import PostDemo from './components/PostDetail.jsx';
import ParseVsJson from './components/ParseVsJson.jsx';
import StatusCheck from './components/StatusCheck.jsx';

const demos = [
  { id: 'explorer', from: 'Video lecture challenge', title: 'GitHub repository explorer', Demo: RepoExplorer },
  { id: 'effect-async', from: 'Study guide · Exercise 1', title: 'Async work inside an effect', Demo: EffectAsync },
  { id: 'post', from: 'Study guide · Exercise 2', title: 'Fetch a post', Demo: PostDemo },
  { id: 'parse', from: 'Study guide · Exercise 3', title: 'res.json() and JSON.parse', Demo: ParseVsJson },
  { id: 'status', from: 'Study guide · Exercise 4', title: 'Status and content type', Demo: StatusCheck },
];

// `?demo=<id>` shows just that one demo; the Week 14 page embeds each exercise this way.
const only = new URLSearchParams(window.location.search).get('demo');
if (only) document.documentElement.classList.add('embed');

function App() {
  return (
    <>
      {!only && (
        <header className="page-head">
          <p className="eyebrow">K0126002 · Week 14 · API integration</p>
          <h1>Class <span className="marker">practice</span></h1>
          <p className="lead">The API integration exercises, each one a small component in its own file.</p>
        </header>
      )}
      {demos.map(({ id, from, title, Demo }) => {
        if (only) return only === id ? <div className="demo" key={id}><Demo /></div> : null;
        return (
          <section className="section" key={id} id={id}>
            <p className="from">{from}</p>
            <h2>{title}</h2>
            <div className="demo"><Demo /></div>
          </section>
        );
      })}
    </>
  );
}

export default App;
