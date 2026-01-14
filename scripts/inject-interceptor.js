// Inject RTCPeerConnection interceptor to track WebRTC timing
// Must be run BEFORE clicking Join

window._rtcTimings = [];
window._originalRTCPeerConnection = window.RTCPeerConnection;

window.RTCPeerConnection = function(...args) {
  const pc = new window._originalRTCPeerConnection(...args);
  const createTime = performance.now();

  window._rtcTimings.push({
    event: 'RTCPeerConnection created',
    time: createTime,
    timestamp: new Date().toISOString()
  });

  pc.addEventListener('connectionstatechange', () => {
    window._rtcTimings.push({
      event: `connectionState: ${pc.connectionState}`,
      time: performance.now(),
      elapsed: performance.now() - createTime,
      timestamp: new Date().toISOString()
    });
  });

  pc.addEventListener('iceconnectionstatechange', () => {
    window._rtcTimings.push({
      event: `iceConnectionState: ${pc.iceConnectionState}`,
      time: performance.now(),
      elapsed: performance.now() - createTime,
      timestamp: new Date().toISOString()
    });
  });

  return pc;
};

window._joinClickTime = null;
'Interceptor installed';
