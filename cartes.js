// ==========================================
// RÉVEILLON 2027 — GÉNÉRATEUR DE CARTES
// COST AI BUSINESS
// ==========================================

const Cartes = (() => {

  const L = 1080;
  const H = 1350;

  const MOIS = [
    "Janvier", "Février", "Mars", "Avril",
    "Mai", "Juin", "Juillet", "Août",
    "Septembre", "Octobre", "Novembre", "Décembre"
  ];

  function base() {

    const c = document.createElement("canvas");
    c.width = L;
    c.height = H;

    const x = c.getContext("2d");

    const style = getComputedStyle(document.body);
    const couleurs = {};

    ["fond1", "fond2", "accent", "accent2"].forEach(n => {
      couleurs[n] = style.getPropertyValue("--" + n).trim();
    });

    const fond = x.createLinearGradient(0, 0, L, H);

    fond.addColorStop(0, couleurs.fond1);
    fond.addColorStop(1, couleurs.fond2);

    x.fillStyle = fond;
    x.fillRect(0, 0, L, H);

    // Lumières décoratives
    const halo = x.createRadialGradient(
      L / 2, 250, 30,
      L / 2, 250, 750
    );

    halo.addColorStop(0, couleurs.accent + "30");
    halo.addColorStop(1, "transparent");

    x.fillStyle = halo;
    x.fillRect(0, 0, L, H);

    x.textAlign = "center";
    x.textBaseline = "alphabetic";

    const ecrire = (
      texte,
      px,
      y,
      taille,
      teinte,
      largeurMax = 960
    ) => {

      x.fillStyle = teinte;
      x.font = `bold ${taille}px system-ui, sans-serif`;

      x.fillText(texte, px, y, largeurMax);

    };

    return { c, x, couleurs, ecrire };

  }

  // ==========================================
  // DÉCORATIONS
  // ==========================================

  function eclat(x, cx, cy, teinte) {

    x.save();

    x.strokeStyle = teinte;
    x.lineWidth = 5;
    x.shadowColor = teinte;
    x.shadowBlur = 18;

    for (let i = 0; i < 28; i++) {

      const a = Math.PI * 2 * i / 28;

      x.beginPath();

      x.moveTo(
        cx + Math.cos(a) * 35,
        cy + Math.sin(a) * 35
      );

      x.lineTo(
        cx + Math.cos(a) * 105,
        cy + Math.sin(a) * 105
      );

      x.stroke();

    }

    x.restore();

  }

  function decorations(x, couleurs) {

    const points = [
      [90, 450], [970, 450],
      [120, 900], [950, 900],
      [280, 1120], [800, 1120]
    ];

    points.forEach(([px, py], i) => {

      x.beginPath();
      x.arc(px, py, i % 2 ? 5 : 8, 0, Math.PI * 2);

      x.fillStyle = i % 2
        ? couleurs.accent2
        : couleurs.accent;

      x.fill();

    });

    eclat(x, 160, 160, couleurs.accent2);
    eclat(x, 920, 160, couleurs.accent);

  }

  // ==========================================
  // RETOUR À LA LIGNE AUTOMATIQUE
  // ==========================================

  function couper(x, texte, largeur) {

    const lignes = [""];
    const mots = String(texte || "").split(/\s+/);

    for (const mot of mots) {

      const derniere = lignes.length - 1;

      const essai = (
        lignes[derniere] + " " + mot
      ).trim();

      if (
        x.measureText(essai).width > largeur &&
        lignes[derniere]
      ) {

        lignes.push(mot);

      } else {

        lignes[derniere] = essai;

      }

    }

    return lignes;

  }

  function texteCentre(
    x,
    texte,
    centre,
    y,
    taille,
    couleur,
    largeur = 850,
    interligne = taille * 1.4
  ) {

    x.save();

    x.textAlign = "center";
    x.fillStyle = couleur;
    x.font = `bold ${taille}px system-ui, sans-serif`;

    const lignes = couper(x, texte, largeur);

    lignes.forEach((ligne, i) => {

      x.fillText(
        ligne,
        centre,
        y + i * interligne,
        largeur
      );

    });

    x.restore();

    return lignes.length;

  }

  function ajusterNom(x, nom, largeur, tailleMax) {

    let taille = tailleMax;

    while (taille > 48) {

      x.font = `900 ${taille}px system-ui, sans-serif`;

      if (x.measureText(nom).width <= largeur) {
        break;
      }

      taille -= 8;

    }

    return taille;

  }

  function signature(x, couleurs) {

    x.save();

    x.strokeStyle = couleurs.accent + "80";
    x.lineWidth = 2;

    x.beginPath();
    x.moveTo(260, 1225);
    x.lineTo(820, 1225);
    x.stroke();

    x.font = "bold 31px system-ui, sans-serif";
    x.fillStyle = "#ffffff";
    x.textAlign = "center";

    x.fillText("COST AI BUSINESS", 540, 1290);

    x.font = "22px system-ui, sans-serif";
    x.fillStyle = couleurs.accent2;

    x.fillText("Une nouvelle année, de nouvelles possibilités.", 540, 1320, 950);

    x.restore();

  }

  // ==========================================
  // CARTE DE VŒUX
  // ==========================================

  function voeux(nom, voeu) {

    const { c, x, couleurs } = base();

    decorations(x, couleurs);

    texteCentre(
      x,
      "BONNE ANNÉE",
      540,
      390,
      90,
      "#ffffff"
    );

    texteCentre(
      x,
      "2027",
      540,
      510,
      110,
      couleurs.accent2
    );

    const taille = ajusterNom(x, nom, 920, 190);

    x.save();
    x.shadowColor = couleurs.accent;
    x.shadowBlur = 35;

    texteCentre(
      x,
      nom,
      540,
      730,
      taille,
      couleurs.accent
    );

    x.restore();

    texteCentre(
      x,
      "Que cette année soit la tienne !",
      540,
      860,
      43,
      "#ffffff",
      900
    );

    if (voeu) {

      const lignes = texteCentre(
        x,
        "« " + voeu + " »",
        540,
        990,
        39,
        couleurs.accent2,
        850,
        55
      );

    }

    signature(x, couleurs);

    return c;

  }

  // ==========================================
  // GÉNÉRATEUR PSEUDO-ALÉATOIRE
  // ==========================================

  function generateur(texte) {

    let h = 2166136261;

    for (const ch of texte) {

      h = Math.imul(
        h ^ ch.codePointAt(0),
        16777619
      );

    }

    return () => {

      h = (h + 0x6d2b79f5) | 0;

      let t = Math.imul(
        h ^ (h >>> 15),
        1 | h
      );

      t = (
        t + Math.imul(
          t ^ (t >>> 7),
          61 | t
        )
      ) ^ t;

      return (
        (t ^ (t >>> 14)) >>> 0
      ) / 4294967296;

    };

  }

  // ==========================================
  // CARTE DES PROPHÉTIES
  // ==========================================

  function propheties(nom, tirage) {

    const hasard = generateur(
      nom.toLowerCase() + "|" + tirage
    );

    const liste = [...TEXTES.propheties];

    // Mélange déterministe
    for (let i = liste.length - 1; i > 0; i--) {

      const j = Math.floor(hasard() * (i + 1));

      [liste[i], liste[j]] = [
        liste[j],
        liste[i]
      ];

    }

    const { c, x, couleurs } = base();

    texteCentre(
      x,
      "TES PROPHÉTIES",
      540,
      110,
      68,
      "#ffffff"
    );

    texteCentre(
      x,
      "2027",
      540,
      195,
      65,
      couleurs.accent2
    );

    const tailleNom = ajusterNom(x, nom, 850, 105);

    texteCentre(
      x,
      nom,
      540,
      305,
      tailleNom,
      couleurs.accent
    );

    MOIS.forEach((mois, i) => {

      const y = 355 + i * 68;

      x.save();

      x.fillStyle = "rgba(255,255,255,.075)";

      x.beginPath();
      x.roundRect(55, y, 970, 56, 14);
      x.fill();

      x.textAlign = "left";
      x.font = "bold 31px system-ui, sans-serif";
      x.fillStyle = couleurs.accent2;

      x.fillText(mois, 85, y + 38);

      x.font = "bold 29px system-ui, sans-serif";
      x.fillStyle = "#ffffff";

      x.fillText(
        liste[i],
        320,
        y + 38,
        665
      );

      x.restore();

    });

    signature(x, couleurs);

    return c;

  }

  return {
    voeux,
    propheties
  };

})();
