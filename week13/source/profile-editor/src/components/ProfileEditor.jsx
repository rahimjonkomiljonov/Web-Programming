import { useRef, useState } from 'react';
import { BIO_LIMIT, EMPTY, MAJORS, YEARS, validate } from '../validate.js';
import { usePhotoUrl } from '../usePhotoUrl.js';
import SkillTags from './SkillTags.jsx';
import ProfilePreview from './ProfilePreview.jsx';

const FIELD_ORDER = ['name', 'studentId', 'major', 'year', 'bio', 'photo'];

function ProfileEditor() {
  const [form, setForm] = useState(EMPTY); // controlled fields
  const [skills, setSkills] = useState([]);
  const [photo, setPhoto] = useState(null); // the chosen file
  const [touched, setTouched] = useState({});
  const [saved, setSaved] = useState(null); // the profile as it was at the last successful submit

  const fileRef = useRef(null); // a file input cannot be controlled, so it is read through a ref
  const formRef = useRef(null);
  const photoUrl = usePhotoUrl(photo);

  const errors = validate(form, photo); // derived while rendering
  const shown = (name) => (touched[name] ? errors[name] : undefined);
  const touch = (name) => setTouched((t) => ({ ...t, [name]: true }));

  // one handler for all the text fields, the dropdown and the radios
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handlePhoto() {
    setPhoto(fileRef.current.files[0] ?? null);
    touch('photo');
  }

  function handleSubmit(e) {
    e.preventDefault(); // no page reload
    setTouched(Object.fromEntries(FIELD_ORDER.map((n) => [n, true])));
    const first = FIELD_ORDER.find((n) => errors[n]);
    if (first) {
      setSaved(null);
      formRef.current.querySelector(`[name="${first}"]`).focus(); // take the user to the problem
      return;
    }
    setSaved({ ...form, name: form.name.trim(), bio: form.bio.trim(), skills, photo });
  }

  function reset() {
    setForm(EMPTY);
    setSkills([]);
    setPhoto(null);
    setTouched({});
    setSaved(null);
    fileRef.current.value = '';
  }

  // the attributes every field needs for validation and accessibility
  const bind = (name, extra) => ({
    id: name,
    name,
    onBlur: () => touch(name),
    required: true,
    'aria-invalid': !!shown(name),
    'aria-describedby': [extra, shown(name) && `${name}-error`].filter(Boolean).join(' ') || undefined,
  });
  const error = (name) => shown(name) && <p id={`${name}-error`} className="error">{shown(name)}</p>;
  const problems = FIELD_ORDER.filter((n) => shown(n)).length;

  return (
    <div className="layout">
      <form ref={formRef} className="panel" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input {...bind('name')} value={form.name} onChange={handleChange} autoComplete="name" />
          {error('name')}
        </div>

        <div className="field">
          <label htmlFor="studentId">Student ID</label>
          <input {...bind('studentId', 'studentId-hint')} value={form.studentId} onChange={handleChange} inputMode="numeric" autoComplete="off" />
          <p id="studentId-hint" className="hint">10 digits</p>
          {error('studentId')}
        </div>

        <div className="field">
          <label htmlFor="major">Major</label>
          <select {...bind('major')} value={form.major} onChange={handleChange}>
            <option value="">Choose a major</option>
            {MAJORS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          {error('major')}
        </div>

        <fieldset aria-describedby={shown('year') ? 'year-error' : undefined}>
          <legend>Year</legend>
          <div className="years">
            {YEARS.map((y) => (
              <label key={y} className="choice">
                <input type="radio" name="year" value={y} checked={form.year === y} onChange={handleChange} required /> {y}
              </label>
            ))}
          </div>
          {error('year')}
        </fieldset>

        <div className="field">
          <label htmlFor="bio">Bio</label>
          <textarea {...bind('bio', 'bio-count')} rows="4" value={form.bio} onChange={handleChange} />
          <p id="bio-count" className={form.bio.length >= BIO_LIMIT ? 'count over' : 'count'}>
            bio: {form.bio.length} / {BIO_LIMIT} (must be under {BIO_LIMIT})
          </p>
          {error('bio')}
        </div>

        <div className="field">
          <label htmlFor="photo">Profile photo</label>
          <input {...bind('photo', 'photo-hint')} type="file" accept="image/*" ref={fileRef} onChange={handlePhoto} onBlur={undefined} />
          <p id="photo-hint" className="hint">An image up to 5 MB. It stays in your browser and is not uploaded.</p>
          {photoUrl && <img className="thumb" src={photoUrl} alt="Preview of the chosen photo" width="96" height="96" />}
          {error('photo')}
        </div>

        <SkillTags skills={skills} onChange={setSkills} />

        <p className="error" role="alert">{problems > 0 && !saved ? `Please fix ${problems} ${problems === 1 ? 'field' : 'fields'}.` : ''}</p>
        <div className="buttons">
          <button type="submit">Save profile</button>
          <button type="button" className="ghost" onClick={reset}>Reset</button>
        </div>
      </form>

      <div className="side" aria-live="polite">
        {saved ? (
          <ProfilePreview profile={saved} />
        ) : (
          <p className="placeholder">Your profile preview appears here after you save a valid form.</p>
        )}
      </div>
    </div>
  );
}

export default ProfileEditor;
