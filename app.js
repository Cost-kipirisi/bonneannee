
/* =====================================================
   COST AI BUSINESS — RÉVEILLON 2027
   Application principale — Version publication sa création est bonne 
===================================================== */

const MINUIT = new Date(2027, 0, 1, 0, 0, 0).getTime();

const $ = (id) => document.getElementById(id);

const auHasard = (liste) =>
  liste[Math.floor(Math.random() * liste.length)];

const etat = {
  nom: "",
  voeu: "",
  effet: "tout",
  cible: MINUIT,
  tirage: 0,
  image: null,
  fichier: "",
  ecran: "accueil",
  dernierChiffre: null
};

const remplir = (texte, nom = etat.nom) =>
  String(texte).replaceAll("{nom}", nom);

let minuteries = [];
let minuterieMessage = null;
let minuterieCompte = null;
let minuteriePhrase = null;
let dernierMessage = -1;
let wakeLock = null;

// =====================================================
// NAVIGATION
// =====================================================

function afficher(ecran) {
  etat.ecran = ecran;

  document.querySelectorAll(".ecran").forEach((section) => {
    section.classList.toggle("actif", section.id === ecran);
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// =====================================================
// NOTIFICATIONS VISUELLES
// =====================================================

function message(texte) {
  const boite = $("message");
  if (!boite) return;

  boite.textContent = texte;
  boite.classList.add("visible");

  clearTimeout(minuterieMessage);

  minuterieMessage = setTimeout(() => {
    boite.classList.remove("visible");
  }, 3500);
}

// =====================================================
// ARRÊT DES ANIMATIONS
// =====================================================

function arreterLaFete() {
  minuteries.forEach(clearInterval);
  minuteries = [];

  if (typeof Effets !== "undefined") {
    Effets.effacer();
  }
}

// =====================================================
// CÉLÉBRATION
// =====================================================

function lancerLaFete() {
  arreterLaFete();

  afficher("fete");

  $("voeuAffiche").textContent = etat.voeu
    ? "« " + etat.voeu + " »"
    : "";

  $("defile").textContent = remplir(TEXTES.defile[0]);

  Son.fanfare();
  Effets.celebrer(etat.effet);

  if (navigator.vibrate) {
    navigator.vibrate([200, 100, 200, 100, 500]);
  }

  let i = 0;

  minuteries.push(
    setInterval(() => {
      i++;
      $("defile").textContent =
        remplir(TEXTES.defile[i % TEXTES.defile.length]);
    }, 2800)
  );

  minuteries.push(
    setInterval(() => {
      if (etat.effet === "feux" || etat.effet === "tout") {
        Effets.fusee();
      }
    }, 1600)
  );

  minuteries.push(
    setInterval(() => {
      if (etat.effet === "tout") {
        Effets.celebrer("confettis");
      } else if (
        etat.effet === "confettis" ||
        etat.effet === "ballons"
      ) {
        Effets.celebrer(etat.effet);
      }
    }, 9000)
  );
}

// =====================================================
// COMPTE À REBOURS
// =====================================================

function actualiser() {
  if (etat.ecran === "accueil" || etat.ecran === "fete") {
    return;
  }

  const reste = MINUIT - Date.now();

  if (reste <= 0) {
    lancerLaFete();
    return;
  }

  const total = Math.ceil(reste / 1000);

  // Les dix dernières secondes.
  if (total <= 10) {
    if (etat.ecran !== "finale") {
      afficher("finale");
    }

    if (etat.dernierChiffre !== total) {
      etat.dernierChiffre = total;

      const chiffre = $("chiffre");

      chiffre.textContent = total;

      chiffre.classList.remove("pulse");
      void chiffre.offsetWidth;
      chiffre.classList.add("pulse");

      Son.tic(total <= 3);
    }

    return;
  }

  if (etat.ecran !== "decompte") {
    afficher("decompte");
  }

  const valeurs = {
    jours: Math.floor(total / 86400),
    heures: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    secondes: total % 60
  };

  for (const [id, valeur] of Object.entries(valeurs)) {
    $(id).textContent = String(valeur).padStart(2, "0");
  }
}

// =====================================================
// DÉMARRAGE
// =====================================================

function demarrer() {
  etat.cible = MINUIT;
  etat.dernierChiffre = null;

  if (Date.now() >= MINUIT) {
    lancerLaFete();
    return;
  }

  arreterLaFete();
  afficher("decompte");
  actualiser();
}

// =====================================================
// ÉCRAN ALLUMÉ
// =====================================================

async function garderEcranAllume() {
  if (!("wakeLock" in navigator)) return;

  try {
    if (wakeLock) {
      await wakeLock.release().catch(() => {});
    }

    wakeLock = await navigator.wakeLock.request("screen");

    wakeLock.addEventListener("release", () => {
      wakeLock = null;
    });
  } catch (erreur) {
    wakeLock = null;
  }
}

// =====================================================
// AFFICHAGE DU NOM
// =====================================================

function afficherNom() {
  document.querySelectorAll("[data-nom]").forEach((element) => {
    element.textContent = etat.nom;

    element.style.setProperty(
      "--n",
      Math.min(Math.max(etat.nom.length, 3), 10)
    );
  });
}

// =====================================================
// PANNEAU MODAL
// =====================================================

function ouvrirPanneau(vue) {
  ["formAmi", "resultatAmi", "apercu"].forEach((id) => {
    const element = $(id);
    element.hidden = id !== vue;
  });

  $("panneau").hidden = false;
  $("panneau").scrollTop = 0;
}

function fermerPanneau() {
  $("panneau").hidden = true;
}

// =====================================================
// GESTION DES IMAGES
// =====================================================

function telechargementPossible() {
  const ua = navigator.userAgent;

  const local = [
    "localhost",
    "127.0.0.1"
  ].includes(location.hostname);

  return !(
    /Android/i.test(ua) &&
    (/\bwv\b/.test(ua) || local)
  );
}

function montrerImage(canvas, fichier, avecTirage) {
  if (!canvas || typeof canvas.toDataURL !== "function") {
    message("Impossible de créer cette image.");
    return;
  }

  etat.image = canvas;
  etat.fichier = fichier;

  $("image").src = canvas.toDataURL("image/png");

  const possible = telechargementPossible();

  $("btnTelecharger").hidden = !possible;
  $("btnPartagerImage").hidden = false;
  $("btnRetirer").hidden = !avecTirage;

  $("aideImage").textContent = possible
    ? ""
    : "Pour enregistrer cette image, ouvre le site dans Chrome ou fais une capture d'écran.";

  ouvrirPanneau("apercu");
}

function montrerPropheties() {
  montrerImage(
    Cartes.propheties(etat.nom, etat.tirage),
    "propheties-2027.png",
    true
  );
}

function telecharger() {
  if (!etat.image) return;

  if (!etat.image.toBlob) {
    message("Téléchargement non disponible sur ce navigateur.");
    return;
  }

  etat.image.toBlob((blob) => {
    if (!blob) {
      message("Impossible de préparer l'image.");
      return;
    }

    const lien = document.createElement("a");
    const url = URL.createObjectURL(blob);

    lien.href = url;
    lien.download = etat.fichier;

    document.body.appendChild(lien);
    lien.click();
    lien.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1500);

    message("Ta carte est prête !");
  }, "image/png");
}

async function partagerImage() {
  if (!etat.image) return;

  if (!etat.image.toBlob) {
    message("Partage d'image indisponible.");
    return;
  }

  etat.image.toBlob(async (blob) => {
    if (!blob) {
      message("Impossible de préparer l'image.");
      return;
    }

    try {
      const fichier = new File(
        [blob],
        etat.fichier,
        { type: "image/png" }
      );

      if (
        !navigator.share ||
        !navigator.canShare ||
        !navigator.canShare({ files: [fichier] })
      ) {
        message("Le partage d'image n'est pas pris en charge ici.");
        return;
      }

      await navigator.share({
        files: [fichier],
        title: "Bonne année 2027 !"
      });

    } catch (erreur) {
      if (erreur.name !== "AbortError") {
        message("Le partage n'a pas pu être effectué.");
      }
    }
  }, "image/png");
}

// =====================================================
// LIEN DU SITE
// =====================================================

function lienDuSite() {
  if (CONFIG.lienDuSite) {
    return CONFIG.lienDuSite;
  }

  const local = [
    "localhost",
    "127.0.0.1",
    ""
  ].includes(location.hostname);

  return location.protocol.startsWith("http") && !local
    ? location.origin + location.pathname
    : "";
}

// =====================================================
// MESSAGE POUR UN AMI
// =====================================================

function creerMessageAmi() {
  const ami = $("nomAmi").value.trim();
  const moi = $("monNom").value.trim();

  if (!ami || !moi) {
    message("Écris les deux noms 🙂");
    return;
  }

  let index;

  do {
    index = Math.floor(Math.random() * TEXTES.ami.length);
  } while (
    index === dernierMessage &&
    TEXTES.ami.length > 1
  );

  dernierMessage = index;

  const lien = lienDuSite();

  let texte =
    `Bonne année 2027 à toi ${ami} ! 🎉\n\n` +
    `${TEXTES.ami[index]}\n\n` +
    `— ${moi}`;

  if (lien) {
    texte +=
      `\n\nCrée aussi ton propre message de nouvel an ici : ${lien}`;
  }

  $("texteAmi").value = texte;
  $("alerteLien").hidden = Boolean(lien);

  $("titreAmi").textContent = ami;

  $("titreAmi").style.setProperty(
    "--n",
    Math.min(Math.max(ami.length, 3), 10)
  );

  ouvrirPanneau("resultatAmi");
}

// =====================================================
// COPIER
// =====================================================

async function copier(texte) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texte);
    } else {
      throw new Error("Clipboard indisponible");
    }
  } catch (erreur) {
    const zone = $("texteAmi");

    zone.value = texte;
    zone.select();

    const reussi = document.execCommand("copy");

    if (!reussi) {
      message("Appuie longuement sur le texte pour le copier.");
      return;
    }
  }

  message("Message copié !");
}

// =====================================================
// PARTAGE TEXTE
// =====================================================

async function partagerTexte(texte) {
  if (!navigator.share) {
    return copier(texte);
  }

  try {
    await navigator.share({ text: texte });
  } catch (erreur) {
    if (erreur.name !== "AbortError") {
      await copier(texte);
    }
  }
}

// =====================================================
// ACTIONS DES BOUTONS
// =====================================================

const ACTIONS = {
  fusee: () => Effets.fusee(),

  encore: () => {
    Effets.celebrer(etat.effet);
    Son.fanfare();
  },

  propheties: () => {
    montrerPropheties();
    message(auHasard(TEXTES.petitsMots));
  },

  retirer: () => {
    etat.tirage++;
    montrerPropheties();
  },

  ami: () => {
    $("monNom").value = etat.nom;
    ouvrirPanneau("formAmi");
  },

  autre: creerMessageAmi,

  whatsapp: () => {
    const texte = $("texteAmi").value;

    window.open(
      "https://wa.me/?text=" + encodeURIComponent(texte),
      "_blank",
      "noopener,noreferrer"
    );
  },

  envoyer: () => partagerTexte($("texteAmi").value),

  copier: () => copier($("texteAmi").value),

  fermer: fermerPanneau,

  telecharger,

  partagerImage,

  modifier: () => {
    arreterLaFete();
    afficher("accueil");
  },

  carte: () => {
    montrerImage(
      Cartes.voeux(etat.nom, etat.voeu),
      "carte-2027.png",
      false
    );
  },

  partager: () =>
    partagerTexte(
      `Bonne année 2027 ! 🎉 De la part de ${etat.nom}.`
    ),

  plein: async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      } else {
        message("Plein écran non disponible.");
      }
    } catch (erreur) {
      message("Le plein écran a été refusé par le navigateur.");
    }
  }
};

// =====================================================
// FORMULAIRE PRINCIPAL
// =====================================================

$("formulaire").addEventListener("submit", (e) => {
  e.preventDefault();

  const nom = $("nom").value.trim();

  if (!nom) {
    message("Écris d'abord ton nom 🙂");
    return;
  }

  const choix = new FormData(e.target);

  etat.nom = nom;
  etat.voeu = $("voeu").value.trim();
  etat.effet = choix.get("effet") || "tout";

  try {
    localStorage.setItem(
      "reveillon",
      JSON.stringify({
        nom: etat.nom,
        voeu: etat.voeu
      })
    );
  } catch (erreur) {}

  Son.initialiser($("son").checked);

  garderEcranAllume();

  afficherNom();
  actualiserPhrase();
  demarrer();
});

// =====================================================
// FORMULAIRE AMI
// =====================================================

$("formAmi").addEventListener("submit", (e) => {
  e.preventDefault();
  creerMessageAmi();
});

// =====================================================
// CHANGEMENT DE THÈME
// =====================================================

document.querySelectorAll('input[name="theme"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    document.body.dataset.theme = radio.value;
  });
});

// =====================================================
// BOUTONS
// =====================================================

document.querySelectorAll("[data-action]").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const action = ACTIONS[bouton.dataset.action];

    if (typeof action === "function") {
      action();
    }
  });
});

// =====================================================
// INTERACTION AVEC LE CIEL
// =====================================================

document.addEventListener("pointerdown", (e) => {
  if (
    etat.ecran === "accueil" ||
    e.target.closest("button, .panneau, input, textarea, label")
  ) {
    return;
  }

  if (!Effets.crever(e.clientX, e.clientY)) {
    Effets.fusee(e.clientX, e.clientY);
  }
});

// =====================================================
// CLAVIER : FERMETURE DU PANNEAU
// =====================================================

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("panneau").hidden) {
    fermerPanneau();
  }
});

// =====================================================
// REPRISE DE L'ÉCRAN ET DU COMPTE À REBOURS
// =====================================================

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    if (etat.ecran !== "accueil") {
      garderEcranAllume();
      actualiser();
    }
  }
});

// =====================================================
// RESTAURATION DES INFORMATIONS
// =====================================================

try {
  const memoire = JSON.parse(
    localStorage.getItem("reveillon")
  );

  if (memoire) {
    $("nom").value = memoire.nom || "";
    $("voeu").value = memoire.voeu || "";
  }
} catch (erreur) {}

// =====================================================
// PHRASES DU COMPTE À REBOURS
// =====================================================

let indexPhrase = 0;

function actualiserPhrase() {
  if (!$("phrase")) return;

  $("phrase").textContent = remplir(
    TEXTES.attente[indexPhrase % TEXTES.attente.length]
  );
}

// =====================================================
// INITIALISATION
// =====================================================

if (Date.now() >= MINUIT) {
  $("date").textContent = "Bienvenue en 2027";
}

actualiserPhrase();

minuteriePhrase = setInterval(() => {
  indexPhrase++;
  actualiserPhrase();
}, 8000);

minuterieCompte = setInterval(actualiser, 250);
