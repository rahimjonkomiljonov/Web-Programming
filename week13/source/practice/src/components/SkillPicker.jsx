import { useState } from 'react';

// Study guide, exercise 3: six skills as checkboxes, a live counter of the selected ones and
// a warning when more than three are selected.
const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python'];
const LIMIT = 3;

function SkillPicker() {
  const [selected, setSelected] = useState([]);

  function toggle(skill, checked) {
    // a new array every time: spread to add, filter to remove
    setSelected((prev) => (checked ? [...prev, skill] : prev.filter((s) => s !== skill)));
  }

  return (
    <fieldset className="card">
      <legend>Pick your skills</legend>
      {SKILLS.map((skill) => (
        <label key={skill} className="choice">
          <input type="checkbox" checked={selected.includes(skill)} onChange={(e) => toggle(skill, e.target.checked)} /> {skill}
        </label>
      ))}
      <p className="count" aria-live="polite">Selected: {selected.length} / {LIMIT}</p>
      <p className="error" role="alert">{selected.length > LIMIT ? 'Please select at most 3 skills.' : ''}</p>
    </fieldset>
  );
}

export default SkillPicker;
