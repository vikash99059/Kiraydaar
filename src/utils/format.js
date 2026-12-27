export const AURANGABAD_LOCALITIES = [
  'Aurangabad Town',
  'Gandhi Maidan',
  'Ram Nagar',
  'Anugrah Nagar',
  'Nawadih',
  'Jasoia',
  'Old GT Road Area',
  'Daudnagar',
  'Rafiganj',
  'Barun',
  'Nabinagar',
  'Deo',
  'Obra',
];

export const ROOM_CATEGORIES = [
  { name: 'Single Room', image: '/images/cat-single.jpg', type: 'Single Room' },
  { name: 'Double Sharing', image: '/images/cat-double.jpg', type: 'Double Sharing' },
  { name: 'Student Room', image: '/images/cat-student.jpg', type: 'Student Room' },
  { name: 'Furnished Room', image: '/images/cat-furnished.jpg', type: 'Furnished Room' },
  { name: 'Unfurnished Room', image: '/images/cat-unfurnished.jpg', type: 'Unfurnished Room' },
  { name: 'Family Room', image: '/images/cat-family.jpg', type: 'Family Room' },
  { name: 'PG / Hostel', image: '/images/cat-pg.jpg', type: 'PG / Hostel' },
];

export const BUDGET_RANGES = [
  { label: 'Any Budget', min: '', max: '' },
  { label: 'Under ₹2,000', min: '', max: '2000' },
  { label: '₹2,000 – ₹3,000', min: '2000', max: '3000' },
  { label: '₹3,000 – ₹5,000', min: '3000', max: '5000' },
  { label: '₹5,000 – ₹8,000', min: '5000', max: '8000' },
  { label: 'Above ₹8,000', min: '8000', max: '' },
];

export function formatINR(value) {
  if (value === null || value === undefined || value === '') return '₹0';
  const num = Number(value);
  if (Number.isNaN(num)) return `₹${value}`;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}
