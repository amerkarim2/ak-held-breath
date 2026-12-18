(function () {
  var W = 0, H = 0, SP = null, frost = 0, N = [];
  function init(S) {
    W = S.W; H = S.H; SP = AK.glow('rgba(220,238,255,1)', 30);
    N = [];
    for (var i = 0; i < 260; i++) {
      var edge = Math.floor(Math.random() * 4), x, y;
      if (edge === 0) { x = Math.random() * W; y = 0; }
      else if (edge === 1) { x = W; y = Math.random() * H; }
      else if (edge === 2) { x = Math.random() * W; y = H; }
      else { x = 0; y = Math.random() * H; }
      N.push({ x: x, y: y, a: Math.random() * 6.28, d: 0 });
    }
  }
  function resize(w, h) { W = w; H = h; init({ W: w, H: h }); }
  function frame(c, S) {
    var ptr = S.ptr, dt = S.dt / 1000;
    frost += (ptr.down ? .34 : -.5) * dt;
    frost = AK.clamp(frost, 0, 1);
    if (ptr.down && frost > .02) {
      for (var k = 0; k < 12; k++) {
        var n = N[Math.floor(Math.random() * N.length)];
        var ang = Math.atan2(H / 2 - n.y, W / 2 - n.x) + (Math.random() - .5) * 1.6;
        var len = 4 + Math.random() * 12;
        N.push({ x: n.x + Math.cos(ang) * len, y: n.y + Math.sin(ang) * len, px: n.x, py: n.y, a: ang, d: n.d + 1 });
        if (N.length > 1400) N.splice(0, 1);
      }
    }
    c.globalCompositeOperation = 'lighter';
    for (var i = 0; i < N.length; i++) {
      var q = N[i];
      if (!q.px) continue;
      c.globalAlpha = .06 + frost * .5;
      c.strokeStyle = 'rgba(226,240,255,1)'; c.lineWidth = .5;
      c.beginPath(); c.moveTo(q.px, q.py); c.lineTo(q.x, q.y); c.stroke();
    }
    var g = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .2, W / 2, H / 2, Math.max(W, H) * .75);
    g.addColorStop(0, 'rgba(200,220,240,0)'); g.addColorStop(1, 'rgba(210,230,248,' + (frost * .55) + ')');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  AK.start({ init: init, frame: frame, resize: resize });
  AK.sound('assets/amb.mp3');
})();
