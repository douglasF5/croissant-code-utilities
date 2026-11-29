import { useRef } from 'react';
import { noneConstant, type NoneConstant } from '../../lib-typescript/none-constant/none-constant';

/** It takes in a function and its parameters and layzily calculates a value backed by a React ref. */
export function useLazyValue<Fn extends (...args: any[]) => any>(
  fn: Fn,
  ...args: Parameters<Fn>
): ReturnType<Fn> {
  // This pattern lazy initializes the ref by instantiating the pod only when the ref is null, which is typically on the first render
  const ref = useRef<ReturnType<Fn> | NoneConstant>(noneConstant);

  if (ref.current === noneConstant) {
    ref.current = fn(...args);
  }

  return ref.current as ReturnType<Fn>;
}