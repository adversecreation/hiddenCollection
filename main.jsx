import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const links = [
  ['Google','Google Review',import.meta.env.VITE_REVIEW_URL || 'https://search.google.com/local/writereview?placeid=ChIJI6WTsohDfDkRuNsaK9ZShD8'],
  ['WhatsApp','WhatsApp',import.meta.env.VITE_WHATSAPP_URL || 'https://chat.whatsapp.com/EvD4SsZmLKXAmKS0xmRwti?s=qt&p=a&iam=2'],
  ['Instagram','Instagram',import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/the_hidden_collection017?fqnt=MTAycHU1OXllajlpdQ==']
];

const clothes = ['\u{1F455}', '\u{1F456}', '\u{1F9E5}', '\u{1F454}', '\u{1F9E2}', '\u{1F45F}'];

function BasketIntro({ finish }) {
  return <div className="intro" aria-label="Menswear falling into a shopping basket" onAnimationEnd={event => {
    if (event.animationName === 'finish') finish();
  }}>
    <div className="basket">
      <div className="inside"/>
      {Array.from({length:16}, (_, i) => (
        <div className="item" key={i} aria-hidden="true" style={{
          '--start': ((i * 47) % 105 - 52) + 'vw',
          '--end': ((i * 37) % 108 - 54) + 'px',
          '--spin': (i % 2 ? 1 : -1) * (65 + i * 5) + 'deg',
          animationDelay: i * .08 + 's'
        }}>{clothes[i % clothes.length]}</div>
      ))}
      <div className="front"><span/></div>
    </div>
  </div>;
}

function App() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [intro,setIntro] = useState(!reduced);
  return <>
    {intro && <BasketIntro finish={() => setIntro(false)}/>}
    <main hidden={intro}>
      <img className="model" src="/model.webp" alt="Model wearing a burgundy tee and black cargo trousers"/>
      <section>
        <div className="badge">
          <video src="/flames.mp4" aria-hidden="true" muted loop playsInline autoPlay={!reduced} preload="auto"/>
          <img src="/badge.webp" alt=""/>
        </div>
        <h1>The Hidden<br/><em>Collection</em></h1>
        <nav aria-label="The Hidden Collection">
          {links.map(([icon,label,url]) =>
            <a href={url} key={icon} target="_blank" rel="noreferrer">
              <ServiceIcon name={icon}/>{label}
            </a>)}
        </nav>
      </section>
      <a className="credit" href="https://adversecreation.in/" target="_blank" rel="noreferrer">
        <img src="/adverse-creation.svg" alt="Adverse Creation"/>
      </a>
    </main>
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
function ServiceIcon({ name }) {
  const shapes = {
    Google: <path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.8 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.5L15.4 17c-.9.6-2 .9-3.4.9a6 6 0 0 1-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22ZM6.4 13.8a6 6 0 0 1 0-3.6V7.6H3.1a10 10 0 0 0 0 8.8l3.3-2.6ZM12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.6l3.3 2.6A6 6 0 0 1 12 6.1Z"/>,
    Instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></g>,
    WhatsApp: <><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M3 21l1.3-4.7A9 9 0 1 1 8 20Z"/><path fill="currentColor" d="M8.2 6.7c-.6 0-1.4.9-1.4 2.1 0 2.7 4.1 7.5 7.8 8.1 1.3.2 2.8-.6 3-1.7l.1-.8-3-1.5-1.1 1.3c-1.5-.6-3.1-2-3.9-3.5l1-1.3-1.3-2.7z"/></>
  };
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">{shapes[name]}</svg>;
}




