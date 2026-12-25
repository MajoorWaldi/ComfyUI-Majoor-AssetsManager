# Validation des corrections Majoor du 25 décembre 2026

Ce relevé complète [l'audit initial](README.md). Les mesures portent sur des copies du build local, dans Chromium sous Windows, sur CPU et hors ligne. Chaque serveur avait son propre répertoire de base, sa base SQLite explicite, un index Majoor temporaire et des images synthétiques. Le navigateur avait un profil de test. Aucune génération GPU n'a été lancée.

| Frontend | Core | Images | Requêtes Majoor avant ouverture | Playwright | Capture |
|---|---|---:|---:|---:|---|
| 1.61.21 | Portable 0.49.3 avec Assets | 260 | 6 | 4/4 | [313 px](panel-18275.jpg) |
| 1.62.3 | Nightly 7a2fcaf0 | 260 | 6 | 4/4 | [313 px](panel-18276.jpg) |
| 1.63.0 | Nightly 7a2fcaf0 | 10 000 | 6 | 4/4 | [313 px](panel-18278.jpg) |
| 1.62.3 multi-utilisateur | Nightly 7a2fcaf0 | 260 | 6 | Parcours séparé avec deux comptes | [313 px](panel-18277.jpg) |

## P0 — réglages, profils et fonctionnement hors ligne

- Cinq lectures et une initialisation de session au démarrage. Aucun POST de préférence Majoor lors des deux rechargements et de l'ouverture des réglages. Le chemin renvoyé par le serveur est resté identique sur les trois versions. Les chemins sont lus à l'ouverture des réglages. Les saisies obsolètes sont annulées avant l'envoi.
- Comfy injecte le profil via son client natif. Le transport direct de secours restreint l'ajout du profil aux routes locales Majoor. Le cookie HttpOnly reste limité au chemin du transport utilisé. La liste sans profil renvoie 401 sur le serveur multi-utilisateur. Les deux comptes de test ont affiché les cartes et ouvert l'original après changement de compte avec rechargement. Le scan et le second scan ont réussi sous le premier compte. Les écritures avec jeton obligatoire sous proxy distant restent à tester.
- Le build émet la feuille de style locale et les modules différés en MJS. Cinq cartes montées à l'ouverture sur le banc de test. Le premier double-clic a décodé l'original dans Studio. Le parcours final n'a déclenché aucune requête Majoor sans préfixe API.

## P1 — interface et fluidité

- En-tête sans débordement à 280, 313, 380 et 550 px. Recherche de 237 px à 313 px. Le titre court « Médias » permet de garder le lien de version visible. Le mode Contenir reste optionnel. Le thème Comfy clair ou sombre garde la priorité lors du changement de préférence du système dans les quatre combinaisons testées.
- Après défilement, neuf cartes montées et position conservée à 1 850 px après un scan incrémental sans ajout. Échap restaure la sélection et le focus. À 1 440 px de largeur, le premier affichage de Studio a demandé 22 vignettes contre 42 dans l'audit initial. Le ruban réutilise les images déjà décodables du cache et limite les téléchargements simultanés.
- Sous 1.63.0, l'ajout de 9 740 fichiers à l'index de 260 images a pris 49,88 s, sans erreur. Deux scans suivants de 10 000 fichiers inchangés ont pris 1,45 et 1,20 s. Les fichiers supplémentaires sont des copies d'un petit PNG. Ces résultats ne prédisent pas les performances sur un NAS ou avec des vidéos.
- Délai du clic à la première vignette décodée, première ouverture puis rechargement, en millisecondes. 1.61.21 a donné 529 / 508, 1.62.3 a donné 552 / 495 et 1.63.0 a donné 619 / 561. Un essai par configuration en parallèle, sans purge du cache serveur. L'audit initial mesurait la présence de la carte sans attendre le décodage.
- Le test de 1 000 exécutions simulées alterne succès et interruptions. Zéro prompt conservé après chaque fin et zéro demande de détails sans visionneuse. Ce test ne mesure pas la mémoire totale du processus.

## P2 — non-régression

- 943 tests Vitest réussis. TypeScript strict, types des tests, ESLint et build réussis.
- 2 052 tests Python réussis, sept ignorés et quatre avertissements. Deux modules Freedesktop ne s'appliquent pas à Windows, quatre cas nécessitent des liens symboliques et un contrôle de qualité n'a trouvé aucune fonction à analyser. Le test SQLite passe le jeton de sa transaction explicite. Le test Florence isole les gestionnaires de journalisation.
- Aller-retour MP4 H.264, audio AAC stéréo et métadonnées workflow et durée avec le code du plugin sur PyAV 17.1.0 et 19.0.2. La contrainte devient `av>=12.0.0,<20.0.0`. Aucun paquet des environnements ComfyUI n'a été remplacé.
- [Tests navigateur](../../browser_tests/majoor-smoke.spec.ts) pour l'en-tête, Studio, le panneau inférieur et le dépôt sur LoadImage dans un sous-graphe actif. Pour les rejouer, utiliser un serveur jetable déjà démarré avec une base explicite et des PNG indexés. Définir `COMFYUI_SKIP_WEBSERVER=1`, `COMFYUI_BASE_URL` vers ce serveur, `MAJOOR_E2E_MEDIA=1` et `MAJOOR_E2E_SUBGRAPH=1`, puis lancer `npx playwright test majoor-smoke`. Le dernier scénario modifie le graphe et copie un fichier dans input. Le chemin optionnel `MAJOOR_CHROMIUM_PATH` permet d'utiliser un navigateur local avec traces et captures sans FFmpeg.

Les contrôles ne couvrent pas ComfyUI Desktop, Linux, les proxys avec sous-chemin ni les transferts de vidéos longues en multi-utilisateur. Les originaux protégés passent par un blob en mémoire. La lecture progressive des gros fichiers protégés reste à optimiser.
