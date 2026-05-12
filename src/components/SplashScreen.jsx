import React from 'react';

export default function SplashScreen() {
  return (
    <div id="splash">
      <div className="splash-ring">
        <div className="splash-logo-inner">♿</div>
      </div>
      <div className="splash-wordmark">Access<span>Campus</span></div>
      <div className="splash-tagline">Navigate Without Barriers</div>
      <div className="splash-univ">Parul University, Goa</div>
      <div className="splash-progress"><div className="splash-fill"></div></div>
    </div>
  );
}
