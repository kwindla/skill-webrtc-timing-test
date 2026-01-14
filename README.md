# WebRTC Connection Timing Test

Measure how long WebRTC connections take to establish on [Daily](https://daily.co) video rooms.

## What it measures

| Metric | Description |
|--------|-------------|
| **totalConnectionTime** | Join click to `connectionState: connected` (user-perceived latency) |
| **callSetupTime** | Join click to RTCPeerConnection creation (Daily SDK initialization) |
| **pureWebRTCTime** | RTCPeerConnection creation to connected (actual WebRTC negotiation) |
| **iceConnectionTime** | Join click to `iceConnectionState: connected` |

## Example output

```
Total Connection Time:  527.60ms
Call Setup Time:        355.50ms
Pure WebRTC Time:       172.10ms
ICE Connection Time:    464.60ms
```

## How it works

The test uses three scripts that run in the browser:

1. **inject-interceptor.js** - Monkey-patches `RTCPeerConnection` to capture timing events
2. **click-join.js** - Clicks the Join button and records the exact timestamp
3. **retrieve-results.js** - Collects all timing data and calculates metrics

## Usage

### With Claude Code + Claude in Chrome

This was designed as a [Claude Code skill](https://docs.anthropic.com/en/docs/claude-code). To use it:

1. Install [Claude Code](https://docs.anthropic.com/en/docs/claude-code) CLI
2. Install [Claude in Chrome](https://chromewebstore.google.com/detail/claude-in-chrome/lmnkchkngpcgogglihihdmkppjggehbp) extension
3. Copy the skill to your Claude skills directory:
   ```bash
   cp -r . ~/.claude/skills/webrtc-timing-test
   ```
4. Ask Claude: "Test WebRTC timing on https://your-domain.daily.co/room-name"

### Manual browser usage

You can also run the scripts manually in Chrome DevTools:

1. Open a Daily room URL (e.g., `https://kwindla.daily.co/gradient-ascent`)
2. Wait for the pre-join screen to load
3. Open DevTools Console (Cmd+Option+J / Ctrl+Shift+J)
4. Paste and run `scripts/inject-interceptor.js`
5. Paste and run `scripts/click-join.js`
6. Wait ~5 seconds for connection to establish
7. Paste and run `scripts/retrieve-results.js`

## Expected results

| Metric | Typical Range |
|--------|---------------|
| callSetupTime | 350-500ms |
| pureWebRTCTime | 150-360ms |
| totalConnectionTime | 500-900ms |

Results vary based on:
- Network latency and conditions
- Geographic distance to Daily servers
- Browser and system performance

## Technical notes

- Daily creates 3 RTCPeerConnections (audio, video, data channels)
- The interceptor must be installed BEFORE clicking Join
- A second peer connection may be established a few seconds after initial connect (for additional media tracks)

## License

MIT
