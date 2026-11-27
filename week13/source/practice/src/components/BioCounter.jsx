import { useState } from 'react';

// Study guide, exercise 1: a controlled textarea with a maximum of 200 characters, a live
// "X / 200" counter, and the textarea disabled once the limit is reached.
const MAX = 200;

function BioCounter() {
  const [bio, setBio] = useState('');
  const full = bio.length >= MAX;

  return (
    <div className="card">
      <label htmlFor="bio-text">Your bio</label>
      <textarea
        id="bio-text"
        rows="4"
        value={bio}
        disabled={full}
        onChange={(e) => setBio(e.target.value.slice(0, MAX))}
        aria-describedby="bio-count"
        placeholder="Tell us about yourself"
      />
      <p id="bio-count" className={MAX - bio.length < 20 ? 'count low' : 'count'}>
        {bio.length} / {MAX}
      </p>
      {/* a disabled box cannot be edited, so these buttons are the way back */}
      {full && (
        <div role="status">
          <p>You reached the limit.</p>
          <div className="buttons">
            <button type="button" onClick={() => setBio(bio.slice(0, -20))}>Remove last 20 characters</button>
            <button type="button" className="ghost" onClick={() => setBio('')}>Clear</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default BioCounter;
