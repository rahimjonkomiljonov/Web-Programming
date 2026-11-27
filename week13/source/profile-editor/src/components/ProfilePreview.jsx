import { usePhotoUrl } from '../usePhotoUrl.js';

// The "Profile Preview" card shown after a successful submit.
function ProfilePreview({ profile }) {
  const url = usePhotoUrl(profile.photo);
  return (
    <article className="preview" aria-labelledby="preview-name">
      <p className="preview-label">Profile preview</p>
      {url && <img src={url} alt={`Profile photo of ${profile.name}`} width="112" height="112" />}
      <h2 id="preview-name">{profile.name}</h2>
      <p className="meta">ID {profile.studentId} · Year {profile.year}</p>
      <p className="major">{profile.major}</p>
      <p className="bio">{profile.bio}</p>
      {profile.skills.length > 0 && (
        <ul className="tags" aria-label="Skills">
          {profile.skills.map((s) => <li key={s}>{s}</li>)}
        </ul>
      )}
    </article>
  );
}

export default ProfilePreview;
