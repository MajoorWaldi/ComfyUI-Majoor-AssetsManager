# Majoor Assets Manager 2.5.4 dans ComfyUI 0.49

> Cet audit décrit l'état initial. Voir les [correctifs intégrés, mesures et captures après validation](VALIDATION.md).

Audit du 23 décembre 2026, complété le 25 décembre. Base Git `dcc7567d`, avec les changements locaux présents lors de l'audit. Les résultats portent sur cette copie de travail. Le paquet publié peut différer.

**Priorité de livraison** — Séparer la lecture initiale des réglages de leur écriture, garantir la transmission du profil jusqu'aux médias et rendre le thème compatible avec le mode hors ligne. Ces défauts apparaissent avant toute génération. Le passage au frontend 1.63.0 seul ne corrige ni le chargement CSS ni le débordement à 313 px.

| Priorité | Impact observé | Critère proposé pour fermer le ticket |
|---|---|---|
| P0 · Réglages | Le chemin d'index résolu change sans interaction dans le banc de test | Zéro écriture de préférence au montage, chemin identique après deux rechargements |
| P0 · Profils | 62 réponses 401 après sélection du profil sur 1.62.3 | Liste, vignettes, original et écriture fonctionnent avec le bon profil, y compris après changement de compte |
| P0 · Hors ligne | Le thème est rejeté sur les trois frontends, puis la grille demande 260 fichiers | Thème local chargé, première page bornée, aucune requête pour un original hors écran |
| P1 · Lisibilité | En-tête de 524 px dans 313 px, texte blanc sur fond presque blanc | Actions accessibles à 280, 313, 380 et 550 px, thème piloté par ComfyUI |
| P1 · Sessions longues | 100 prompts conservés après 100 fins simulées | Mémoire bornée, aucun détail complet demandé si personne ne l'utilise |
| P1 · Démarrage | 54 à 56 réponses Majoor avant ouverture sur les trois relevés de référence | Viser 10 requêtes ou moins, sans démarrer les outils inutilisés |
| P2 · Qualité | Les tests de navigateur passent sans vérifier le rendu | Contrôler le contenu, le style, les médias décodés et la navigation |

## 1. Versions et méthode

| Environnement isolé | Core local | Frontend servi | Assets natif |
|---|---|---|---|
| Portable | 0.49.3 · `a75193d3` | 1.61.21 | activé |
| ComfyNightly | 0.49.0 · `7a2fcaf0` | 1.62.3 | désactivé |
| ComfyNightly multi-utilisateur | même commit | 1.62.3 | désactivé |
| Essai de la [release 1.63.0](https://github.com/Comfy-Org/ComfyUI_frontend/releases/tag/v1.63.0) | même commit Nightly | archive officielle `dist.zip` vérifiée par empreinte | désactivé |

Le journal Portable confirme l'usage de `.venv`. Le paquet dans `standalone-env` porte une autre version. Le journal historique Nightly est antérieur à sa mise à jour. Le commit Nightly date du 21 décembre, après le tag stable du 18. Le diff entre les deux révisions dans `server.py`, `app`, `api_server`, `comfy_api`, `comfy_execution`, `folder_paths.py`, `nodes.py` et les dépendances ne touche que `requirements.txt`. Conserver cette distinction entre version déclarée et révision réelle. ComfyDEV et Work ont seulement été inventoriés.

Chromium 151 sans interface, 1440 × 900, fr-FR, profil neuf, réseau externe bloqué, CPU, `--offline`, Python 3.13.12. Les copies Nightly peuvent résoudre des dépendances manquantes depuis le site-packages Portable ajouté en dernier. Les résultats ne certifient donc pas une installation Nightly vierge. Les autres extensions, la génération GPU, les modèles IA, les gros fichiers vidéo, Desktop/Electron et les proxys n'ont pas été validés. Les options Assets diffèrent, ce qui exclut d'attribuer une différence de vitesse au seul frontend.

**Reproduction sûre.** Utiliser une copie du plugin sans les fichiers de configuration locaux, dans un répertoire de base jetable, avec 260 PNG numérotés de trois formats et un profil fictif pour le test multi-utilisateur. Spécifier dès le départ `--base-directory`, **et** `--database-url sqlite:///…/bench.db` vers un fichier dédié, plus un index Majoor temporaire. Lors du premier essai avec Assets, `app/database/db.py:105–139` a consolidé le journal WAL de la base Portable avant de tenter de renommer la base historique. Windows a refusé le renommage (WinError 32). Le fichier est resté à son emplacement. La date de modification et le WAL ont changé. L'URL explicite des essais suivants court-circuite cette migration. Aucun contrôle d'intégrité exhaustif de la base utilisateur n'a été effectué.

Attendre six secondes après le chargement du DOM, fermer l'accueil, cliquer sur `[data-testid="majoor-assets-tab-button"]`, scanner le répertoire de test, puis mesurer une nouvelle ouverture sur index rempli. Les relevés [CSV agrégés](mesures.csv) distinguent démarrage, ouverture, scan, visionneuse et défilement. Chaque ligne compte les réponses HTTP reçues pendant cette phase. Le statut 200 ne garantit pas `ok: true`. Vérifier le corps des mutations. Les mesures sont des observations ponctuelles, sans distribution de latences.

## 2. Réglages et profil actif

### Écritures déclenchées par le chargement

Dans les six premières secondes, les paires GET / POST sont respectivement 30 / 26, 30 / 25 et 29 / 25 sur les versions 1.61.21, 1.62.3 et 1.63.0. Les POST comprennent des initialisations de session. On voit aussi cinq POST vectoriels, trois demandes de changement du watcher et des envois de chemins. Le journal stable passe de l'index temporaire imposé à la valeur par défaut `output/_mjr_index`. Cela établit un changement du chemin résolu. Aucune suppression de la bibliothèque de médias n'a été observée.

- `ui/app/settings/SettingsPanel.ts:158–176,438–490` synchronise la valeur par défaut pendant la construction des définitions et enchaîne les callbacks. Il construit deux jeux de définitions. Certains constructeurs démarrent déjà des lectures réseau.
- `ui/app/settings/settingsAdvanced.ts:228–338` programme la sauvegarde à 700 ms et lit en parallèle la valeur du serveur. Le changement de valeur est évalué après l'envoi. `health.py:944–993` applique la valeur. Dans `config.py:405–417`, une valeur vide peut retirer la surcharge et son fichier.
- Rendre la construction des définitions pure. Lire une seule fois les valeurs effectives, distinguer la synchronisation initiale d'une intention utilisateur, comparer avant de programmer le POST et invalider chaque sauvegarde obsolète. Exiger une action explicite pour effacer un chemin. Tester aussi la configuration d'un second navigateur sur une instance déjà configurée.

### Profil multi-utilisateur

Le [ticket Majoor #303](https://github.com/MajoorWaldi/ComfyUI-Majoor-AssetsManager/issues/303) est reproductible. Avec le profil sélectionné, le même endpoint de santé retourne 401 sans contexte et 200 via l'API du frontend.

| Expérience sur 1.62.3 | Résultat |
|---|---|
| Paquet local | 62 réponses 401 sur 62, dont 10 tentatives de bootstrap |
| Utilisation de `fetchComfyApi` pour le JSON et le bootstrap | 32 réponses 401 avant que la référence de l'application soit prête, 24 réponses 200 |
| Même changement avec `setComfyApp(app)` et `setComfyApi(app.api)` avant la construction des réglages | 56 réponses 200 au démarrage puis 6 à l'ouverture sur index vide, toutes avec profil |
| Scan avec le profil natif | 260 ajouts, puis 5 images sur 5 en 401 dans les balises HTML |
| Lecture de trois images par `api.fetchApi`, création d'URL Blob et décodage | 3 réponses 200, largeurs décodées de 256, 320 et 384 px |

Les appels directs de `ui/api/fetchUtils.ts:458` et `clientAuth.ts:317` perdent le profil. Le pont existe dans `ui/app/comfyApiBridge.ts:83`, mais `ui/entry.ts:426` construit les réglages avant `setup()`. Initialiser le pont avant toute requête ou reporter les requêtes. Les images, le glisser-déposer, les téléchargements et le cache de médias ont besoin de la même gestion du profil. Pour les petites images, utiliser un cache de blobs borné par profil, annuler les requêtes obsolètes et révoquer les URL libérées. Préserver les requêtes Range pour la vidéo.

**Point de vigilance avant fusion.** Le client natif préfixe les chemins avec `/api`. Le cookie de session de `routes/handlers/health.py:228` est limité à `/mjr/am/`. Vérifier les deux chemins, les écritures distantes avec jeton obligatoire et les préfixes des proxys. Conserver les protections d'origine, de redirection et CSRF. Aucun identifiant dans les URL. Un succès local ne valide pas les écritures à distance.

## 3. Chargement et fluidité

### La feuille de style conditionne aussi le coût de la grille

Dans le paquet local, `ui/app/style.ts` référence le thème avec `new URL`. Le build bibliothèque Vite l'intègre dans `entry.js` sous forme de lien `data:text/css;base64`. En mode hors ligne, `server.py:255,289` applique une politique qui interdit cette URL. Le navigateur rejette la feuille, puis le gestionnaire d'erreur enlève le lien. [Capture du paquet local hors ligne](stable2open.jpg).

Après le scan de 260 PNG, les trois frontends ont chacun rendu 260 cartes et demandé 260 URL `/viewer/asset/{id}` et cinq pages de liste. Avec la variante CSS locale sur index déjà rempli, la grille présente cinq cartes à l'ouverture et neuf après douze mouvements de molette. Les parcours scan et réouverture sont différents. Rejouer le même scan sur les deux builds pour isoler l'effet du style. En priorité, fournir une hauteur bornée au conteneur de défilement même si le thème échoue et afficher un diagnostic unique.

### Ce que la variante de build a réellement économisé

La [documentation des extensions](https://docs.comfy.org/custom-nodes/js/javascript_overview) et `server.py:425–437` confirment la découverte récursive des fichiers JS. Le dossier `dist/chunks` fait donc partie des points d'entrée. Vite seul ne garantit pas la paresse du chargement.

| Ressources Majoor avant ouverture | Paquet local | Variante sur les trois frontends |
|---|---:|---:|
| Modules JS demandés | 20 | 17 |
| Taille décodée des scripts | 2 866 256 octets | 2 217 295 octets |
| CSS externe du thème | intégré et bloqué hors ligne | 239 902 octets |
| Total scripts et thème | 2 866 256 octets | 2 457 197 octets |

Dans la copie, conserver `entry.js`, générer les autres modules en `chunks/[name]-[hash].mjs` et émettre `assets/theme-comfy.css` comme fichier séparé. Construire son URL à l'exécution depuis le module d'entrée et vérifier le type MIME du JS sur le serveur et le proxy. Le test diffère le chargement de ViewerPortal et genInfo au premier double-clic. Gain total décodé de **14,3 %**, dont un recul de 22,6 % du JS. Cela ne mesure ni les octets compressés ni le temps CPU. Le premier double-clic ouvre Studio sur les trois variantes, à conserver comme régression du [ticket #292](https://github.com/MajoorWaldi/ComfyUI-Majoor-AssetsManager/issues/292).

### Où réduire le travail

1. **Avant ouverture.** `earlyFetch.ts` désactive explicitement le préchargement. En revanche, `entry.ts:532` et `entryUiRegistration.ts:709` montent la barre latérale hors écran. On compte 365 descendants cachés. Différer les statistiques vectorielles, la corbeille, les doublons, les sauvegardes et les outils jusqu'à l'ouverture du panneau concerné. Mesurer l'impact sur la première carte. Sur index rempli et après six secondes de préchauffage, le test a détecté la première carte visible en 119, 139 et 127 ms respectivement, délai Playwright inclus. Une carte visible ne prouve pas que l'image est décodée.
2. **Grille.** `AssetCardInner.vue:273–304` utilise le média pour les images. Pour des originaux 4K ou sur NAS, demander une vignette adaptée à la taille et à la densité de pixels, puis l'original à l'ouverture. Garder la première carte visible et son décalage quand une génération arrive ou qu'un scan se termine. La [PR frontend #25679](https://github.com/Comfy-Org/ComfyUI_frontend/pull/25679) traite le même problème de position.
3. **Studio.** Le premier double-clic déclenche 42 réponses de vignettes dans chacun des trois essais. `studioMedia.ts:161` définit un rayon de 40, soit jusqu'à 81 éléments dans le ruban. Dimensionner selon la largeur réellement visible, ajouter deux voisins de chaque côté, limiter les téléchargements simultanés et annuler les requêtes devenues inutiles. Vérifier la réutilisation des vignettes de grille.
4. **Suivi d'exécution.** `entry.ts:365` active le suivi sans attendre la visionneuse. `floatingViewerProgress.ts:154–158,206–272,282–373` conserve les prompts dans une Map. Une instance isolée de cette classe, alimentée par un faux bus de 100 démarrages et succès, produit 100 appels simulés à `getJobDetail` et conserve 100 prompts complets. La fin libère la référence courante, la Map est vidée à la destruction. Conserver seulement le compteur et les libellés nécessaires, évincer dès la fin ou borner l'historique, ignorer une réponse tardive après interruption. Demander les détails à la demande. Le [signalement frontend #24775](https://github.com/Comfy-Org/ComfyUI_frontend/issues/24775) justifie de mesurer les longues sessions. Ses volumes réseau ne sont pas des mesures de Majoor.
5. **Coexistence.** Retirer l'interception globale de `ResizeObserver` dans `benignConsoleNoise.ts`. Elle appelle `stopImmediatePropagation` sur les erreurs de la page entière. Isoler les lectures et écritures de taille et vérifier les changements de panneau avec d'autres extensions. Conserver [l'API publique de la barre latérale](https://docs.comfy.org/custom-nodes/js/javascript_sidebar_tabs) et le choix explicite de l'utilisateur pour l'onglet Assets natif.

## 4. Proposition d'interface compacte

Les deux captures sont issues du frontend 1.63.0 avec le CSS déjà servi localement. À gauche, le style existant. À droite, [les règles expérimentales](prototype.md) injectées uniquement dans le navigateur. Même panneau de 313 px, même index et même préférence système claire avec ComfyUI sombre.

| Style existant | Essai compact |
|---|---|
| ![Contraste insuffisant et outils coupés](ux-before.jpg) | ![Outils visibles et champ sur une ligne](ux-after.jpg) |

- **Palette.** Le bloc `@media (prefers-color-scheme: light)` de `ui/theme/theme-comfy.css:7998` s'applique malgré le thème sombre de l'hôte. Blanc sur `#fafafa` dans l'en-tête. Le changement de préférence système seule rétablit `rgb(23,23,24)`. Donner priorité aux variables sémantiques de ComfyUI, y compris dans les portails Studio. Tester les quatre combinaisons hôte / système et le changement à chaud.
- **Largeur.** Les actions de `HeaderSection.vue:596` consomment 508 px. Le prototype rapproche les outils du titre et consacre la seconde ligne aux cinq onglets. La largeur de contenu passe de 524 à 313 px. Dans `SearchBar.vue:309`, placer les outils sous la recherche élargit la saisie de 19 à 237 px. Le prototype masque le lien de version. Le déplacer dans le menu avant livraison. Vérifier aussi les onglets Similar et Workflow, le zoom 150 % et la navigation clavier. Voir [PR #25628 sur les traductions longues](https://github.com/Comfy-Org/ComfyUI_frontend/pull/25628).
- **Hiérarchie.** Replier l'état de l'index quand il est sain, conserver une action de scan, réserver le bandeau aux problèmes avec une action de récupération. Distinguer « 160 chargés » du total, ici 260. Proposer un mode « Contenir » pour les portraits et panoramas recadrés dans les carrés.
- **Français.** 21 avertissements de traduction manquante par démarrage, répartis entre en-US et fr-FR. Traiter les clés de recherche et d'IA, « Index Status », le bouton Viewer et les infobulles. Initialiser la langue avant de construire les définitions et contrôler les clés dans la CI.

## 5. Vérifications et plan de livraison

| Vérification | Résultat et réserve |
|---|---|
| TypeScript strict et Vitest | TypeScript OK, 938 tests réussis dans 158 fichiers |
| Backend ciblé | 207 tests réussis sur adaptateurs, routes, réglages et visionneuse, avec jonctions Windows autorisées |
| Suite étendue sans tests de base de données ni les deux modules de corbeille | 2 003 réussites, 5 ignorés, 2 échecs sur les doublons de logs Florence dans `test_vector_service_device_selection.py`. Échecs retrouvés lors de la relance ciblée. Le test ne mesure pas l'inférence. |
| SQLite séparé | 46 tests réussis. `test_explicit_begin_commit_rollback` dépasse la limite de 25 s. Vérifier le verrou de `sqlite_lifecycle.py:97` et la propagation du jeton lors du passage de la méthode privée à `aexecute`. |
| Windows | `test_trash_service.py:13` et `test_trash_empty.py:18` appellent `os.getuid()` dès l'import. Ignorer ces tests freedesktop avant cet appel sur Windows et les exécuter sous Linux. |

Les groupes de tests se recoupent. Le passage complet en une seule commande reste à obtenir. Le plugin impose PyAV inférieur à 18, les deux environnements ont 19.0.2 et le core demande au moins 17.1. Tester un aller-retour vidéo avec audio et métadonnées en 17.x et 19.x avant d'élargir la borne. Les types frontend installés sont en 1.60.0. Ajouter une vérification des contrats sur les versions réellement servies.

**Ordre recommandé**

1. Séparer lecture et écriture des réglages. Tester deux profils, le bootstrap, les médias et les chemins persistants. Conserver un cas négatif sans profil.
2. Livrer le CSS local et la protection du défilement. Valider les fichiers MJS séparément sur Portable, Nightly, Desktop et proxy. Mettre les captures du panneau étroit et le premier double-clic dans Playwright.
3. Réduire les requêtes au démarrage puis borner le suivi des prompts et le ruban. Comparer à froid et à chaud sur 10 000 médias, avec mesures du temps jusqu'au décodage, du nombre de requêtes et de la mémoire après 1 000 événements. Mesurer aussi la position après scan et le retour du focus après Échap.
4. Renforcer `browser_tests/majoor-smoke.spec.ts`. Aujourd'hui la visibilité du body et l'absence d'erreurs suffisent à plusieurs contrôles. Attendre une carte avec une image décodée, le titre du bon actif dans Studio, la fermeture réelle et la conservation de la sélection. Contrôler aussi les réponses applicatives, le panneau inférieur et le dépôt vers un nœud dans un sous-graphe.

Aucun prototype n'a été déployé. Ce rapport complète [l'audit de novembre](../COMFYUI_INTEGRATION_AUDIT.md).
