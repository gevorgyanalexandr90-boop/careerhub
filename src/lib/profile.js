/** What a complete profile needs, in the order that helps most. */
export function profileSteps(user) {
  return [
    { id: 'resume', label: 'Add your resume', done: Boolean(user.resume) },
    { id: 'skills', label: 'List at least five skills', done: user.skills.length >= 5 },
    { id: 'preferences', label: 'Choose the fields you want', done: user.preferences.categories.length > 0 },
    { id: 'experience', label: 'Add your experience', done: user.experience.length > 0 },
    { id: 'about', label: 'Write a headline and a few lines about you', done: Boolean(user.headline) && user.about.length > 40 },
    { id: 'education', label: 'Add your education', done: user.education.length > 0 },
    { id: 'contact', label: 'Add a phone number and location', done: Boolean(user.phone && user.location) },
    { id: 'photo', label: 'Add a photo', done: Boolean(user.photo) },
  ];
}

export function profileStrength(user) {
  const steps = profileSteps(user);
  return Math.round((steps.filter((step) => step.done).length / steps.length) * 100);
}

const month = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' });

/** "2023-02" becomes "Feb 2023". An empty value means the present. */
export function formatMonth(value) {
  if (!value) return 'now';
  const [year, index] = value.split('-').map(Number);
  return month.format(new Date(year, (index || 1) - 1, 1));
}

/** Shrinks a chosen picture to a small square so it fits in localStorage. */
export async function readPhoto(file, size = 224) {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  canvas
    .getContext('2d')
    .drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.86);
}
