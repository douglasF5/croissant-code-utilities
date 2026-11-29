import { useEffect } from 'react';
import { useRerenderTrigger } from '../use-rerender-trigger/use-rerender-trigger';
import { type ListenersStore } from '../../lib-typescript/listeners-store/listeners-store';
import type { SomeCallable } from '../../lib-typescript/function/callable/callable';

/** It binds a React state to callback sets. */
export function useStateBiding<Store extends ListenersStore<SomeCallable>>(...input: Store[]) {
  // - use an imperative rerender trigger to have more control and prevent react from biding directly to the store
  const rerender = useRerenderTrigger();
  useEffect(() => {
    // - subscribe the rerender trigger to each store
    input.forEach($store => $store.listeners.add(rerender));
    // - unsubscribe each store when it unmounts
    return () => void input.forEach($store => $store.listeners.delete(rerender));
  }, [rerender]);
}