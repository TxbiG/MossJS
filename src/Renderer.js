mergeInto(LibraryManager.library, {
  $MossRenderer: {
    running: false
  },

  moss_renderer_start_loop: function() {
    MossRenderer.running = true;

    const frame = (timestamp) => {
      if (!MossRenderer.running) return;
      
      // Call into C++ Moss::Engine::Tick() / Render()
      if (Module['_Moss_OnFrame']) {
        Module['_Moss_OnFrame'](timestamp);
      }

      requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  },

  moss_renderer_clear_screen: function(r, g, b, a) {
    const { device, context } = Module['mossGPU'];
    if (!device || !context) return;

    const encoder = device.createCommandEncoder();
    const pass = encoder.beginRenderPass({
      colorAttachments: [{
        view: context.getCurrentTexture().createView(),
        clearValue: { r: r, g: g, b: b, a: a },
        loadOp: 'clear',
        storeOp: 'store'
      }]
    });
    pass.end();
    device.queue.submit([encoder.finish()]);
  }
});
