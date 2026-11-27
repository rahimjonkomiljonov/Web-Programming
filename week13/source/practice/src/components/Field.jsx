// A labelled field with its error message. The message is linked to the input with
// aria-describedby and the input is marked aria-invalid, so screen readers announce both.
function Field({ id, label, error, hint, as: Tag = 'input', ...props }) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag id={id} aria-invalid={!!error} aria-describedby={describedBy} {...props} />
      {hint && <p id={`${id}-hint`} className="hint">{hint}</p>}
      {error && <p id={`${id}-error`} className="error">{error}</p>}
    </div>
  );
}

export default Field;
