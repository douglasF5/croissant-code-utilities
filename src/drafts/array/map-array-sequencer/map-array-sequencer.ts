import { createArraySequencer, type ArraySequencer } from '../array-sequencer/array-sequencer';

/** Map an array sequence object to another. */
export function mapArraySequencer<I, O>(
  arraySequence: ArraySequencer<I>,
  mapper: (item: I | undefined, index: number) => O
): ArraySequencer<O> {
  const newValues = arraySequence.values.map((item, index) =>
    mapper(item, index)
  );
  return createArraySequencer<O>(newValues);
}
