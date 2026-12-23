import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { nanoid } from 'nanoid';
import { LANGUAGES, AVATARS } from '@/constants';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function Home() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🦊');
  const [roomName, setRoomName] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [joinCode, setJoinCode] = useState('');
  const [rooms, setRooms] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [tab, setTab] = useState('create');
  const [avatarPickerOpen, setAvatarPickerOpen] = useState(false);

  useEffect(() => {
    try {
      const savedName = sessionStorage.getItem('collab-user-name');
      const savedAvatar = sessionStorage.getItem('collab-user-avatar');
      if (savedName) setUserName(savedName);
      if (savedAvatar) setSelectedAvatar(savedAvatar);
    } catch (e) {}
  }, []);

  useEffect(() => {
    fetchRooms();
    const interval = setInterval(fetchRooms, 5000);
    return () => clearInterval(interval);
  }, []);

  async function fetchRooms() {
    try {
      const res = await fetch(`${API_URL}/api/rooms`);
      if (res.ok) {
        const data = await res.json();
        setRooms(data.filter(r => r.active && r.clients > 0));
      }
    } catch (err) {}
  }

  function saveIdentity() {
    try {
      const uName = userName.trim();
      if (uName) sessionStorage.setItem('collab-user-name', uName);
      sessionStorage.setItem('collab-user-avatar', selectedAvatar);
    } catch (e) {}
  }

  function handleCreateRoom(e) {
    e.preventDefault();
    setIsCreating(true);
    saveIdentity();
    const roomId = nanoid(10);
    const rName = roomName.trim() || `Room ${roomId.slice(0, 4)}`;
    const uName = userName.trim();
    const params = new URLSearchParams({ lang: language, name: rName, avatar: selectedAvatar });
    if (uName) params.set('uname', uName);
    router.push(`/room/${roomId}?${params.toString()}`);
  }

  function handleJoinRoom(e) {
    e.preventDefault();
    const code = joinCode.trim();
    if (!code) return;
    saveIdentity();
    const match = code.match(/\/room\/([a-zA-Z0-9_-]+)/);
    const roomId = match ? match[1] : code;
    const uName = userName.trim();
    const params = new URLSearchParams({ avatar: selectedAvatar });
    if (match) {
      const invite = new URLSearchParams(code.split('?')[1]?.split('#')[0]);
      const inviteLanguage = invite.get('lang');
      if (LANGUAGES.some(language => language.value === inviteLanguage)) {
        params.set('lang', inviteLanguage);
      }
      if (invite.get('name')) params.set('name', invite.get('name'));
    }
    if (uName) params.set('uname', uName);
    router.push(`/room/${roomId}?${params.toString()}`);
  }

  return (
    <>
      <Head>
        <title>CodeRelay | Pair programming rooms</title>
        <meta name="description" content="Open a coding room, share an editor, and work through a problem together with live cursors, code runs, and voice or video." />
        <meta property="og:title" content="CodeRelay | Pair programming rooms" />
        <meta property="og:description" content="Open a coding room, share an editor, and work through a problem together with live cursors, code runs, and voice or video." />
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="landing-page">
        <div className="landing-bg" />

        {/* Nav */}
        <nav className="landing-nav">
          <div className="landing-nav-logo">
            <Image src="/coderelay.svg" width={24} height={24} alt="" />
            <span>CodeRelay</span>
          </div>
          <div className="landing-nav-links">
            <Link href="/about" className="landing-nav-link">About</Link>
            <Link href="/feedback" className="landing-nav-link">Feedback</Link>
            {process.env.NEXT_PUBLIC_REPO_URL && <a href={process.env.NEXT_PUBLIC_REPO_URL} target="_blank" rel="noopener noreferrer" className="landing-nav-link">GitHub</a>}
          </div>
        </nav>

        {/* Main */}
        <div className="landing-main">
          {/* Left: Hero */}
          <div className="landing-hero">
            <h1>One editor.<br /><span className="gradient-text">Two perspectives.</span></h1>
            <p className="hero-subtitle">
              Give your session a name and invite a partner. Follow each other’s edits, try a fix, and compare the output without leaving the room.
            </p>
          </div>

          {/* Right: Action Panel */}
          <div className="landing-panel">
            {/* Avatar + Name */}
            <div className="panel-identity">
              <div className="avatar-big" onClick={() => setAvatarPickerOpen(p => !p)} style={{ cursor: 'pointer' }}>{selectedAvatar}</div>
              <button className="avatar-toggle-btn" onClick={() => setAvatarPickerOpen(p => !p)} title="Change avatar">
                ⋯
              </button>
              <input
                id="user-name-input"
                type="text"
                className="input-field panel-name-input"
                placeholder="Your display name..."
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                maxLength={30}
              />
            </div>

            {/* Avatar Grid — collapsible */}
            {avatarPickerOpen && (
              <div className="avatar-picker">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    className={`avatar-option ${selectedAvatar === av ? 'selected' : ''}`}
                    onClick={() => { setSelectedAvatar(av); setAvatarPickerOpen(false); }}
                  >
                    {av}
                  </button>
                ))}
              </div>
            )}

            {/* Tab Switcher */}
            <div className="panel-tabs">
              <button
                className={`panel-tab ${tab === 'create' ? 'active' : ''}`}
                onClick={() => setTab('create')}
              >
                Create Room
              </button>
              <button
                className={`panel-tab ${tab === 'join' ? 'active' : ''}`}
                onClick={() => setTab('join')}
              >
                Join Room
              </button>
            </div>

            {/* Create Tab */}
            {tab === 'create' && (
              <form className="panel-form" onSubmit={handleCreateRoom}>
                <div className="input-row">
                  <input
                    id="room-name-input"
                    type="text"
                    className="input-field"
                    placeholder="Room name (optional)"
                    value={roomName}
                    onChange={(e) => setRoomName(e.target.value)}
                    maxLength={50}
                  />
                  <select
                    id="language-select"
                    className="select-field"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    {LANGUAGES.map(lang => (
                      <option key={lang.value} value={lang.value}>
                        {lang.label}
                      </option>
                    ))}
                  </select>
                </div>
                <button id="create-room-btn" type="submit" className="btn-primary" disabled={isCreating}>
                  {isCreating ? 'Creating...' : 'Create Room'}
                </button>
              </form>
            )}

            {/* Join Tab */}
            {tab === 'join' && (
              <form className="panel-form" onSubmit={handleJoinRoom}>
                <input
                  id="join-room-input"
                  type="text"
                  className="input-field"
                  placeholder="Paste room URL or ID..."
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value)}
                />
                <button id="join-room-btn" type="submit" className="btn-primary">
                  Join Room
                </button>
              </form>
            )}

            {/* Active Rooms */}
            {rooms.length > 0 && (
              <div className="panel-rooms">
                <div className="panel-rooms-label">Active Rooms</div>
                {rooms.map((room) => (
                  <div key={room.id} className="room-item" onClick={() => { saveIdentity(); router.push(`/room/${room.id}?avatar=${selectedAvatar}${userName.trim() ? '&uname=' + userName.trim() : ''}`); }}>
                    <div className="room-item-info">
                      <span className="room-item-name">{room.name || room.id}</span>
                      <span className="room-item-lang">{room.language || 'js'}</span>
                    </div>
                    <div className="room-item-users">
                      <span className="room-item-dot" />
                      {room.clients}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="landing-footer">
          <span>&copy; {new Date().getFullYear()} CodeRelay</span>
          <Link href="/about">About the workspace</Link>
        </footer>
      </div>
    </>
  );
}
