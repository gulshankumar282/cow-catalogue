const cows = [
  {
    id: '1',
    earTag: 'COW-001',
    sex: 'Female',
    pen: 'A1',
    status: 'Active',
    weight: 650,
    events: [
      { type: 'Added', date: new Date('2025-01-15'), details: 'Initial registration', weight: 620 },
      { type: 'Weight Check', date: new Date('2025-02-01'), details: 'Regular check', weight: 635 },
      { type: 'Weight Check', date: new Date('2025-02-15'), details: 'Regular check', weight: 650 }
    ]
  },
  {
    id: '2',
    earTag: 'COW-002',
    sex: 'Male',
    pen: 'B2',
    status: 'In Treatment',
    weight: 720,
    events: [
      { type: 'Added', date: new Date('2025-01-10'), details: 'Initial registration', weight: 680 },
      { type: 'Weight Check', date: new Date('2025-01-25'), details: 'Regular check', weight: 700 },
      { type: 'Treatment', date: new Date('2025-02-10'), details: 'Antibiotic treatment started' },
      { type: 'Weight Check', date: new Date('2025-02-18'), details: 'During treatment', weight: 720 }
    ]
  },
  {
    id: '3',
    earTag: 'COW-003',
    sex: 'Female',
    pen: 'A1',
    status: 'Active',
    weight: 580,
    events: [
      { type: 'Added', date: new Date('2025-02-01'), details: 'Initial registration', weight: 560 },
      { type: 'Weight Check', date: new Date('2025-02-20'), details: 'Regular check', weight: 580 }
    ]
  },
  {
    id: '4',
    earTag: 'COW-004',
    sex: 'Male',
    pen: 'C3',
    status: 'Deceased',
    weight: 0,
    events: [
      { type: 'Added', date: new Date('2024-12-01'), details: 'Initial registration', weight: 710 },
      { type: 'Treatment', date: new Date('2025-01-20'), details: 'Emergency treatment' },
      { type: 'Deceased', date: new Date('2025-02-05'), details: 'Natural causes' }
    ]
  }
];

/**
 * Returns a copy of the cows data.
 * Use the named export `cowsData` or the default `getCows` function.
 */
export const cowsData = cows;

export default function getCows() {
  // return a shallow copy to prevent accidental external mutation
  return cows.map(c => ({ ...c, events: c.events.map(e => ({ ...e })) }));
}