/* Tranziții pentru perechi de cadre perfect suprapuse. Se schimbă doar
   suprafața vizibilă a editării. Coordonatele sunt procente din cadru. */
(() => {
  'use strict';
  const clamp = t => Math.max(0, Math.min(1, t));
  const ease = t => t * t * (3 - 2 * t);
  const point = (x,y) => x.toFixed(2) + '% ' + y.toFixed(2) + '%';
  const polygon = points => 'polygon(' + points.join(',') + ')';
  const sample = (n, fn) => Array.from({length: n + 1}, (_,i) => fn(i / n));
  const tau = 2 * Math.PI;
  const masks = {
    // De la baza potecii, o curbă în S străbate poiana.
    poteca(t) {
      const wind = Math.sin(t * Math.PI);
      const edge = sample(44, y => point(100 * (1-t) + wind * (23 * (.58-y) + 10 * Math.sin(y*tau + t*3)), y*100));
      return polygon([point(100,0), ...edge, point(100,100)]);
    },
    // O creastă neregulată coboară prin cer către vale.
    creste(t) {
      const ridge = [0,5,4,8,2,4,0,-6,-3,-9,-5,-3,-1,3,7,5,10,7,8,2,0];
      return polygon([point(0,0), point(100,0), ...ridge.map((h,i) =>
        point(100 - 100*i/(ridge.length-1), 100*t + h*Math.sin(Math.PI*t)))]);
    },
    // Lacul apare întâi, apoi deschiderea se extinde de ambele părți ale apei.
    reflexie(t) {
      const ripple = x => Math.sin(t * Math.PI) * (1.4 * Math.sin(x * 12 - t*3) - x*6);
      const upper = sample(32, x => point(100*x, 71*(1-t) + ripple(x)));
      const lower = sample(32, x => point(100*x, 71+29*t + ripple(x))).reverse();
      return polygon([...upper,...lower]);
    },
    // O undă urcă dinspre pietrele din prim-plan.
    val(t) {
      const wave = sample(60, x => point(100*x, 100*(1-t) + Math.sin(Math.PI*t) *
        (6*Math.sin(x*tau-7*t) + 2.8*Math.sin(x*2*tau-10*t))));
      return polygon([point(0,100), ...wave, point(100,100)]);
    },
    // Tușe oblice succesive, cu marginea neregulată a pensulei.
    pensula(t) {
      const strokes = [];
      const n = 6;
      for (let i=0; i<n; i++) {
        const d = ease(clamp((t-i*.113)/.435));
        const edge = sample(24, y => {
          const fibers = Math.sin((i+1)*79+y*123)*3 + Math.sin(17*y+i)*2;
          const x = d*100 + Math.sin(Math.PI*d)*(fibers + 4*Math.sin(y*Math.PI));
          return point(x, (i+y)*120/n - .16*x);
        });
        strokes.push(point(0,120*i/n), ...edge, point(0,120*(i+1)/n));
      }
      return polygon(strokes);
    },
    // Patru perechi de obloane se deschid, pornind din dreapta.
    obloane(t) {
      const panels = [];
      for (let i=0; i<4; i++) {
        const half = 12.52*ease(clamp((t-(3-i)*.112)/.664));
        const center = 12.5 + 25*i;
        const left = center-half, right = center+half;
        panels.push(point(left,0),point(left,100),point(right,100),point(right,0));
      }
      return polygon(panels);
    },
    // Fațadele apar dinspre punctul de fugă al străzii.
    alee(t) {
      const span = 100*t;
      return polygon([point(43-span,0), point(43+span,0), point(43+span*.57,58),
        point(43+span*.93,100), point(43-span*.93,100), point(43-span*.57,58)]);
    }
  };

  function radial(img, name, t) {
    const dome = name === 'cupola';
    const center = dome ? '53% 56%' : '46% 49%';
    const feather = dome ? 11 : 34;
    const edge = (dome ? 1-t : t) * (100+feather);
    const colors = dome ? ['transparent', '#000'] : ['#000','transparent'];
    const gradient = 'radial-gradient(circle farthest-corner at '+center+', '+colors[0]+' '+
      (edge-feather).toFixed(2)+'%, '+colors[1]+' '+edge.toFixed(2)+'%)';
    img.style.webkitMaskImage = gradient;
    img.style.maskImage = gradient;
  }

  window.tranzitieOrizont = (img, name, reduced) => {
    let task = 0, progress = 0;
    const duration = ({poteca:1050, creste:1050, reflexie:1050, val:1140, pensula:1350,
      apus:1250, obloane:950, alee:900, cupola:1250})[name] || 900;

    function clear() {
      cancelAnimationFrame(task);
      task = 0;
      img.style.removeProperty('opacity');
      img.style.removeProperty('clip-path');
      img.style.removeProperty('-webkit-mask-image');
      img.style.removeProperty('mask-image');
    }
    function draw(p) {
      const t = ease(p);
      if (masks[name]) img.style.clipPath = masks[name](t);
      else if ((name === 'apus' || name === 'cupola') && ('maskImage' in img.style || 'webkitMaskImage' in img.style)) {
        radial(img, name, t);
      } else img.style.opacity = t;
    }
    function play(show, animate = true) {
      const end = show ? 1 : 0;
      clear();
      if (!animate || reduced.matches || progress === end) {
        progress = end;
        return;
      }
      const start = performance.now(), from = progress;
      const length = Math.max(130, Math.abs(from-end) * duration);
      img.style.opacity = '1';
      function tick(time) {
        const t = clamp((time-start)/length);
        if (!img.isConnected || t === 1 || reduced.matches) {
          progress = end;
          clear();
          return;
        }
        progress = from + (end-from) * t;
        draw(progress);
        task = requestAnimationFrame(tick);
      }
      tick(start);
    }
    return {play, clear};
  };
})();
