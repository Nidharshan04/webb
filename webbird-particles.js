/**
 * WebBirdParticles - Interactive Particle Bird Logo & Social Media Particle Icons
 * Exposes global WebBirdParticles.mount(element, options)
 */
(function (global) {
  'use strict';

  const DEFAULT_OPTIONS = {
    x: 0.5,
    y: 0.5,
    size: 0.9,
    logoSrc: 'logo.png',
    particleGap: 3,
    mouseRadius: 120,
    swirlForce: 9.5,
    springStrength: 0.068,
    friction: 0.86
  };

  // Vector draw routines for social media icons rendered into particles
  const SOCIAL_ICONS = [
    {
      name: 'facebook',
      angle: -Math.PI * 0.78,
      radiusScale: 0.45,
      colorA: '#2bb8ff',
      colorB: '#ffffff',
      draw: function (c, s) {
        c.strokeStyle = '#fff';
        c.lineWidth = s * 0.08;
        c.beginPath();
        c.arc(s * 0.5, s * 0.5, s * 0.4, 0, Math.PI * 2);
        c.stroke();
        c.fillStyle = '#fff';
        c.font = `900 ${Math.round(s * 0.62)}px "Plus Jakarta Sans", Arial, sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('f', s * 0.52, s * 0.55);
      }
    },
    {
      name: 'instagram',
      angle: -Math.PI * 0.22,
      radiusScale: 0.46,
      colorA: '#ff3d8b',
      colorB: '#f5a04a',
      draw: function (c, s) {
        c.strokeStyle = '#fff';
        c.lineWidth = s * 0.085;
        const r = s * 0.16;
        const x = s * 0.16;
        const y = s * 0.16;
        const w = s * 0.68;
        c.beginPath();
        c.moveTo(x + r, y);
        c.lineTo(x + w - r, y);
        c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + w - r);
        c.quadraticCurveTo(x + w, y + w, x + w - r, y + w);
        c.lineTo(x + r, y + w);
        c.quadraticCurveTo(x, y + w, x, y + w - r);
        c.lineTo(x, y + r);
        c.quadraticCurveTo(x, y, x + r, y);
        c.closePath();
        c.stroke();
        c.beginPath();
        c.arc(s * 0.5, s * 0.5, s * 0.16, 0, Math.PI * 2);
        c.stroke();
        c.fillStyle = '#fff';
        c.beginPath();
        c.arc(s * 0.71, s * 0.29, s * 0.05, 0, Math.PI * 2);
        c.fill();
      }
    },
    {
      name: 'tiktok',
      angle: Math.PI * 0.04,
      radiusScale: 0.48,
      colorA: '#2bb8ff',
      colorB: '#ff3d8b',
      draw: function (c, s) {
        c.strokeStyle = '#fff';
        c.fillStyle = '#fff';
        c.lineWidth = s * 0.1;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(s * 0.56, s * 0.18);
        c.lineTo(s * 0.56, s * 0.64);
        c.arc(s * 0.43, s * 0.64, s * 0.13, 0, Math.PI * 1.45, false);
        c.stroke();
        c.beginPath();
        c.moveTo(s * 0.56, s * 0.2);
        c.quadraticCurveTo(s * 0.68, s * 0.34, s * 0.78, s * 0.34);
        c.stroke();
      }
    },
    {
      name: 'youtube',
      angle: Math.PI * 0.28,
      radiusScale: 0.46,
      colorA: '#ff3d8b',
      colorB: '#ffffff',
      draw: function (c, s) {
        c.strokeStyle = '#fff';
        c.lineWidth = s * 0.08;
        const x = s * 0.12;
        const y = s * 0.24;
        const w = s * 0.76;
        const h = s * 0.52;
        const r = s * 0.12;
        c.beginPath();
        c.moveTo(x + r, y);
        c.lineTo(x + w - r, y);
        c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + h - r);
        c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        c.lineTo(x + r, y + h);
        c.quadraticCurveTo(x, y + h, x, y + h - r);
        c.lineTo(x, y + r);
        c.quadraticCurveTo(x, y, x + r, y);
        c.closePath();
        c.stroke();
        c.fillStyle = '#fff';
        c.beginPath();
        c.moveTo(s * 0.42, s * 0.36);
        c.lineTo(s * 0.64, s * 0.5);
        c.lineTo(s * 0.42, s * 0.64);
        c.closePath();
        c.fill();
      }
    },
    {
      name: 'google',
      angle: Math.PI * 0.74,
      radiusScale: 0.45,
      colorA: '#f5a04a',
      colorB: '#2bb8ff',
      draw: function (c, s) {
        c.strokeStyle = '#fff';
        c.lineWidth = s * 0.11;
        c.lineCap = 'round';
        c.beginPath();
        c.arc(s * 0.5, s * 0.5, s * 0.32, -0.45, Math.PI * 1.65, false);
        c.lineTo(s * 0.5, s * 0.5);
        c.stroke();
      }
    },
    {
      name: 'linkedin',
      angle: Math.PI * 0.98,
      radiusScale: 0.47,
      colorA: '#2bb8ff',
      colorB: '#f5a04a',
      draw: function (c, s) {
        c.strokeStyle = '#fff';
        c.lineWidth = s * 0.075;
        const x = s * 0.15;
        const y = s * 0.15;
        const w = s * 0.7;
        const r = s * 0.12;
        c.beginPath();
        c.moveTo(x + r, y);
        c.lineTo(x + w - r, y);
        c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + w - r);
        c.quadraticCurveTo(x + w, y + w, x + w - r, y + w);
        c.lineTo(x + r, y + w);
        c.quadraticCurveTo(x, y + w, x, y + w - r);
        c.lineTo(x, y + r);
        c.quadraticCurveTo(x, y, x + r, y);
        c.closePath();
        c.stroke();
        c.fillStyle = '#fff';
        c.font = `800 ${Math.round(s * 0.42)}px "Plus Jakarta Sans", Arial, sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('in', s * 0.5, s * 0.53);
      }
    }
  ];

  function mount(element, userOptions) {
    if (!element) return null;

    const opts = Object.assign({}, DEFAULT_OPTIONS, userOptions || {});
    const prefersReducedMotion =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.cursor = 'pointer';
    element.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let socialParticles = [];
    let sparkles = [];
    let rafId = null;
    let isDisposed = false;
    let hasBeenVisible = false;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      vx: 0,
      vy: 0,
      lastX: 0,
      lastY: 0
    };

    function updateSize() {
      const rect = element.getBoundingClientRect();
      width = Math.max(rect.width, 200);
      height = Math.max(rect.height, 200);
      dpr = Math.min(global.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function scatterAll(strength) {
      const force = strength || 1;
      const all = [particles, socialParticles];
      for (let g = 0; g < all.length; g++) {
        const list = all[g];
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const angle = Math.random() * Math.PI * 2;
          const dist = (50 + Math.random() * 200) * force;
          p.vx += Math.cos(angle) * (7 + Math.random() * 14) * force;
          p.vy += Math.sin(angle) * (7 + Math.random() * 14) * force;
          if (force >= 1.5) {
            p.x = (p.targetX || width * opts.x) + Math.cos(angle) * dist;
            p.y = (p.targetY || height * opts.y) + Math.sin(angle) * dist;
          }
        }
      }
    }

    function buildSocialParticleIcons(minDim) {
      const iconCanvasSize = 54;
      const off = document.createElement('canvas');
      off.width = iconCanvasSize;
      off.height = iconCanvasSize;
      const offCtx = off.getContext('2d');

      const iconRenderScale = width < 500 ? 0.68 : 0.92;
      const nextSocial = [];
      const cx = width * opts.x;
      const cy = height * opts.y;

      for (let idx = 0; idx < SOCIAL_ICONS.length; idx++) {
        const icon = SOCIAL_ICONS[idx];
        offCtx.clearRect(0, 0, iconCanvasSize, iconCanvasSize);
        icon.draw(offCtx, iconCanvasSize);

        const data = offCtx.getImageData(0, 0, iconCanvasSize, iconCanvasSize).data;
        const orbitRadius = minDim * icon.radiusScale;
        const gap = width < 500 ? 3 : 2;

        for (let py = 0; py < iconCanvasSize; py += gap) {
          for (let px = 0; px < iconCanvasSize; px += gap) {
            const alpha = data[(py * iconCanvasSize + px) * 4 + 3];
            if (alpha < 110) continue;

            const localX = (px - iconCanvasSize / 2) * iconRenderScale;
            const localY = (py - iconCanvasSize / 2) * iconRenderScale;
            const iconCx = cx + Math.cos(icon.angle) * orbitRadius;
            const iconCy = cy + Math.sin(icon.angle) * orbitRadius * 0.88;
            const tx = iconCx + localX;
            const ty = iconCy + localY;

            const startAngle = Math.random() * Math.PI * 2;
            const startDist = 110 + Math.random() * 180;

            nextSocial.push({
              x: prefersReducedMotion ? tx : tx + Math.cos(startAngle) * startDist,
              y: prefersReducedMotion ? ty : ty + Math.sin(startAngle) * startDist,
              targetX: tx,
              targetY: ty,
              localX: localX,
              localY: localY,
              baseAngle: icon.angle,
              orbitRadius: orbitRadius,
              orbitSpeed: 0.09,
              vx: 0,
              vy: 0,
              size: width < 500 ? 1.15 : 1.35,
              color: (px + py) % 3 === 0 ? icon.colorB : icon.colorA,
              phase: idx * 1.1 + Math.random() * 0.6
            });
          }
        }
      }

      socialParticles = nextSocial;
    }

    function buildParticlesFromImage(img) {
      const off = document.createElement('canvas');
      const sampleSize = 270;
      off.width = sampleSize;
      off.height = sampleSize;
      const offCtx = off.getContext('2d');

      // Crop upper 72.5% of logo.png to isolate the bird + globe and exclude the ground shadow & text
      const cropHeight = img.height * 0.725;
      const aspect = img.width / cropHeight;
      let drawW = sampleSize;
      let drawH = sampleSize / aspect;
      if (drawH > sampleSize) {
        drawH = sampleSize;
        drawW = sampleSize * aspect;
      }
      const offsetX = (sampleSize - drawW) / 2;
      const offsetY = (sampleSize - drawH) / 2;

      offCtx.drawImage(img, 0, 0, img.width, cropHeight, offsetX, offsetY, drawW, drawH);
      const imageData = offCtx.getImageData(0, 0, sampleSize, sampleSize).data;

      // Scale bird slightly to leave generous breathing room for the orbiting particle social logos
      const minDim = Math.min(width, height) * opts.size;
      const birdScale = (minDim * 0.76) / sampleSize;
      const centerX = width * opts.x - (sampleSize * birdScale) / 2;
      const centerY = height * opts.y - (sampleSize * birdScale) / 2;

      const gap = width < 500 ? opts.particleGap + 1 : opts.particleGap;
      const nextParticles = [];

      for (let py = 0; py < sampleSize; py += gap) {
        for (let px = 0; px < sampleSize; px += gap) {
          const idx = (py * sampleSize + px) * 4;
          const r = imageData[idx];
          const g = imageData[idx + 1];
          const b = imageData[idx + 2];
          const a = imageData[idx + 3];

          if (a < 110) continue;
          if (r > 232 && g > 232 && b > 232) continue;
          if (py > sampleSize * 0.90 && r < 60 && g < 65 && b < 80) continue;

          let color;
          let isAccent = false;
          if (r < 48 && g < 55 && b < 72) {
            color = 'rgba(43, 184, 255, 0.55)';
          } else {
            const nr = Math.min(255, Math.round(r * 1.06));
            const ng = Math.min(255, Math.round(g * 1.06));
            const nb = Math.min(255, Math.round(b * 1.06));
            color = `rgb(${nr}, ${ng}, ${nb})`;
            isAccent = (nr > 200 && ng < 120) || (nb > 200 && nr < 100) || (nr > 210 && ng > 140 && nb < 100);
          }

          const targetX = centerX + px * birdScale;
          const targetY = centerY + py * birdScale;

          const dxFromCenter = targetX - width * opts.x;
          const dyFromCenter = targetY - height * opts.y;
          const baseAngle = Math.atan2(dyFromCenter, dxFromCenter) + (Math.random() - 0.5) * 1.4;
          const startDist = 140 + Math.random() * 260;

          nextParticles.push({
            x: prefersReducedMotion ? targetX : width * opts.x + Math.cos(baseAngle) * startDist,
            y: prefersReducedMotion ? targetY : height * opts.y + Math.sin(baseAngle) * startDist,
            targetX: targetX,
            targetY: targetY,
            vx: 0,
            vy: 0,
            baseSize: Math.max(1.25, birdScale * 1.15),
            color: color,
            isAccent: isAccent,
            phase: Math.random() * Math.PI * 2,
            shimmerSpeed: 1.5 + Math.random() * 2.5
          });
        }
      }

      particles = nextParticles;
      buildSocialParticleIcons(minDim);

      sparkles = [];
      const sparkColors = ['#2bb8ff', '#ff3d8b', '#f5a04a', '#ffffff'];
      for (let s = 0; s < 24; s++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = minDim * (0.34 + Math.random() * 0.22);
        sparkles.push({
          angle: angle,
          radius: radius,
          speed: (0.002 + Math.random() * 0.004) * (Math.random() > 0.5 ? 1 : -1),
          size: 1.1 + Math.random() * 1.8,
          color: sparkColors[s % sparkColors.length],
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function applyPointerRepel(p, baseSize) {
      let drawSize = baseSize;
      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distSq = dx * dx + dy * dy;
        const maxR = opts.mouseRadius;

        if (distSq < maxR * maxR && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / maxR) * opts.swirlForce;
          const nx = dx / dist;
          const ny = dy / dist;
          p.vx += (nx * force * 0.85) - (ny * force * 0.65) + pointer.vx * 0.14;
          p.vy += (ny * force * 0.85) + (nx * force * 0.65) + pointer.vy * 0.14;
          drawSize *= 1 + (1 - dist / maxR) * 0.45;
        }
      }
      return drawSize;
    }

    function renderFrame(time) {
      if (isDisposed) return;

      ctx.clearRect(0, 0, width, height);
      const t = (time || 0) * 0.0018;
      const cx = width * opts.x;
      const cy = height * opts.y;

      // 1. Orbiting ambient stardust sparks
      if (!prefersReducedMotion) {
        for (let s = 0; s < sparkles.length; s++) {
          const sp = sparkles[s];
          sp.angle += sp.speed;
          const sx = cx + Math.cos(sp.angle) * sp.radius;
          const sy = cy + Math.sin(sp.angle) * sp.radius * 0.88 + Math.sin(t + sp.phase) * 5;
          const alpha = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.2 + sp.phase));

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sx, sy, sp.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 2. Social media particle logos orbiting around the bird
      for (let i = 0; i < socialParticles.length; i++) {
        const p = socialParticles[i];
        let drawSize = p.size;

        if (!prefersReducedMotion) {
          const currentAngle = p.baseAngle + t * p.orbitSpeed;
          const bobY = Math.sin(t * 1.4 + p.phase) * 5;
          p.targetX = cx + Math.cos(currentAngle) * p.orbitRadius + p.localX;
          p.targetY = cy + Math.sin(currentAngle) * p.orbitRadius * 0.88 + p.localY + bobY;

          p.vx += (p.targetX - p.x) * (opts.springStrength * 1.1);
          p.vy += (p.targetY - p.y) * (opts.springStrength * 1.1);

          drawSize = applyPointerRepel(p, drawSize);

          p.vx *= opts.friction;
          p.vy *= opts.friction;
          p.x += p.vx;
          p.y += p.vy;
        }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, drawSize, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Main Webbird particle logo
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let drawSize = p.baseSize;

        if (!prefersReducedMotion) {
          const waveX = Math.sin(t + p.phase) * 0.9;
          const waveY = Math.cos(t * 0.95 + p.phase) * 1.1;

          p.vx += (p.targetX + waveX - p.x) * opts.springStrength;
          p.vy += (p.targetY + waveY - p.y) * opts.springStrength;

          drawSize = applyPointerRepel(p, drawSize);

          p.vx *= opts.friction;
          p.vy *= opts.friction;
          p.x += p.vx;
          p.y += p.vy;

          if (p.isAccent) {
            drawSize *= 0.9 + 0.25 * Math.sin(t * p.shimmerSpeed + p.phase);
          }
        }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, drawSize, 0, Math.PI * 2);
        ctx.fill();
      }

      pointer.vx *= 0.85;
      pointer.vy *= 0.85;

      if (!prefersReducedMotion) {
        rafId = global.requestAnimationFrame(renderFrame);
      }
    }

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointer.vx = Math.max(-25, Math.min(25, nx - pointer.lastX));
      pointer.vy = Math.max(-25, Math.min(25, ny - pointer.lastY));
      pointer.lastX = nx;
      pointer.lastY = ny;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    }

    function onClick(e) {
      if (prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      const all = [particles, socialParticles];

      for (let g = 0; g < all.length; g++) {
        const list = all[g];
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const dx = p.x - cx;
          const dy = p.y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const blast = Math.max(9, 30 - dist * 0.06);
          const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.85;
          p.vx += Math.cos(angle) * blast;
          p.vy += Math.sin(angle) * blast;
        }
      }
    }

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('click', onClick);

    let loadedImg = null;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      loadedImg = img;
      updateSize();
      buildParticlesFromImage(img);
      renderFrame(0);
    };
    img.src = opts.logoSrc;

    let io = null;
    if ('IntersectionObserver' in global && !prefersReducedMotion) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (hasBeenVisible && particles.length > 0) {
                scatterAll(1.6);
              }
              hasBeenVisible = true;
            }
          });
        },
        { threshold: 0.25 }
      );
      io.observe(element);
    }

    let resizeTimer = null;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        updateSize();
        if (loadedImg) {
          buildParticlesFromImage(loadedImg);
          if (prefersReducedMotion) renderFrame(0);
        }
      }, 120);
    }
    global.addEventListener('resize', onResize);

    return {
      destroy: function () {
        isDisposed = true;
        if (rafId) global.cancelAnimationFrame(rafId);
        if (io) io.disconnect();
        global.removeEventListener('resize', onResize);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerleave', onPointerLeave);
        canvas.removeEventListener('click', onClick);
        if (canvas.parentNode === element) {
          element.removeChild(canvas);
        }
      }
    };
  }

  global.WebBirdParticles = {
    mount: mount
  };
})(window);
