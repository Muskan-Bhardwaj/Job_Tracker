import { api, handleApiError } from './api';

const mockApplications = [
  { id: '1', company: 'Astra Labs', title: 'Frontend Engineer', stage: 'Interview', location: 'Remote', appliedOn: 'Apr 1, 2026', status: 'In Progress', salary: '$120k', source: 'LinkedIn', description: 'Building the next-generation web dashboard experience.' },
  { id: '2', company: 'Nimbus Health', title: 'Product Designer', stage: 'Offer', location: 'New York, NY', appliedOn: 'Mar 18, 2026', status: 'Offer Received', salary: '$110k', source: 'Referral', description: 'Designing healthcare products for patient engagement.' },
  { id: '3', company: 'Helix Media', title: 'Backend Developer', stage: 'Applied', location: 'Austin, TX', appliedOn: 'Mar 30, 2026', status: 'Awaiting Response', salary: '$105k', source: 'Company Website', description: 'Creating resilient APIs for high-traffic media apps.' },
];

export async function fetchApplications() {
  try {
    const response = await api.get('/applications');
    return response.data;
  } catch (error) {
    throw new Error(handleApiError(error));
  }
}

export function fetchMockApplications() {
  return Promise.resolve(mockApplications);
}

export function fetchMockApplicationById(id) {
  return Promise.resolve(mockApplications.find((item) => item.id === id) || null);
}
