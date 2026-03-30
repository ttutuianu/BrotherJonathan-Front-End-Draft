import React, { useState } from 'react';

const SignupFormBJP = () => {
  // 1. Create a single "State" object to hold all form data
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    email2: '',
    isOver18: false,
    privacy: false
  });

  // 2. Handle input changes dynamically
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  // 3. The Validation Logic (Replacing your script)
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from refreshing

    const { email, email2, isOver18, privacy } = formData;

    if (email !== email2) {
      alert("Please verify email addresses match.");
      return;
    }
    if (!isOver18) {
      alert("We do not collect information of anyone under 18.");
      return;
    }
    if (!privacy) {
      alert("Please agree to our Privacy Policy.");
      return;
    }

    // If all pass, you can send to your API!
    console.log("Form submitted successfully:", formData);
    // fetch('/api/submit', { method: 'POST', body: JSON.stringify(formData) });
  };

  return (
    <main style={{paddingTop: '120px'}}>
    <div className="signupForm">
      <h1>Sign Up to Support!</h1>
      <p>
        When ready, I will email you a crowdfunding link - your and your friends'
        support will let me manufacture! I plan to ship to nearly everywhere
        around the globe!
      </p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="fullname">Name</label>
        <input
          id="fullname"
          name="fullname"
          type="text"
          pattern="[A-Za-z ]+"
          required
          value={formData.fullname}
          onChange={handleChange}
        />

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
        />

        <label htmlFor="email2">Verify Email Address</label>
        <input
          id="email2"
          name="email2"
          type="email"
          required
          value={formData.email2}
          onChange={handleChange}
        />

        <div className="divcheck">
          <input
            className="check"
            id="18check"
            name="isOver18"
            type="checkbox"
            checked={formData.isOver18}
            onChange={handleChange}
          />
          <label htmlFor="18check">Are you over 18?</label>
        </div>

        <div className="divcheck">
          <input
            className="check"
            id="privacy"
            name="privacy"
            type="checkbox"
            checked={formData.privacy}
            onChange={handleChange}
          />
          <label htmlFor="privacy">I agree to the Privacy Policy.</label>
        </div>

        {/* Cloudflare Turnstile Placeholder */}
        <div className="cf-turnstile" data-sitekey="0x4AAAAAABDHv6l2muzCHUh2"></div>

        <button type="submit" style={{ fontSize: '35px' }}>
          Submit
        </button>
      </form>
    </div>

    </main>
  );
};

export default SignupFormBJP;