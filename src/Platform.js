mergeInto(LibraryManager.library, {
  $MossPlatform: {
    canvas: null,
    width: 0,
    height: 0,
    dpr: 1
  },

  moss_platform_init__deps: ['$MossPlatform'],
  moss_platform_init: function(canvasSelectorPtr) {
    const selector = UTF8ToString(canvasSelectorPtr);
    MossPlatform.canvas = document.querySelector(selector);
    MossPlatform.dpr = window.devicePixelRatio || 1;

    // 1. Track high-DPI canvas resizing
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        MossPlatform.width = Math.floor(entry.contentRect.width * MossPlatform.dpr);
        MossPlatform.height = Math.floor(entry.contentRect.height * MossPlatform.dpr);
        if (Module['_Moss_OnResize']) {
          Module['_Moss_OnResize'](MossPlatform.width, MossPlatform.height);
        }
      }
    });
    if (MossPlatform.canvas) observer.observe(MossPlatform.canvas);

    // 2. Pause/resume when switching browser tabs
    document.addEventListener('visibilitychange', () => {
      if (Module['_Moss_OnVisibilityChange']) {
        Module['_Moss_OnVisibilityChange'](!document.hidden);
      }
    });
  },

  moss_platform_request_pointer_lock__deps: ['$MossPlatform'],
  moss_platform_request_pointer_lock: function() {
    if (MossPlatform.canvas && MossPlatform.canvas.requestPointerLock) {
      MossPlatform.canvas.requestPointerLock();
    }
  }
});
