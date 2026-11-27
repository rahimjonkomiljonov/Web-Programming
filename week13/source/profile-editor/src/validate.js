// The rules from the homework: every field is required, the student ID is exactly 10 digits
// and the bio is under 200 characters. Skills (the stretch goal) are optional.
export const MAJORS = ['Computer Engineering', 'Software', 'Artificial Intelligence', 'Design'];
export const YEARS = ['1', '2', '3', '4'];
export const BIO_LIMIT = 200;
export const PHOTO_LIMIT = 5 * 1024 * 1024; // 5 MB

export const EMPTY = { name: '', studentId: '', major: '', year: '', bio: '' };

// Returns an object with one message per problem. An empty object means everything is valid.
export function validate(form, photo) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!form.studentId) errors.studentId = 'Student ID is required.';
  else if (!/^\d{10}$/.test(form.studentId)) errors.studentId = 'Student ID must be exactly 10 digits.';
  if (!form.major) errors.major = 'Choose a major.';
  if (!form.year) errors.year = 'Choose a year.';
  if (!form.bio.trim()) errors.bio = 'Bio is required.';
  else if (form.bio.length >= BIO_LIMIT) errors.bio = `Bio must be under ${BIO_LIMIT} characters.`;
  if (!photo) errors.photo = 'Choose a profile photo.';
  else if (!photo.type.startsWith('image/')) errors.photo = 'The photo must be an image file.';
  else if (photo.size > PHOTO_LIMIT) errors.photo = 'The photo must be 5 MB or smaller.';
  return errors;
}
