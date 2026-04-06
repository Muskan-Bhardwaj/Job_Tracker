import { date, object, string } from 'yup';

export const newApplicationSchema = object({
  company: string().required('Company is required'),
  title: string().required('Role is required'),
  location: string().required('Location is required'),
  salary: string().required('Salary is required'),
  source: string().required('Platform is required'),
  status: string().required('Status is required'),
  appliedDate: date()
    .typeError('Select a valid applied date')
    .required('Applied date is required'),
  interviewDate: date()
    .typeError('Select a valid interview date')
    .nullable()
    .transform((value, originalValue) => (originalValue === '' ? null : value)),
  notes: string().max(500, 'Notes should be 500 characters or less'),
});
