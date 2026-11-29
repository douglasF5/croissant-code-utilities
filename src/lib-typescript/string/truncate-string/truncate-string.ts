
import { isNullish } from '../../nullability/is-nullish/is-nullish';
import { toNegativeOf } from '../../number/to-negative-of/to-negative-of';
import { invoke } from '../../function/invoke/invoke';

// type TruncateStringOptions = {
//   maxStartLength?: number;
//   maxEndLength?: number;
// };

/** Truncate string. */
// export function truncateString(input: string, options: TruncateStringOptions) {
//   // Case: string is empty
//   if (input === '') return input;

//   // Step: resolve options
//   const resolvedOptions = {
//     maxStartLength: isNullish(options?.maxStartLength)
//       ? options.maxStartLength
//       : Math.abs(options.maxStartLength),
//     maxEndLength: isNullish(options?.maxEndLength)
//       ? options.maxEndLength
//       : Math.abs(options.maxEndLength),
//   };

//   // Case: no start nor end sub-string lengths defined
//   if (
//     isNullish(resolvedOptions.maxStartLength) &&
//     isNullish(resolvedOptions.maxEndLength)
//   )
//     return input;

//   // Step: process start substring
//   const startSubstring = invoke<string>(() => {
//     if (
//       isNullish(resolvedOptions.maxStartLength) ||
//       resolvedOptions.maxStartLength === 0
//     )
//       return '';

//     return resolvedOptions.maxStartLength >= input.length
//       ? input
//       : input.slice(0, resolvedOptions.maxStartLength);
//   });

//   // Step: process end substring
//   const endSubstring = invoke<string>(() => {
//     const charactersLeft = input.length - startSubstring.length;

//     if (
//       isNullish(resolvedOptions.maxEndLength) ||
//       resolvedOptions.maxEndLength === 0 ||
//       charactersLeft === 0
//     )
//       return '';

//     const sliceIndexResult = toNegativeOf(
//       Math.min(charactersLeft, resolvedOptions.maxEndLength)
//     );

//     return isOkResult(sliceIndexResult) ? input.slice(sliceIndexResult.content) : '';
//   });

//   return startSubstring + endSubstring === input
//     ? input
//     : `${startSubstring}...${endSubstring}`;
// }

export function truncateMiddle(input: string, length: number, endLength?: number) {
  // == input is empty string
  if (input === '') return input;

  const normalizedLength = Math.abs(Math.floor(length));
  const normalizedEndLength = isNullish(endLength) ? normalizedLength : Math.abs(Math.floor(endLength));

  const startString = input.slice(0, normalizedLength - 1);
  const endString = input.slice(normalizedLength);
}
