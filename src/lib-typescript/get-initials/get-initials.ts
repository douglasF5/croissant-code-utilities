export function get_initials(name: string) {
  // No characters
  if (name.length === 0) return '';

  // Clean up string
  const regexp = /[^\w\s]/g;
  const words = name.replace(regexp, '').split(' ');

  // Case with one word and one character
  if (words.length === 1) {
    if (words[0].length === 1) return words[0][0];

    // Case with one word and multiple characters
    console.log(words);
    const [word] = words;
    const initials = `${word[0]}${word[1]}`.toUpperCase();

    return initials;
  }

  // Case with more than one word
  const first_word = words[0];
  const last_word = words[words.length - 1];

  const initials = `${first_word[0]}${last_word[0]}`.toUpperCase();

  return initials;
}