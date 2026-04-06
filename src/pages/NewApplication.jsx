import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { newApplicationSchema } from '../utils/validators';
import { useApplications } from '../context/AppContext';

function NewApplication() {
  const navigate = useNavigate();
  const { addApplication } = useApplications();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(newApplicationSchema),
    defaultValues: {
      company: '',
      title: '',
      location: '',
      salary: '',
      source: '',
      status: '',
      appliedDate: '',
      interviewDate: '',
      notes: '',
    },
  });

  const onSubmit = (data) => {
    addApplication(data);
    toast.success(`✓ Added ${data.company} to your applications!`, {
      autoClose: 3000,
      position: 'bottom-right',
    });
    navigate('/applications');
  };

  return (
    <div>
      <motion.header
        style={{ marginBottom: '1rem' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <p style={{ margin: 0, color: '#7c8cff', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700 }}>
          Add Application
        </p>
        <h1 className="page-title">Track your next opportunity</h1>
      </motion.header>

      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        className="card"
        style={{ display: 'grid', gap: '1.5rem', maxWidth: '780px' }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          <label style={{ display: 'grid', gap: '0.5rem' }}>
            <span style={{ color: '#9aa5c8' }}>Company</span>
            <input type="text" {...register('company')} placeholder="Company name" className="form-input" />
            {errors.company && <span className="form-error">{errors.company.message}</span>}
          </label>

          <label style={{ display: 'grid', gap: '0.5rem' }}>
            <span style={{ color: '#9aa5c8' }}>Role</span>
            <input type="text" {...register('title')} placeholder="Product designer" className="form-input" />
            {errors.title && <span className="form-error">{errors.title.message}</span>}
          </label>

          <label style={{ display: 'grid', gap: '0.5rem' }}>
            <span style={{ color: '#9aa5c8' }}>Location</span>
            <input type="text" {...register('location')} placeholder="Remote / City, State" className="form-input" />
            {errors.location && <span className="form-error">{errors.location.message}</span>}
          </label>

          <label style={{ display: 'grid', gap: '0.5rem' }}>
            <span style={{ color: '#9aa5c8' }}>Salary</span>
            <input type="text" {...register('salary')} placeholder="$95k - $110k" className="form-input" />
            {errors.salary && <span className="form-error">{errors.salary.message}</span>}
          </label>

          <label style={{ display: 'grid', gap: '0.5rem' }}>
            <span style={{ color: '#9aa5c8' }}>Platform</span>
            <input type="text" {...register('source')} placeholder="LinkedIn, Indeed, Referral" className="form-input" />
            {errors.source && <span className="form-error">{errors.source.message}</span>}
          </label>

          <label style={{ display: 'grid', gap: '0.5rem' }}>
            <span style={{ color: '#9aa5c8' }}>Status</span>
            <input type="text" {...register('status')} placeholder="Applied, Interview, Offer" className="form-input" />
            {errors.status && <span className="form-error">{errors.status.message}</span>}
          </label>

          <label style={{ display: 'grid', gap: '0.5rem' }}>
            <span style={{ color: '#9aa5c8' }}>Applied date</span>
            <input type="date" {...register('appliedDate')} className="form-input" />
            {errors.appliedDate && <span className="form-error">{errors.appliedDate.message}</span>}
          </label>

          <label style={{ display: 'grid', gap: '0.5rem' }}>
            <span style={{ color: '#9aa5c8' }}>Interview date</span>
            <input type="date" {...register('interviewDate')} className="form-input" />
            {errors.interviewDate && <span className="form-error">{errors.interviewDate.message}</span>}
          </label>
        </div>

        <label style={{ display: 'grid', gap: '0.5rem' }}>
          <span style={{ color: '#9aa5c8' }}>Notes</span>
          <textarea rows="5" {...register('notes')} placeholder="Add interview prep, feedback, or follow-up items" className="form-input textarea-input" />
          {errors.notes && <span className="form-error">{errors.notes.message}</span>}
        </label>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="primary-button">
            Save application
          </button>
        </div>
      </motion.form>
    </div>
  );
}

export default NewApplication;
