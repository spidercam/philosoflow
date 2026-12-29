import { useEffect, useRef, useState } from "react";
import type { Person } from "./data";

// Kana avoids ambiguous readings of Japanese names in general-purpose speech engines.
const japanese: Record<number, string> = {
  76: "どうげん",
  77: "はくいん えかく",
  78: "にしだ きたろう",
  79: "わつじ てつろう",
  234: "くうかい",
  235: "しんらん",
  236: "たなべ はじめ",
  237: "にしたに けいじ",
  239: "さいちょう",
  240: "ほうねん",
  241: "にちれん",
  242: "ぜあみ もときよ",
  243: "いとう じんさい",
  244: "おぎゅう そらい",
  245: "もとおり のりなが",
  246: "ふくざわ ゆきち",
  247: "くき しゅうぞう",
  248: "みき きよし",
};

function pronunciation(p: Person) {
  if (p.tradition === "Japanese" && japanese[p.id]) return ["ja-JP", japanese[p.id]];
  if (p.tradition === "Korean") {
    const name = p.aliases.match(/[가-힣]+/u)?.[0];
    if (name) return ["ko-KR", name];
  }
  if (p.tradition === "Chinese") {
    const name = p.aliases.match(/\p{Script=Han}+/u)?.[0];
    if (name) return ["zh-CN", name];
  }
  return ["en-US", p.name];
}

function rank(v: SpeechSynthesisVoice, lang: string) {
  if (/natural|neural|premium|enhanced/i.test(v.name)) return 5;
  if (/^Google /.test(v.name)) return 4;
  if (/^(Daniel|Tingting|Kyoko|Yuna)\b/.test(v.name)) return 3;
  if (v.default || /^Samantha\b/.test(v.name)) return 2;
  return Number(v.lang === lang);
}

export function Pronunciation({ person }: { person: Person }) {
  const synth = window.speechSynthesis;
  const [lang, text] = pronunciation(person);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [failed, setFailed] = useState(false);
  const current = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(() => {
    function refresh() {
      setVoices(synth.getVoices());
    }
    synth.addEventListener("voiceschanged", refresh);
    refresh();
    return () => {
      synth.removeEventListener("voiceschanged", refresh);
      if (current.current) {
        current.current = null;
        synth.cancel();
      }
    };
  }, [synth]);

  const matching = voices.filter(
    (v) => v.lang.slice(0, 2).toLowerCase() === lang.slice(0, 2) && (lang !== "zh-CN" || !/HK|yue/i.test(v.lang)),
  );
  const fallback = voices.length > 0 && !matching.length;
  const locale = fallback ? "en-US" : lang;
  const options = (fallback ? voices.filter((v) => /^en/i.test(v.lang)) : matching).sort(
    (a, b) => rank(b, locale) - rank(a, locale),
  );
  const key = `philosoflow.voice.${locale}`;
  const [choices, setChoices] = useState<Record<string, string>>({});
  let selected = choices[key];
  try {
    selected ??= localStorage.getItem(key) ?? "";
  } catch {
    // Keep the selection in memory when storage is unavailable.
  }
  const voice = options.find((v) => v.voiceURI === selected) ?? options[0];

  function stop() {
    if (!current.current) return;
    current.current = null;
    synth.cancel();
    setSpeaking(false);
  }
  function play() {
    if (current.current) return stop();
    const u = new SpeechSynthesisUtterance(fallback ? person.name : text);
    u.lang = voice?.lang ?? locale;
    if (voice) u.voice = voice;
    current.current = u;
    setFailed(false);
    setSpeaking(true);
    u.onend = u.onerror = (event: Event) => {
      if (current.current !== u) return;
      current.current = null;
      setSpeaking(false);
      setFailed(event.type === "error");
    };
    synth.speak(u);
  }
  return (
    <>
      <div className="pronunciation">
        <button onClick={play}>{speaking ? "Stop" : "Hear name"}</button>
        {options.length > 1 && (
          <select
            aria-label="Pronunciation voice"
            value={voice.voiceURI}
            onChange={(e) => {
              stop();
              setFailed(false);
              const id = e.target.value;
              setChoices({ ...choices, [key]: id });
              try {
                localStorage.setItem(key, id);
              } catch {
                // Storage may be disabled.
              }
            }}
          >
            {options.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>
                {v.name} · {v.lang}
              </option>
            ))}
          </select>
        )}
      </div>
      {failed && (
        <p role="status">
          Couldn’t play this name. {options.length > 1 ? "Try another voice." : "Check your device’s speech settings."}
        </p>
      )}
    </>
  );
}
