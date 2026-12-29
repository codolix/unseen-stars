(() => {
  "use strict";

  const SAMPLES = {
    en: "Every student learns on a different timeline.\n\nWhen words seem to crowd together or jump across a page, slowing down and adding breathing room makes reading feel calmer. Move the soft ruler line by line, try a warm paper tint, or tap Read Aloud to listen while following along.\n\nStruggling with a textbook never measures your imagination, kindness, or intelligence.",
    hi: "हर बच्चा अपनी अलग रफ़्तार से सीखता है।\n\nजब किताब के अक्षर आपस में भिड़ते हुए लगें या लाइनें खो जाएँ, तो थोड़ी जगह और हल्के रंग की पट्टी पढ़ने को आसान बना देती है। आप माउस या उँगली से रीडिंग रूलर सरका सकते हैं, या ‘Read aloud’ दबाकर साथ-साथ सुन सकते हैं।\n\nकिसी एक परीक्षा के अंक कभी आपकी कल्पना, दयालुता या समझदारी नहीं तय करते।"
  };

  let activeLang = "en";
  let rulerY = 90;

  const input = document.getElementById("reader-input");
  const output = document.getElementById("reader-output");
  const stage = document.getElementById("reader-stage");
  const ruler = document.getElementById("reading-ruler");
  const statusEl = document.getElementById("speech-status");

  function renderText() {
    const raw = input.value.trim() || SAMPLES[activeLang];
    const useBionic = document.getElementById("toggle-bionic").checked;
    output.lang = /[\u0900-\u097F]/.test(raw) ? "hi" : "en";
    output.replaceChildren();

    const paragraphs = raw.split(/\n{1,}/).filter((line) => line.trim().length > 0);
    for (const para of paragraphs) {
      const p = document.createElement("p");
      if (!useBionic) {
        p.textContent = para;
      } else {
        const tokens = para.split(/(\s+)/);
        for (const tok of tokens) {
          if (/^\s+$/.test(tok)) {
            p.append(document.createTextNode(tok));
          } else {
            const chars = Array.from(tok);
            const cut = chars.length <= 2 ? 1 : Math.ceil(chars.length * 0.45);
            const strong = document.createElement("strong");
            strong.textContent = chars.slice(0, cut).join("");
            p.append(strong, document.createTextNode(chars.slice(cut).join("")));
          }
        }
      }
      output.append(p);
    }
  }

  function applyTypography() {
    const fs = document.getElementById("font-size").value;
    const ls = document.getElementById("letter-spacing").value;
    const ws = document.getElementById("word-spacing").value;
    const lh = document.getElementById("line-height").value;

    output.style.fontSize = `${fs}px`;
    output.style.letterSpacing = `${ls}em`;
    output.style.wordSpacing = `${ws}em`;
    output.style.lineHeight = lh;

    document.getElementById("val-font-size").textContent = `${fs}px`;
    document.getElementById("val-letter-spacing").textContent = `${ls}em`;
    document.getElementById("val-word-spacing").textContent = `${ws}em`;
    document.getElementById("val-line-height").textContent = lh;

    ruler.style.height = `${Math.max(36, Math.round(Number(fs) * Number(lh) * 0.96))}px`;
  }

  function setRuler(y) {
    const maxY = Math.max(20, stage.clientHeight - ruler.offsetHeight - 16);
    rulerY = Math.max(12, Math.min(y, maxY));
    ruler.style.transform = `translateY(${rulerY}px)`;
  }

  function updateRulerVisibility() {
    ruler.hidden = !document.getElementById("toggle-ruler").checked;
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    statusEl.textContent = "";
  }

  function startSpeech() {
    if (!("speechSynthesis" in window)) {
      statusEl.textContent = "Read aloud is not supported by this browser.";
      return;
    }
    stopSpeech();
    const text = input.value.trim() || SAMPLES[activeLang];
    const utterance = new SpeechSynthesisUtterance(text);
    const isHindi = /[\u0900-\u097F]/.test(text);
    utterance.lang = isHindi ? "hi-IN" : "en-IN";
    utterance.rate = Number(document.getElementById("speech-rate").value);

    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find((v) => v.lang.toLowerCase().startsWith(isHindi ? "hi" : "en"));
    if (preferred) utterance.voice = preferred;

    utterance.onstart = () => {
      statusEl.textContent = isHindi ? "Reading aloud (Hindi)..." : "Reading aloud...";
    };
    utterance.onend = () => {
      statusEl.textContent = "Finished reading.";
    };
    utterance.onerror = () => {
      statusEl.textContent = "Could not start speech on this device.";
    };
    window.speechSynthesis.speak(utterance);
  }

  function loadSample(lang) {
    activeLang = lang;
    input.value = SAMPLES[lang];
    document.getElementById("sample-en").setAttribute("aria-pressed", String(lang === "en"));
    document.getElementById("sample-hi").setAttribute("aria-pressed", String(lang === "hi"));
    renderText();
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadSample("en");
    applyTypography();
    updateRulerVisibility();
    setRuler(42);

    input.addEventListener("input", renderText);
    ["font-size", "letter-spacing", "word-spacing", "line-height"].forEach((id) => {
      document.getElementById(id).addEventListener("input", applyTypography);
    });
    document.getElementById("toggle-bionic").addEventListener("change", renderText);
    document.getElementById("toggle-ruler").addEventListener("change", updateRulerVisibility);

    document.getElementById("speech-rate").addEventListener("input", (e) => {
      document.getElementById("val-speech-rate").textContent = `${e.target.value}×`;
    });
    document.getElementById("btn-speak").addEventListener("click", startSpeech);
    document.getElementById("btn-stop-speak").addEventListener("click", stopSpeech);

    document.getElementById("sample-en").addEventListener("click", () => { stopSpeech(); loadSample("en"); });
    document.getElementById("sample-hi").addEventListener("click", () => { stopSpeech(); loadSample("hi"); });

    document.querySelectorAll(".tint-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tint = btn.getAttribute("data-tint");
        stage.className = `studio-stage tint-${tint}`;
        document.querySelectorAll(".tint-btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      });
    });

    stage.addEventListener("pointermove", (e) => {
      if (ruler.hidden) return;
      const rect = stage.getBoundingClientRect();
      setRuler(e.clientY - rect.top - ruler.offsetHeight / 2);
    });
    stage.addEventListener("pointerdown", (e) => {
      if (ruler.hidden) return;
      const rect = stage.getBoundingClientRect();
      setRuler(e.clientY - rect.top - ruler.offsetHeight / 2);
    });
    output.addEventListener("keydown", (e) => {
      if (ruler.hidden) return;
      if (e.key === "ArrowDown") { e.preventDefault(); setRuler(rulerY + 34); }
      if (e.key === "ArrowUp") { e.preventDefault(); setRuler(rulerY - 34); }
    });
  });
})();
