import { useState } from 'react';

// Stretch goal: skills as tags. Enter adds one, the x removes it. The tags are an array in
// the parent's state; only the text being typed lives here.
const MAX_TAGS = 10;

function SkillTags({ skills, onChange }) {
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');

  function add() {
    const skill = text.trim();
    if (!skill) return;
    if (skills.some((s) => s.toLowerCase() === skill.toLowerCase())) {
      setMessage(`“${skill}” is already in the list.`);
      return;
    }
    if (skills.length >= MAX_TAGS) {
      setMessage(`You can add up to ${MAX_TAGS} skills.`);
      return;
    }
    onChange([...skills, skill]);
    setText('');
    setMessage('');
  }

  function handleKeyDown(e) {
    // isComposing: Enter is also used to finish typing Korean, which must not add a half word
    if (e.key !== 'Enter' || e.nativeEvent.isComposing) return;
    e.preventDefault(); // Enter here must not submit the whole form
    add();
  }

  return (
    <div className="field">
      <label htmlFor="skill">Skills (optional)</label>
      <div className="row">
        <input id="skill" value={text} maxLength="30" onChange={(e) => setText(e.target.value)} onKeyDown={handleKeyDown} aria-describedby="skill-hint" autoComplete="off" />
        <button type="button" className="ghost" onClick={add}>Add</button>
      </div>
      <p id="skill-hint" className="hint">Type a skill and press Enter.</p>
      <p className="hint" role="status">{message}</p>
      {skills.length > 0 && (
        <ul className="tags" aria-label="Added skills">
          {skills.map((skill) => (
            <li key={skill}>
              {skill}
              <button type="button" aria-label={`Remove ${skill}`} onClick={() => onChange(skills.filter((s) => s !== skill))}>×</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SkillTags;
