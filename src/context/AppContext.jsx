import React from "react";
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { addDays, format } from 'date-fns';

const STORAGE_KEY = 'smart-job-tracker-applications';
const ApplicationContext = createContext(null);

const initialApplications = [
  {
    id: '1',
    company: 'Astra Labs',
    title: 'Frontend Engineer',
    stage: 'Interview',
    location: 'Remote',
    appliedOn: format(addDays(new Date(), -12), 'MMM d, yyyy'),
    status: 'In Progress',
    salary: '$120k',
    source: 'LinkedIn',
    bookmarked: false,
  },
  {
    id: '2',
    company: 'Nimbus Health',
    title: 'Product Designer',
    stage: 'Offer',
    location: 'New York, NY',
    appliedOn: format(addDays(new Date(), -25), 'MMM d, yyyy'),
    status: 'Offer Received',
    salary: '$110k',
    source: 'Referral',
    bookmarked: false,
  },
  {
    id: '3',
    company: 'Helix Media',
    title: 'Backend Developer',
    stage: 'Applied',
    location: 'Austin, TX',
    appliedOn: format(addDays(new Date(), -4), 'MMM d, yyyy'),
    status: 'Awaiting Response',
    salary: '$105k',
    source: 'Company Website',
    bookmarked: false,
  },
];

function loadApplications() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return initialApplications;
    }

    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }

    return initialApplications;
  } catch {
    return initialApplications;
  }
}

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState(() => loadApplications());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  }, [applications]);

  const stats = useMemo(() => {
    const total = applications.length;
    const offerCount = applications.filter((item) => item.status === 'Offer Received').length;
    const interviewCount = applications.filter((item) => item.stage === 'Interview').length;
    return {
      total,
      offers: offerCount,
      interviews: interviewCount,
      active: applications.filter((item) => item.status !== 'Rejected').length,
      bookmarked: applications.filter((item) => item.bookmarked).length,
    };
  }, [applications]);

  function addApplication(application) {
    const appliedOn = application.appliedDate
      ? format(new Date(application.appliedDate), 'MMM d, yyyy')
      : format(new Date(), 'MMM d, yyyy');

    setApplications((prev) => [
      {
        id: String(prev.length + 1),
        appliedOn,
        bookmarked: false,
        ...application,
      },
      ...prev,
    ]);
  }

  function deleteApplication(id) {
    setApplications((prev) => prev.filter((item) => item.id !== id));
  }

  function updateApplication(id, updates) {
    setApplications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  }

  function toggleBookmark(id) {
    setApplications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, bookmarked: !item.bookmarked } : item
      )
    );
  }

  function getApplicationById(id) {
    return applications.find((item) => item.id === id) || null;
  }

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        stats,
        addApplication,
        deleteApplication,
        updateApplication,
        toggleBookmark,
        getApplicationById,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplications() {
  const context = useContext(ApplicationContext);
  if (!context) {
    throw new Error('useApplications must be used inside ApplicationProvider');
  }
  return context;
}
