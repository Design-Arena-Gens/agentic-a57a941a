"use client";
import * as React from "react";

export default function CircuitBackground() {
  return (
    <svg className="glow" width="100%" height="100%" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#15ff99" stopOpacity="0.55" />
        </linearGradient>
        <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="18"/>
        </filter>
      </defs>
      <g opacity="0.45" stroke="url(#g1)" strokeWidth="1.2">
        {Array.from({length: 18}).map((_, i) => (
          <path key={i} d={`M ${40+i*60} 760 V ${200 + (i%5)*20} h 40 v -80 h 40 v -60`} fill="none" />
        ))}
      </g>
      <g opacity="0.2" filter="url(#blur)">
        <path d="M 0 520 C 200 420, 420 620, 640 520 C 820 440, 1000 580, 1200 500" stroke="url(#g1)" strokeWidth="8" fill="none" />
        <path d="M 0 220 C 160 140, 420 280, 680 200 C 900 140, 1060 200, 1200 180" stroke="#00e5ff" strokeOpacity="0.6" strokeWidth="6" fill="none" />
      </g>
    </svg>
  );
}
