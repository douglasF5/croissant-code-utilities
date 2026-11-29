const get_hash_of_string = (string: string) => {
  let hash = 0;

  for (let i = 0; i < string.length; i++) {
    // tslint:disable-next-line: no-bitwise
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  hash = Math.abs(hash);
  return hash;
};

const hsl_to_hex = (h: number, s: number, l: number) => {
  /**
   * Source: https://stackoverflow.com/questions/36721830/convert-hsl-to-rgb-and-hex
   */

  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;

  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0'); // convert to Hex and prefix "0" if needed
  };

  return `#${f(0)}${f(8)}${f(4)}`;
};

export const generate_color_as_hsl = (
  name: string,
  saturation_level: number,
  lightness_level: number,
  options: { format: 'hsl' | 'hex'; } = { format: 'hex' }
) => {
  const non_normalized_hash = get_hash_of_string(name);
  const hash = Math.floor((non_normalized_hash % (360 - 0)) + 0);
  const { format } = options;

  switch (format) {
    case 'hsl': {
      return `hsl(${hash}, ${saturation_level}%, ${lightness_level}%)`;
    }

    case 'hex': {
      const color_value_as_hex = hsl_to_hex(
        hash,
        saturation_level,
        lightness_level
      );

      return color_value_as_hex;
    }
  }
};
