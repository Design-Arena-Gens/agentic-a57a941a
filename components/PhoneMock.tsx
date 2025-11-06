"use client";
import * as React from "react";

export function PhoneMock() {
  return (
    <div className="phone">
      <div className="phone-notch" />
      <div className="phone-screen">
        <div className="tabbar">
          <div className="tab active">Bulk Broadcast</div>
          <div className="tab">Individual Message</div>
          <div className="tab">Interactive Buttons</div>
        </div>
        <div className="grid">
          <div className="card">
            <div className="card-title">Chat Flow Builder</div>
            <div className="flow">
              <div className="node" style={{left:12, top:18}}>Message</div>
              <div className="node" style={{left:118, top:62}}>Image</div>
              <div className="node green" style={{left:220, top:24}}>Button</div>
              <div className="node green" style={{left:180, top:118}}>Reply</div>
              <svg width="100%" height="100%" viewBox="0 0 320 180" className="canvas-lines">
                <defs>
                  <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00e5ff" />
                    <stop offset="100%" stopColor="#15ff99" />
                  </linearGradient>
                </defs>
                <path d="M 60 36 C 88 36, 96 56, 118 70" stroke="url(#lg)" strokeWidth="1.6" fill="none"/>
                <path d="M 140 70 C 170 50, 200 40, 224 36" stroke="url(#lg)" strokeWidth="1.6" fill="none"/>
                <path d="M 120 80 C 140 110, 160 120, 180 128" stroke="#15ff99" strokeWidth="1.6" fill="none"/>
              </svg>
            </div>
          </div>
          <div className="card">
            <div className="card-title">Live Chat</div>
            <div className="live">
              <div className="agent"><span>Agent A</span><span>Active</span></div>
              <div className="agent"><span>Agent B</span><span>Chatting</span></div>
              <div className="agent"><span>Agent C</span><span>Typing...</span></div>
              <div className="agent"><span>Agent D</span><span>Idle</span></div>
            </div>
          </div>
          <div className="card">
            <div className="card-title">Multi-number WhatsApp API</div>
            <div className="devices">
              {Array.from({length:6}).map((_, i) => (
                <div key={i} className="device">Number {i+1}</div>
              ))}
            </div>
          </div>
          <div className="card" style={{position:"relative"}}>
            <div className="card-title">Broadcast Queue</div>
            <div style={{fontSize:12, opacity:0.85}}>Scheduled: 12, Sent: 1, Pending: 11</div>
            <div className="api">
              <h5>3rd?party Integration</h5>
              <pre>{`GET /api/analytics\n200 OK\nCTR: 8.4%\nDeliveries: 12k`}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
