/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useState } from 'react';
import ApplyModal from '@/components/jobs/ApplyModal.jsx';

const ApplyContext = createContext(null);

/** Lets any Apply Now button on any page open the same application form. */
export function ApplyProvider({ children }) {
  const [job, setJob] = useState(null);
  const close = useCallback(() => setJob(null), []);

  return (
    <ApplyContext value={setJob}>
      {children}
      {job && <ApplyModal key={job.id} job={job} onClose={close} />}
    </ApplyContext>
  );
}

export const useApply = () => useContext(ApplyContext);
