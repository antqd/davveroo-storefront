import { lazy, Suspense, useEffect, useId, useRef, useState } from "react";
import { FaMicrophone, FaMicrophoneSlash, FaPaperPlane, FaRobot, FaVolumeHigh, FaVolumeXmark, FaXmark } from "react-icons/fa6";
import "./roo.css";

const RooAvatar = lazy(() => import("./RooAvatar.jsx"));
const invitations = ["Ciao!", "Cliccami", "Ti aiuto io"];

export default function RooAssistant({
  modelUrl,
  onReply,
  name = "Roo",
  greeting = "Ciao! Come posso aiutarti?",
  greetingId,
  scopeLabel,
  suggestions = [],
  language = "it-IT",
  voiceBaseUrl,
}) {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState(false);
  const [invitation, setInvitation] = useState("");
  const [avatarAnimation, setAvatarAnimation] = useState("Idle");
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [notice, setNotice] = useState("");
  const triggerRef = useRef(null);
  const inputRef = useRef(null);
  const logRef = useRef(null);
  const recognitionRef = useRef(null);
  const playerRef = useRef(null);
  const voiceEnabledRef = useRef(false);
  const replyRef = useRef(null);

  const Recognition = typeof window === "undefined"
    ? undefined
    : window.SpeechRecognition || window.webkitSpeechRecognition;
  useEffect(() => () => {
    recognitionRef.current?.abort();
    replyRef.current?.abort();
    playerRef.current?.pause();
    playerRef.current = null;
  }, []);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [open, messages, pending]);

  useEffect(() => {
    if (open || peek) return;
    let index = 0;
    let timer;

    function showInvitation() {
      if (document.visibilityState === "visible") {
        setInvitation(invitations[index++ % invitations.length]);
      }
      timer = window.setTimeout(() => {
        setInvitation("");
        timer = window.setTimeout(showInvitation, 24_000);
      }, 3_800);
    }

    timer = window.setTimeout(showInvitation, 7_000);
    return () => window.clearTimeout(timer);
  }, [open, peek]);

  function speak(voiceId) {
    if (!voiceBaseUrl || !voiceId || recognitionRef.current) return;
    stopSpeaking();
    const player = new Audio(`${voiceBaseUrl}${encodeURIComponent(voiceId)}.wav`);
    playerRef.current = player;
    player.onplaying = () => {
      if (playerRef.current === player) setSpeaking(true);
    };
    player.onended = () => {
      if (playerRef.current !== player) return;
      playerRef.current = null;
      setSpeaking(false);
    };
    player.play().catch(() => {
      if (playerRef.current !== player) return;
      playerRef.current = null;
      setSpeaking(false);
      setNotice("La voce non è disponibile. Puoi continuare a leggere la chat.");
    });
  }

  function stopSpeaking() {
    playerRef.current?.pause();
    playerRef.current = null;
    setSpeaking(false);
  }

  function openChat() {
    setInvitation("");
    setAvatarAnimation("Hello");
    setOpen(true);
    window.requestAnimationFrame(() => inputRef.current?.focus());
  }

  function closeChat() {
    setPeek(false);
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    recognition?.abort();
    setListening(false);
    stopSpeaking();
    voiceEnabledRef.current = false;
    setVoiceEnabled(false);
    setAvatarAnimation("Idle");
    setOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }

  function toggleVoice() {
    if (voiceEnabled) {
      stopSpeaking();
      voiceEnabledRef.current = false;
      setVoiceEnabled(false);
      return;
    }
    voiceEnabledRef.current = true;
    setVoiceEnabled(true);
    speak(messages.findLast((message) => message.role === "assistant")?.voiceId || greetingId);
  }

  function toggleListening() {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }
    if (!Recognition) {
      setNotice("La dettatura non è disponibile in questo browser. Puoi scrivere qui sotto.");
      return;
    }
    stopSpeaking();
    setNotice("");
    const recognition = new Recognition();
    recognitionRef.current = recognition;
    recognition.lang = language;
    recognition.onresult = (event) => {
      if (recognitionRef.current !== recognition) return;
      const transcript = event.results[event.resultIndex]?.[0]?.transcript?.trim();
      if (transcript) {
        setDraft((current) => [current.trim(), transcript].filter(Boolean).join(" ").slice(0, 500));
        inputRef.current?.focus();
      }
    };
    recognition.onerror = (event) => {
      if (recognitionRef.current !== recognition || event.error === "aborted") return;
      setNotice(event.error === "not-allowed"
        ? "Consenti l’accesso al microfono oppure scrivi il messaggio."
        : "Non ho capito. Riprova o scrivi il messaggio.");
    };
    recognition.onend = () => {
      if (recognitionRef.current !== recognition) return;
      recognitionRef.current = null;
      setListening(false);
    };
    try {
      recognition.start();
      setListening(true);
    } catch {
      recognitionRef.current = null;
      setNotice("Impossibile avviare il microfono. Puoi scrivere qui sotto.");
    }
  }

  async function sendMessage(value) {
    const content = value.trim();
    if (!content || replyRef.current) return;
    const request = new AbortController();
    replyRef.current = request;
    const userMessage = { role: "user", content };
    const history = [...messages, userMessage];
    setMessages(history);
    setAvatarAnimation("Idle");
    setDraft("");
    setNotice("");
    setPending(true);
    try {
      const answer = await onReply({ message: content, messages: history, signal: request.signal });
      if (request.signal.aborted) return;
      const text = typeof answer === "string" ? answer : answer?.text;
      if (typeof text !== "string" || !text.trim()) throw new Error("Risposta vuota");
      const link = typeof answer?.href === "string" && /^\/(?![\\/])[^\\]*$/.test(answer.href)
        ? { href: answer.href, label: answer.label || "Apri pagina" }
        : null;
      const voiceId = typeof answer?.voiceId === "string" ? answer.voiceId : undefined;
      setMessages([...history, { role: "assistant", content: text.trim(), link, voiceId }]);
      if (voiceEnabledRef.current) speak(voiceId);
    } catch {
      if (!request.signal.aborted) {
        setMessages(messages);
        setDraft((current) => current || content);
        setNotice("Non sono riuscito a rispondere. Puoi riprovare.");
      }
    } finally {
      if (!request.signal.aborted) {
        replyRef.current = null;
        setPending(false);
      }
    }
  }

  return (
    <aside className="roo-widget" data-open={open} data-revealed={open || peek} aria-label={name}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.stopPropagation();
          closeChat();
        }
      }}
    >
      <div className="roo-stage" aria-hidden="true">
        <div className="roo-visual">
          <FaRobot className="roo-avatar-fallback" />
          {modelUrl && (
            <Suspense fallback={null}>
              <RooAvatar key={modelUrl} modelUrl={modelUrl} revealed={open || peek}
                animation={speaking ? "Speaking" : listening ? "Listening" : avatarAnimation} />
            </Suspense>
          )}
        </div>
      </div>
      <button ref={triggerRef} type="button" className="roo-trigger" aria-expanded={open}
        aria-controls={open ? panelId : undefined} aria-label={open ? "Chiudi chat" : `Apri la chat con ${name}`}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            setInvitation("");
            setPeek(true);
          }
        }}
        onPointerLeave={() => setPeek(false)}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) {
            setInvitation("");
            setPeek(true);
          }
        }}
        onBlur={() => setPeek(false)}
        onClick={open ? closeChat : openChat} />
      {!open && !peek && invitation && (
        <span className="roo-invitation" aria-hidden="true">{invitation}</span>
      )}
      {open ? (
        <section className="roo-panel" id={panelId} aria-labelledby={`${panelId}-title`}>
          <header className="roo-header">
            <div className="roo-header-actions">
              {voiceBaseUrl && greetingId && (
                <button type="button" className="roo-icon-button" aria-label="Leggi le risposte"
                  aria-pressed={voiceEnabled} onClick={toggleVoice}>
                  {voiceEnabled ? <FaVolumeHigh /> : <FaVolumeXmark />}
                </button>
              )}
              <button type="button" className="roo-icon-button" aria-label="Chiudi chat" onClick={closeChat}>
                <FaXmark />
              </button>
            </div>
            <h2 id={`${panelId}-title`}>{name}</h2>
            {scopeLabel && <p>{scopeLabel}</p>}
          </header>

          <div className="roo-log" role="log" aria-label="Conversazione" ref={logRef}>
            <p className="roo-message">{greeting}</p>
            {messages.map((message, index) => (
              <div key={index} className="roo-message" data-role={message.role}>
                {message.content}
                {message.link && (
                  <a className="roo-message-link" href={message.link.href}>
                    {message.link.label}
                  </a>
                )}
              </div>
            ))}
            {pending && <p className="roo-message roo-message-pending">{name} sta rispondendo…</p>}
          </div>

          {!messages.length && suggestions.length > 0 && (
            <div className="roo-suggestions">
              {suggestions.map((question) => (
                <button type="button" key={question} onClick={() => sendMessage(question)}>{question}</button>
              ))}
            </div>
          )}

          {(notice || listening) && (
            <p className="roo-notice" role="status">{notice || "Ti ascolto…"}</p>
          )}

          <form className="roo-form" onSubmit={(event) => { event.preventDefault(); sendMessage(draft); }}>
            <input ref={inputRef} aria-label="Scrivi un messaggio" placeholder="Scrivi un messaggio"
              maxLength={500} value={draft} onChange={(event) => setDraft(event.target.value)} />
            <button type="button" className="roo-icon-button roo-microphone" onClick={toggleListening}
              aria-pressed={listening} aria-label="Detta un messaggio">
              {listening ? <FaMicrophoneSlash /> : <FaMicrophone />}
            </button>
            <button type="submit" className="roo-send" aria-label="Invia messaggio" disabled={pending || !draft.trim()}>
              <FaPaperPlane />
            </button>
          </form>
        </section>
      ) : null}
    </aside>
  );
}
