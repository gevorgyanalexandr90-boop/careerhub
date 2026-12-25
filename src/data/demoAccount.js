import { daysFromToday, upcomingWeekday } from '@/lib/dates.js';

// A ready-made account so the signed-in pages can be explored with one click.
// The person, employers and phone number are invented.
export const DEMO_EMAIL = 'jordan@example.com';

const at = (days, hour = 9, minute = 0) => {
  const date = daysFromToday(days);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

export const createDemoProfile = () => ({
  name: 'Jordan Ellis',
  email: DEMO_EMAIL,
  phone: '(312) 555-0148',
  location: 'Chicago, IL',
  headline: 'Product designer for tools people use all day',
  about:
    'I design software for people who have a job to do and little patience for clutter. For the last three years that has meant shipping tools for a parcel company. Before that I worked on banking apps. I like research, tidy systems and writing the words in the interface myself.',
  website: 'jordanellis.example',
  photo: '',
  openToWork: true,
  skills: ['Figma', 'Prototyping', 'User research', 'Design systems', 'Accessibility', 'Data visualization'],
  experience: [
    {
      id: 'x1',
      role: 'Senior Product Designer',
      company: 'Parcelry',
      from: '2023-02',
      to: '',
      text: 'Lead designer for the warehouse app used by 6,000 packers. Cut the average scan-to-label time from nine seconds to five.',
    },
    {
      id: 'x2',
      role: 'Product Designer',
      company: 'Northbank Credit Union',
      from: '2019-06',
      to: '2023-01',
      text: 'Redesigned mobile transfers and card controls, and started the first shared component library.',
    },
    {
      id: 'x3',
      role: 'Junior Designer',
      company: 'Studio Halden',
      from: '2017-08',
      to: '2019-05',
      text: 'Websites and small brand projects for local clients, from sketch to launch.',
    },
  ],
  education: [{ id: 'e1', school: 'University of Illinois Chicago', degree: 'BDes, Graphic Design', from: '2013', to: '2017' }],
  resume: { name: 'Jordan-Ellis-Resume.pdf', size: 184320, addedAt: at(-21) },
  preferences: {
    categories: ['design'],
    types: ['Full-time', 'Remote'],
    locations: ['Chicago, IL', 'Remote, US'],
    minSalary: 110000,
  },
});

const contact = { name: 'Jordan Ellis', email: DEMO_EMAIL, phone: '(312) 555-0148', location: 'Chicago, IL' };
const resumeName = 'Jordan-Ellis-Resume.pdf';

export const createDemoActivity = () => ({
  saved: [
    { id: 'senior-product-designer-heliotide', at: at(-1, 20) },
    { id: 'brand-designer-inkfold', at: at(0, 0, 5) },
    { id: 'motion-designer-inkfold', at: at(-3, 18) },
    { id: 'community-manager-lanternfish', at: at(-1, 12) },
  ],
  applications: [
    {
      id: 'demo-1',
      jobId: 'design-systems-designer-wayfern',
      status: 'interview',
      appliedAt: at(-10, 11, 20),
      details: {
        ...contact,
        resumeName,
        start: 'one-month',
        authorized: 'yes',
        letter:
          'Hello Wayfern team,\n\nI once missed a connection in Hannover because an app showed me the wrong platform, so I care about the details you work on. At Northbank I started a component library that five teams still use, including versions for very long labels.\n\nIn my first month I would like to test your buttons in Polish at the largest text size and see what breaks.\n\nJordan',
      },
      interview: {
        at: upcomingWeekday(3, 10).toISOString(),
        minutes: 45,
        kind: 'Video call',
        people: 'The design lead and a frontend engineer',
      },
      timeline: [
        { status: 'submitted', at: at(-10, 11, 20), note: 'Application sent' },
        { status: 'review', at: at(-7, 9, 5), note: 'Opened by the hiring team' },
        { status: 'interview', at: at(-2, 15, 40), note: 'Invited to a 45-minute video call' },
      ],
      notes: 'Ask how design and code stay in step. Have the Northbank token file ready to show.',
    },
    {
      id: 'demo-2',
      jobId: 'ux-researcher-lumenary',
      status: 'review',
      appliedAt: at(-8, 16, 10),
      details: { ...contact, resumeName, start: 'one-month', authorized: 'yes', letter: '' },
      timeline: [
        { status: 'submitted', at: at(-8, 16, 10), note: 'Application sent' },
        { status: 'review', at: at(-5, 10, 30), note: 'Opened by the hiring team' },
      ],
      notes: '',
    },
    {
      id: 'demo-3',
      jobId: 'product-designer-murmurate',
      status: 'review',
      appliedAt: at(-4, 19, 45),
      details: { ...contact, resumeName, start: 'two-weeks', authorized: 'yes', letter: '' },
      timeline: [
        { status: 'submitted', at: at(-4, 19, 45), note: 'Application sent' },
        { status: 'review', at: at(-1, 14, 15), note: 'Opened by the hiring team' },
      ],
      notes: '',
    },
    {
      id: 'demo-4',
      jobId: 'product-designer-clinician-tools-careloom',
      status: 'submitted',
      appliedAt: at(-1, 8, 30),
      details: { ...contact, resumeName, start: 'one-month', authorized: 'yes', letter: '' },
      timeline: [{ status: 'submitted', at: at(-1, 8, 30), note: 'Application sent' }],
      notes: '',
    },
    {
      id: 'demo-5',
      jobId: 'mobile-ui-designer-voltreef',
      status: 'closed',
      appliedAt: at(-15, 13),
      details: { ...contact, resumeName, start: 'later', authorized: 'no', letter: '' },
      timeline: [
        { status: 'submitted', at: at(-15, 13), note: 'Application sent' },
        { status: 'review', at: at(-12, 9, 50), note: 'Opened by the hiring team' },
        { status: 'closed', at: at(-6, 17, 20), note: 'They chose someone already based in Amsterdam' },
      ],
      notes: '',
    },
  ],
  following: ['heliotide', 'inkfold', 'careloom'],
  searches: [
    { id: 's1', name: 'Remote design jobs', query: 'category=design&type=Remote', at: at(-6) },
    { id: 's2', name: 'Design above $120k', query: 'category=design&min=120000', at: at(-9) },
  ],
  viewed: ['senior-product-designer-heliotide', 'product-manager-driver-app-routewren', 'brand-designer-inkfold'],
});
