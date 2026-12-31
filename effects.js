 // COST AI BUSINESS — MOTEUR D'ANIMATIONS 2027
 // Étoiles, fusées, feux d'artifice, confettis et ballons.

const Effets = (() => {
  const canvas = document.getElementById("ciel");

  if (!canvas) {
    console.warn("Canvas #ciel introuvable.");
    return {
      fusee() {},
      celebrer() {},
      crever() { return false; },
      effacer() {}
    };
  }

  const ctx = canvas.getContext("2d", { alpha: true });

  if (!ctx) {
    return {
      fusee() {},
      celebrer() {},
      crever() { return false; },
      effacer() {}
    };
  }

  const hasard = (min, max) => min + Math.random() * (max - min);
  const couleur = () =>
    `hsl(${Math.floor(hasard(0, 360))} 95% 65%)`;

  const MAX_PARTICULES = 650;
  const MAX_FUSEES = 12;
  const MAX_CONFETTIS = 350;
  const MAX_BALLONS = 35;

  let largeur = 0;
  let hauteur = 0;
  let ratio = 1;

  let etoiles = [];
  let fusees = [];
  let particules = [];
  let confettis = [];
  let ballons = [];

  let animation = null;
  let actif = true;
  let derniereFrame = 0;
  let delaisFusees = [];

  // --------------------------------------------------
  // DIMENSIONS ET ÉTOILES
  // --------------------------------------------------

  function redimensionner() {
    largeur = window.innerWidth;
    hauteur = window.innerHeight;

    ratio = Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width = Math.round(largeur * ratio);
    canvas.height = Math.round(hauteur * ratio);

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    etoiles = Array.from({ length: 75 }, () => ({
      x: hasard(0, largeur),
      y: hasard(0, hauteur),
      r: hasard(0.4, 1.5),
      phase: hasard(0, Math.PI * 2),
      vitesse: hasard(0.7, 1.5)
    }));

    dessinerFond();
  }

  function dessinerFond() {
    ctx.clearRect(0, 0, largeur, hauteur);

    ctx.fillStyle = "#fff";

    for (const e of etoiles) {
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------
  // FUSÉES
  // --------------------------------------------------

  function fusee(
    x = hasard(largeur * 0.1, largeur * 0.9),
    y = hasard(hauteur * 0.12, hauteur * 0.5)
  ) {
    if (fusees.length >= MAX_FUSEES) return;

    fusees.push({
      x,
      y: hauteur + 10,
      cible: y,
      vitesse: hasard(7, 10),
      couleur: couleur(),
      longueur: hasard(10, 17)
    });

    demarrerAnimation();
  }

  function dessinerFusee(f) {
    ctx.save();

    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = f.couleur;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(f.x, f.y);
    ctx.lineTo(f.x, f.y + f.longueur);
    ctx.stroke();

    ctx.restore();
  }

  function exploser(x, y, teinte) {
    const nombre = 65;

    for (let i = 0; i < nombre; i++) {
      if (particules.length >= MAX_PARTICULES) break;

      const angle = Math.random() * Math.PI * 2;
      const vitesse = hasard(1.5, 5.5);

      particules.push({
        x,
        y,
        vx: Math.cos(angle) * vitesse,
        vy: Math.sin(angle) * vitesse,
        vie: 1,
        perte: hasard(0.012, 0.025),
        rayon: hasard(1.5, 3),
        couleur: Math.random() > 0.25 ? teinte : couleur()
      });
    }

    if (typeof Son !== "undefined") {
      Son.explosion();
    }
  }

  // --------------------------------------------------
  // CONFETTIS
  // --------------------------------------------------

  function pluieDeConfettis() {
    const nombre = Math.min(160, MAX_CONFETTIS - confettis.length);

    for (let i = 0; i < nombre; i++) {
      confettis.push({
        x: hasard(0, largeur),
        y: hasard(-hauteur, -10),
        vx: hasard(-1.2, 1.2),
        vy: hasard(2, 4.5),
        taille: hasard(5, 11),
        angle: hasard(0, Math.PI * 2),
        rotation: hasard(-0.12, 0.12),
        couleur: couleur()
      });
    }

    demarrerAnimation();
  }

  // --------------------------------------------------
  // BALLONS
  // --------------------------------------------------

  function lacherDeBallons() {
    const nombre = Math.min(14, MAX_BALLONS - ballons.length);

    for (let i = 0; i < nombre; i++) {
      ballons.push({
        x: hasard(30, Math.max(31, largeur - 30)),
        y: hauteur + hasard(20, hauteur * 0.6),
        vy: hasard(0.8, 1.8),
        r: hasard(19, 30),
        phase: hasard(0, Math.PI * 2),
        couleur: couleur()
      });
    }

    demarrerAnimation();
  }

  function crever(x, y) {
    const index = ballons.findIndex(
      b => Math.hypot(b.x - x, b.y - y) < b.r * 1.4
    );

    if (index < 0) return false;

    const ballon = ballons.splice(index, 1)[0];

    for (let i = 0; i < 18; i++) {
      if (particules.length >= MAX_PARTICULES) break;

      particules.push({
        x: ballon.x,
        y: ballon.y,
        vx: hasard(-3.5, 3.5),
        vy: hasard(-3.5, 3.5),
        vie: 1,
        perte: 0.045,
        rayon: hasard(1.5, 3),
        couleur: ballon.couleur
      });
    }

    if (typeof Son !== "undefined") {
      Son.pop();
    }

    demarrerAnimation();
    return true;
  }

  // --------------------------------------------------
  // CÉLÉBRATION
  // --------------------------------------------------

  function celebrer(type = "tout") {
    if (type === "feux" || type === "tout") {
      for (let i = 0; i < 7; i++) {
        const delai = setTimeout(() => {
          fusee();
        }, i * 300);

        delaisFusees.push(delai);
      }
    }

    if (type === "confettis" || type === "tout") {
      pluieDeConfettis();
    }

    if (type === "ballons" || type === "tout") {
      lacherDeBallons();
    }

    demarrerAnimation();
  }

  // --------------------------------------------------
  // NETTOYAGE
  // --------------------------------------------------

  function effacer() {
    fusees = [];
    particules = [];
    confettis = [];
    ballons = [];

    delaisFusees.forEach(clearTimeout);
    delaisFusees = [];

    dessinerFond();
  }

  // --------------------------------------------------
  // DESSIN DES PARTICULES
  // --------------------------------------------------

  function animerParticules() {
    particules = particules.filter(p => {
      p.x += p.vx;
      p.y += p.vy;

      p.vx *= 0.975;
      p.vy = p.vy * 0.975 + 0.055;

      p.vie -= p.perte;

      if (p.vie <= 0) return false;

      ctx.globalAlpha = p.vie;
      ctx.fillStyle = p.couleur;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.rayon, 0, Math.PI * 2);
      ctx.fill();

      return true;
    });

    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------
  // DESSIN DES CONFETTIS
  // --------------------------------------------------

  function animerConfettis() {
    confettis = confettis.filter(c => {
      c.x += c.vx;
      c.y += c.vy;
      c.angle += c.rotation;

      ctx.save();

      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);
      ctx.fillStyle = c.couleur;
      ctx.fillRect(
        -c.taille / 2,
        -c.taille / 4,
        c.taille,
        c.taille / 2
      );

      ctx.restore();

      return c.y < hauteur + 20;
    });
  }

  // --------------------------------------------------
  // DESSIN DES BALLONS
  // --------------------------------------------------

  function animerBallons(temps) {
    ballons = ballons.filter(b => {
      b.y -= b.vy;
      b.x += Math.sin(temps / 600 + b.phase) * 0.5;

      ctx.save();

      ctx.strokeStyle = "rgba(255,255,255,.45)";
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.moveTo(b.x, b.y + b.r);
      ctx.quadraticCurveTo(
        b.x + 8,
        b.y + b.r * 2,
        b.x,
        b.y + b.r * 3
      );
      ctx.stroke();

      ctx.fillStyle = b.couleur;

      ctx.beginPath();
      ctx.ellipse(
        b.x,
        b.y,
        b.r,
        b.r * 1.2,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.restore();

      return b.y > -b.r * 3;
    });
  }

  // --------------------------------------------------
  // BOUCLE PRINCIPALE
  // --------------------------------------------------

  function animer(temps) {
    if (!actif) {
      animation = null;
      return;
    }

    // Évite les mises à jour excessives sur certains appareils.
    if (temps - derniereFrame < 25) {
      animation = requestAnimationFrame(animer);
      return;
    }

    derniereFrame = temps;

    ctx.clearRect(0, 0, largeur, hauteur);

    // Étoiles scintillantes.
    ctx.fillStyle = "#fff";

    for (const e of etoiles) {
      ctx.globalAlpha =
        0.25 + 0.4 * Math.sin(temps / (700 / e.vitesse) + e.phase);

      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;

    // Fusées.
    fusees = fusees.filter(f => {
      f.y -= f.vitesse;

      dessinerFusee(f);

      if (f.y > f.cible) return true;

      exploser(f.x, f.y, f.couleur);
      return false;
    });

    animerParticules();
    animerConfettis();
    animerBallons(temps);

    if (
      fusees.length ||
      particules.length ||
      confettis.length ||
      ballons.length
    ) {
      animation = requestAnimationFrame(animer);
    } else {
      animation = null;
      dessinerFond();
    }
  }

  // --------------------------------------------------
  // CONTRÔLE DE L'ANIMATION
  // --------------------------------------------------

  function demarrerAnimation() {
    if (!actif || animation !== null) return;

    animation = requestAnimationFrame(animer);
  }

  function suspendre() {
    actif = false;

    if (animation !== null) {
      cancelAnimationFrame(animation);
      animation = null;
    }
  }

  function reprendre() {
    actif = true;
    demarrerAnimation();
  }

  // --------------------------------------------------
  // ÉVÉNEMENTS
  // --------------------------------------------------

  window.addEventListener("resize", redimensionner);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      suspendre();
    } else {
      reprendre();
    }
  });

  redimensionner();

  return {
    fusee,
    celebrer,
    crever,
    effacer,
    suspendre,
    reprendre
  };
})();
