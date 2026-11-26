// Crawlers and tools that render pages with JavaScript, e.g. Googlebot as a
// Nexus 5X. They start without storage, so every visit looks like a new
// device. `bot` must end a word: phone names like CUBOT stay devices.
// Google's other tools reuse the Nexus 5X of Googlebot without naming
// themselves, and Dataprovider names itself without "bot".
const botPattern =
  /(bot|crawler|spider)\b|google-read-aloud|lighthouse|headlesschrome|slurp|dataprovider|nexus 5x build\/mmb29p/i;

export function isBot(userAgent: string) {
  return botPattern.test(userAgent);
}
