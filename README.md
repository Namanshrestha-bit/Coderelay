# CodeRelay

A browser workspace for pair programming. Open a room, send a link, and work on the same file with live cursors, code execution, and voice or video calls.

Maintained by **Naman Shrestha** · [@Namanshrestha-bit on GitHub](https://github.com/Namanshrestha-bit)

## Try a session

1. In the lobby, pick a display name, a room name, and a language.
2. Select **Create Room**, then **Share**. Your partner can open the link directly or paste it into **Join Room**. The invite carries the room name and language.
3. Type from either browser. Use **Run** or **Ctrl/Cmd + Enter** to send the current file to Judge0 and see the output in your terminal panel.
4. Download a copy of the file, or sign in to save it to your account. Signing in also unlocks text chat and calls.

Active rooms appear in the lobby and guests can edit. Use sample code that you are comfortable sharing with the other participants and, when using **Run**, with the execution service.

## Run locally

Use Node.js 22 and npm. From the repository root:

~~~sh
npm run install:all
npm run dev
~~~

Open [the lobby](http://localhost:3000). The backend defaults to port 4000. To check it independently, open the [health endpoint](http://localhost:4000/api/health).

For a quick local session, accounts and saved files can live in server memory. They disappear when the process restarts. To keep them:

1. Copy [server/.env.example](server/.env.example) to `server/.env`. Set `JWT_SECRET` to a private random value to keep sessions valid across restarts.
2. Run `docker compose up -d` from the repository root. The included Compose file starts PostgreSQL and Redis and initializes the schema on the first run with a new database volume.
3. Start or restart `npm run dev` after PostgreSQL is ready. Check the server log for **PostgreSQL connected**.

## Inside the project

- **Editor** · The Next.js client embeds Monaco. Browser edits update a Yjs document, and room WebSockets carry edits and cursor positions between participants.
- **Storage** · PostgreSQL holds room snapshots, accounts, and saved files. Redis caches room state. Active connections belong to a single backend process.
- **Communication** · A separate authenticated WebSocket carries text chat and WebRTC signaling. Voice and video use browser media permissions.
- **Execution** · The Express backend forwards runs to Judge0. The runner needs outbound connectivity and an available upstream service.

Frontend code lives in [client/src](client/src). The [backend entry point](server/index.js) wires together the HTTP API and WebSocket handlers. The [database schema](server/init.sql) is shared by local and hosted setups.

## Configure your deployment

**Backend.** Deploy the `server` directory as a Node service with WebSocket support. Install with `npm ci` and start with `npm start`. Apply [server/init.sql](server/init.sql) to your PostgreSQL database. Set `DATABASE_URL`, `JWT_SECRET`, and `CORS_ORIGIN` (the full frontend origin, without a trailing slash). Set `REDIS_URL` to enable the cache. The included [Render blueprint](render.yaml) declares the service and its environment variables.

**Frontend.** Set the hosting project root to `client`. Before running `npm run build`, set `NEXT_PUBLIC_API_URL` to your backend HTTPS origin and `NEXT_PUBLIC_WS_URL` to the matching WSS origin. The client adds the API and socket paths. [client/.env.example](client/.env.example) lists the local defaults.

**Repository and feedback.** Set `NEXT_PUBLIC_REPO_URL` to your GitHub repository to show its link in the app. To receive form submissions, set `NEXT_PUBLIC_FEEDBACK_URL` to your own public JSON POST endpoint. If you leave it empty, the feedback page directs visitors to the repository when configured. These public settings are embedded at build time.

## License

This edition is based on CodeSync and distributed under the [MIT License](LICENSE).

