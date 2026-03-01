import React, { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

let toastIdCounter = 1;

export function AppProvider({ children }) {
  const [selectedJob, setSelectedJob]             = useState(null);
  const [rubric, setRubric]                       = useState(null);
  const [rubricApproved, setRubricApproved]       = useState(false);
  const [candidates, setCandidates]               = useState([]);
  const [decisions, setDecisions]                 = useState({});   // { candidateId: { decision, reason } }
  const [shortlistConfirmed, setShortlistConfirmed] = useState(false);
  const [biasData, setBiasData]                   = useState(null);
  const [loading, setLoading]                     = useState(false);
  const [loadingMessage, setLoadingMessage]       = useState('');
  const [toasts, setToasts]                       = useState([]);

  /** Derive the current workflow step (1-4) */
  const currentStep = (() => {
    if (shortlistConfirmed) return 4;
    if (rubricApproved) return 3;
    if (selectedJob) return 2;
    return 1;
  })();

  /** Add a toast notification */
  const addToast = useCallback((type, message, options = {}) => {
    const id = toastIdCounter++;
    setToasts(prev => [...prev, { id, type, message, title: options.title, duration: options.duration || 5000 }]);
  }, []);

  /** Remove a toast by id */
  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  /** Record a recruiter decision for a candidate */
  const recordDecision = useCallback((candidateId, decision, reason) => {
    setDecisions(prev => ({
      ...prev,
      [candidateId]: { decision, reason, timestamp: new Date().toISOString() }
    }));
    // Mirror decision into candidates array
    setCandidates(prev =>
      prev.map(c => c.id === candidateId ? { ...c, decision, decisionReason: reason } : c)
    );
  }, []);

  /** Reset the full workflow (start new screening) */
  const resetWorkflow = useCallback(() => {
    setSelectedJob(null);
    setRubric(null);
    setRubricApproved(false);
    setCandidates([]);
    setDecisions({});
    setShortlistConfirmed(false);
    setBiasData(null);
    setLoading(false);
    setLoadingMessage('');
  }, []);

  const value = {
    selectedJob,    setSelectedJob,
    rubric,         setRubric,
    rubricApproved, setRubricApproved,
    candidates,     setCandidates,
    decisions,      recordDecision,
    shortlistConfirmed, setShortlistConfirmed,
    biasData,       setBiasData,
    loading,        setLoading,
    loadingMessage, setLoadingMessage,
    currentStep,
    resetWorkflow,
    toasts, addToast, removeToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
