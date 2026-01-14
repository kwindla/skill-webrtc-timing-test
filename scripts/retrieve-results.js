// Retrieve WebRTC timing results
// Run after connection is established (wait ~5 seconds after clicking Join)

const timings = window._rtcTimings || [];
const joinTime = window._joinClickTime;

const results = {
  joinClickTime: joinTime,
  rtcEvents: timings.map(t => ({
    event: t.event,
    timeFromJoin: joinTime ? (t.time - joinTime).toFixed(2) + 'ms' : t.elapsed?.toFixed(2) + 'ms',
    timestamp: t.timestamp
  }))
};

const pcCreated = timings.find(t => t.event === 'RTCPeerConnection created');
const connected = timings.find(t => t.event === 'connectionState: connected');
const iceConnected = timings.find(t => t.event === 'iceConnectionState: connected');

if (connected && joinTime) {
  results.totalConnectionTime = (connected.time - joinTime).toFixed(2) + 'ms';
}
if (iceConnected && joinTime) {
  results.iceConnectionTime = (iceConnected.time - joinTime).toFixed(2) + 'ms';
}
if (pcCreated && joinTime) {
  results.callSetupTime = (pcCreated.time - joinTime).toFixed(2) + 'ms';
}
if (pcCreated && connected) {
  results.pureWebRTCTime = (connected.time - pcCreated.time).toFixed(2) + 'ms';
}

results;
