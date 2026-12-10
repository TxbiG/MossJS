Module['preRun'] = Module['preRun'] || [];
Module['preRun'].push(function() {
  if (!navigator.gpu) {
    console.error("WebGPU is not supported in this browser.");
    return;
  }
  addRunDependency('moss_webgpu_init');
  navigator.gpu.requestAdapter()
    .then(adapter => adapter.requestDevice())
    .then(device => {
      // Exposes the device to C++ emscripten_webgpu_get_device()
      Module['preinitializedWebGPUDevice'] = device;
      Module['mossGPU'] = { device: device, context: null, format: null };
      removeRunDependency('moss_webgpu_init');
    });
});

// 2. Expose helper functions to C++ if managing resources in JS
mergeInto(LibraryManager.library, {
  moss_gpu_configure_canvas: function(canvasSelectorPtr) {
    const selector = UTF8ToString(canvasSelectorPtr);
    const canvas = document.querySelector(selector);
    const context = canvas.getContext('webgpu');
    const format = navigator.gpu.getPreferredCanvasFormat();

    context.configure({
      device: Module['mossGPU'].device,
      format: format,
      alphaMode: 'opaque'
    });

    Module['mossGPU'].context = context;
    Module['mossGPU'].format = format;
  }
});
