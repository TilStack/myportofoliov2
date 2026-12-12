/** Articles publiés sur ce site (page /blog/<slug>). Texte français, repris tel quel de la version rédigée par Israel. */

export interface Inline { t: string; b?: boolean; i?: boolean; code?: boolean; href?: string; }

export type Block =
  | { type: 'p' | 'h2'; content: Inline[] }
  | { type: 'ul' | 'ol'; items: Inline[][] }
  | { type: 'img'; src: string; alt: string }
  | { type: 'code'; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  /** Date de publication (AAAA-MM-JJ). */
  date: string;
  readTime: number;
  cover: { src: string; alt: string };
  /** Image de partage 1200×630 (générée par `npm run images`). */
  ogImage: string;
  blocks: Block[];
}

const otadex: BlogPost = {
  slug: 'otadex-de-l-idee-au-play-store',
  title: "OTADEX : de l'idée au Play Store avec une IA comme coéquipière",
  description: "Comment un personnage d'animé inconnu m'a mené à créer OTADEX, depuis le Cameroun, et à franchir le mur de Google Play.",
  date: '2026-11-27',
  readTime: 9,
  cover: {"src": "images/blog/couverture-otadex.webp", "alt": "Couverture : De l'idée au Play Store, avec le logo OTADEX et la photo de l'auteur"},
  ogImage: 'assets/og/blog/otadex.jpg',
  blocks: [
    {"type": "p", "content": [{"t": "Tu veux savoir ce qui a été le plus dur quand j'ai créé mon application ? Pas un bug. Pas une ligne de code. 😅 C'était d'obtenir mon compte développeur Google Play."}]},
    {"type": "p", "content": [{"t": "Et mon plus grand moment de fierté ? Le jour où cette porte s'est enfin ouverte, puis le jour où l'application a été publiée. 🎉"}]},
    {"type": "p", "content": [{"t": "Voici l'histoire d'"}, {"t": "OTADEX", "b": true}, {"t": " 🌀, une encyclopédie de personnages d'animés que j'ai construite "}, {"t": "en solo"}, {"t": ", depuis le Cameroun 🇨🇲, avec un coéquipier un peu particulier : une IA nommée Claude. 🤖 Installe-toi. ☕"}]},
    {"type": "h2", "content": [{"t": "📜 Chapitre 1 : un document sous le bras"}]},
    {"type": "p", "content": [{"t": "Tout commence devant un animé. 📺 Un personnage apparaît, et impossible de savoir qui c'est. Pour entendre son nom et en apprendre plus sur lui, je dois retourner fouiller dans les épisodes. ⏪"}]},
    {"type": "p", "content": [{"t": "C'était un personnage secondaire, de ceux dont la fiche n'a jamais vraiment été remplie. Je cherche sur Internet, et une question s'installe : pourquoi n'existe-t-il pas une plateforme qui me donne ça directement ? 💡"}]},
    {"type": "p", "content": [{"t": "Il y avait une deuxième raison, plus profonde. Je suis un passionné d'animés, et je voulais que quelque chose sorte de l'Afrique. 🌍 Qu'un Africain produise ce qu'on a l'habitude de voir venir du Japon ou de Corée : une marque africaine dans le monde des animés."}]},
    {"type": "p", "content": [{"t": "12 avril 2026. J'ouvre une conversation avec Claude, et je n'arrive pas les mains vides. Dans mes bagages : un document qui décrit mon rêve, une encyclopédie des animés japonais, coréens, chinois et des webtoons. 📚"}]},
    {"type": "p", "content": [{"t": "Son nom ? "}, {"t": "Otaku", "b": true}, {"t": " (le passionné) + "}, {"t": "dex", "b": true}, {"t": " (comme le Pokédex). OTADEX. Attrapez-les tous, mais version personnages d'animés. 😏"}]},
    {"type": "p", "content": [{"t": "L'objectif : conquérir le Cameroun d'abord, l'Afrique francophone ensuite, et le monde après. 🌍 Rien que ça."}]},
    {"type": "img", "src": "images/blog/accueil-otadex.webp", "alt": "L'écran de démarrage et l'écran de connexion d'OTADEX"},
    {"type": "h2", "content": [{"t": "🗺️ Chapitre 2 : la carte avant le voyage"}]},
    {"type": "p", "content": [{"t": "Mon réflexe aurait pu être de coder tout de suite. Mauvaise idée. 🙅"}]},
    {"type": "p", "content": [{"t": "Claude lit mon document et me bombarde de questions. D'où viendront les données ? Les images ? On paie en quelle monnaie ? Quelle place pour l'IA ? Plus d'une fois, ma réponse a été : « Je n'y ai pas réfléchi. » 🤷"}]},
    {"type": "p", "content": [{"t": "Et c'est là que la magie opère. ✨ De ces questions sort un vrai cahier des charges, avec trois rangs tout droit sortis du monde ninja 🥷 : "}, {"t": "Genin", "b": true}, {"t": " (gratuit), "}, {"t": "Jonin", "b": true}, {"t": " et "}, {"t": "Kage", "b": true}, {"t": ". "}, {"t": "Le design de l'application, c'est moi qui l'ai fait, puis je l'ai amélioré avec Claude et sur Figma"}, {"t": ". 🎨"}]},
    {"type": "p", "content": [{"t": "Sur le papier, il y avait tout : chatbot, génération d'images, récompenses. Spoiler : tout n'a pas survécu. 👀"}]},
    {"type": "img", "src": "images/blog/trois-rangs.webp", "alt": "Les thèmes des rangs Genin, Jonin et Kage"},
    {"type": "h2", "content": [{"t": "🤝 Chapitre 3 : du code en solo au partenariat"}]},
    {"type": "p", "content": [{"t": "Au départ, je code moi-même. 💻 Et plus j'avance, plus je me rends compte que je perds du temps et que mon architecture est bâclée. 😬"}]},
    {"type": "p", "content": [{"t": "Alors je demande de l'aide à "}, {"t": "Claude Code", "b": true}, {"t": ". C'est comme ça que notre partenariat commence : il améliore, il corrige, il prend en charge une partie du travail pendant que j'en fais une autre. Le projet reste le mien."}]},
    {"type": "p", "content": [{"t": "À côté, une conversation avec Claude m'aide à réfléchir : découper le travail, mener l'enquête, préparer"}, {"t": " de"}, {"t": "s"}, {"t": " c"}, {"t": "onsignes. 🧠 Quand quelque chose cloche, l"}, {"t": "a boucle ressembl"}, {"t": "e souven"}, {"t": "t à ça :"}]},
    {"type": "ol", "items": [[{"t": "📱 Je teste sur mon téléphone."}], [{"t": "📸 J'envoie des captures de ce qui cloche."}], [{"t": "📝 Claude rédige une consigne."}], [{"t": "⌨️ Je la colle dans Claude Code."}], [{"t": "🔁 Je rapporte le résultat, et on recommence."}]]},
    {"type": "p", "content": [{"t": "Deux fichiers servaient de mémoire au projet, "}, {"t": "OTADEX_CONTEXT.md", "code": true}, {"t": " et "}, {"t": "OTADEX_PROGRESS.md", "code": true}, {"t": ". Sans eux, chaque session repartait de zéro. 🧩"}]},
    {"type": "p", "content": [{"t": "Un détail qu'on oublie souvent : tout ça a un budget. 💸 "}, {"t": "En"}, {"t": " mai, je finis par écrire : « Ce prompt n'est-il pas trop long, j'ai des tokens à respecter » Message reçu : les consignes ont fondu."}]},
    {"type": "h2", "content": [{"t": "🧱 Chapitre 4 : en mai, fais ce qu'il te plaît… ou pas"}]},
    {"type": "p", "content": [{"t": "15 avril : premier commit. 🚀 L'euphorie. Puis arrive le mois de mai."}]},
    {"type": "p", "content": [{"t": "💳 "}, {"t": "Premier mur.", "b": true}, {"t": " Les images devaient aller sur Firebase Storage. Verdict : « Storage a besoin de paiement de carte ce que je n'ai pas ». Fin de la discussion. Les images déménagent sur GitHub."}]},
    {"type": "p", "content": [{"t": "👻 "}, {"t": "Deuxième mur, les personnages fantômes.", "b": true}, {"t": " Trois sources de données cohabitent : AniList (une base publique d'animés), des données factices et ma propre base, Firestore. Résultat : des personnages que je n'ai jamais ajoutés s'affichent. Je craque : « Merci, j'ai comme impression de tourner en rond. » 😮‍💨 Le remède a été radical : une seule source, Firestore."}]},
    {"type": "p", "content": [{"t": "🔒 "}, {"t": "Troisième mur, la forteresse.", "b": true}, {"t": " Une version met tellement de restrictions aux utilisateurs gratuits que je réagis : « Ce travail m'a plutôt gâché tout l'ancien travail. » Personne ne reste dans une application qui l'empêche de voir ce qu'il est venu voir."}]},
    {"type": "p", "content": [{"t": "🔧 Et le reste a suivi : notifications chez OneSignal, licences vendues sur Chariow. Du plan technique de départ, Flutter et Firebase ont tenu bon, mais beaucoup d'autres choix ont sauté."}]},
    {"type": "h2", "content": [{"t": "🐉 Chapitre 5 : le boss final s'appelle Google Play"}]},
    {"type": "p", "content": [{"t": "Dans tout bon animé, il y a un ennemi qu'on ne bat pas du premier coup. Le mien n'avait ni cape ni épée. Il disait simplement : "}, {"t": "identité non vérifiée", "b": true}, {"t": ". ⛔"}]},
    {"type": "p", "content": [{"t": "L'application pouvait être prête, elle n'irait nulle part. Je rassemble des justificatifs, je fais un recours. Mon ticket en français est fermé sans solution. 😶 Claude m'aide à le refaire en anglais. Mi-juin, après plus de trois semaines, je prépare un post LinkedIn pour appeler à l'aide. Fin août, j'écris encore : « Ça n'a toujours pas marché. » ⏳"}]},
    {"type": "p", "content": [{"t": "Passeport, carte d'identité, permis de conduire : j'avais déjà tout ça, et rien ne marchait. 🪪"}]},
    {"type": "p", "content": [{"t": "Je suis chrétien, et cette histoire ne serait pas complète sans ça : avant la tentative suivante, j'ai pris un moment de prière. 🙏"}]},
    {"type": "p", "content": [{"t": "Ensuite, j'ai envoyé un document auquel on ne pense pas forcément : une facture bancaire, émise par ma banque. Et c'est ça qui a marché. 🧾"}]},
    {"type": "p", "content": [{"t": "La porte s'ouvre enfin. 🔓 Tu crois que c'est fini ? Le boss avait d'autres phases :"}]},
    {"type": "ul", "items": [[{"t": "💰 "}, {"t": "Les paiements", "b": true}, {"t": " : Google impose sa facturation pour les services numériques. J'ai désactivé les offres payantes dans l'application."}], [{"t": "❌ "}, {"t": "Un rejet", "b": true}, {"t": " : une déclaration mal remplie exigeait un compte d'organisation."}], [{"t": "🖼️ "}, {"t": "Les permissions", "b": true}, {"t": " : l'accès aux photos a laissé place au sélecteur du système."}], [{"t": "👥 "}, {"t": "Le test fermé", "b": true}, {"t": " : 12 testeurs inscrits pendant 14 jours. Au départ ? Zéro. Au 11e jour : pile 12, et 15 installations dont 13 au Cameroun. 🇨🇲"}]]},
    {"type": "p", "content": [{"t": "Puis un jour, j'écris"}, {"t": " à Claude, l'air de rien"}, {"t": " : « Oui, en passant, la mise en production a été validée. » 🎉🎉🎉 Boss vaincu. OTADEX est sur le Play Store."}]},
    {"type": "h2", "content": [{"t": "💬 Chapitre 6 : le message qui change tout"}]},
    {"type": "p", "content": [{"t": "Publier n'est pas la fin. C'est le moment où de vraies personnes touchent à ton travail. 👀"}]},
    {"type": "p", "content": [{"t": "Un testeur m'écrit : « Vu que ce n'est pas tout le monde qui peut écrire les noms japonais des animes l'appli ne pourra pas forcément les renvoyer vers la page que ils veulent »"}]},
    {"type": "p", "content": [{"t": "Bim. 💡 Il avait raison, et aucun cahier des charges ne l'avait vu venir. Aujourd'hui, la recherche montre des portraits dès la deuxième lettre, pardonne les fautes, reconnaît les variantes japonaises et demande « vouliez-vous dire ? ». On reconnaît un visage bien plus vite qu'on n'écrit un nom. 🔍"}]},
    {"type": "h2", "content": [{"t": "📱 Chapitre 7 : l'écran noir"}]},
    {"type": "p", "content": [{"t": "Fin novembre, coup du sort : l'afficheur de mon téléphone lâche. Plus rien. Du noir. 🖤 Mon outil de test principal vient de rendre l'âme. Solution : un émulateur Android sur mon ordinateur, et on continue."}]},
    {"type": "p", "content": [{"t": "C'est là que je regarde la page de recherche avec un œil sévère : « elle est un peu trop statique et on sent rapidement que c'est l'IA ». 😬 Les carrés de couleur deviennent des vignettes illustrées, les tendances deviennent des affiches classées 1, 2, 3."}]},
    {"type": "img", "src": "images/blog/recherche-avant-apres.webp", "alt": "La page de recherche avant et après"},
    {"type": "p", "content": [{"t": "Puis la barre du bas y passe. Trop basique. J'envoie une image de référence et je précise : l'onglet actif, ce sera un "}, {"t": "hexagone", "b": true}, {"t": " ⬢, pas un cercle."}]},
    {"type": "img", "src": "images/blog/barre-du-bas.webp", "alt": "Trois versions de la barre de navigation du bas"},
    {"type": "p", "content": [{"t": "Ma découverte : l'IA produit vite quelque chose de correct. Pour obtenir quelque chose qui a du "}, {"t": "caractère", "b": true}, {"t": ", il faut oser dire non, plusieurs fois, avec des exemples. 🎯"}]},
    {"type": "h2", "content": [{"t": "🚨 Chapitre 8 : la panne sèche"}]},
    {"type": "p", "content": [{"t": "25 novembre. Le quota gratuit de Firebase saute : 50 000 lectures par jour, partagées entre l'application et le site. Je ne comprends pas. Avec une cinquantaine de personnes, comment est-ce possible ? 🤯"}]},
    {"type": "p", "content": [{"t": "L'enquête aboutit à deux parades. La recherche garde le catalogue en mémoire pendant 24 heures. Le site lit une copie locale des données au lieu d'interroger la base à chaque visite. 🛠️"}]},
    {"type": "p", "content": [{"t": "La morale : « gratuit » veut dire « gratuit "}, {"t": "jusqu'à une limite", "b": true}, {"t": " ». Compte tes lectures avant que tes utilisateurs ne le fassent pour toi. 📊"}]},
    {"type": "h2", "content": [{"t": "⚖️ Chapitre 9 : mon coéquipier n'est pas parfait"}]},
    {"type": "p", "content": [{"t": "Soyons honnêtes, sinon cette histoire ne sert à personne."}]},
    {"type": "p", "content": [{"t": "💪 "}, {"t": "Ses super-pouvoirs", "b": true}, {"t": " : transformer une idée floue en plan, me guider dans des consoles inconnues, écrire vite, remonter la piste d'un bug quand je ne savais pas où chercher."}]},
    {"type": "p", "content": [{"t": "🙈 "}, {"t": "Ses ratés", "b": true}, {"t": " :"}]},
    {"type": "ul", "items": [[{"t": "Des corrections annoncées mais pas testées jusqu'au bout : l'application lisait encore des données factices après plusieurs sessions."}], [{"t": "Un filigrane noté « déjà fait » qui n'existait pas."}], [{"t": "Une fiche Play Store qui vantait des fonctions absentes de l'application."}], [{"t": "Toute une procédure de renommage lancée parce que je croyais avoir supprimé mon application, sans me faire vérifier d'abord."}]]},
    {"type": "p", "content": [{"t": "🙋"}, {"t": " "}, {"t": "Ce qui restait à moi", "b": true}, {"t": " : "}, {"t": "coder ma part, concevoir le design, "}, {"t": "tester, dire non, fournir les images et les données, tenir face à Google, et décider ce qu'OTADEX devait être."}]},
    {"type": "p", "content": [{"t": "Et puis, vers les derniers instants, j'ai laissé Claude travailler. Maintenant, je supervise. 👀 Ça me fait peur, mais j'avance avec l'actualité."}]},
    {"type": "p", "content": [{"t": "Un jour, alors que tout semblait « validé », j'ai écrit ceci : « Tout marche d'apres tes dires et claude code, mais si l'utilisateur ne peut pas tester, comment fera t'il. » Garde cette phrase près de ton clavier. ⌨️"}]},
    {"type": "h2", "content": [{"t": "🎒 Le butin : ce que j'emporte avec moi"}]},
    {"type": "p", "content": [{"t": "Si tu commences ton aventure aujourd'hui :"}]},
    {"type": "ol", "items": [[{"t": "🪪 "}, {"t": "Ouvre ton compte développeur tôt.", "b": true}, {"t": " Vérification et test fermé peuvent durer plus longtemps que le code."}], [{"t": "👥 "}, {"t": "Recrute plus de 12 testeurs.", "b": true}, {"t": " Un seul départ peut te faire passer sous le seuil."}], [{"t": "🗃️ "}, {"t": "Une seule source de données.", "b": true}, {"t": " Les données factices, dehors, vite."}], [{"t": "📱 "}, {"t": "Teste sur un appareil.", "b": true}, {"t": " « Zéro erreur d'analyse » ne veut pas dire que ça marche."}], [{"t": "🩺 "}, {"t": "Diagnostic d'abord, correction ensuite", "b": true}, {"t": ", et vérifie ce que l'IA affirme."}], [{"t": "🔑 "}, {"t": "Jamais de clé secrète dans une application mobile.", "b": true}, {"t": " On peut l'en extraire."}], [{"t": "💳 "}, {"t": "Repère ce qui exige une carte bancaire", "b": true}, {"t": " avant de choisir un service."}], [{"t": "📢 "}, {"t": "N'annonce que ce qui existe", "b": true}, {"t": " dans ta fiche et tes formulaires."}]]},
    {"type": "h2", "content": [{"t": "🌅 Épilogue (provisoire)"}]},
    {"type": "p", "content": [{"t": "Du 15 avril au 27 novembre 2026 : "}, {"t": "228 commits", "b": true}, {"t": ", "}, {"t": "18 animés", "b": true}, {"t": ", "}, {"t": "334 personnages", "b": true}, {"t": ", un site web, "}, {"t": "otadex.tilstack.me", "href": "https://otadex.tilstack.me"}, {"t": ", et une newsletter qui se prépare. 📬"}]},
    {"type": "p", "content": [{"t": "Et OTADEX n'est qu'une première porte. 🚪 Son ouverture va me permettre d'en ouvrir d'autres : de nouvelles applications, aussi intéressantes les unes que les autres. 🚀"}]},
    {"type": "p", "content": [{"t": "L'histoire n'est pas finie, et c'est tant mieux. Si tu aimes les animés, essaie OTADEX 🌀 et dis-moi ce qui manque. La dernière fois qu'un testeur l'a fait, la recherche a changé pour toujours. 😉"}]},
    {"type": "p", "content": [{"t": "Et toi, quel a été ton boss final sur un projet ? Raconte-le-moi ", "i": true}, {"t": "sur LinkedIn", "href": "https://www.linkedin.com/in/israel-tientcheu/"}, {"t": ". 👇"}]},
  ],
};

const methode: BlogPost = {
  slug: 'de-l-idee-a-la-production-avec-l-ia',
  title: "De l'idée à la production : crée ton application avec l'IA",
  description: "L'IA écrit du code vite. Mais ton application vaut ce que tu décides avant, pendant et après.",
  date: '2026-11-30',
  readTime: 3,
  cover: {"src": "images/blog/methode-couverture.webp", "alt": "Couverture : créer une app avec l'IA"},
  ogImage: 'assets/og/blog/methode.jpg',
  blocks: [
    {"type": "p", "content": [{"t": "L'IA écrit du code vite. ⚡ Mais ton application vaut ce que tu décides avant, pendant et après."}]},
    {"type": "p", "content": [{"t": "Le 28 novembre, pour ma quatrième année avec le "}, {"t": "DevFest Douala", "href": "https://gdg.community.dev/events/details/google-gdg-douala-presents-devfest-douala-2026-creer-securiser-faire-evoluer-les-developpeurs-et-les-createurs-a-lere-agentique/"}, {"t": ", j'ai "}, {"t": "retenu une méthode. La voici, avec la façon do"}, {"t": "nt je te propose de l'appliquer. Installe-toi. ☕"}]},
    {"type": "img", "src": "images/blog/methode-devfest-2026.webp", "alt": "Au DevFest Douala 2026"},
    {"type": "img", "src": "images/blog/methode-1-parcours.webp", "alt": "Les cinq étapes, de l'idée à la production"},
    {"type": "h2", "content": [{"t": "💡 1. Une idée qui tient en une phrase"}]},
    {"type": "p", "content": [{"t": "La règle"}, {"t": " : pas d'idée trop générale, pas de marché qui ne paie pas, et un seul facteur qui te différencie sans réduire ce marché."}]},
    {"type": "img", "src": "images/blog/methode-2-idee.webp", "alt": "L'idée en une phrase à compléter"},
    {"type": "p", "content": [{"t": "Mon conseil : écris « Pour [qui], qui [quel problème], mon application [quoi], et contrairement à [l'existant], elle [une seule différence]. » Puis fais-toi interroger :"}]},
    {"type": "code", "text": "Voici mon idée : [phrase]. Interroge-moi, question par question, sur les utilisateurs,\nle paiement, les données, les cas d'erreur et la différence avec l'existant.\nEnsuite, écris SPEC.md. N'écris aucun code."},
    {"type": "h2", "content": [{"t": "🥊 2. Challenge l'IA"}]},
    {"type": "p", "content": [{"t": "La règle"}, {"t": " : demande-lui toutes les entrées possibles du produit, interdis-lui de te flatter, et vérifie qu'elle gère les erreurs et les échecs."}]},
    {"type": "code", "text": "Ne me flatte pas. Lis SPEC.md et attaque-le.\nListe les entrées possibles : saisie vide, texte énorme, fautes, double clic, hors connexion,\nréseau lent, session expirée. Pour chacune, dis ce que voit l'utilisateur.\nDonne les trois raisons les plus probables d'un échec. Ne modifie encore aucun fichier."},
    {"type": "img", "src": "images/blog/methode-3-echecs.webp", "alt": "Huit cas d'erreur à tester"},
    {"type": "p", "content": [{"t": "Et quand elle répond « c'est fait », demande la preuve : le résultat du test ou une capture. 👀"}]},
    {"type": "h2", "content": [{"t": "🎨 3. Challenge les interfaces"}]},
    {"type": "p", "content": [{"t": "La règle"}, {"t": " : itère sur ce qu'il faut garder et ce qu'il ne faut pas faire, jusqu'à ce que l'IA suive ton style. Donne une référence et sois précis : « l'onglet actif est un hexagone, pas un cercle » vaut mieux que « rends ça plus joli »."}]},
    {"type": "img", "src": "images/blog/barre-du-bas.webp", "alt": "La barre du bas d'OTADEX en trois versions"},
    {"type": "h2", "content": [{"t": "🧱 4. Construis par petits pas"}]},
    {"type": "ol", "items": [[{"t": "Une seule fonctionnalité à la fois."}], [{"t": "Un test ou une analyse du code."}], [{"t": "Un essai sur un téléphone ou un émulateur."}], [{"t": "Un enregistrement avec git."}]]},
    {"type": "h2", "content": [{"t": "🔐 5. En production : garde tes clés"}]},
    {"type": "p", "content": [{"t": "La règle"}, {"t": " : ne mets pas les clés dans l'application. Ce que tu livres peut être fouillé. Une clé secrète reste sur un serveur, et une clé exposée se remplace."}]},
    {"type": "img", "src": "images/blog/methode-4-cles.webp", "alt": "La clé secrète reste sur le serveur"},
    {"type": "p", "content": [{"t": "Le bonus ⚡", "b": true}, {"t": " : un cache réduit les tokens consommés quand ton application appelle une IA. Une question déjà traitée reçoit la réponse enregistrée."}]},
    {"type": "img", "src": "images/blog/methode-5-cache.webp", "alt": "Le principe du cache de réponses"},
    {"type": "h2", "content": [{"t": "🌀 L'exemple : OTADEX"}]},
    {"type": "p", "content": [{"t": "OTADEX est mon encyclopédie de personnages d'animés, publiée sur Google Play (Flutter, Riverpod, go_router, Firebase). Je l'ai commencée seul, puis une IA est devenue mon partenaire. La méthode, je l'ai formulée après, au DevFest. Voici ce qu'OTADEX illustre :"}]},
    {"type": "ul", "items": [[{"t": "L'idée", "b": true}, {"t": " : un personnage secondaire dont je ne trouvais pas le nom."}], [{"t": "Les cas d'échec", "b": true}, {"t": " : tout le monde ne sait pas écrire les noms japonais, donc la recherche pardonne les fautes."}], [{"t": "Les interfaces", "b": true}, {"t": " : la page de recherche, trop statique, a été refaite."}], [{"t": "Les limites", "b": true}, {"t": " : le quota gratuit de Firebase dépassé un jour, puis un cache de 24 heures."}], [{"t": "La publication", "b": true}, {"t": " : les nouveaux comptes personnels doivent réunir "}, {"t": "12 testeurs pendant 14 jours", "href": "https://support.google.com/googleplay/android-developer/answer/14151465"}, {"t": "."}]]},
    {"type": "img", "src": "images/blog/recherche-avant-apres.webp", "alt": "La page de recherche d'OTADEX avant et après"},
    {"type": "p", "content": [{"t": "Découvre "}, {"t": "OTADEX", "href": "https://otadex.tilstack.me"}, {"t": " et "}, {"t": "son histoire complète", "href": "https://tilstack.me/blog/otadex-de-l-idee-au-play-store"}, {"t": "."}]},
    {"type": "h2", "content": [{"t": "🎒 À toi"}]},
    {"type": "p", "content": [{"t": "Quelle étape sautes-tu le plus souvent ? Raconte-le-moi "}, {"t": "sur LinkedIn", "href": "https://www.linkedin.com/in/israel-tientcheu/"}, {"t": ". 👇"}]},
    {"type": "p", "content": [{"t": "Israël Tientcheu, formateur chrétien et ingénieur logiciel.", "i": true}]},
  ],
};

const flyers: BlogPost = {
  slug: 'flyers-pro-avec-l-ia-methode',
  title: "Développeur, je livre aussi des flyers",
  description: "Je suis développeur. Avec l'IA, je conçois aussi des flyers pour d'autres marchés, sans dépendre d'un designer. Trois demandes, trois résultats.",
  date: '2026-12-12',
  readTime: 1,
  cover: {"src": "images/blog/flyers-couverture.webp", "alt": "Couverture : Mes flyers pro avec l'IA, avec le flyer Fashion show et la photo de l'auteur"},
  ogImage: 'assets/og/blog/flyers.jpg',
  blocks: [
    {"type": "p", "content": [{"t": "Je suis "}, {"t": "développeur", "b": true}, {"t": ". 👨🏾‍💻 Mais un projet a souvent besoin d'une affiche, et je n'ai pas toujours un designer sous la main."}]},
    {"type": "p", "content": [{"t": "Alors je conçois mes flyers avec l'IA, pour mes projets et pour d'autres marchés : événements, mode, associations. Voici trois demandes, et ce que j'ai livré. 👇"}]},
    {"type": "h2", "content": [{"t": "🥂 Une soirée"}]},
    {"type": "p", "content": [{"t": "La demande :", "b": true}, {"t": " annoncer la soirée « Tout en blanc » de la jeunesse de Kotto-Bonamoussadi, avec la date, le prix et le dress code visibles d'un coup d'œil."}]},
    {"type": "img", "src": "images/blog/flyers-1-tout-en-blanc.webp", "alt": "Flyer de la Soirée Tout en blanc"},
    {"type": "h2", "content": [{"t": "👗 Un défilé"}]},
    {"type": "p", "content": [{"t": "La demande :", "b": true}, {"t": " donner envie de venir au Fashion show, présenter les 6 passages et indiquer où réserver."}]},
    {"type": "img", "src": "images/blog/flyers-3-fashion-show.webp", "alt": "Flyer du Fashion show, 6 passages, numéros floutés"},
    {"type": "h2", "content": [{"t": "🤝 Une collecte de dons"}]},
    {"type": "p", "content": [{"t": "La demande :", "b": true}, {"t": " un appel aux dons pour le Centre d'accueil et d'observation de Bafoussam, qui dit quoi donner et avant quand."}]},
    {"type": "img", "src": "images/blog/flyers-4-nouvel-an-solidaire-numeros-masques.webp", "alt": "Flyer de l’appel à collecte de dons Nouvel An solidaire, numéros floutés"},
    {"type": "p", "content": [{"t": "Les visages de ce flyer sont générés par IA.", "i": true}]},
    {"type": "h2", "content": [{"t": "⚙️ Comment je travaille"}]},
    {"type": "ol", "items": [[{"t": "📝 "}, {"t": "Le brief d'abord", "b": true}, {"t": ", l'IA ensuite."}], [{"t": "💬 "}, {"t": "Un seul message", "b": true}, {"t": " par flyer."}], [{"t": "🎨 "}, {"t": "Des couleurs en 60 / 30 / 10.", "b": true}], [{"t": "👀 "}, {"t": "Je relis tout", "b": true}, {"t": " avant de livrer."}]]},
    {"type": "p", "content": [{"t": "Les trois premières règles viennent du talk de Sophie Manuella Gnitedem au DevFest Douala 2026. Merci à elle ! 🙏🏾"}]},
    {"type": "h2", "content": [{"t": "📩 Besoin d'un flyer ?"}]},
    {"type": "p", "content": [{"t": "Envoie-moi ton événement, ta date et tes photos : "}, {"t": "contacte-moi", "href": "https://tilstack.me/contact"}, {"t": "."}]},
  ],
};

/** Du plus récent au plus ancien : le premier est « à la une » sur /blog. */
export const BLOG_POSTS: BlogPost[] = [flyers, methode, otadex];
