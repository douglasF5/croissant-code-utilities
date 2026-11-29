import { isNullish } from '../nullability/is-nullish/is-nullish';

type StateMachineEffectDescriptor<State extends string> = Partial<{
  onEntry: (current: State, previous: State) => void;
  onExit: (current: State, next: State) => void;
}>;

type StateDescriptor<State extends string, Input extends string> = {
  on: Partial<Record<Input, State>> | null;
  effects?: StateMachineEffectDescriptor<State>;
};

/** It describes the transitions for a simple state machine. */
export type TransitionsDescriptor<State extends string, Input extends string> = Record<
  State,
  StateDescriptor<State, Input>
>;

/** Helper type for extracting the input values from the infered shape of a transitions object. */
export type MachineInputFrom<T> = T[keyof T] extends infer Descriptor
  ? Descriptor extends { on: infer Transitions; }
  ? keyof NonNullable<Transitions>
  : never
  : never;

/** It calculates state transitions based on the transitions descriptor passed into it. */
export function getNextStateMachineState<State extends string, Input extends string>(
  transitions: TransitionsDescriptor<State, Input>,
  currentState: State,
  input: Input
) {
  const mbStateDescriptor = transitions?.[currentState];
  if (isNullish(mbStateDescriptor)) return;

  const mbNextState: State | undefined = mbStateDescriptor?.on?.[input];
  if (isNullish(mbNextState)) return;

  return mbNextState;
}

/** It returns a function that can be used to update state when transitions occur. */
export function getStateMachineUpdater<State extends string, Input extends string>(
  transitions: TransitionsDescriptor<State, Input>,
  onTransition: (nextState: State, input: Input) => void,
  getState: () => State
) {
  return (input: Input) => {
    // - get current state
    const currentState = getState();

    // - get next state
    const mbNextState = getNextStateMachineState(transitions, currentState, input);
    // == transition is not allowed according to the transitions descriptor
    if (isNullish(mbNextState)) return false;

    // == transition is allowed
    // - get exit effects for the current state
    const mbExitEffect = transitions[currentState].effects?.onExit;

    // - get entry effects for the next state
    const mbEntryEffect = transitions[mbNextState].effects?.onEntry;

    // - run onTransition and effects
    mbExitEffect?.(currentState, mbNextState);
    onTransition(mbNextState, input);
    mbEntryEffect?.(mbNextState, currentState);
    return true;
  };
}