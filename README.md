# MotionForge — Easy GitHub Upload

This version intentionally keeps the project files in the repository root so it is easy to upload from an Android phone.

Upload every file in this ZIP to the ROOT of your GitHub `motionforge` repository.

Required files:
- package.json
- server.js
- .env.example
- railway.toml
- README.md

Railway:
1. Deploy the GitHub repository.
2. Railway runs `npm start`.
3. Open the generated public domain.

This phone-upload version contains the MotionForge interface and script scene analysis. For full server-side MP4 generation with Remotion/FFmpeg, use the full project build after deployment infrastructure is confirmed.
