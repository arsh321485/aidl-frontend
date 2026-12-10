/* ============================================================
   AIDL Avatar Builder — parts catalogue + SVG layer generator.
   Everything is composed from primitive SVG shapes (no external
   art/images) so it stays self-contained and fully recolourable.
   ============================================================ */

export interface ShapeNode {
  tag: string
  attrs?: Record<string, string | number>
  children?: ShapeNode[]
}

export interface AvatarConfig {
  gender: 'boy' | 'girl'
  faceShape: string
  skin: string
  hairStyle: string
  hairColor: string
  eyes: string
  eyeColor: string
  eyewear: string
  outfit: string
  outfitColor: string
  facialHair: string
  bg: string
}

export const SKIN_TONES = [
  { key: 'porcelain', value: '#ffe0c2', label: 'Porcelain' },
  { key: 'fair', value: '#f5cba0', label: 'Fair' },
  { key: 'tan', value: '#e0a978', label: 'Tan' },
  { key: 'olive', value: '#c68863', label: 'Olive' },
  { key: 'brown', value: '#9c6845', label: 'Brown' },
  { key: 'deep', value: '#6b4226', label: 'Deep' }
] as const

export const HAIR_COLORS = [
  { key: 'black', value: '#1b1410', label: 'Black' },
  { key: 'darkbrown', value: '#3b2417', label: 'Dark Brown' },
  { key: 'brown', value: '#6b4423', label: 'Brown' },
  { key: 'auburn', value: '#8a3b24', label: 'Auburn' },
  { key: 'blonde', value: '#d9a441', label: 'Blonde' },
  { key: 'platinum', value: '#e8dcc8', label: 'Platinum' },
  { key: 'red', value: '#b8452f', label: 'Red' },
  { key: 'gray', value: '#9a958d', label: 'Silver' },
  { key: 'blue', value: '#4a6fa5', label: 'Blue' },
  { key: 'pink', value: '#e0789e', label: 'Pink' }
] as const

export const EYE_COLORS = [
  { key: 'brown', value: '#5b3a24', label: 'Brown' },
  { key: 'hazel', value: '#8a6b3d', label: 'Hazel' },
  { key: 'green', value: '#4a7c59', label: 'Green' },
  { key: 'blue', value: '#4a6fa5', label: 'Blue' },
  { key: 'gray', value: '#7c8798', label: 'Gray' }
] as const

export const OUTFIT_COLORS = [
  { key: 'red', value: '#e23a2e', label: 'Red' },
  { key: 'blue', value: '#2f6fed', label: 'Blue' },
  { key: 'green', value: '#2ec866', label: 'Green' },
  { key: 'yellow', value: '#ffcc00', label: 'Yellow' },
  { key: 'purple', value: '#8a5cf6', label: 'Purple' },
  { key: 'teal', value: '#2ab7ac', label: 'Teal' },
  { key: 'navy', value: '#1f2b47', label: 'Navy' },
  { key: 'black', value: '#14140f', label: 'Black' },
  { key: 'pink', value: '#f06292', label: 'Pink' },
  { key: 'gray', value: '#7c8798', label: 'Gray' },
  { key: 'white', value: '#f4f3ee', label: 'White' },
  { key: 'sand', value: '#c9b48a', label: 'Sand' },
  { key: 'brown', value: '#5a3a26', label: 'Brown' }
] as const

export const BG_COLORS = [
  { key: 'sky', value: '#bfe3f0', label: 'Sky' },
  { key: 'mint', value: '#c9ead9', label: 'Mint' },
  { key: 'peach', value: '#f7ddc9', label: 'Peach' },
  { key: 'lavender', value: '#dcd3f0', label: 'Lavender' },
  { key: 'butter', value: '#fbe7ab', label: 'Butter' },
  { key: 'blush', value: '#f6d3d9', label: 'Blush' },
  { key: 'sand', value: '#e7ddc9', label: 'Sand' },
  { key: 'slate', value: '#cfd6de', label: 'Slate' }
] as const

export const FACE_SHAPES = [
  { key: 'oval', label: 'Oval' },
  { key: 'round', label: 'Round' },
  { key: 'square', label: 'Square' },
  { key: 'heart', label: 'Heart' }
] as const

const FACE_SHAPE_PATHS: Record<string, string> = {
  oval: 'M100,38 C130,38 148,60 148,94 C148,124 136,148 100,154 C64,148 52,124 52,94 C52,60 70,38 100,38 Z',
  round: 'M100,40 C134,40 150,64 150,94 C150,120 134,144 100,144 C66,144 50,120 50,94 C50,64 66,40 100,40 Z',
  square: 'M100,40 C128,40 146,58 148,86 L148,116 Q148,140 124,146 L76,146 Q52,140 52,116 L52,86 C54,58 72,40 100,40 Z',
  heart: 'M100,38 C132,38 150,58 148,84 C146,108 136,126 116,140 Q100,152 84,140 C64,126 54,108 52,84 C50,58 68,38 100,38 Z'
}

export const HAIRSTYLES: { key: string; label: string; gender: 'boy' | 'girl' | 'unisex' }[] = [
  { key: 'crew-cut', label: 'Crew Cut', gender: 'boy' },
  { key: 'side-part', label: 'Side Part', gender: 'boy' },
  { key: 'spiky', label: 'Spiky', gender: 'boy' },
  { key: 'quiff', label: 'Quiff', gender: 'boy' },
  { key: 'man-bun', label: 'Man Bun', gender: 'boy' },
  { key: 'afro', label: 'Afro', gender: 'unisex' },
  { key: 'curly', label: 'Curly', gender: 'unisex' },
  { key: 'pixie', label: 'Pixie', gender: 'girl' },
  { key: 'bob', label: 'Bob', gender: 'girl' },
  { key: 'long-straight', label: 'Long Straight', gender: 'girl' },
  { key: 'long-wavy', label: 'Long Wavy', gender: 'girl' },
  { key: 'curly-long', label: 'Long Curly', gender: 'girl' },
  { key: 'ponytail', label: 'Ponytail', gender: 'girl' },
  { key: 'bun', label: 'Bun', gender: 'girl' },
  { key: 'twin-buns', label: 'Twin Buns', gender: 'girl' },
  { key: 'braids', label: 'Braids', gender: 'girl' },
  { key: 'hijab', label: 'Hijab', gender: 'girl' },
  { key: 'hijab-wrap', label: 'Hijab Wrap', gender: 'girl' },
  { key: 'niqab', label: 'Niqab', gender: 'girl' },
  { key: 'ghutra', label: 'Ghutra', gender: 'boy' },
  { key: 'shemagh', label: 'Shemagh', gender: 'boy' },
  { key: 'kufi', label: 'Kufi', gender: 'boy' },
  // Levant and North Africa
  { key: 'hijab-levant', label: 'Levant Hijab', gender: 'girl' },
  { key: 'headscarf-tied', label: 'Tied Headscarf', gender: 'girl' },
  { key: 'keffiyeh', label: 'Keffiyeh', gender: 'boy' },
  { key: 'tarboush', label: 'Tarboush', gender: 'boy' },
  { key: 'chechia', label: 'Chechia', gender: 'boy' },
  { key: 'tagelmust', label: 'Tagelmust', gender: 'boy' }
]

// Head coverings whose colour picker is the covering's colour, not hair.
export const COVERINGS = ['hijab', 'hijab-wrap', 'niqab', 'hijab-levant', 'headscarf-tied']

export const EYE_STYLES = [
  { key: 'round', label: 'Round' },
  { key: 'almond', label: 'Almond' },
  { key: 'happy', label: 'Happy' }
]

export const EYEWEAR_STYLES = [
  { key: 'none', label: 'None' },
  { key: 'round', label: 'Round Glasses' },
  { key: 'square', label: 'Square Glasses' },
  { key: 'sunglasses', label: 'Sunglasses' },
  { key: 'aviators', label: 'Aviators' }
]

export const OUTFIT_STYLES: { key: string; label: string; gender: 'boy' | 'girl' | 'unisex' }[] = [
  { key: 'tshirt', label: 'T-Shirt', gender: 'unisex' },
  { key: 'shirt', label: 'Shirt', gender: 'unisex' },
  { key: 'shirt-tie', label: 'Shirt & Tie', gender: 'unisex' },
  { key: 'blazer', label: 'Blazer', gender: 'unisex' },
  { key: 'hoodie', label: 'Hoodie', gender: 'unisex' },
  { key: 'turtleneck', label: 'Turtleneck', gender: 'unisex' },
  { key: 'jacket', label: 'Jacket', gender: 'unisex' },
  { key: 'dress', label: 'Dress', gender: 'girl' },
  { key: 'abaya', label: 'Abaya', gender: 'girl' },
  { key: 'thobe', label: 'Thobe', gender: 'boy' },
  { key: 'bisht', label: 'Bisht', gender: 'boy' },
  // Levant and North Africa
  { key: 'keffiyeh-scarf', label: 'Keffiyeh Scarf', gender: 'unisex' },
  { key: 'djellaba', label: 'Djellaba', gender: 'unisex' },
  { key: 'galabeya', label: 'Galabeya', gender: 'boy' },
  { key: 'kaftan', label: 'Kaftan', gender: 'girl' },
  { key: 'amazigh-dress', label: 'Amazigh Dress', gender: 'girl' }
]

export const FACIAL_HAIR_STYLES = [
  { key: 'none', label: 'Clean Shaven' },
  { key: 'mustache', label: 'Mustache' },
  { key: 'short-beard', label: 'Short Beard' },
  { key: 'full-beard', label: 'Full Beard' }
]

export const DEFAULT_AVATAR: AvatarConfig = {
  gender: 'girl',
  faceShape: 'oval',
  skin: SKIN_TONES[1].value,
  hairStyle: 'long-wavy',
  hairColor: HAIR_COLORS[2].value,
  eyes: 'almond',
  eyeColor: EYE_COLORS[0].value,
  eyewear: 'none',
  outfit: 'tshirt',
  outfitColor: OUTFIT_COLORS[1].value,
  facialHair: 'none',
  bg: BG_COLORS[0].value
}

export const PRESETS: (AvatarConfig & { name: string })[] = [
  { name: 'Maya', gender: 'girl', faceShape: 'oval', skin: SKIN_TONES[1].value, hairStyle: 'long-wavy', hairColor: HAIR_COLORS[2].value, eyes: 'happy', eyeColor: EYE_COLORS[0].value, eyewear: 'none', outfit: 'tshirt', outfitColor: OUTFIT_COLORS[8].value, facialHair: 'none', bg: BG_COLORS[2].value },
  { name: 'Zoe', gender: 'girl', faceShape: 'round', skin: SKIN_TONES[0].value, hairStyle: 'bob', hairColor: HAIR_COLORS[4].value, eyes: 'round', eyeColor: EYE_COLORS[3].value, eyewear: 'round', outfit: 'dress', outfitColor: OUTFIT_COLORS[4].value, facialHair: 'none', bg: BG_COLORS[3].value },
  { name: 'Aisha', gender: 'girl', faceShape: 'heart', skin: SKIN_TONES[4].value, hairStyle: 'hijab', hairColor: HAIR_COLORS[6].value, eyes: 'almond', eyeColor: EYE_COLORS[0].value, eyewear: 'none', outfit: 'blazer', outfitColor: OUTFIT_COLORS[6].value, facialHair: 'none', bg: BG_COLORS[0].value },
  { name: 'Priya', gender: 'girl', faceShape: 'oval', skin: SKIN_TONES[2].value, hairStyle: 'braids', hairColor: HAIR_COLORS[0].value, eyes: 'happy', eyeColor: EYE_COLORS[1].value, eyewear: 'none', outfit: 'hoodie', outfitColor: OUTFIT_COLORS[2].value, facialHair: 'none', bg: BG_COLORS[4].value },
  { name: 'Ivy', gender: 'girl', faceShape: 'square', skin: SKIN_TONES[3].value, hairStyle: 'afro', hairColor: HAIR_COLORS[0].value, eyes: 'round', eyeColor: EYE_COLORS[0].value, eyewear: 'sunglasses', outfit: 'jacket', outfitColor: OUTFIT_COLORS[8].value, facialHair: 'none', bg: BG_COLORS[5].value },
  { name: 'Nora', gender: 'girl', faceShape: 'oval', skin: SKIN_TONES[5].value, hairStyle: 'ponytail', hairColor: HAIR_COLORS[7].value, eyes: 'almond', eyeColor: EYE_COLORS[4].value, eyewear: 'none', outfit: 'turtleneck', outfitColor: OUTFIT_COLORS[6].value, facialHair: 'none', bg: BG_COLORS[6].value },
  { name: 'Lena', gender: 'girl', faceShape: 'heart', skin: SKIN_TONES[1].value, hairStyle: 'twin-buns', hairColor: HAIR_COLORS[9].value, eyes: 'happy', eyeColor: EYE_COLORS[2].value, eyewear: 'none', outfit: 'dress', outfitColor: OUTFIT_COLORS[9].value, facialHair: 'none', bg: BG_COLORS[1].value },
  { name: 'Pixie', gender: 'girl', faceShape: 'round', skin: SKIN_TONES[0].value, hairStyle: 'pixie', hairColor: HAIR_COLORS[8].value, eyes: 'round', eyeColor: EYE_COLORS[3].value, eyewear: 'none', outfit: 'tshirt', outfitColor: OUTFIT_COLORS[3].value, facialHair: 'none', bg: BG_COLORS[7].value },
  { name: 'Rohan', gender: 'boy', faceShape: 'square', skin: SKIN_TONES[2].value, hairStyle: 'side-part', hairColor: HAIR_COLORS[1].value, eyes: 'round', eyeColor: EYE_COLORS[0].value, eyewear: 'none', outfit: 'shirt-tie', outfitColor: OUTFIT_COLORS[6].value, facialHair: 'none', bg: BG_COLORS[0].value },
  { name: 'Diego', gender: 'boy', faceShape: 'oval', skin: SKIN_TONES[3].value, hairStyle: 'crew-cut', hairColor: HAIR_COLORS[0].value, eyes: 'almond', eyeColor: EYE_COLORS[1].value, eyewear: 'none', outfit: 'tshirt', outfitColor: OUTFIT_COLORS[1].value, facialHair: 'short-beard', bg: BG_COLORS[4].value },
  { name: 'Marcus', gender: 'boy', faceShape: 'square', skin: SKIN_TONES[5].value, hairStyle: 'crew-cut', hairColor: HAIR_COLORS[0].value, eyes: 'round', eyeColor: EYE_COLORS[0].value, eyewear: 'square', outfit: 'blazer', outfitColor: OUTFIT_COLORS[7].value, facialHair: 'full-beard', bg: BG_COLORS[5].value },
  { name: 'Sam', gender: 'boy', faceShape: 'round', skin: SKIN_TONES[0].value, hairStyle: 'quiff', hairColor: HAIR_COLORS[2].value, eyes: 'happy', eyeColor: EYE_COLORS[3].value, eyewear: 'none', outfit: 'shirt', outfitColor: OUTFIT_COLORS[0].value, facialHair: 'none', bg: BG_COLORS[2].value },
  { name: 'Kenji', gender: 'boy', faceShape: 'oval', skin: SKIN_TONES[1].value, hairStyle: 'spiky', hairColor: HAIR_COLORS[0].value, eyes: 'almond', eyeColor: EYE_COLORS[0].value, eyewear: 'sunglasses', outfit: 'jacket', outfitColor: OUTFIT_COLORS[8].value, facialHair: 'none', bg: BG_COLORS[6].value },
  { name: 'Theo', gender: 'boy', faceShape: 'heart', skin: SKIN_TONES[4].value, hairStyle: 'curly', hairColor: HAIR_COLORS[0].value, eyes: 'round', eyeColor: EYE_COLORS[1].value, eyewear: 'none', outfit: 'turtleneck', outfitColor: OUTFIT_COLORS[6].value, facialHair: 'short-beard', bg: BG_COLORS[3].value },
  { name: 'Owen', gender: 'boy', faceShape: 'square', skin: SKIN_TONES[2].value, hairStyle: 'man-bun', hairColor: HAIR_COLORS[3].value, eyes: 'happy', eyeColor: EYE_COLORS[2].value, eyewear: 'aviators', outfit: 'jacket', outfitColor: OUTFIT_COLORS[7].value, facialHair: 'mustache', bg: BG_COLORS[7].value },
  { name: 'Arjun', gender: 'boy', faceShape: 'oval', skin: SKIN_TONES[3].value, hairStyle: 'crew-cut', hairColor: HAIR_COLORS[0].value, eyes: 'almond', eyeColor: EYE_COLORS[0].value, eyewear: 'none', outfit: 'shirt-tie', outfitColor: OUTFIT_COLORS[9].value, facialHair: 'full-beard', bg: BG_COLORS[1].value }
]

// Arabic-world looks: the Gulf, the Levant and North Africa. Shown first in the picker when the person
// chose Arabic on the home page.
const OC = (key: string): string => OUTFIT_COLORS.find(c => c.key === key)!.value
const HC = (key: string): string => HAIR_COLORS.find(c => c.key === key)!.value
const SK = (key: string): string => SKIN_TONES.find(c => c.key === key)!.value
const BG = (key: string): string => BG_COLORS.find(c => c.key === key)!.value
const EC = (key: string): string => EYE_COLORS.find(c => c.key === key)!.value
type Preset = AvatarConfig & { name: string }

// Lebanon, Syria, Jordan, Palestine, Iraq: mostly office wear, hair uncovered or a Levantine hijab, the keffiyeh.
export const LEVANT_PRESETS: Preset[] = [
  { name: 'Karim', gender: 'boy', faceShape: 'oval', skin: SK('fair'), hairStyle: 'curly', hairColor: HC('darkbrown'), eyes: 'almond', eyeColor: EC('hazel'), eyewear: 'round', outfit: 'blazer', outfitColor: OC('navy'), facialHair: 'short-beard', bg: BG('sky') },
  { name: 'Lina', gender: 'girl', faceShape: 'heart', skin: SK('tan'), hairStyle: 'long-wavy', hairColor: HC('darkbrown'), eyes: 'almond', eyeColor: EC('green'), eyewear: 'none', outfit: 'blazer', outfitColor: OC('gray'), facialHair: 'none', bg: BG('blush') },
  { name: 'Rami', gender: 'boy', faceShape: 'square', skin: SK('olive'), hairStyle: 'keffiyeh', hairColor: HC('black'), eyes: 'round', eyeColor: EC('brown'), eyewear: 'none', outfit: 'jacket', outfitColor: OC('brown'), facialHair: 'full-beard', bg: BG('sand') },
  { name: 'Rana', gender: 'girl', faceShape: 'oval', skin: SK('fair'), hairStyle: 'hijab-levant', hairColor: OC('purple'), eyes: 'happy', eyeColor: EC('brown'), eyewear: 'none', outfit: 'turtleneck', outfitColor: OC('navy'), facialHair: 'none', bg: BG('lavender') },
  { name: 'Ziad', gender: 'boy', faceShape: 'round', skin: SK('tan'), hairStyle: 'side-part', hairColor: HC('black'), eyes: 'almond', eyeColor: EC('brown'), eyewear: 'square', outfit: 'keffiyeh-scarf', outfitColor: OC('gray'), facialHair: 'mustache', bg: BG('mint') }
]

// Egypt, Libya, Tunisia, Algeria, Morocco and the Sahara: galabeya, djellaba, kaftan, Amazigh dress,
// tarboush, chechia, the Tuareg tagelmust, and a wide range of skin tones.
export const NORTH_AFRICA_PRESETS: Preset[] = [
  { name: 'Hassan', gender: 'boy', faceShape: 'oval', skin: SK('brown'), hairStyle: 'crew-cut', hairColor: HC('black'), eyes: 'happy', eyeColor: EC('brown'), eyewear: 'none', outfit: 'galabeya', outfitColor: OC('sand'), facialHair: 'mustache', bg: BG('butter') },
  { name: 'Dina', gender: 'girl', faceShape: 'round', skin: SK('olive'), hairStyle: 'hijab', hairColor: OC('pink'), eyes: 'almond', eyeColor: EC('brown'), eyewear: 'round', outfit: 'blazer', outfitColor: OC('black'), facialHair: 'none', bg: BG('peach') },
  { name: 'Amine', gender: 'boy', faceShape: 'square', skin: SK('tan'), hairStyle: 'crew-cut', hairColor: HC('darkbrown'), eyes: 'almond', eyeColor: EC('hazel'), eyewear: 'none', outfit: 'djellaba', outfitColor: OC('brown'), facialHair: 'short-beard', bg: BG('sand') },
  { name: 'Salma', gender: 'girl', faceShape: 'oval', skin: SK('olive'), hairStyle: 'curly-long', hairColor: HC('black'), eyes: 'happy', eyeColor: EC('brown'), eyewear: 'none', outfit: 'kaftan', outfitColor: OC('teal'), facialHair: 'none', bg: BG('peach') },
  { name: 'Tilelli', gender: 'girl', faceShape: 'heart', skin: SK('tan'), hairStyle: 'headscarf-tied', hairColor: OC('yellow'), eyes: 'almond', eyeColor: EC('green'), eyewear: 'none', outfit: 'amazigh-dress', outfitColor: OC('red'), facialHair: 'none', bg: BG('mint') },
  { name: 'Moussa', gender: 'boy', faceShape: 'oval', skin: SK('deep'), hairStyle: 'tagelmust', hairColor: HC('black'), eyes: 'almond', eyeColor: EC('brown'), eyewear: 'none', outfit: 'galabeya', outfitColor: OC('white'), facialHair: 'none', bg: BG('butter') },
  { name: 'Nabil', gender: 'boy', faceShape: 'round', skin: SK('fair'), hairStyle: 'chechia', hairColor: HC('gray'), eyes: 'round', eyeColor: EC('brown'), eyewear: 'none', outfit: 'shirt', outfitColor: OC('blue'), facialHair: 'mustache', bg: BG('slate') },
  { name: 'Mahmoud', gender: 'boy', faceShape: 'square', skin: SK('olive'), hairStyle: 'tarboush', hairColor: HC('black'), eyes: 'round', eyeColor: EC('brown'), eyewear: 'none', outfit: 'shirt-tie', outfitColor: OC('white'), facialHair: 'mustache', bg: BG('blush') }
]

const GULF_PRESETS: Preset[] = [
  { name: 'Omar', gender: 'boy', faceShape: 'oval', skin: SKIN_TONES[3].value, hairStyle: 'ghutra', hairColor: HC('black'), eyes: 'almond', eyeColor: EYE_COLORS[0].value, eyewear: 'none', outfit: 'thobe', outfitColor: OC('white'), facialHair: 'short-beard', bg: BG_COLORS[6].value },
  { name: 'Khalid', gender: 'boy', faceShape: 'square', skin: SKIN_TONES[2].value, hairStyle: 'shemagh', hairColor: HC('black'), eyes: 'round', eyeColor: EYE_COLORS[0].value, eyewear: 'none', outfit: 'shirt-tie', outfitColor: OC('black'), facialHair: 'full-beard', bg: BG_COLORS[0].value },
  { name: 'Faisal', gender: 'boy', faceShape: 'oval', skin: SKIN_TONES[4].value, hairStyle: 'ghutra', hairColor: HC('darkbrown'), eyes: 'happy', eyeColor: EYE_COLORS[0].value, eyewear: 'none', outfit: 'bisht', outfitColor: OC('black'), facialHair: 'full-beard', bg: BG_COLORS[4].value },
  { name: 'Yousef', gender: 'boy', faceShape: 'round', skin: SKIN_TONES[3].value, hairStyle: 'kufi', hairColor: HC('black'), eyes: 'round', eyeColor: EYE_COLORS[1].value, eyewear: 'square', outfit: 'thobe', outfitColor: OC('white'), facialHair: 'full-beard', bg: BG_COLORS[1].value },
  { name: 'Fatima', gender: 'girl', faceShape: 'oval', skin: SKIN_TONES[2].value, hairStyle: 'hijab-wrap', hairColor: HC('black'), eyes: 'almond', eyeColor: EYE_COLORS[0].value, eyewear: 'none', outfit: 'abaya', outfitColor: OC('black'), facialHair: 'none', bg: BG_COLORS[2].value },
  { name: 'Mariam', gender: 'girl', faceShape: 'heart', skin: SKIN_TONES[3].value, hairStyle: 'hijab-wrap', hairColor: OC('teal'), eyes: 'happy', eyeColor: EYE_COLORS[1].value, eyewear: 'none', outfit: 'abaya', outfitColor: OC('navy'), facialHair: 'none', bg: BG_COLORS[1].value },
  { name: 'Noor', gender: 'girl', faceShape: 'oval', skin: SKIN_TONES[3].value, hairStyle: 'niqab', hairColor: HC('black'), eyes: 'almond', eyeColor: EYE_COLORS[0].value, eyewear: 'none', outfit: 'abaya', outfitColor: OC('black'), facialHair: 'none', bg: BG_COLORS[6].value },
  { name: 'Layla', gender: 'girl', faceShape: 'round', skin: SKIN_TONES[1].value, hairStyle: 'hijab-wrap', hairColor: HC('pink'), eyes: 'round', eyeColor: EYE_COLORS[0].value, eyewear: 'round', outfit: 'blazer', outfitColor: OC('gray'), facialHair: 'none', bg: BG_COLORS[3].value }
]

// Mixed so the first row of the picker already shows all three regions.
export const ARABIC_PRESETS: Preset[] = GULF_PRESETS.flatMap((p, i) =>
  [p, LEVANT_PRESETS[i], NORTH_AFRICA_PRESETS[i]].filter((x): x is Preset => !!x))
  .concat(LEVANT_PRESETS.slice(GULF_PRESETS.length), NORTH_AFRICA_PRESETS.slice(GULF_PRESETS.length))

const DARK = '#1b1410'
let clipCounter = 0
let patternCounter = 0

/* ---------------------------------------------------------- head coverings (ghutra, shemagh, kufi, hijab wrap, niqab)
   back: behind the head · front: frames the face, covers the ears · over: drapes over the outfit */
const CLOTH = '#f6f5f0'
const CLOTH_SHADE = 'rgba(0,0,0,0.10)'
const AGAL = '#17140f'

function shemaghPattern(): { id: string; def: ShapeNode } {
  const id = `avatar-shemagh-${patternCounter++}`
  return {
    id,
    def: n('pattern', { id, width: 8, height: 8, patternUnits: 'userSpaceOnUse' }, [
      n('rect', { width: 8, height: 8, fill: '#f6f2ee' }),
      n('rect', { x: 0, y: 0, width: 3, height: 3, fill: '#c62f35' }),
      n('rect', { x: 4, y: 4, width: 3, height: 3, fill: '#c62f35' }),
      n('rect', { x: 4, y: 0, width: 1.4, height: 1.4, fill: '#c62f35' }),
      n('rect', { x: 0, y: 4, width: 1.4, height: 1.4, fill: '#c62f35' })
    ])
  }
}

// The Levantine keffiyeh: black fishnet weave on white.
function keffiyehPattern(): { id: string; def: ShapeNode } {
  const id = `avatar-keffiyeh-${patternCounter++}`
  return {
    id,
    def: n('pattern', { id, width: 10, height: 10, patternUnits: 'userSpaceOnUse' }, [
      n('rect', { width: 10, height: 10, fill: '#f6f4ef' }),
      n('path', { d: 'M0,5 L5,0 L10,5 L5,10 Z', fill: 'none', stroke: '#1b1a17', 'stroke-width': 0.9 }),
      n('circle', { cx: 5, cy: 5, r: 0.9, fill: '#1b1a17' })
    ])
  }
}

const TARBOUSH = '#b3202a'
const CHECHIA = '#9c1c2b'
const INDIGO = '#26357a'
const UNDERSCARF = '#efe6d8'

function coveringBack(style: string, color: string, fill: string): ShapeNode[] {
  switch (style) {
    case 'ghutra':
    case 'shemagh':
    case 'keffiyeh':
      return [n('path', { d: 'M44,74 Q40,128 40,160 L160,160 Q160,128 156,74 Q150,26 100,22 Q50,26 44,74 Z', fill })]
    case 'hijab-wrap':
    case 'niqab':
    case 'hijab-levant':
      return [n('path', { d: 'M42,104 Q38,40 100,30 Q162,40 158,104 L160,170 L40,170 Z', fill: color })]
    case 'tagelmust':
      return [n('path', { d: 'M42,100 Q36,16 100,10 Q164,16 158,100 L160,168 L40,168 Z', fill: INDIGO })]
    case 'headscarf-tied':
      // hair gathered low at the back of the neck, under the scarf
      return [n('ellipse', { cx: 100, cy: 70, rx: 50, ry: 40, fill: '#241812' })]
    default:
      return []
  }
}

function coveringFront(style: string, color: string, fill: string): ShapeNode[] {
  switch (style) {
    case 'ghutra':
    case 'shemagh':
    case 'keffiyeh':
      return [
        // cloth over the head and down both sides of the face (covers the ears)
        n('path', { d: 'M42,112 Q38,26 100,22 Q162,26 158,112 L158,156 L144,156 L142,98 Q140,62 100,60 Q60,62 58,98 L56,156 L42,156 Z', fill }),
        n('path', { d: 'M58,98 Q60,62 100,60 Q140,62 142,98', fill: 'none', stroke: CLOTH_SHADE, 'stroke-width': 3 }),
        n('path', { d: 'M50,110 Q48,130 50,150', fill: 'none', stroke: CLOTH_SHADE, 'stroke-width': 2 }),
        n('path', { d: 'M150,110 Q152,130 150,150', fill: 'none', stroke: CLOTH_SHADE, 'stroke-width': 2 }),
        // agal: the black cord, two loops seen from the front
        n('path', { d: 'M46,56 Q100,30 154,56', fill: 'none', stroke: AGAL, 'stroke-width': 6, 'stroke-linecap': 'round' }),
        n('path', { d: 'M48,64 Q100,40 152,64', fill: 'none', stroke: AGAL, 'stroke-width': 5, 'stroke-linecap': 'round' })
      ]
    case 'kufi':
      return [
        n('path', { d: 'M53,74 Q49,40 62,40 L62,58 Q56,62 53,74 Z', fill: color }),
        n('path', { d: 'M147,74 Q151,40 138,40 L138,58 Q144,62 147,74 Z', fill: color }),
        n('path', { d: 'M54,62 Q52,24 100,22 Q148,24 146,62 Q100,48 54,62 Z', fill: CLOTH }),
        n('path', { d: 'M54,62 Q100,48 146,62', fill: 'none', stroke: CLOTH_SHADE, 'stroke-width': 3 }),
        n('path', { d: 'M66,44 Q100,32 134,44', fill: 'none', stroke: CLOTH_SHADE, 'stroke-width': 1.4, 'stroke-dasharray': '3 3' }),
        n('path', { d: 'M62,54 Q100,40 138,54', fill: 'none', stroke: CLOTH_SHADE, 'stroke-width': 1.4, 'stroke-dasharray': '3 3' })
      ]
    case 'hijab-wrap':
    case 'niqab': {
      // fabric around an oval opening for the face (even-odd cut-out)
      const shapes: ShapeNode[] = [
        n('path', {
          d: 'M40,110 Q38,34 100,30 Q162,34 160,110 L160,172 L40,172 Z ' +
             'M100,50 C128,50 142,70 142,98 C142,126 128,146 100,150 C72,146 58,126 58,98 C58,70 72,50 100,50 Z',
          fill: color, 'fill-rule': 'evenodd'
        }),
        n('path', { d: 'M58,98 C58,70 72,50 100,50 C128,50 142,70 142,98', fill: 'none', stroke: 'rgba(0,0,0,0.14)', 'stroke-width': 3 }),
        n('path', { d: 'M100,30 Q62,36 50,78', fill: 'none', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 3, 'stroke-linecap': 'round' })
      ]
      if (style === 'niqab') {
        // veil from just under the eyes, leaving the eyes and brows visible
        shapes.push(n('path', { d: 'M56,104 Q100,110 144,104 L146,156 Q100,168 54,156 Z', fill: color }))
        shapes.push(n('path', { d: 'M58,104 Q100,110 142,104', fill: 'none', stroke: 'rgba(255,255,255,0.18)', 'stroke-width': 1.6 }))
      }
      return shapes
    }
    case 'hijab-levant':
      // a soft wrap with a light underscarf band at the forehead, pinned at the side
      return [
        n('path', {
          d: 'M40,110 Q38,34 100,30 Q162,34 160,110 L160,172 L40,172 Z ' +
             'M100,52 C128,52 142,72 142,100 C142,128 128,148 100,152 C72,148 58,128 58,100 C58,72 72,52 100,52 Z',
          fill: color, 'fill-rule': 'evenodd'
        }),
        n('path', { d: 'M58,96 Q58,56 100,52 Q142,56 142,96 L137,96 Q136,63 100,60 Q64,63 63,96 Z', fill: UNDERSCARF }),
        n('path', { d: 'M60,104 C60,74 74,52 100,50 C126,52 140,74 140,104', fill: 'none', stroke: 'rgba(0,0,0,0.16)', 'stroke-width': 2.4 }),
        n('path', { d: 'M48,70 Q60,40 96,34', fill: 'none', stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 3, 'stroke-linecap': 'round' }),
        n('path', { d: 'M152,60 Q160,90 154,128', fill: 'none', stroke: 'rgba(0,0,0,0.14)', 'stroke-width': 2.4, 'stroke-linecap': 'round' }),
        n('circle', { cx: 146, cy: 116, r: 2.6, fill: '#e9d9a6' })
      ]
    case 'headscarf-tied':
      // scarf over the top of the head, dark hair showing at the front, knot behind the right ear
      return [
        n('path', { d: 'M56,80 Q54,58 70,52 Q100,44 130,52 Q146,58 144,80 Q132,62 100,60 Q68,62 56,80 Z', fill: '#241812' }),
        n('path', { d: 'M48,74 Q44,22 100,18 Q156,22 152,74 Q144,54 100,48 Q56,54 48,74 Z', fill: color }),
        n('path', { d: 'M52,66 Q62,46 100,42 Q138,46 148,66', fill: 'none', stroke: 'rgba(0,0,0,0.25)', 'stroke-width': 2.2, 'stroke-dasharray': '4 3' }),
        n('path', { d: 'M70,34 Q100,22 130,34', fill: 'none', stroke: 'rgba(255,255,255,0.28)', 'stroke-width': 2.4, 'stroke-linecap': 'round' }),
        n('circle', { cx: 152, cy: 70, r: 8, fill: color, stroke: 'rgba(0,0,0,0.18)', 'stroke-width': 1.5 }),
        n('path', { d: 'M152,74 Q166,90 170,108 L160,106 Q156,90 148,78 Z', fill: color, stroke: 'rgba(0,0,0,0.15)', 'stroke-width': 1.2 }),
        n('path', { d: 'M156,72 Q172,80 182,92 L172,96 Q164,84 152,78 Z', fill: color, stroke: 'rgba(0,0,0,0.15)', 'stroke-width': 1.2 })
      ]
    case 'tarboush':
      // the red felt fez with its black tassel
      return [
        n('path', { d: 'M60,60 L68,18 Q100,12 132,18 L140,60 Q100,50 60,60 Z', fill: TARBOUSH }),
        n('ellipse', { cx: 100, cy: 17, rx: 32, ry: 5, fill: '#8f1820' }),
        n('path', { d: 'M60,60 Q100,50 140,60 L139,54 Q100,44 61,54 Z', fill: 'rgba(0,0,0,0.18)' }),
        n('path', { d: 'M76,24 L72,52', stroke: 'rgba(255,255,255,0.18)', 'stroke-width': 3, 'stroke-linecap': 'round' }),
        n('path', { d: 'M100,15 Q122,16 130,30', fill: 'none', stroke: '#14140f', 'stroke-width': 2.4 }),
        n('path', { d: 'M126,28 L136,50 L128,50 Z', fill: '#14140f' })
      ]
    case 'chechia':
      // the soft round Tunisian cap
      return [
        n('path', { d: 'M54,64 Q50,20 100,18 Q150,20 146,64 Q100,52 54,64 Z', fill: CHECHIA }),
        n('path', { d: 'M54,64 Q100,52 146,64', fill: 'none', stroke: 'rgba(0,0,0,0.22)', 'stroke-width': 3 }),
        n('path', { d: 'M70,34 Q100,22 130,34', fill: 'none', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 3, 'stroke-linecap': 'round' }),
        n('path', { d: 'M100,18 Q104,8 112,10', fill: 'none', stroke: '#14140f', 'stroke-width': 3, 'stroke-linecap': 'round' })
      ]
    case 'tagelmust':
      // the Tuareg indigo turban and veil: only the eyes and brows show
      return [
        n('path', {
          d: 'M42,104 Q36,16 100,10 Q164,16 158,104 L158,166 L42,166 Z ' +
             'M62,74 Q100,64 138,74 L138,104 Q100,110 62,104 Z',
          fill: INDIGO, 'fill-rule': 'evenodd'
        }),
        n('path', { d: 'M46,40 Q100,16 154,40', fill: 'none', stroke: 'rgba(255,255,255,0.14)', 'stroke-width': 3 }),
        n('path', { d: 'M44,56 Q100,32 156,56', fill: 'none', stroke: 'rgba(0,0,0,0.2)', 'stroke-width': 3 }),
        n('path', { d: 'M62,104 Q100,110 138,104', fill: 'none', stroke: 'rgba(0,0,0,0.25)', 'stroke-width': 2 }),
        n('path', { d: 'M58,124 Q100,134 142,124', fill: 'none', stroke: 'rgba(255,255,255,0.12)', 'stroke-width': 2.4 }),
        n('path', { d: 'M56,144 Q100,154 144,144', fill: 'none', stroke: 'rgba(0,0,0,0.18)', 'stroke-width': 2.4 })
      ]
    default:
      return []
  }
}

function coveringOver(style: string, color: string, fill: string): ShapeNode[] {
  switch (style) {
    case 'ghutra':
    case 'shemagh':
    case 'keffiyeh':
      return [
        n('path', { d: 'M42,150 L56,150 Q62,186 70,220 L34,220 Q38,186 42,150 Z', fill }),
        n('path', { d: 'M158,150 L144,150 Q138,186 130,220 L166,220 Q162,186 158,150 Z', fill }),
        n('path', { d: 'M50,160 Q48,190 46,218', fill: 'none', stroke: CLOTH_SHADE, 'stroke-width': 2 }),
        n('path', { d: 'M150,160 Q152,190 154,218', fill: 'none', stroke: CLOTH_SHADE, 'stroke-width': 2 })
      ]
    case 'hijab-wrap':
    case 'niqab':
      return [
        n('path', { d: 'M40,160 Q100,182 160,160 L168,200 Q100,226 32,200 Z', fill: color }),
        n('path', { d: 'M44,178 Q100,200 156,178', fill: 'none', stroke: 'rgba(0,0,0,0.12)', 'stroke-width': 2 })
      ]
    case 'hijab-levant':
      // wrapped round the neck, one end falling over the left shoulder
      return [
        n('path', { d: 'M40,160 Q100,182 160,160 L164,182 Q100,204 36,182 Z', fill: color }),
        n('path', { d: 'M44,172 Q100,192 156,172', fill: 'none', stroke: 'rgba(0,0,0,0.12)', 'stroke-width': 2 }),
        n('path', { d: 'M126,170 Q150,176 156,220 L124,220 Q124,194 118,178 Z', fill: color, stroke: 'rgba(0,0,0,0.14)', 'stroke-width': 1.6 })
      ]
    case 'tagelmust':
      // the end of the cloth across the chest
      return [
        n('path', { d: 'M42,150 Q100,168 158,150 L160,176 Q100,194 40,176 Z', fill: INDIGO }),
        n('path', { d: 'M120,174 Q140,180 144,220 L118,220 Q120,196 112,180 Z', fill: INDIGO, stroke: 'rgba(0,0,0,0.2)', 'stroke-width': 1.4 })
      ]
    default:
      return []
  }
}

function n(tag: string, attrs: Record<string, string | number>, children?: ShapeNode[]): ShapeNode {
  return { tag, attrs, children }
}

/* ---------------------------------------------------------- head + neck */
function headAndNeck(gender: 'boy' | 'girl', faceShape: string, skin: string): ShapeNode[] {
  const d = FACE_SHAPE_PATHS[faceShape] || FACE_SHAPE_PATHS.oval!
  if (gender === 'boy') {
    return [
      n('rect', { x: 82, y: 128, width: 36, height: 44, rx: 6, fill: skin }),
      n('path', { d, fill: skin })
    ]
  }
  return [
    n('rect', { x: 88, y: 138, width: 24, height: 40, rx: 8, fill: skin }),
    n('path', { d, fill: skin })
  ]
}

/* ---------------------------------------------------------- hair: back layer */
const SHADE = 'rgba(0,0,0,0.16)'
const SHEEN = 'rgba(255,255,255,0.22)'

function hairBack(style: string, color: string): ShapeNode[] {
  switch (style) {
    case 'afro': {
      const shapes: ShapeNode[] = [n('circle', { cx: 100, cy: 88, r: 55, fill: color })]
      const bumps: [number, number][] = [[52, 62], [68, 38], [100, 32], [132, 38], [148, 62], [152, 90], [148, 118], [132, 140], [100, 148], [68, 140], [52, 118], [48, 90]]
      for (const [cx, cy] of bumps) shapes.push(n('circle', { cx, cy, r: 13, fill: color }))
      return shapes
    }
    case 'long-straight':
      return [
        n('path', { d: 'M55,70 Q47,130 52,180 Q54,198 64,200 L82,200 Q74,150 72,96 Q73,80 66,72 Z', fill: color }),
        n('path', { d: 'M145,70 Q153,130 148,180 Q146,198 136,200 L118,200 Q126,150 128,96 Q127,80 134,72 Z', fill: color }),
        n('ellipse', { cx: 100, cy: 62, rx: 47, ry: 29, fill: color }),
        n('path', { d: 'M100,26 L100,42', stroke: SHADE, 'stroke-width': 1.4, 'stroke-linecap': 'round' }),
        n('path', { d: 'M66,92 Q62,140 68,190', stroke: SHADE, 'stroke-width': 1.5, fill: 'none', 'stroke-linecap': 'round' }),
        n('path', { d: 'M134,92 Q138,140 132,190', stroke: SHADE, 'stroke-width': 1.5, fill: 'none', 'stroke-linecap': 'round' }),
        n('path', { d: 'M78,58 Q100,48 122,58', stroke: SHEEN, 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' })
      ]
    case 'long-wavy':
      return [
        n('path', { d: 'M53,72 Q44,110 58,146 Q45,158 58,196 Q64,205 75,200 L86,198 Q75,160 79,120 Q81,96 70,80 Z', fill: color }),
        n('path', { d: 'M147,72 Q156,110 142,146 Q155,158 142,196 Q136,205 125,200 L114,198 Q125,160 121,120 Q119,96 130,80 Z', fill: color }),
        n('ellipse', { cx: 100, cy: 62, rx: 47, ry: 29, fill: color }),
        n('path', { d: 'M100,26 L100,42', stroke: SHADE, 'stroke-width': 1.4, 'stroke-linecap': 'round' }),
        n('path', { d: 'M61,100 Q53,130 63,155 Q55,168 64,192', stroke: SHADE, 'stroke-width': 1.5, fill: 'none', 'stroke-linecap': 'round' }),
        n('path', { d: 'M139,100 Q147,130 137,155 Q145,168 136,192', stroke: SHADE, 'stroke-width': 1.5, fill: 'none', 'stroke-linecap': 'round' }),
        n('path', { d: 'M78,58 Q100,48 122,58', stroke: SHEEN, 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' })
      ]
    case 'curly-long': {
      const shapes: ShapeNode[] = [n('ellipse', { cx: 100, cy: 60, rx: 48, ry: 30, fill: color })]
      for (const side of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
          const cx = 100 + side * (46 + (i % 2) * 10)
          const cy = 88 + i * 18
          const r = i > 3 ? 11 : 14
          shapes.push(n('circle', { cx, cy, r, fill: color }))
          shapes.push(n('path', { d: `M${cx - r * 0.4},${cy - r * 0.5} Q${cx},${cy - r} ${cx + r * 0.4},${cy - r * 0.5}`, stroke: SHEEN, 'stroke-width': 1.4, fill: 'none', 'stroke-linecap': 'round' }))
        }
      }
      return shapes
    }
    case 'ponytail':
      return [
        n('ellipse', { cx: 100, cy: 60, rx: 46, ry: 28, fill: color }),
        n('path', { d: 'M136,52 Q168,64 160,120 Q156,150 138,144 Q152,104 132,66 Z', fill: color }),
        n('rect', { x: 128, y: 55, width: 16, height: 11, rx: 5, fill: SHADE }),
        n('path', { d: 'M141,72 Q151,102 143,138', stroke: SHADE, 'stroke-width': 1.5, fill: 'none', 'stroke-linecap': 'round' })
      ]
    case 'bun':
    case 'man-bun': {
      const bunCy = style === 'bun' ? 42 : 38
      const bunR = style === 'bun' ? 17 : 13
      return [
        n('ellipse', { cx: 100, cy: 62, rx: 44, ry: 27, fill: color }),
        n('circle', { cx: 100, cy: bunCy, r: bunR, fill: color }),
        n('path', { d: `M${100 - bunR * 0.6},${bunCy} Q100,${bunCy - bunR * 0.7} ${100 + bunR * 0.6},${bunCy}`, stroke: SHADE, 'stroke-width': 1.4, fill: 'none' }),
        n('path', { d: `M${100 - bunR * 0.5},${bunCy + bunR * 0.4} Q100,${bunCy - bunR * 0.2} ${100 + bunR * 0.5},${bunCy + bunR * 0.4}`, stroke: SHADE, 'stroke-width': 1.2, fill: 'none' })
      ]
    }
    case 'twin-buns':
      return [
        n('ellipse', { cx: 100, cy: 64, rx: 44, ry: 26, fill: color }),
        n('circle', { cx: 58, cy: 46, r: 14, fill: color }),
        n('circle', { cx: 142, cy: 46, r: 14, fill: color }),
        n('path', { d: 'M50,46 Q58,35 66,46', stroke: SHADE, 'stroke-width': 1.3, fill: 'none' }),
        n('path', { d: 'M134,46 Q142,35 150,46', stroke: SHADE, 'stroke-width': 1.3, fill: 'none' })
      ]
    case 'braids': {
      const shapes: ShapeNode[] = [n('ellipse', { cx: 100, cy: 62, rx: 44, ry: 27, fill: color })]
      for (const cx of [56, 144]) {
        shapes.push(n('rect', { x: cx - 8, y: 68, width: 16, height: 116, rx: 8, fill: color }))
        for (let i = 0; i < 8; i++) {
          const y = 76 + i * 13
          const dir = i % 2 === 0 ? 1 : -1
          shapes.push(n('path', { d: `M${cx - 7},${y} Q${cx},${y + dir * 4} ${cx + 7},${y}`, stroke: SHADE, 'stroke-width': 1.2, fill: 'none' }))
        }
      }
      return shapes
    }
    case 'hijab':
      return [
        n('path', { d: 'M40,110 Q34,190 54,210 L146,210 Q166,190 160,110 Q160,54 100,44 Q40,54 40,110 Z', fill: color }),
        n('path', { d: 'M100,44 Q40,54 40,110 L46,112 Q48,64 100,56 Q152,64 154,112 L160,110 Q160,54 100,44 Z', fill: 'rgba(0,0,0,0.12)' })
      ]
    default:
      return []
  }
}

/* ---------------------------------------------------------- hair: front layer */
function hairFront(style: string, color: string): ShapeNode[] {
  switch (style) {
    case 'crew-cut':
      return [
        n('path', { d: 'M53,72 Q49,28 100,25 Q151,28 147,72 L147,56 Q100,32 53,56 Z', fill: color }),
        n('path', { d: 'M62,50 Q100,34 138,50', stroke: SHEEN, 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' })
      ]
    case 'side-part':
      return [
        n('path', { d: 'M53,74 Q49,28 100,25 Q151,28 147,74 L147,56 Q100,32 53,56 Z', fill: color }),
        n('path', { d: 'M88,26 Q84,38 90,46', stroke: SHADE, 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' }),
        n('path', { d: 'M96,30 Q118,32 136,48', stroke: SHEEN, 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' }),
        n('path', { d: 'M62,42 Q78,34 88,30', stroke: SHEEN, 'stroke-width': 1.4, fill: 'none', 'stroke-linecap': 'round' })
      ]
    case 'spiky':
      return [
        n('path', { d: 'M54,74 L60,42 L72,62 L80,32 L92,60 L100,28 L108,60 L120,32 L128,62 L140,42 L146,74 L146,82 Q100,54 54,82 Z', fill: color }),
        n('path', { d: 'M80,40 L82,56', stroke: SHEEN, 'stroke-width': 1.6 }),
        n('path', { d: 'M120,40 L118,56', stroke: SHEEN, 'stroke-width': 1.6 })
      ]
    case 'quiff':
      return [
        n('path', { d: 'M54,78 Q50,32 100,28 Q150,32 146,78 L146,58 Q100,36 54,58 Z', fill: color }),
        n('path', { d: 'M66,44 Q80,4 128,16 Q112,24 102,42 Q88,34 74,38 Q68,40 66,44 Z', fill: color }),
        n('path', { d: 'M80,22 Q100,10 118,18', stroke: SHEEN, 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' })
      ]
    case 'curly': {
      const shapes: ShapeNode[] = [n('path', { d: 'M50,82 Q46,30 100,26 Q154,30 150,82 L150,66 Q100,40 50,66 Z', fill: color })]
      const pts: [number, number][] = [[58, 52], [74, 36], [92, 28], [108, 28], [126, 36], [142, 52], [66, 66], [100, 24], [134, 66]]
      for (const [x, y] of pts) shapes.push(n('circle', { cx: x, cy: y, r: 9, fill: color }))
      return shapes
    }
    case 'pixie':
      return [
        n('path', { d: 'M54,76 Q50,32 100,28 Q148,32 148,68 Q132,50 120,58 Q110,34 88,40 Q66,46 54,76 Z', fill: color }),
        n('path', { d: 'M92,32 Q80,46 78,58', stroke: SHADE, 'stroke-width': 1.4, fill: 'none', 'stroke-linecap': 'round' })
      ]
    case 'bob':
      return [
        n('path', { d: 'M52,78 Q48,28 100,25 Q152,28 148,78 L148,124 Q142,92 136,82 L64,82 Q58,92 52,124 Z', fill: color }),
        n('path', { d: 'M64,70 Q100,58 136,70', stroke: SHADE, 'stroke-width': 1.4, fill: 'none', 'stroke-linecap': 'round' }),
        n('path', { d: 'M70,48 Q100,36 130,48', stroke: SHEEN, 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' })
      ]
    case 'long-straight':
    case 'long-wavy':
      return [
        n('path', { d: 'M56,66 Q60,78 68,84', stroke: color, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }),
        n('path', { d: 'M144,66 Q140,78 132,84', stroke: color, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' })
      ]
    case 'curly-long':
      return [n('path', { d: 'M52,74 Q48,30 100,26 Q152,30 148,74 L148,58 Q100,34 52,58 Z', fill: color })]
    case 'twin-buns':
      return [n('path', { d: 'M54,72 Q50,32 100,28 Q150,32 146,72 L146,58 Q100,36 54,58 Z', fill: color })]
    case 'braids':
      return [
        n('path', { d: 'M54,78 Q50,32 100,28 Q150,32 146,78 L146,60 Q100,34 54,60 Z', fill: color }),
        n('path', { d: 'M100,28 L100,40', stroke: SHADE, 'stroke-width': 1.3 })
      ]
    case 'man-bun':
      return [n('path', { d: 'M54,80 Q50,38 100,34 Q150,38 146,80 L146,64 Q100,40 54,64 Z', fill: color })]
    case 'tarboush':
    case 'chechia':
      // short hair showing under the cap, above the ears
      return [n('path', { d: 'M53,84 Q50,50 100,46 Q150,50 147,84 L143,84 Q140,62 100,58 Q60,62 57,84 Z', fill: color })]
    default:
      return []
  }
}

/* ---------------------------------------------------------- facial hair, clipped to the chosen face outline
   so it can never spill past the jaw regardless of face shape */
function facialHairBig(style: string, color: string, faceShape: string): { defs: ShapeNode[]; shapes: ShapeNode[] } {
  if (style !== 'short-beard' && style !== 'full-beard') return { defs: [], shapes: [] }
  const clipId = `avatar-face-clip-${clipCounter++}`
  const clipDef = n('clipPath', { id: clipId }, [n('path', { d: FACE_SHAPE_PATHS[faceShape] || FACE_SHAPE_PATHS.oval!, fill: '#000' })])
  const blob = style === 'full-beard'
    ? n('ellipse', { cx: 100, cy: 136, rx: 53, ry: 32, fill: color, 'clip-path': `url(#${clipId})` })
    : n('ellipse', { cx: 100, cy: 140, rx: 42, ry: 20, fill: color, 'clip-path': `url(#${clipId})` })
  return { defs: [clipDef], shapes: [blob] }
}

/* mustache sits above the lip, drawn after the mouth so it's never obscured */
function facialHairMouth(style: string, color: string): ShapeNode[] {
  if (style === 'mustache') return [n('path', { d: 'M84,116 Q100,108 116,116 Q100,122 84,116 Z', fill: color })]
  return []
}

/* ---------------------------------------------------------- eyes + brows (gendered proportions) */
function eyesAndBrows(style: string, gender: 'boy' | 'girl', eyeColor: string): ShapeNode[] {
  const isGirl = gender === 'girl'
  const brow = isGirl
    ? [
        n('path', { d: 'M69,74 q11,-10 22,-2', stroke: '#3a2c22', 'stroke-width': 2.6, fill: 'none', 'stroke-linecap': 'round' }),
        n('path', { d: 'M109,72 q11,-8 22,2', stroke: '#3a2c22', 'stroke-width': 2.6, fill: 'none', 'stroke-linecap': 'round' })
      ]
    : [
        n('path', { d: 'M68,78 q11,-6 22,-1', stroke: '#3a2c22', 'stroke-width': 4.4, fill: 'none', 'stroke-linecap': 'round' }),
        n('path', { d: 'M110,77 q11,-5 22,1', stroke: '#3a2c22', 'stroke-width': 4.4, fill: 'none', 'stroke-linecap': 'round' })
      ]

  if (style === 'happy') {
    return [
      ...brow,
      n('path', { d: 'M70,94 q8,-10 16,0', stroke: DARK, 'stroke-width': 3.2, fill: 'none', 'stroke-linecap': 'round' }),
      n('path', { d: 'M114,94 q8,-10 16,0', stroke: DARK, 'stroke-width': 3.2, fill: 'none', 'stroke-linecap': 'round' })
    ]
  }

  const rx = isGirl ? 9 : 7.4
  const ry = style === 'almond' ? (isGirl ? 6.4 : 5.4) : (isGirl ? 9.6 : 7.2)
  const irisR = isGirl ? 5.2 : 4.2
  const pupilR = isGirl ? 2.3 : 2
  const eyes: ShapeNode[] = [...brow]
  for (const cx of [78, 122]) {
    eyes.push(n('ellipse', { cx, cy: 93, rx, ry, fill: '#fff', stroke: 'rgba(0,0,0,0.15)', 'stroke-width': 1 }))
    eyes.push(n('circle', { cx, cy: 93, r: irisR, fill: eyeColor }))
    eyes.push(n('circle', { cx, cy: 93, r: pupilR, fill: DARK }))
    eyes.push(n('circle', { cx: cx - 1.8, cy: 91, r: 1.3, fill: '#fff' }))
    eyes.push(n('path', { d: `M${cx - rx},${93 - ry * 0.6} Q${cx},${93 - ry * 1.3} ${cx + rx},${93 - ry * 0.6}`, fill: 'none', stroke: DARK, 'stroke-width': 1.4, 'stroke-linecap': 'round' }))
    if (isGirl) {
      const dir = cx < 100 ? -1 : 1
      const ex = cx + dir * rx * 0.9
      eyes.push(n('path', { d: `M${ex},${89} l${dir * 5},-5`, stroke: DARK, 'stroke-width': 1.4, 'stroke-linecap': 'round' }))
      eyes.push(n('path', { d: `M${ex - dir * 2},${91} l${dir * 5},-3`, stroke: DARK, 'stroke-width': 1.2, 'stroke-linecap': 'round' }))
    }
  }
  return eyes
}

/* ---------------------------------------------------------- eyewear */
function eyewear(style: string): ShapeNode[] {
  const common = { fill: 'none', 'stroke-width': 3 }
  switch (style) {
    case 'round':
      return [
        n('circle', { cx: 78, cy: 93, r: 15, stroke: DARK, ...common }),
        n('circle', { cx: 122, cy: 93, r: 15, stroke: DARK, ...common }),
        n('path', { d: 'M93,93 L107,93', stroke: DARK, 'stroke-width': 3 })
      ]
    case 'square':
      return [
        n('rect', { x: 63, y: 81, width: 30, height: 24, rx: 4, stroke: DARK, ...common }),
        n('rect', { x: 107, y: 81, width: 30, height: 24, rx: 4, stroke: DARK, ...common }),
        n('path', { d: 'M93,91 L107,91', stroke: DARK, 'stroke-width': 3 })
      ]
    case 'sunglasses':
      return [
        n('rect', { x: 61, y: 83, width: 34, height: 20, rx: 8, fill: '#14140f' }),
        n('rect', { x: 105, y: 83, width: 34, height: 20, rx: 8, fill: '#14140f' }),
        n('path', { d: 'M95,89 L105,89', stroke: DARK, 'stroke-width': 3 })
      ]
    case 'aviators':
      return [
        n('path', { d: 'M62,87 Q78,75 94,87 Q94,105 78,107 Q62,105 62,87 Z', fill: 'rgba(30,40,60,0.55)', stroke: DARK, 'stroke-width': 2.5 }),
        n('path', { d: 'M106,87 Q122,75 138,87 Q138,105 122,107 Q106,105 106,87 Z', fill: 'rgba(30,40,60,0.55)', stroke: DARK, 'stroke-width': 2.5 }),
        n('path', { d: 'M94,85 L106,85', stroke: DARK, 'stroke-width': 2.5 })
      ]
    default:
      return []
  }
}

/* ---------------------------------------------------------- outfit (torso) */
function outfit(style: string, color: string, scarf = '#f6f4ef'): ShapeNode[] {
  const shade = 'rgba(0,0,0,0.18)'
  const sheen = 'rgba(255,255,255,0.22)'
  const trim = '#2a2a26'
  const base = n('path', { d: 'M20,220 Q24,170 100,153 Q176,170 180,220 Z', fill: color })
  const shoulders = [
    n('path', { d: 'M46,174 Q54,158 66,155', fill: 'none', stroke: shade, 'stroke-width': 1.5, 'stroke-linecap': 'round' }),
    n('path', { d: 'M154,174 Q146,158 134,155', fill: 'none', stroke: shade, 'stroke-width': 1.5, 'stroke-linecap': 'round' })
  ]
  const collar = [
    n('path', { d: 'M78,156 L100,151 L92,180 Z', fill: '#fdfdfb' }),
    n('path', { d: 'M122,156 L100,151 L108,180 Z', fill: '#fdfdfb' })
  ]
  switch (style) {
    case 'shirt':
      return [
        base, ...shoulders, ...collar,
        n('path', { d: 'M100,168 L100,218', stroke: shade, 'stroke-width': 1.2 }),
        n('circle', { cx: 100, cy: 186, r: 2.2, fill: color }),
        n('circle', { cx: 100, cy: 200, r: 2.2, fill: color }),
        n('circle', { cx: 100, cy: 214, r: 2.2, fill: color })
      ]
    case 'shirt-tie':
      return [
        base, ...shoulders, ...collar,
        n('path', { d: 'M94,158 L106,158 L100,169 Z', fill: '#1f2b47' }),
        n('path', { d: 'M96,167 L104,167 L110,220 L100,227 L90,220 Z', fill: '#1f2b47' }),
        n('path', { d: 'M97,167 L103,167 L100,176 Z', fill: 'rgba(255,255,255,0.18)' })
      ]
    case 'blazer':
      return [
        base, ...shoulders, ...collar,
        n('path', { d: 'M70,158 L100,151 L86,206 Z', fill: color, stroke: shade, 'stroke-width': 1.6 }),
        n('path', { d: 'M130,158 L100,151 L114,206 Z', fill: color, stroke: shade, 'stroke-width': 1.6 }),
        n('path', { d: 'M86,206 L100,197 L114,206 L110,220 L90,220 Z', fill: color, stroke: shade, 'stroke-width': 1.6 }),
        n('path', { d: 'M70,158 L61,220', stroke: shade, 'stroke-width': 1.6, fill: 'none' }),
        n('path', { d: 'M130,158 L139,220', stroke: shade, 'stroke-width': 1.6, fill: 'none' }),
        n('circle', { cx: 100, cy: 201, r: 2.2, fill: '#fff' }),
        n('circle', { cx: 100, cy: 213, r: 2.2, fill: '#fff' })
      ]
    case 'hoodie':
      return [
        n('path', { d: 'M62,150 Q100,133 138,150 Q142,170 130,182 Q100,160 70,182 Q58,170 62,150 Z', fill: shade }),
        base,
        n('path', { d: 'M78,158 Q100,170 122,158', fill: 'none', stroke: shade, 'stroke-width': 2.2 }),
        n('path', { d: 'M90,164 Q88,176 89,188', stroke: '#fdfdfb', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }),
        n('path', { d: 'M110,164 Q112,176 111,188', stroke: '#fdfdfb', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }),
        n('circle', { cx: 89, cy: 190, r: 2, fill: '#fdfdfb' }),
        n('circle', { cx: 111, cy: 190, r: 2, fill: '#fdfdfb' }),
        n('path', { d: 'M74,202 Q100,212 126,202', fill: 'none', stroke: shade, 'stroke-width': 1.6 })
      ]
    case 'turtleneck':
      return [
        base,
        n('ellipse', { cx: 100, cy: 155, rx: 23, ry: 9, fill: color, stroke: shade, 'stroke-width': 2 }),
        n('ellipse', { cx: 100, cy: 162, rx: 21.5, ry: 8, fill: color, stroke: shade, 'stroke-width': 2 }),
        n('ellipse', { cx: 100, cy: 169, rx: 20, ry: 7.5, fill: color, stroke: shade, 'stroke-width': 2 })
      ]
    case 'jacket':
      return [
        base,
        n('path', { d: 'M56,160 L68,220 L44,220 Q42,188 56,160 Z', fill: shade }),
        n('path', { d: 'M144,160 L132,220 L156,220 Q158,188 144,160 Z', fill: shade }),
        n('ellipse', { cx: 100, cy: 154, rx: 22, ry: 8, fill: trim }),
        n('path', { d: 'M100,155 L100,220', fill: 'none', stroke: trim, 'stroke-width': 3 }),
        n('circle', { cx: 100, cy: 173, r: 1.8, fill: '#c9c2a8' }),
        n('circle', { cx: 100, cy: 188, r: 1.8, fill: '#c9c2a8' }),
        n('circle', { cx: 100, cy: 203, r: 1.8, fill: '#c9c2a8' }),
        n('rect', { x: 42, y: 210, width: 14, height: 8, rx: 3, fill: trim }),
        n('rect', { x: 144, y: 210, width: 14, height: 8, rx: 3, fill: trim })
      ]
    case 'thobe':
      return [
        base, ...shoulders,
        n('path', { d: 'M84,154 Q100,162 116,154 L116,160 Q100,168 84,160 Z', fill: color, stroke: shade, 'stroke-width': 1.4 }),
        n('path', { d: 'M100,164 L100,206', stroke: shade, 'stroke-width': 1.6 }),
        n('circle', { cx: 100, cy: 176, r: 1.8, fill: 'rgba(0,0,0,0.35)' }),
        n('circle', { cx: 100, cy: 190, r: 1.8, fill: 'rgba(0,0,0,0.35)' }),
        n('path', { d: 'M60,200 Q64,212 66,220', fill: 'none', stroke: shade, 'stroke-width': 1.4 }),
        n('path', { d: 'M140,200 Q136,212 134,220', fill: 'none', stroke: shade, 'stroke-width': 1.4 })
      ]
    case 'bisht':
      // the cloak (chosen colour, gold edging) over a white thobe
      return [
        n('path', { d: 'M20,220 Q24,170 100,153 Q176,170 180,220 Z', fill: '#f4f3ee' }),
        n('path', { d: 'M84,154 Q100,162 116,154 L116,160 Q100,168 84,160 Z', fill: '#f4f3ee', stroke: shade, 'stroke-width': 1.4 }),
        n('path', { d: 'M100,164 L100,220', stroke: shade, 'stroke-width': 1.4 }),
        n('path', { d: 'M20,220 Q24,172 74,156 L86,220 Z', fill: color }),
        n('path', { d: 'M180,220 Q176,172 126,156 L114,220 Z', fill: color }),
        n('path', { d: 'M74,156 L86,220', stroke: '#d4a52a', 'stroke-width': 3 }),
        n('path', { d: 'M126,156 L114,220', stroke: '#d4a52a', 'stroke-width': 3 })
      ]
    case 'abaya':
      return [
        n('path', { d: 'M18,220 Q22,166 100,151 Q178,166 182,220 Z', fill: color }),
        n('path', { d: 'M100,156 L100,220', stroke: 'rgba(255,255,255,0.14)', 'stroke-width': 1.6 }),
        n('path', { d: 'M86,158 Q100,166 114,158', fill: 'none', stroke: 'rgba(212,165,42,0.75)', 'stroke-width': 1.8 }),
        n('path', { d: 'M48,206 Q52,214 54,220', fill: 'none', stroke: 'rgba(212,165,42,0.6)', 'stroke-width': 1.6 }),
        n('path', { d: 'M152,206 Q148,214 146,220', fill: 'none', stroke: 'rgba(212,165,42,0.6)', 'stroke-width': 1.6 })
      ]
    case 'keffiyeh-scarf':
      // an open-neck shirt with a keffiyeh worn round the neck
      return [
        base, ...shoulders, ...collar,
        n('path', { d: 'M64,156 Q100,176 136,156 Q142,166 132,174 Q100,190 68,174 Q58,166 64,156 Z', fill: scarf, stroke: 'rgba(0,0,0,0.25)', 'stroke-width': 1.4 }),
        n('path', { d: 'M74,170 L66,220 L88,220 L90,180 Z', fill: scarf, stroke: 'rgba(0,0,0,0.25)', 'stroke-width': 1.4 }),
        n('path', { d: 'M68,214 L88,214', stroke: '#1b1a17', 'stroke-width': 2, 'stroke-dasharray': '2 2' })
      ]
    case 'djellaba':
      // the hooded robe: the hood lies round the neck, a braided trim runs down the front
      return [
        base, ...shoulders,
        n('path', { d: 'M66,152 Q100,182 134,152 Q140,160 132,168 Q100,194 68,168 Q60,160 66,152 Z', fill: color, stroke: shade, 'stroke-width': 2 }),
        n('path', { d: 'M72,160 Q100,184 128,160', fill: 'none', stroke: shade, 'stroke-width': 1.4 }),
        n('path', { d: 'M100,182 L100,220', stroke: 'rgba(212,165,42,0.85)', 'stroke-width': 3, 'stroke-dasharray': '3 2' }),
        n('circle', { cx: 100, cy: 190, r: 2.2, fill: '#d4a52a' }),
        n('circle', { cx: 100, cy: 204, r: 2.2, fill: '#d4a52a' }),
        n('path', { d: 'M56,190 L60,220', fill: 'none', stroke: shade, 'stroke-width': 1.4 }),
        n('path', { d: 'M144,190 L140,220', fill: 'none', stroke: shade, 'stroke-width': 1.4 })
      ]
    case 'galabeya':
      // round neck with an embroidered slit down the front
      return [
        base, ...shoulders,
        n('path', { d: 'M82,155 Q100,166 118,155', fill: 'none', stroke: shade, 'stroke-width': 2.4 }),
        n('path', { d: 'M100,162 L100,198', stroke: shade, 'stroke-width': 2 }),
        n('path', { d: 'M94,164 L94,198', stroke: 'rgba(31,43,71,0.55)', 'stroke-width': 1.6, 'stroke-dasharray': '2 2' }),
        n('path', { d: 'M106,164 L106,198', stroke: 'rgba(31,43,71,0.55)', 'stroke-width': 1.6, 'stroke-dasharray': '2 2' }),
        n('path', { d: 'M48,196 Q54,210 56,220', fill: 'none', stroke: shade, 'stroke-width': 1.4 }),
        n('path', { d: 'M152,196 Q146,210 144,220', fill: 'none', stroke: shade, 'stroke-width': 1.4 })
      ]
    case 'kaftan':
      // V-neck, gold sfifa trim down the front and a wide embroidered belt
      return [
        n('path', { d: 'M16,220 Q22,164 100,150 Q178,164 184,220 Z', fill: color }),
        n('path', { d: 'M82,154 L100,182 L118,154', fill: 'none', stroke: '#d4a52a', 'stroke-width': 3 }),
        n('path', { d: 'M100,182 L100,206', stroke: '#d4a52a', 'stroke-width': 3 }),
        n('path', { d: 'M100,184 L100,204', stroke: 'rgba(255,255,255,0.7)', 'stroke-width': 1.2, 'stroke-dasharray': '1.5 2.5' }),
        n('path', { d: 'M36,206 Q100,216 164,206 L168,220 L32,220 Z', fill: '#d4a52a' }),
        n('path', { d: 'M40,212 Q100,221 160,212', fill: 'none', stroke: 'rgba(0,0,0,0.25)', 'stroke-width': 1.4, 'stroke-dasharray': '3 3' })
      ]
    case 'amazigh-dress': {
      // a band of Amazigh triangles and diamonds embroidered across the chest
      const band: ShapeNode[] = []
      for (let i = 0; i < 9; i++) {
        const x = 46 + i * 12
        band.push(n('path', { d: `M${x},190 L${x + 6},180 L${x + 12},190 Z`, fill: i % 2 ? '#ffcc00' : '#14140f' }))
        band.push(n('path', { d: `M${x + 6},193 l3,3 l-3,3 l-3,-3 Z`, fill: '#2ec866' }))
      }
      return [
        n('path', { d: 'M16,220 Q22,164 100,150 Q178,164 184,220 Z', fill: color }),
        n('path', { d: 'M84,154 Q100,168 116,154', fill: 'none', stroke: '#ffcc00', 'stroke-width': 2.4 }),
        n('path', { d: 'M38,178 L162,178 L164,202 L36,202 Z', fill: 'rgba(0,0,0,0.12)' }),
        ...band
      ]
    }
    case 'dress':
      return [
        n('path', { d: 'M16,220 Q22,164 100,150 Q178,164 184,220 Z', fill: color }),
        n('path', { d: 'M76,154 Q100,172 124,154 Q118,147 100,145 Q82,147 76,154 Z', fill: 'rgba(255,255,255,0.32)' }),
        n('path', { d: 'M58,190 Q100,199 142,190', fill: 'none', stroke: 'rgba(0,0,0,0.16)', 'stroke-width': 2 }),
        n('path', { d: 'M40,220 Q60,206 100,204 Q140,206 160,220 Z', fill: 'rgba(0,0,0,0.08)' })
      ]
    default:
      return [
        base,
        n('path', { d: 'M78,154 Q100,167 122,154', fill: 'none', stroke: shade, 'stroke-width': 2.2 }),
        n('path', { d: 'M78,154 Q100,163 122,154', fill: 'none', stroke: sheen, 'stroke-width': 1.4 }),
        ...shoulders
      ]
  }
}

/* ---------------------------------------------------------- assemble */
export function buildAvatarLayers(cfg: AvatarConfig): ShapeNode[] {
  const skin = cfg.skin
  const isGirl = cfg.gender === 'girl'
  const layers: ShapeNode[] = []
  const beard = facialHairBig(cfg.facialHair, cfg.hairColor, cfg.faceShape)
  // Ghutra is plain white cloth, shemagh red-and-white checks, keffiyeh black-and-white; hijab / niqab take
  // the chosen colour. The keffiyeh scarf (an outfit) uses the keffiyeh weave too.
  const pattern = cfg.hairStyle === 'shemagh' ? shemaghPattern() : cfg.hairStyle === 'keffiyeh' ? keffiyehPattern() : null
  const cloth = pattern ? `url(#${pattern.id})` : CLOTH
  const scarfPattern = cfg.outfit === 'keffiyeh-scarf' ? keffiyehPattern() : null
  const defs = [...beard.defs, ...(pattern ? [pattern.def] : []), ...(scarfPattern ? [scarfPattern.def] : [])]

  layers.push(n('rect', { x: 0, y: 0, width: 200, height: 220, fill: cfg.bg }))
  if (defs.length) layers.push(n('defs', {}, defs))
  layers.push(...hairBack(cfg.hairStyle, cfg.hairColor))
  layers.push(...coveringBack(cfg.hairStyle, cfg.hairColor, cloth))
  layers.push(...headAndNeck(cfg.gender, cfg.faceShape, skin))
  layers.push(n('ellipse', { cx: isGirl ? 55 : 53, cy: 96, rx: 6, ry: 9, fill: skin }))
  layers.push(n('ellipse', { cx: isGirl ? 145 : 147, cy: 96, rx: 6, ry: 9, fill: skin }))
  layers.push(n('ellipse', { cx: 68, cy: 112, rx: 10, ry: 6, fill: '#ff8fa3', opacity: isGirl ? 0.28 : 0.14 }))
  layers.push(n('ellipse', { cx: 132, cy: 112, rx: 10, ry: 6, fill: '#ff8fa3', opacity: isGirl ? 0.28 : 0.14 }))
  layers.push(...eyesAndBrows(cfg.eyes, cfg.gender, cfg.eyeColor))
  layers.push(n('path', { d: 'M97,98 Q94,110 100,114', fill: 'none', stroke: 'rgba(0,0,0,0.25)', 'stroke-width': 2.5, 'stroke-linecap': 'round' }))
  layers.push(...beard.shapes)
  if (isGirl) {
    layers.push(n('path', { d: 'M80,124 Q100,120 120,124 Q113,135 100,136 Q87,135 80,124 Z', fill: '#c26b74' }))
    layers.push(n('path', { d: 'M84,124 Q100,129 116,124', fill: 'none', stroke: '#a1505c', 'stroke-width': 1.4 }))
  } else {
    layers.push(n('path', { d: 'M84,124 Q100,132 116,124', fill: 'none', stroke: '#8a5a4a', 'stroke-width': 3, 'stroke-linecap': 'round' }))
  }
  layers.push(...facialHairMouth(cfg.facialHair, cfg.hairColor))
  layers.push(...hairFront(cfg.hairStyle, cfg.hairColor))
  layers.push(...coveringFront(cfg.hairStyle, cfg.hairColor, cloth))
  layers.push(...eyewear(cfg.eyewear))
  layers.push(...outfit(cfg.outfit, cfg.outfitColor, scarfPattern ? `url(#${scarfPattern.id})` : undefined))
  layers.push(...coveringOver(cfg.hairStyle, cfg.hairColor, cloth))

  return layers
}
