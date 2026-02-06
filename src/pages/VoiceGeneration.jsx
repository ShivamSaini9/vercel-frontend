import { Sparkles, Square } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../auth/AuthContext";

const VoiceGeneration = () => {
  const [text, setText] = useState("");
  const [voices, setVoices] = useState([]);
  const [voiceIndex, setVoiceIndex] = useState(0);
  const [style, setStyle] = useState("default");
  const [speaking, setSpeaking] = useState(false);
  const { user, setCredits } = useAuth();
  // 🎤 Load browser voices
  useEffect(() => {
    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length) setVoices(v);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // 🎚️ Style → rate & pitch
  const getVoiceSettings = () => {
    switch (style) {
      case "calm":
        return { rate: 0.85, pitch: 1 };
      case "energetic":
        return { rate: 1.1, pitch: 1.2 };
      case "story":
        return { rate: 0.95, pitch: 1 };
      default:
        return { rate: 1, pitch: 1 };
    }
  };

  const handleSpeak = () => {
    if (!text.trim()) {
      toast.error("Text is required");
      return;
    }

    if (!("speechSynthesis" in window)) {
      toast.error("Speech synthesis not supported");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const selectedVoice = voices[voiceIndex];

    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang;
    }

    const { rate, pitch } = getVoiceSettings();
    utterance.rate = rate;
    utterance.pitch = pitch;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    user.credits -= 1;
    setCredits(user.credits);
    console.log("req.user.credits after deduction:", user.credits);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mx-auto w-fit text-center">
        <h1 className="text-2xl font-bold text-white">AI Text to Voice</h1>
        <p className="text-slate-400 text-sm">
          Preview voices directly in your browser
        </p>
      </div>

      {/* Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <p className="text-slate-300">Text</p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
          className="w-full min-h-[200px] bg-slate-950 border border-slate-800 rounded-xl p-4 resize-none
          text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600"
        />

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Voice */}
          <select
            value={voiceIndex}
            onChange={(e) => setVoiceIndex(Number(e.target.value))}
            className="bg-slate-950 border border-slate-800 rounded-xl p-2 text-white"
          >
            {voices.map((v, i) => (
              <option key={i} value={i}>
                {v.name} ({v.lang})
              </option>
            ))}
          </select>

          {/* Style */}
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl p-2 text-white"
          >
            <option value="default">Default</option>
            <option value="calm">Calm 😌</option>
            <option value="energetic">Energetic ⚡</option>
            <option value="story">Story 📖</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleSpeak}
            disabled={speaking}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium
              ${
                speaking
                  ? "bg-indigo-400 opacity-70"
                  : "bg-gradient-to-r from-violet-600 to-cyan-700 hover:opacity-90"
              } text-white`}
          >
            <Sparkles size={18} />
            {speaking ? "Speaking..." : "🔊 Speak"}
          </button>

          <button
            onClick={handleStop}
            disabled={!speaking}
            className="px-4 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white"
          >
            <Square size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VoiceGeneration;
