// AboutForm — the original "Required Fields" form page (about.html),
// kept exactly as it was: white card, bold labels, red asterisks.

import { useState } from 'react';

export default function AboutForm() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [hobby, setHobby] = useState('');

  return (
    <div className="about-form-page">
      <div className="about-form-card">
        <form onSubmit={(e) => { e.preventDefault(); alert('Submitted!'); }}>
          <div className="about-form-group">
            <label className="about-form-required" htmlFor="username">Username</label>
            <input type="text" id="username" required value={username}
              onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div className="about-form-group">
            <label className="about-form-required" htmlFor="email">Email</label>
            <input type="email" id="email" required value={email}
              onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="about-form-group">
            <label htmlFor="hobby">Hobby</label>
            <input type="text" id="hobby" value={hobby}
              onChange={(e) => setHobby(e.target.value)} />
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}
