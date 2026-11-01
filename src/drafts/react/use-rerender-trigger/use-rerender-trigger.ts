import { useState } from 'react';

/** It returns a function for triggering component re-renders. */
export function useRerenderTrigger() {
  const [, setFlag] = useState(false);
  return () => setFlag(f => !f);
}