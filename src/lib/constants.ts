export interface Country {
  name: string;
  code: string;
  flag: string;
}

export interface CountryGroup {
  label: string;
  countries: Country[];
}

export const COUNTRY_GROUPS: CountryGroup[] = [
  {
    label: "Allied Powers",
    countries: [
      { name: "United States", code: "us", flag: "🇺🇸" },
      { name: "United Kingdom", code: "gb", flag: "🇬🇧" },
      { name: "Soviet Union", code: "su", flag: "☭" },
      { name: "France", code: "fr", flag: "🇫🇷" },
      { name: "China", code: "cn", flag: "🇨🇳" },
      { name: "Canada", code: "ca", flag: "🇨🇦" },
      { name: "Australia", code: "au", flag: "🇦🇺" },
      { name: "New Zealand", code: "nz", flag: "🇳🇿" },
      { name: "Poland", code: "pl", flag: "🇵🇱" },
      { name: "Brazil", code: "br", flag: "🇧🇷" },
      { name: "India", code: "in", flag: "🇮🇳" },
      { name: "South Africa", code: "za", flag: "🇿🇦" },
      { name: "Greece", code: "gr", flag: "🇬🇷" },
      { name: "Yugoslavia", code: "yu", flag: "🇷🇸" },
      { name: "Norway", code: "no", flag: "🇳🇴" },
      { name: "Netherlands", code: "nl", flag: "🇳🇱" },
      { name: "Belgium", code: "be", flag: "🇧🇪" },
      { name: "Czechoslovakia", code: "cz", flag: "🇨🇿" },
    ],
  },
  {
    label: "Axis Powers",
    countries: [
      { name: "Germany", code: "de", flag: "🇩🇪" },
      { name: "Japan", code: "jp", flag: "🇯🇵" },
      { name: "Italy", code: "it", flag: "🇮🇹" },
      { name: "Romania", code: "ro", flag: "🇷🇴" },
      { name: "Hungary", code: "hu", flag: "🇭🇺" },
      { name: "Bulgaria", code: "bg", flag: "🇧🇬" },
      { name: "Finland", code: "fi", flag: "🇫🇮" },
      { name: "Thailand", code: "th", flag: "🇹🇭" },
    ],
  },
  {
    label: "Neutral Nations",
    countries: [
      { name: "Switzerland", code: "ch", flag: "🇨🇭" },
      { name: "Sweden", code: "se", flag: "🇸🇪" },
      { name: "Spain", code: "es", flag: "🇪🇸" },
      { name: "Portugal", code: "pt", flag: "🇵🇹" },
      { name: "Turkey", code: "tr", flag: "🇹🇷" },
      { name: "Ireland", code: "ie", flag: "🇮🇪" },
      { name: "Argentina", code: "ar", flag: "🇦🇷" },
    ],
  },
];

export const MUSIC_STYLES = [
  { id: "military-march", label: "Military March", description: "Rousing marching cadences and military band music" },
  { id: "patriotic-anthem", label: "Patriotic Anthem", description: "National pride and rallying songs" },
  { id: "swing-bigband", label: "Swing / Big Band", description: "Dance hall jazz and big band swing" },
  { id: "folk-traditional", label: "Folk / Traditional", description: "Traditional folk songs of the era" },
  { id: "propaganda", label: "Propaganda Song", description: "Wartime morale and propaganda pieces" },
  { id: "wartime-ballad", label: "Wartime Ballad", description: "Romantic and sentimental wartime love songs" },
  { id: "resistance", label: "Resistance Song", description: "Underground and partisan resistance music" },
  { id: "blues-jazz", label: "Blues / Jazz", description: "Soulful blues and jazz of the 1940s" },
  { id: "choral-hymn", label: "Choral / Hymn", description: "Choir-based hymns and choral arrangements" },
  { id: "orchestral", label: "Orchestral / Classical", description: "Full orchestra wartime compositions" },
  { id: "work-song", label: "Work / Labor Song", description: "Songs of factory workers and the home front" },
  { id: "cabaret", label: "Cabaret / Variety", description: "Stage and cabaret entertainment music" },
];

export const MOODS = [
  { id: "triumphant", label: "Triumphant", icon: "⚔️" },
  { id: "somber", label: "Somber", icon: "🕯️" },
  { id: "hopeful", label: "Hopeful", icon: "🌅" },
  { id: "defiant", label: "Defiant", icon: "✊" },
  { id: "nostalgic", label: "Nostalgic", icon: "📻" },
  { id: "heroic", label: "Heroic", icon: "🎖️" },
  { id: "mournful", label: "Mournful", icon: "🥀" },
  { id: "joyful", label: "Joyful", icon: "🎉" },
  { id: "tense", label: "Tense", icon: "⚡" },
  { id: "reflective", label: "Reflective", icon: "🪞" },
];

export interface GenerationRequest {
  country: string;
  style: string;
  mood: string;
  instrumental: boolean;
  customPrompt?: string;
}

export interface TrackResult {
  id: string;
  title: string;
  audioUrl: string;
  streamAudioUrl: string;
  imageUrl: string;
  duration: number;
  tags: string;
  lyrics: string;
}

export interface GenerationResult {
  taskId: string;
  prompt: string;
  styleTag: string;
  status: "pending" | "processing" | "complete" | "error";
  tracks: TrackResult[];
  errorMessage?: string;
}
