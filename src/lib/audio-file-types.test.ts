import { describe, expect, it } from "vitest";
import { AUDIO_ACCEPT, audioContentType, isAudioFile } from "./audio-file-types";

describe("formatos de áudio aceitos", () => {
  it("aceita .opus mesmo sem tipo informado (Windows)", () => {
    expect(isAudioFile({ name: "Tim Maia - Acenda O Farol.opus", type: "" })).toBe(true);
    expect(isAudioFile({ name: "faixa.OPUS", type: "" })).toBe(true);
    expect(audioContentType({ name: "faixa.opus", type: "" })).toBe("audio/ogg");
  });

  it("grava .opus como audio/ogg mesmo quando o navegador informa audio/opus", () => {
    expect(audioContentType({ name: "faixa.opus", type: "audio/opus" })).toBe("audio/ogg");
  });

  it("mantém os formatos que já funcionavam", () => {
    expect(isAudioFile({ name: "a.mp3", type: "audio/mpeg" })).toBe(true);
    expect(audioContentType({ name: "a.mp3", type: "audio/mpeg" })).toBe("audio/mpeg");
    expect(audioContentType({ name: "a.mp3", type: "" })).toBe("audio/mpeg");
    expect(audioContentType({ name: "a.m4a", type: "" })).toBe("audio/mp4");
    expect(audioContentType({ name: "a.webm", type: "" })).toBe("audio/webm");
    expect(audioContentType({ name: "a.wav", type: "audio/x-wav" })).toBe("audio/x-wav");
  });

  it("recusa o que não é áudio", () => {
    expect(isAudioFile({ name: "foto.jpg", type: "image/jpeg" })).toBe(false);
    expect(isAudioFile({ name: "lista.txt", type: "" })).toBe(false);
    expect(isAudioFile({ name: "sem-extensao", type: "" })).toBe(false);
  });

  it("o seletor de arquivos mostra .opus", () => {
    expect(AUDIO_ACCEPT).toContain("audio/*");
    expect(AUDIO_ACCEPT).toContain(".opus");
  });
});
