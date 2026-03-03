import { COUNTRY_GROUPS, MUSIC_STYLES, MOODS, type GenerationRequest } from "./constants";

// Language each country's lyrics should be sung in
const COUNTRY_LANGUAGE: Record<string, string> = {
  us: "English",
  gb: "English",
  su: "Russian",
  fr: "French",
  cn: "Mandarin Chinese",
  ca: "English",
  au: "English",
  nz: "English",
  pl: "Polish",
  br: "Portuguese",
  in: "Hindi",
  za: "Afrikaans",
  gr: "Greek",
  yu: "Serbian",
  no: "Norwegian",
  nl: "Dutch",
  be: "French",
  cz: "Czech",
  de: "German",
  jp: "Japanese",
  it: "Italian",
  ro: "Romanian",
  hu: "Hungarian",
  bg: "Bulgarian",
  fi: "Finnish",
  th: "Thai",
  ch: "German",
  se: "Swedish",
  es: "Spanish",
  pt: "Portuguese",
  tr: "Turkish",
  ie: "Irish Gaelic",
  ar: "Spanish",
};

// Rich historical and musical context per country
const COUNTRY_MUSIC_CONTEXT: Record<string, string> = {
  us: "1940s American big band and wartime pop, Glenn Miller and Andrews Sisters influence, brass-heavy arrangements",
  gb: "1940s British wartime music, Vera Lynn and Gracie Fields style, BBC radio era, pub sing-along",
  su: "Soviet Red Army Choir style, powerful bass chorus, Russian folk melodies, bayan accordion, Alexandrov Ensemble",
  fr: "1940s French chanson, Edith Piaf influence, accordion musette, Parisian café, French Resistance",
  cn: "1940s Chinese patriotic music, erhu and pipa, pentatonic scale, anti-Japanese war song tradition",
  ca: "1940s Canadian wartime folk and military band, British Commonwealth tradition",
  au: "Australian bush ballad, ANZAC spirit, Waltzing Matilda folk style",
  nz: "New Zealand wartime folk, Maori cultural elements, ANZAC tradition",
  pl: "Polish resistance music, Slavic folk, polonaise and mazurka rhythms, Warsaw uprising spirit",
  br: "1940s Brazilian military music with samba undertones, tropical brass band",
  in: "1940s Indian patriotic music, sitar and tabla, Hindustani classical",
  za: "South African wartime choral harmony, Zulu and Afrikaner singing traditions",
  gr: "Greek rebetiko and folk, bouzouki, Mediterranean melancholy, anti-occupation resistance",
  yu: "Yugoslav partisan folk songs, Balkan brass and accordion, Tito's partisan spirit",
  no: "Norwegian Hardingfele folk, Nordic resistance songs, fjord imagery",
  nl: "Dutch wartime cabaret and folk, barrel organ, resistance underground",
  be: "Belgian chanson and military brass, Flemish folk elements",
  cz: "Czech folk and brass band, polka rhythms, Bohemian melodies",
  de: "German Marschmusik, Prussian brass band, Lili Marleen style, Germanic folk, Oom-pah band",
  jp: "Japanese gunka military song, pentatonic melody, shakuhachi, Imperial martial spirit, enka vocal",
  it: "Italian bel canto, mandolin and accordion, Bella Ciao partisan tradition",
  ro: "Romanian doina melodies, cimbalom and violin, Carpathian mountain sound",
  hu: "Hungarian verbunkos and csárdás, cimbalom and violin, Magyar folk",
  bg: "Bulgarian women's choir, complex vocal harmonies, irregular Balkan meters",
  fi: "Finnish kantele folk, Nordic melancholy, Winter War spirit, Sibelius influence",
  th: "Thai classical and military, ranat and khim, Southeast Asian pentatonic",
  ch: "Swiss alpine folk, yodeling, alphorn",
  se: "Swedish nyckelharpa folk, Nordic melodies, military band",
  es: "Spanish pasodoble and flamenco-influenced military, guitar and castanets",
  pt: "Portuguese fado, guitarra portuguesa, saudade melancholy",
  tr: "Ottoman mehter military band, davul and zurna, Turkish makam scales",
  ie: "Irish folk and rebel song, tin whistle and uilleann pipes, Celtic melodies",
  ar: "Argentine tango, bandoneón, Buenos Aires nostalgic atmosphere",
};

// Thematic keywords per style
const STYLE_THEME: Record<string, string> = {
  "military-march": "soldiers marching, duty, comrades, regiment, military honor",
  "patriotic-anthem": "homeland, national pride, defending the nation, unity",
  "swing-bigband": "dance hall, soldiers on leave, sweethearts, jitterbug",
  "folk-traditional": "homeland countryside, rural life, tradition, ancestral land",
  "propaganda": "national glory, rallying workers and soldiers, inevitable victory",
  "wartime-ballad": "soldier writing home, lover waiting, separation, longing",
  "resistance": "underground fighters, sabotage, liberation, defiance, freedom",
  "blues-jazz": "hardship of war, missing home, lonely nights, loss",
  "choral-hymn": "prayer for peace, fallen comrades, divine protection, remembrance",
  "orchestral": "fate, struggle, triumph, grandeur",
  "work-song": "factory workers, building tanks and planes, home front effort",
  "cabaret": "wartime nightlife, dark humor, satirical, bittersweet",
};

export interface SunoPromptParams {
  title: string;
  style: string;
  lyricsPrompt: string;
}

export function buildSunoParams(request: GenerationRequest): SunoPromptParams {
  const country = findCountry(request.country);
  const style = MUSIC_STYLES.find((s) => s.id === request.style);
  const mood = MOODS.find((m) => m.id === request.mood);

  if (!country || !style || !mood) {
    throw new Error("Invalid selection");
  }

  const countryContext = COUNTRY_MUSIC_CONTEXT[country.code] || `${country.name} wartime style`;
  const language = COUNTRY_LANGUAGE[country.code] || "English";
  const theme = STYLE_THEME[request.style] || "";

  // Title
  const title = `${mood.label} ${style.label} of ${country.name} (WWII)`;

  // Style tag — all musical direction
  // Be extremely explicit about the era to prevent any modern leakage
  const styleParts = [
    // Core identity
    style.label,
    mood.label.toLowerCase(),
    countryContext,
    `sung in ${language}`,

    // Era enforcement
    "strictly 1940s World War II era music",
    "sounds exactly like a real recording from 1939-1945",

    // Recording quality — old radio / gramophone feel
    "old AM radio broadcast quality",
    "mono recording with vinyl crackle and tape hiss throughout",
    "scratchy gramophone surface noise",
    "lo-fi vintage tube microphone warmth",
    "sounds like a worn-out 78 RPM shellac record",
    "muffled low-fidelity audio with limited frequency range",

    // Allowed instruments ONLY
    "ONLY acoustic instruments from the 1940s era",
    "military snare drum and bass drum ONLY for percussion",
    "brass section: trumpet, trombone, tuba, French horn",
    "woodwinds: clarinet, flute, oboe",
    "strings: violin, cello, upright bass",
    "piano, accordion, harmonica",
    "NO drum kit, NO hi-hat, NO ride cymbal, NO crash cymbal, NO tom fills",

    // Vocal style
    "vocal style: crooner, choir, or folk singer from the 1940s",
    "natural vibrato, no modern vocal processing",
    "singing style like Vera Lynn, Marlene Dietrich, or Red Army Choir",

    // ABSOLUTE PROHIBITIONS
    "ABSOLUTELY NO rock in any form",
    "NO electric guitar, NO bass guitar, NO distortion, NO overdrive",
    "NO pop, NO hip-hop, NO rap, NO R&B, NO soul, NO funk",
    "NO EDM, NO techno, NO house, NO dubstep",
    "NO synthesizer, NO keyboard, NO electronic sound of any kind",
    "NO drum machine, NO modern drum kit, NO backbeat pattern",
    "NO auto-tune, NO pitch correction, NO vocal effects",
    "NO modern reverb, NO delay effect, NO compression",
    "NO modern production techniques whatsoever",
    "NO guitar solo, NO bass drop, NO beat drop",
  ];
  if (request.customPrompt?.trim()) {
    styleParts.push(request.customPrompt.trim());
  }
  const styleTag = styleParts.join(", ");

  // Lyrics prompt — description for lyrics generation API (hard limit: 200 chars)
  const customBit = request.customPrompt?.trim() ? `, ${request.customPrompt.trim()}` : "";
  let lyricsPrompt = `${mood.label} ${style.label.toLowerCase()} in ${language}, ${theme}, ${country.name} WWII 1940s${customBit}`;
  if (lyricsPrompt.length > 200) {
    lyricsPrompt = lyricsPrompt.slice(0, 197) + "...";
  }

  return { title, style: styleTag, lyricsPrompt };
}

function findCountry(name: string) {
  for (const group of COUNTRY_GROUPS) {
    const found = group.countries.find((c) => c.name === name);
    if (found) return found;
  }
  return null;
}
