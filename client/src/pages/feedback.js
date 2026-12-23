import Image from 'next/image';
import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

const feedbackUrl = process.env.NEXT_PUBLIC_FEEDBACK_URL;

export default function Feedback() {
  const [feedback, setFeedback] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedbackUrl || !feedback.trim()) return;
    
    try {
      const response = await fetch(feedbackUrl, {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            _subject: "New CodeRelay Feedback!",
            email: email || "Not provided",
            feedback: feedback
        })
      });

      if (!response.ok) throw new Error(`Feedback service returned ${response.status}`);
      setSubmitted(true);
      setFeedback('');
      setEmail('');
    } catch (error) {
      console.error("Failed to send feedback", error);
      alert("Failed to send feedback. Please try again.");
    }
  };

  return (
    <>
      <Head>
        <title>Feedback — CodeRelay</title>
        <meta name="description" content="Share your feedback to help us improve CodeRelay." />
      </Head>

      <div className="landing-page">
        <div className="landing-bg" />

        <nav className="landing-nav">
          <Link href="/" className="landing-nav-logo" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Image src="/coderelay.svg" width={24} height={24} alt="" />
            <span>CodeRelay</span>
          </Link>
          <div className="landing-nav-links">
            <Link href="/about" className="landing-nav-link">About</Link>
            <Link href="/feedback" className="landing-nav-link active">Feedback</Link>
            {process.env.NEXT_PUBLIC_REPO_URL && <a href={process.env.NEXT_PUBLIC_REPO_URL} target="_blank" rel="noopener noreferrer" className="landing-nav-link">GitHub</a>}
          </div>
        </nav>

        <div className="content-container">
          <div className="content-box">
            <h1 className="content-title">Share Your <span className="gradient-text">Feedback</span></h1>
            
            <p className="content-subtitle">
              Tell us what happened in your room and what you expected to see. Include your browser if you are reporting a bug.
            </p>

            {!feedbackUrl ? (
              <p className="content-section">{process.env.NEXT_PUBLIC_REPO_URL ? <a href={process.env.NEXT_PUBLIC_REPO_URL}>Visit the project repository to leave feedback.</a> : "Feedback submissions are disabled on this instance."}</p>
            ) : submitted ? (
              <div className="feedback-success">
                <div className="success-icon">✓</div>
                <h3>Thank you!</h3>
                <p>Your feedback has been received. We appreciate your input!</p>
                <button className="btn-primary mt-4" onClick={() => setSubmitted(false)}>
                  Send more feedback
                </button>
              </div>
            ) : (
              <form className="feedback-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="email">Email address (optional)</label>
                  <input
                    id="email"
                    type="email"
                    className="input-field"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <span className="form-hint">So we can follow up with you if needed.</span>
                </div>

                <div className="form-group">
                  <label htmlFor="feedback">Your feedback</label>
                  <textarea
                    id="feedback"
                    className="input-field textarea-field"
                    placeholder="Tell us what you think..."
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows={6}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary" disabled={!feedback.trim()}>
                  Submit Feedback
                </button>
              </form>
            )}
          </div>
        </div>

        <footer className="landing-footer">
          <span>&copy; {new Date().getFullYear()} CodeRelay</span>
        </footer>
      </div>
    </>
  );
}
