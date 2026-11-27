import { useState } from 'react';
import Field from './Field.jsx';

// Study guide, exercise 2: name, email and message, validated on submit, with an error next
// to each field. After a successful submit: a "Thank you" message and an empty form.
const EMPTY = { name: '', email: '', message: '' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(f) {
  const errors = {};
  if (!f.name.trim()) errors.name = 'Name is required.';
  if (!f.email.trim()) errors.email = 'Email is required.';
  else if (!EMAIL.test(f.email)) errors.email = 'Enter a valid email address.';
  if (!f.message.trim()) errors.message = 'Message is required.';
  return errors;
}

function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [thanks, setThanks] = useState('');

  // one handler for every field, using e.target.name
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined })); // hide the old error while fixing it
    setThanks('');
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setThanks(`Thank you, ${form.name.trim()}! We will be in touch.`);
    setForm(EMPTY); // reset the form
  }

  const bind = (name) => ({ id: `contact-${name}`, name, value: form[name], onChange: handleChange, error: errors[name] });

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <Field {...bind('name')} label="Name" autoComplete="name" />
      <Field {...bind('email')} label="Email" type="email" autoComplete="email" />
      <Field {...bind('message')} label="Message" as="textarea" rows="3" />
      <button type="submit">Send</button>
      <p className="success" role="status">{thanks}</p>
    </form>
  );
}

export default ContactForm;
