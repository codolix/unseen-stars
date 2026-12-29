(() => {
  "use strict";

  const COPY = {
    en: {
      greetings: {
        teacher: "Dear Teacher,",
        counselor: "Dear School Counselor,",
        family: "Dear Family,"
      },
      intros: {
        teacher: "Thank you for the time and care you give {name} every day. I am writing gently so we can work together as a team to support {name} better.",
        counselor: "I would deeply appreciate your guidance regarding {name}. Our goal is to understand how {name} learns best and keep school emotionally safe.",
        family: "I know we all want the very best for {name}. Lately I have been learning that struggling with studies is often not laziness, and I wanted to share what we have noticed."
      },
      patterns_lead: "Over the past few months, we have noticed a few consistent patterns (without wanting to put any label on {name}):",
      patterns: {
        reading: "Reading aloud or decoding printed words seems unusually tiring.",
        writing: "Copying notes from the board causes hand fatigue or frustration, even when oral ideas are strong.",
        math: "Tables, number order, or +, −, × signs still feel confusing despite sincere practice.",
        anxiety: "Tests and homework sometimes bring visible tears, stomachaches, or fear of scolding.",
        focus: "Multi-step instructions or noisy spaces quickly feel overwhelming."
      },
      strength_line: "At the same time, {name} really shines in {strengths}. We want to protect that confidence while helping with the harder areas.",
      asks_lead: "While we also check basics like eyesight, hearing, and calm home routines, would you be open to exploring these small steps together?",
      asks: {
        oral: "Checking understanding orally from time to time alongside written work.",
        no_public: "Avoiding unprepared reading-aloud in front of the whole class.",
        extra_time: "Giving a little extra breathing room during timed writing tasks.",
        meeting: "Meeting for a brief 10-minute conversation this week at your convenience."
      },
      closing: "Thank you for looking beyond marks and seeing the child first.\n\nWarm regards,\n[Your Name]"
    },
    hi: {
      greetings: {
        teacher: "आदरणीय शिक्षक/शिक्षिका जी,",
        counselor: "आदरणीय काउंसलर जी,",
        family: "प्रिय परिवार,"
      },
      intros: {
        teacher: "आप {name} पर हर दिन जो ध्यान और मेहनत देते हैं, उसके लिए धन्यवाद। मैं विनम्रता से यह लिख रहा/रही हूँ ताकि हम मिलकर {name} को बेहतर सहारा दे सकें।",
        counselor: "मैं {name} के बारे में आपका मार्गदर्शन चाहता/चाहती हूँ। हमारा उद्देश्य यह समझना है कि {name} किस तरीक़े से सबसे अच्छा सीख पाता/पाती है।",
        family: "हम सभी {name} का भला चाहते हैं। हाल ही में मैंने समझा कि पढ़ाई में अटकना अक्सर आलस नहीं होता, इसलिए जो हमने देखा वह साझा करना चाहता/चाहती हूँ।"
      },
      patterns_lead: "पिछले कुछ महीनों में हमने बिना किसी ठप्पे के ये कुछ बातें लगातार देखी हैं:",
      patterns: {
        reading: "ज़ोर से पढ़ना या छपे शब्द पहचानना बहुत थकाऊ लगता है।",
        writing: "बोर्ड से उतारने में हाथ दर्द या थकान होती है, जबकि बोलकर जवाब अच्छा होता है।",
        math: "मेहनत के बाद भी पहाड़े, क्रम या +, −, × के निशान उलझ जाते हैं।",
        anxiety: "परीक्षा या होमवर्क के समय डर, आँसू या पेट दर्द जैसा तनाव दिखता है।",
        focus: "एक साथ कई निर्देश या ज़्यादा शोर में ध्यान जल्दी भटक जाता है।"
      },
      strength_line: "साथ ही, {name} की ख़ूबियाँ भी बहुत अच्छी हैं — ख़ासकर {strengths}। हम पढ़ाई की मदद करते हुए यह आत्मविश्वास बचाए रखना चाहते हैं।",
      asks_lead: "हम आँख-कान की जाँच और घर पर शांत दिनचर्या भी देख रहे हैं। क्या हम साथ में ये छोटे कदम आज़मा सकते हैं?",
      asks: {
        oral: "लिखित काम के साथ कभी-कभी बोलकर भी समझ की जाँच करना।",
        no_public: "पूरी क्लास के सामने बिना तैयारी ज़ोर से न पढ़वाना।",
        extra_time: "समयबद्ध लिखित काम में थोड़ा अतिरिक्त समय देना।",
        meeting: "आपकी सुविधा अनुसार इस हफ़्ते 10 मिनट की शांत बातचीत करना।"
      },
      closing: "अंकों से आगे बढ़कर बच्चे को समझने के लिए धन्यवाद।\n\nसादर,\n[आपका नाम]"
    }
  };

  function generateLetter() {
    const lang = document.getElementById("letter-lang").value;
    const recipient = document.getElementById("letter-recipient").value;
    const nameRaw = document.getElementById("student-name").value.trim();
    const name = nameRaw || (lang === "hi" ? "हमारा बच्चा" : "our child");
    const strengths = document.getElementById("student-strengths").value.trim() || (lang === "hi" ? "रचनात्मक गतिविधियाँ" : "creative activities");
    const c = COPY[lang];

    const selectedPatterns = [...document.querySelectorAll('input[name="pattern"]:checked')].map((el) => el.value);
    const selectedAsks = [...document.querySelectorAll('input[name="ask"]:checked')].map((el) => el.value);

    const parts = [
      c.greetings[recipient],
      "",
      c.intros[recipient].replaceAll("{name}", name),
      ""
    ];

    if (selectedPatterns.length > 0) {
      parts.push(c.patterns_lead.replaceAll("{name}", name));
      selectedPatterns.forEach((p) => parts.push(`• ${c.patterns[p]}`));
      parts.push("");
    }

    parts.push(c.strength_line.replaceAll("{name}", name).replaceAll("{strengths}", strengths), "");

    if (selectedAsks.length > 0) {
      parts.push(c.asks_lead);
      selectedAsks.forEach((a) => parts.push(`• ${c.asks[a]}`));
      parts.push("");
    }

    parts.push(c.closing);

    const out = document.getElementById("letter-output");
    out.lang = lang;
    out.textContent = parts.join("\n");
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("letter-form").addEventListener("input", generateLetter);
    document.getElementById("letter-form").addEventListener("change", generateLetter);
    document.getElementById("btn-print-letter").addEventListener("click", () => window.print());
    document.getElementById("btn-copy-letter").addEventListener("click", async () => {
      const status = document.getElementById("letter-status");
      try {
        await navigator.clipboard.writeText(document.getElementById("letter-output").textContent);
        status.textContent = "Message copied — ready to paste in WhatsApp or email.";
      } catch {
        status.textContent = "Could not copy automatically — please select text or click Print.";
      }
    });
    generateLetter();
  });
})();
