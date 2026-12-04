import { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams } from 'react-router-dom';
import { courses } from './courses.js';

// Video lecture challenge: a course catalog.
//   /  home      /courses  list      /courses/:id  detail      /about      *  404
//   Bonus: a navbar that highlights the active link (NavLink).

// When the Week 13 page embeds this app it adds ?demo=catalog, which hides the site chrome.
const embedded = new URLSearchParams(window.location.search).has('demo');
if (embedded) document.documentElement.classList.add('embed');

function Layout() {
  return (
    <div className="browser">
      <div className="screen">
        <nav aria-label="Catalog">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
        <Outlet />
      </div>
    </div>
  );
}

function Home() {
  return (
    <>
      <h2>Welcome to the course catalog</h2>
      <p>Browse this semester’s courses or read about the catalog.</p>
      <Link className="btn-link" to="/courses">See the courses</Link>
      <Link className="btn-link" to="/about">About</Link>
    </>
  );
}

function Courses() {
  return (
    <>
      <h2>Courses</h2>
      <ul className="plain-list">
        {courses.map((c) => (
          <li key={c.id}>
            <Link to={`/courses/${c.id}`}>{c.title}</Link> · {c.instructor}
          </li>
        ))}
      </ul>
    </>
  );
}

function CourseDetail() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === Number(id)); // useParams gives a string
  if (!course) return <NotFound />;
  return (
    <>
      <h2>{course.title}</h2>
      <p>Instructor: {course.instructor}</p>
      <p>Credits: {course.credits}</p>
      <p>{course.about}</p>
      <Link to="/courses">← All courses</Link>
    </>
  );
}

function About() {
  return (
    <>
      <h2>About</h2>
      <p>A small React Router practice app: five routes sharing one navigation bar.</p>
    </>
  );
}

function NotFound() {
  return (
    <>
      <h2>404: page not found</h2>
      <Link to="/">Back to home</Link>
    </>
  );
}

function App() {
  return (
    <div className={embedded ? 'demo' : undefined}>
      {!embedded && (
        <header className="page-head">
          <p className="eyebrow">K0126002 · Week 13 · React Router</p>
          <h1>Course <span className="marker">catalog</span></h1>
        </header>
      )}
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="courses" element={<Courses />} />
            <Route path="courses/:id" element={<CourseDetail />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </div>
  );
}

export default App;
