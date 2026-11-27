import ProfileEditor from './components/ProfileEditor.jsx';

function App() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">K0126002 · Week 13 homework</p>
        <h1>
          Student <span className="marker">profile editor</span>
        </h1>
        <p className="lead">
          A controlled form for a student management system, with validation, a live bio counter, a photo
          preview, skill tags and a profile preview card.
        </p>
      </header>
      <ProfileEditor />
    </>
  );
}

export default App;
