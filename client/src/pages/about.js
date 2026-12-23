import Image from 'next/image';
import Head from 'next/head';
import Link from 'next/link';

export default function About() {
  return (
    <>
      <Head>
        <title>About CodeRelay</title>
        <meta name="description" content="How shared editing, code runs, and room calls work in CodeRelay." />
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
            <Link href="/feedback" className="landing-nav-link">Feedback</Link>
            {process.env.NEXT_PUBLIC_REPO_URL && <a href={process.env.NEXT_PUBLIC_REPO_URL} target="_blank" rel="noopener noreferrer" className="landing-nav-link">GitHub</a>}
          </div>
        </nav>

        <div className="content-container">
          <div className="content-box">
            <h1 className="content-title">About <span className="gradient-text">CodeRelay</span></h1>
            
            <section className="content-section">
              <h2>Bring a problem and a partner</h2>
              <p>Start a room for a debugging session, a practice interview, or a lesson. Share its link so the other person can follow your cursor and edit the same file.</p>
            </section>
            <section className="content-section">
              <h2>Inside a room</h2>
              <ul className="content-list">
                <li>Use the Monaco editor to write together. Yjs merges edits as they arrive.</li>
                <li>Run the current file and read the output in the terminal panel.</li>
                <li>Sign in to chat, join a call, or save a file to your account. Anyone in the room can download the current code.</li>
              </ul>
            </section>
            <section className="content-section">
              <h2>Project maintainer</h2>
              <p>Naman Shrestha maintains CodeRelay. <a href="https://github.com/Namanshrestha-bit">Find Naman on GitHub</a>.</p>
            </section>
          </div>
        </div>

        <footer className="landing-footer">
          <span>&copy; {new Date().getFullYear()} CodeRelay</span>
        </footer>
      </div>
    </>
  );
}
