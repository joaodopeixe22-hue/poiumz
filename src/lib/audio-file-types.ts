/**
 * Formatos de áudio aceitos no envio (músicas e institucional).
 *
 * O Windows muitas vezes não informa o tipo de arquivos .opus, então a decisão
 * também olha a extensão. O tipo gravado no armazenamento vem da extensão
 * quando o navegador não informa, para o player receber o formato certo.
 */

const TYPES_BY_EXTENSION: Record<string, string> = {
  mp3: "audio/mpeg",
  wav: "audio/wav",
  m4a: "audio/mp4",
  aac: "audio/aac",
  flac: "audio/flac",
  ogg: "audio/ogg",
  oga: "audio/ogg",
  opus: "audio/ogg",
  webm: "audio/webm",
};

/** Valor para o atributo `accept` do campo de arquivo. */
export const AUDIO_ACCEPT = [
  "audio/*",
  ...Object.keys(TYPES_BY_EXTENSION).map((ext) => `.${ext}`),
].join(",");

function extensionOf(name: string): string {
  const match = /\.([a-z0-9]+)$/i.exec(name.trim());
  return match ? match[1].toLowerCase() : "";
}

export function isAudioFile(file: { name: string; type?: string | null }): boolean {
  if (file.type && file.type.startsWith("audio/")) return true;
  return extensionOf(file.name) in TYPES_BY_EXTENSION;
}

/** Tipo a gravar no armazenamento. */
export function audioContentType(file: { name: string; type?: string | null }): string {
  const fromExtension = TYPES_BY_EXTENSION[extensionOf(file.name)];
  // .opus: navegadores às vezes informam "audio/opus", que o Safari não toca
  // como arquivo; "audio/ogg" é o tipo do contêiner e funciona em todos.
  if (extensionOf(file.name) === "opus") return "audio/ogg";
  if (file.type && file.type.startsWith("audio/")) return file.type;
  return fromExtension ?? "audio/mpeg";
}
