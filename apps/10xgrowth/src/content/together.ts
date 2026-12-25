/**
 * "Together" in twelve Indian languages. The words are drawn as outlines in
 * public/together.svg (Anek, and Noto Nastaliq for Urdu), so visitors don't
 * download a font per script. `width` is the drawn width at 58 units high.
 */
export const togetherIndian = [
  { code: "hi", language: "Hindi", word: "साथ", width: 67.3 },
  { code: "bn", language: "Bengali", word: "একসাথে", width: 137.7 },
  { code: "mr", language: "Marathi", word: "एकत्र", width: 81.2 },
  { code: "te", language: "Telugu", word: "కలిసి", width: 77.8 },
  { code: "ta", language: "Tamil", word: "ஒன்றாக", width: 169.5 },
  { code: "gu", language: "Gujarati", word: "સાથે", width: 60.0 },
  { code: "ur", language: "Urdu", word: "ساتھ", width: 53.7 },
  { code: "kn", language: "Kannada", word: "ಒಟ್ಟಿಗೆ", width: 83.9 },
  { code: "or", language: "Odia", word: "ଏକାଠି", width: 96.0 },
  { code: "ml", language: "Malayalam", word: "ഒരുമിച്ച്", width: 147.5 },
  { code: "pa", language: "Punjabi", word: "ਇਕੱਠੇ", width: 85.3 },
  { code: "as", language: "Assamese", word: "একেলগে", width: 144.2 },
] as const;

/** The same word further from home, set in the site's own typeface. */
export const togetherWorld = ["together", "pamoja", "juntos", "ensemble", "bersama", "gemeinsam"] as const;
