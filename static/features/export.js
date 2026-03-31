// WebM export — ties into main canvas stream
document.addEventListener('DOMContentLoaded', () => {
  const btn    = document.getElementById('export-webm');
  const canvas = document.getElementById('main-canvas');
  if (!btn || !canvas) return;

  let mediaRecorder = null;
  let chunks = [];

  btn.addEventListener('click', () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      btn.textContent = '🎥 Export';
      return;
    }

    const stream = canvas.captureStream(30);
    mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' });
    chunks = [];

    mediaRecorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };
    mediaRecorder.onstop = () => {
      const blob  = new Blob(chunks, { type: 'video/webm' });
      const url   = URL.createObjectURL(blob);
      const a     = document.createElement('a');
      a.href      = url;
      a.download  = `algoviz-${Date.now()}.webm`;
      a.click();
      URL.revokeObjectURL(url);
    };

    mediaRecorder.start();
    btn.textContent = '⏹ Stop';
  });
});
