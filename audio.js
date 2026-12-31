
// COST AI BUSINESS — SYSTÈME AUDIO
// Sons générés avec Web Audio API : aucun fichier externe.

const Son = (() => {
  let contexte = null;
  let actif = true;

  function initialiser(activer = true) {
    actif = Boolean(activer);

    if (!actif) return;

    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;

      if (!contexte) {
        contexte = new Audio();
      }

      if (contexte.state === "suspended") {
        contexte.resume().catch(() => {});
      }
    } catch (erreur) {
      console.warn("Audio indisponible :", erreur);
    }
  }

  function note(frequence, duree, delai = 0, type = "sine", volume = 0.12) {
    if (!actif || !contexte) return;

    try {
      const debut = contexte.currentTime + delai;
      const oscillateur = contexte.createOscillator();
      const gain = contexte.createGain();

      oscillateur.type = type;
      oscillateur.frequency.setValueAtTime(frequence, debut);

      gain.gain.setValueAtTime(0.001, debut);
      gain.gain.exponentialRampToValueAtTime(
        Math.max(0.001, volume),
        debut + 0.02
      );
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        debut + duree
      );

      oscillateur.connect(gain);
      gain.connect(contexte.destination);

      oscillateur.start(debut);
      oscillateur.stop(debut + duree + 0.03);

      oscillateur.onended = () => {
        oscillateur.disconnect();
        gain.disconnect();
      };
    } catch (erreur) {
      console.warn("Impossible de jouer le son :", erreur);
    }
  }

  function explosion() {
    if (!actif || !contexte) return;

    try {
      const duree = 0.55;
      const longueur = Math.floor(contexte.sampleRate * duree);

      const tampon = contexte.createBuffer(
        1,
        longueur,
        contexte.sampleRate
      );

      const donnees = tampon.getChannelData(0);

      for (let i = 0; i < longueur; i++) {
        const progression = i / longueur;
        donnees[i] =
          (Math.random() * 2 - 1) *
          Math.pow(1 - progression, 3);
      }

      const source = contexte.createBufferSource();
      const filtre = contexte.createBiquadFilter();
      const gain = contexte.createGain();

      source.buffer = tampon;
      filtre.type = "lowpass";
      filtre.frequency.value = 1100;

      gain.gain.setValueAtTime(0.25, contexte.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        contexte.currentTime + duree
      );

      source.connect(filtre);
      filtre.connect(gain);
      gain.connect(contexte.destination);

      source.start();
      source.stop(contexte.currentTime + duree);

      source.onended = () => {
        source.disconnect();
        filtre.disconnect();
        gain.disconnect();
      };
    } catch (erreur) {
      console.warn("Explosion audio indisponible :", erreur);
    }
  }

  function fanfare() {
    if (!actif || !contexte) return;

    const melodie = [523, 659, 784, 1047, 784, 1047, 1319];

    melodie.forEach((frequence, index) => {
      note(frequence, 0.4, index * 0.16, "triangle", 0.14);
    });

    [262, 330, 392, 523].forEach((frequence) => {
      note(frequence, 1.6, 1.1, "sine", 0.07);
    });
  }

  function activer() {
    actif = true;
    initialiser(true);
  }

  function desactiver() {
    actif = false;
  }

  return {
    initialiser,
    activer,
    desactiver,
    explosion,
    tic: (dernier) =>
      note(dernier ? 990 : 660, 0.16, 0, "square", 0.06),
    pop: () => note(220, 0.1, 0, "triangle", 0.18),
    fanfare
  };
})();
