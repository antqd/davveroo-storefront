import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import RooAssistant from "./RooAssistant.jsx";

function App() {
  const [route, setRoute] = useState(location.hash.split("?")[0] || "#/");
  const [business, setBusiness] = useState(null);
  useEffect(() => {
    function changeRoute() { setBusiness(null); setRoute(location.hash.split("?")[0] || "#/"); }
    function changeSeller(event) { setBusiness(event.detail); }
    window.addEventListener("hashchange", changeRoute);
    window.addEventListener("roo-seller", changeSeller);
    return () => { window.removeEventListener("hashchange", changeRoute); window.removeEventListener("roo-seller", changeSeller); };
  }, []);
  const seller = route === "#/vendi" ? business : null;
  const page = route === "#/vendi" ? "Area venditori" : route === "#/account" ? "Area clienti" : route === "#/shop" ? "Annunci" : route === "#/favorites" ? "Preferiti" : route.startsWith("#/product") ? "Annuncio" : "Davveroo Annunci";
  function reply({ message }) {
    const text = message.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
    if (/dove sono|che pagina|quale pagina/.test(text)) return { text: `Ti trovi in ${page}.` };
    if (/chi sono|con chi parl|mia attivita/.test(text)) return { text: seller ? `Stai usando l’area venditori per ${seller.name}.` : "In questa pagina ti assisto come visitatore." };
    if (/contatt.*venditor/.test(text)) return { text: "Apri l’annuncio e usa il pulsante di contatto per scrivere direttamente al venditore." };
    if (/pubblic|annunci|vend|prodott/.test(text)) return { text: seller ? "Nella tua area puoi creare, modificare e ritirare annunci, inserire prezzo, descrizione e foto." : "Apri «Pubblica annuncio» e accedi con le credenziali della tua attività DavverooPay. Potrai inserire i dati dell’annuncio." };
    if (/pagament|compra|acquist|consegn|prezzo/.test(text)) return { text: "Apri l’annuncio e contatta il venditore. Prezzo, consegna e pagamento si concordano direttamente con lui." };
    if (/preferit|salvat/.test(text)) return { text: "Usa il cuore sugli annunci per aggiungerli ai preferiti e apri la sezione Preferiti per rivederli." };
    if (/contatt|assisten|problem/.test(text)) return { text: "Per un prodotto contatta il venditore dalla scheda. Per assistenza scrivi a info@davveroo.it." };
    return { text: "Posso aiutarti a cercare annunci, contattare i venditori e pubblicare prodotti." };
  }
  return <RooAssistant key={`${route}:${seller?.id || ""}`} modelUrl="/roo.glb" greeting={seller ? `Ciao! Come posso aiutare ${seller.name}?` : "Ciao! Ti aiuto con gli annunci?"} scopeLabel={page} suggestions={["Come pubblico un annuncio?", "Come contatto un venditore?", "Come funzionano i preferiti?"]} onReply={reply} />;
}

const root = document.createElement("div");
document.body.appendChild(root);
createRoot(root).render(<App />);
