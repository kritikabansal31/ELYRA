// Splash — Phase 4 converts the original splash screen. In the
// React app it will show for 3 seconds, then go to the homepage
// (the original redirected to "abc.html", which never existed).

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => navigate('/'), 3000);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div style={{
      height: '100vh', display: 'grid', placeContent: 'center',
      background: 'var(--black)', color: 'var(--white)', gap: 12,
    }}>
      <span className="loader__logo" style={{ fontFamily: 'var(--serif)', fontSize: '3rem', letterSpacing: '.15em' }}>ELYRA</span>
      <span style={{ fontSize: '.8rem', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--grey)', textAlign: 'center' }}>
        The Drape — New Season
      </span>
    </div>
  );
}
