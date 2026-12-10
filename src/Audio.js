mergeInto(LibraryManager.library, {
  $MossAudio: {
    ctx: null,
    buffers: {}
  },

  // Call this on the first mouse click or key press
  moss_audio_init: function() {
    if (!MossAudio.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      MossAudio.ctx = new AudioCtx();
    }
    if (MossAudio.ctx.state === 'suspended') {
      MossAudio.ctx.resume();
    }
  },

  // Load an audio file from a URL into an integer ID slot
  moss_audio_load: function(id, urlPtr) {
    const url = UTF8ToString(urlPtr);
    fetch(url)
      .then(res => res.arrayBuffer())
      .then(data => MossAudio.ctx.decodeAudioData(data))
      .then(buffer => {
        MossAudio.buffers[id] = buffer;
      });
  },

  // Play a loaded sound by ID
  moss_audio_play: function(id, volume, loop) {
    if (!MossAudio.ctx || !MossAudio.buffers[id]) return;
    const source = MossAudio.ctx.createBufferSource();
    const gain = MossAudio.ctx.createGain();
    
    source.buffer = MossAudio.buffers[id];
    source.loop = Boolean(loop);
    gain.gain.value = volume;

    source.connect(gain);
    gain.connect(MossAudio.ctx.destination);
    source.start(0);
  }
});
