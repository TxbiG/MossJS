mergeInto(LibraryManager.library, {
  $MossXR: {
    session: null,
    refSpace: null,
    matrixPtr: 0
  },

  // Pass a pointer to a C++ float[16] array for the head matrix
  moss_xr_start: function(headMatrixPtr) {
    if (!navigator.xr) {
      console.warn("WebXR not supported in this browser");
      return;
    }
    MossXR.matrixPtr = headMatrixPtr;

    navigator.xr.requestSession('immersive-vr').then(session => {
      MossXR.session = session;
      return session.requestReferenceSpace('local-floor');
    }).then(refSpace => {
      MossXR.refSpace = refSpace;

      const onXRFrame = (time, frame) => {
        MossXR.session.requestAnimationFrame(onXRFrame);
        const pose = frame.getViewerPose(MossXR.refSpace);
        
        if (pose && MossXR.matrixPtr) {
          // Copy the 16-float headset matrix directly into C++ memory
          const offset = MossXR.matrixPtr >> 2; // Convert byte pointer to float index
          HEAPF32.set(pose.transform.matrix, offset);
        }
      };

      MossXR.session.requestAnimationFrame(onXRFrame);
    });
  }
});
