'use client';

import { useState, useEffect } from 'react';

export function HeartsBackground() {
  const [hearts, setHearts] = useState<JSX.Element[]>([]);

  useEffect(() => {
    // Client-side only generation of hearts
    const generatedHearts = Array.from({ length: 25 }).map((_, i) => {
      const size = Math.random() * 25 + 10;
      const isRed = Math.random() > 0.3;
      const style = {
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 20}s`,
        animationDuration: `${Math.random() * 15 + 10}s`,
        width: `${size}px`,
        height: `${size}px`,
        '--glow-color': isRed ? 'rgba(255, 82, 82, 0.5)' : 'rgba(255, 192, 203, 0.5)',
        '--heart-color': isRed ? 'rgba(255, 82, 82, 0.6)' : 'rgba(218, 112, 123, 0.6)',
      } as React.CSSProperties;
      return <div key={i} className="heart" style={style}></div>;
    });
    setHearts(generatedHearts);
  }, []);

  return <div className="hearts-background">{hearts}</div>;
}

export function BackgroundScenery() {
    return (
        <>
            <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/80 to-fuchsia-950/60 mix-blend-multiply z-1"></div>
            <div 
                className="absolute inset-0 z-0 opacity-30" 
                style={{
                backgroundImage: 'radial-gradient(circle at 80% 20%, hsl(330, 80%, 30%), transparent 50%), radial-gradient(circle at 20% 80%, hsl(280, 70%, 40%), transparent 50%)'
                }}
            />
            <HeartsBackground />
        </>
    )
}
