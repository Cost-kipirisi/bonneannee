// ==========================================
// RÉVEILLON 2027 — BIBLIOTHÈQUE DE TEXTES
// COST AI BUSINESS
//
// Variables disponibles :
// {nom} = utilisateur
// {ami} = ami(e)
// ==========================================

const TEXTES = {

  attente: [
    "{nom}, une nouvelle page de ton histoire est sur le point de s'ouvrir.",
    "{nom}, garde tes rêves vivants et prépare-toi à écrire une nouvelle histoire.",
    "{nom}, que souhaites-tu accomplir de plus beau en 2027 ?",
    "{nom}, n'oublie pas de remercier ceux qui ont rendu ton année spéciale.",
    "{nom}, les plus belles opportunités commencent parfois par un simple premier pas.",
    "{nom}, prépare ton cœur à accueillir une nouvelle année.",
    "{nom}, que 2027 soit remplie de projets inspirants et de belles surprises.",
    "{nom}, chaque nouvelle année est une occasion de recommencer avec espoir.",
    "{nom}, pense à toutes les personnes à qui tu souhaites transmettre tes vœux.",
    "{nom}, les dernières secondes de 2026 approchent...",
    "{nom}, que la paix, la sagesse et le courage t'accompagnent.",
    "{nom}, une nouvelle aventure se prépare. Es-tu prêt ?",
    "{nom}, que tes efforts portent leurs fruits en 2027.",
    "{nom}, transforme tes idées en projets et tes projets en réalisations.",
    "{nom}, prends un instant pour imaginer ton plus beau chapitre de 2027."
  ],

  defile: [
    "Bonne année, {nom} ! 🎉",
    "{nom}, que la paix t'accompagne chaque jour.",
    "Bonana, {nom} ! ✨",
    "{nom}, que tes grands projets prennent vie.",
    "Heri ya mwaka mpya, {nom} !",
    "{nom}, santé, joie et bonheur pour toi et les tiens.",
    "Happy New Year, {nom} ! 🎆",
    "{nom}, que chaque mois t'apporte une bonne nouvelle.",
    "Feliz año nuevo, {nom} !",
    "{nom}, que 2027 soit une année de belles victoires.",
    "Nouvelle année, nouvelles possibilités, {nom} !",
    "{nom}, avance avec courage et confiance.",
    "Que les portes de nouvelles opportunités s'ouvrent à toi.",
    "{nom}, fais de cette année une belle histoire.",
    "365 nouvelles occasions de grandir et de réussir !",
    "{nom}, que ton travail porte de beaux fruits.",
    "Que la joie trouve toujours sa place dans ton quotidien.",
    "{nom}, ose apprendre, créer et construire.",
    "Que cette année soit remplie de souvenirs inoubliables.",
    "2027 : un nouveau départ, de nouveaux horizons !"
  ],

  ami: [
    "Que cette année t'apporte la paix du cœur, la santé et mille raisons de sourire. Merci d'être là.",
    "Tu es une personne précieuse. Que 2027 t'apporte de belles occasions de grandir et de réussir.",
    "Que tes rêves deviennent des projets, et tes projets des réussites. Je serai là pour applaudir.",
    "Douze mois de joie, cinquante-deux semaines d'espérance et 365 jours de belles surprises : voilà ce que je te souhaite.",
    "Que Dieu te protège, te guide et t'accorde la sagesse nécessaire pour avancer.",
    "On a partagé des moments, des souvenirs et des expériences. Que 2027 nous réserve encore de belles histoires.",
    "Que la paix entre dans ta maison, que la joie accompagne tes journées et que l'espoir ne te quitte jamais.",
    "Une personne comme toi mérite une année remplie de belles opportunités. Bonne année !",
    "Que chaque matin de 2027 t'apporte du courage et chaque soir une raison de dire merci.",
    "Nouvelle année, même amitié, mais encore plus de beaux souvenirs à construire.",
    "Je te souhaite une année remplie de santé, de sérénité, de réussite et de bonheur.",
    "Que les difficultés deviennent des occasions d'apprendre et que tes efforts donnent de beaux résultats.",
    "Que cette nouvelle année t'apporte la force de poursuivre tes ambitions et la patience de construire tes rêves.",
    "Merci pour ta présence et pour les bons moments partagés. Que 2027 soit magnifique pour toi !",
    "Je te souhaite des rencontres sincères, des projets inspirants et beaucoup de raisons de sourire.",
    "Que Dieu bénisse tes projets, protège tes proches et remplisse ton année de grâce.",
    "Que cette année soit une nouvelle occasion de découvrir tes capacités et de réaliser de belles choses.",
    "Je te souhaite une année lumineuse, riche en apprentissages, en amitié et en réussites.",
    "Que 2027 soit pour toi une année de paix, de progrès et de belles découvertes.",
    "Peu importe les défis, continue d'avancer avec courage. Je te souhaite le meilleur !"
  ],

  propheties: [
    "de paix",
    "de bonheur",
    "de richesse et de compassion",
    "de réalisation des grands projets",
    "de bénédiction",
    "de grâce",
    "de santé",
    "d'amour",
    "de réussite",
    "de joie",
    "de sagesse",
    "de prospérité",
    "de nouvelles opportunités",
    "d'amitiés sincères",
    "de courage",
    "de protection",
    "d'harmonie en famille",
    "de sérénité",
    "de faveur",
    "d'abondance",
    "de victoire",
    "d'inspiration",
    "d'espérance",
    "de belles surprises",
    "de confiance",
    "d'élévation",
    "de force",
    "de gratitude",
    "de restauration",
    "de créativité",
    "de découvertes",
    "de progrès",
    "de discipline",
    "de nouvelles rencontres",
    "de bonnes nouvelles",
    "de patience",
    "de détermination",
    "de paix intérieure",
    "de réussite professionnelle",
    "de projets accomplis",
    "de nouvelles expériences",
    "de lumière",
    "de réconciliation",
    "de stabilité",
    "de belles collaborations",
    "de sages décisions",
    "de joie partagée",
    "de moments inoubliables"
  ],

  petitsMots: [
    "✨ Prophéties générées pour toi !",
    "Que tout ce qui est bon s'accomplisse !",
    "Ton année commence sous le signe de l'espoir.",
    "Une nouvelle année, de nouvelles possibilités.",
    "Garde confiance en tes projets !",
    "Que 2027 te réserve de belles surprises.",
    "Chaque mois est une nouvelle opportunité.",
    "Crois en tes capacités et avance.",
    "Que cette année soit lumineuse !",
    "Le meilleur se construit aussi avec patience.",
    "Fais de chaque jour une occasion de progresser.",
    "Une année pour apprendre, créer et réussir."
  ],

  citations: [
    "Les grandes réalisations commencent par de petites décisions.",
    "Chaque nouveau départ est une occasion de faire mieux.",
    "La patience et la persévérance construisent de belles histoires.",
    "N'arrête jamais d'apprendre et de croire en tes projets.",
    "L'avenir se construit avec les actions d'aujourd'hui."
  ]

};
