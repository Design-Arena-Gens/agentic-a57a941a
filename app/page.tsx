"use client";
import * as React from "react";
import CircuitBackground from "../components/CircuitBackground";
import { PhoneMock } from "../components/PhoneMock";
import { toPng } from "html-to-image";

export default function Page() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = React.useState(false);

  async function handleDownload() {
    if (!ref.current) return;
    setDownloading(true);
    try {
      const node = ref.current;
      const dataUrl = await toPng(node, { pixelRatio: 2, cacheBust: true, style: { transform: "none" } });
      const link = document.createElement("a");
      link.download = "botbaz-promo.png";
      link.href = dataUrl;
      link.click();
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="container">
      <div className="artboard" ref={ref}>
        <CircuitBackground />
        <button className="download" onClick={handleDownload} disabled={downloading}>
          {downloading ? "Rendering..." : "Download PNG"}
        </button>
        <div className="title neon">Botbaz ? Automate, Engage, and Grow on WhatsApp</div>
        <div className="subtitle">WhatsApp automation | bulk messaging | chatbots | business growth</div>

        <div className="left">
          <PhoneMock />
          <div style={{flex:1, display:"flex", flexDirection:"column", gap:16}}>
            <div className="badge">Bulk Campaigns | Personalization | Scheduling</div>
            <div className="badge">Interactive Buttons | Media | Quick Replies</div>
            <div className="badge">Multi-Agent Live Chat | Routing</div>
            <div className="badge">Multi-number API | Analytics | Integrations</div>
          </div>
        </div>

        <div className="right">
          <div className="whatsapps">
            {[
              { label: "Message", letter: "M" },
              { label: "Image", letter: "I" },
              { label: "Button", letter: "B" },
              { label: "Reply", letter: "R" },
            ].map((item, idx) => (
              <div key={idx} className="wa-item">
                <div className="wa-icon">{item.letter}</div>
                <div className="wa-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <svg className="canvas-lines" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="w1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="100%" stopColor="#15ff99" />
            </linearGradient>
            <filter id="soft">
              <feGaussianBlur stdDeviation="2" />
            </filter>
          </defs>
          {/* Flow lines from phone area toward right icons */}
          {Array.from({length:4}).map((_, i) => (
            <path key={i} d={`M 520 ${220 + i*90} C 760 ${200 + i*90}, 860 ${220 + i*90}, 1020 ${200 + i*90}`} stroke="url(#w1)" strokeWidth="2.5" fill="none" filter="url(#soft)" opacity="0.9" />
          ))}
        </svg>
      </div>
    </div>
  );
}
