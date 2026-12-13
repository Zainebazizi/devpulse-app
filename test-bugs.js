const API_URL = 'http://127.0.0.1:3000/api/bugs';

const res = await fetch(API_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'test-bug',
    session: 'devpulse',
    originalerror: 'my error text',
    solution: 'my fix',
    rating: 3,
    priority: 'medium',
    status: 'open',
  }),
});
if (!res.ok) throw new Error(`POST status: ${res.status}`);
const created = await res.json();
console.log('originalerror المحفوظ:', created.originalerror);

const del = await fetch(`${API_URL}/${created.id}`, { method: 'DELETE' });
if (!del.ok) throw new Error(`DELETE status: ${del.status}`);
console.log('تم التنظيف');