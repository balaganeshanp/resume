import type { AwardItem, EducationItem } from '@/types';

export const EDUCATION: EducationItem = {
  institution: 'Government College of Engineering, Srirangam',
  degree: 'Bachelor of Engineering',
  department: 'Computer Science and Engineering',
  duration: '2019 – 2023',
  cgpa: '7.91',
  classification: 'First Class',
  location: 'Trichy, Tamil Nadu, India',
  activities: [
    { role: 'Coordinator', group: 'GCES Coders' },
    { role: 'Team Lead', group: 'College Symbol Event' },
  ],
};

export const AWARDS: AwardItem[] = [
  {
    id: 'syncfusion-top-performer-2023',
    title: 'Top Performer – Syncfusion',
    organization: 'Syncfusion Pvt. Ltd.',
    period: 'October – December 2023',
    description: 'Recognized as a top performer during the Q4 2023 period.',
  },
];
