# Majoor et les modèles natifs de ComfyUI

Le moteur **ComfyUI (local)** est sélectionné par défaut. Il utilise les fichiers déjà déclarés dans ComfyUI. Il ne lance aucun téléchargement de poids. L’activation de la recherche IA et celle des descriptions en lot restent deux réglages distincts.

## Configuration

1. Redémarrer ComfyUI après la mise à jour puis ouvrir **Paramètres → Majoor Assets Manager → Configurer les modèles**. Les choix sont communs aux utilisateurs de cet index.
2. Choisir **Automatique**, un fichier local au format `.safetensors` ou **Désactivé** pour chaque fonction. Enregistrer, activer la recherche IA, puis utiliser **Tester** pour lancer une inférence synthétique en arrière-plan. La fenêtre peut être fermée pendant ce test.
3. Pour enrichir la bibliothèque avec du texte, choisir **Équilibré** ou **Qualité**, puis activer **Générer les descriptions pendant l’indexation**. Le mode **Rapide** réserve le backfill à la similarité visuelle.
4. Lancer le backfill depuis les réglages Majoor. Le prochain passage traite ce qui manque. L’indexation pendant les scans reste facultative.
5. Après l’ajout ou la restauration d’un fichier, cliquer sur **Actualiser**, puis **Enregistrer** pour résoudre les choix à nouveau. Si une fonction échoue, l’autre peut continuer. Sans modèle utilisable, le scan et la galerie restent accessibles.

![Sélection des modèles sur Portable](ai-native.png)

## Ce que chaque modèle apporte

- **Similarité** — CLIP Vision H produit les vecteurs visuels. La vidéo utilise la moyenne normalisée des vecteurs d’images clés. Elle ne modélise pas explicitement le mouvement.
- **Descriptions et tags** — Gemma 4 multimodal ou Qwen3-VL via `CLIPLoader` et `TextGenerateV2`. Le catalogue de ComfyUI peut également contenir des encodeurs de diffusion incompatibles. Tester tout choix manuel. Le mode Qualité privilégie Gemma 4 E4B en automatique et demande davantage de détails. La comparaison au prompt est qualitative.
- **Recherche textuelle** — SQLite FTS5 interroge les mots des descriptions et tags. Un encodeur de diffusion choisi indépendamment du modèle visuel ne donne aucune garantie d’alignement texte-image. Pour retrouver les vecteurs historiques et leurs scores, choisir **Historique (Hugging Face)**. Ce mode peut télécharger des fichiers.
- **Conservation** — Les descriptions et tags générés sont séparés des données saisies manuellement. Les vecteurs et descriptions sont associés à leur modèle et à leur méthode de calcul. Revenir au même modèle inchangé permet de réutiliser ses résultats. Conserver plusieurs index augmente l’espace disque occupé.
- **Priorité aux workflows** — Un verrou sérialise les inférences locales de Majoor hors de la boucle HTTP. La disponibilité est vérifiée entre les actifs et avant les appels au modèle. Une génération de texte déjà lancée peut continuer jusqu’à son terme.

## Dossiers partagés

ComfyUI fournit la liste des fichiers des catégories `text_encoders` et `clip_vision` via `folder_paths`. Les réglages conservent leurs noms relatifs.

Sur Portable, le YAML local expose les encodeurs de texte partagés. Pour exposer les deux modèles visuels, ajouter sous le bloc existant dont la base est le dossier partagé des modèles, au même niveau que `text_encoders`, la ligne suivante si le lanceur ne fournit pas déjà ce chemin.

```yaml
  clip_vision: clip_vision
```

Le [programme de contrôle](../tools/audits/probe_comfy_ai.py) peut enregistrer provisoirement ce dossier pour un essai hors ligne. Depuis le répertoire du plugin, sous PowerShell, en adaptant le chemin des modèles à l'installation locale, exécuter

```powershell
& ../../.venv/Scripts/python.exe -B tools/audits/probe_comfy_ai.py --vision-dir F:/__SHARED/models/clip_vision --vision clip_vision_h.safetensors --vision sigclip_vision_patch14_384.safetensors
& ../../.venv/Scripts/python.exe -B tools/audits/probe_comfy_ai.py --caption gemma4_e2b_it_int8_convrot.safetensors
```

## Vérifications locales

Les frontends 1.61.21, 1.62.3 et 1.63.0 ont permis d’ouvrir les réglages, d’enregistrer le mode Rapide puis de revenir au mode Équilibré. Les deux instances sans modèles ont conservé le scan et la galerie. Sur Portable, le backfill a indexé quatre images et deux vidéos synthétiques. La recherche a retrouvé la deuxième vidéo à partir de la première. Le passage de CLIP Vision H (1 024 dimensions) à SigCLIP (1 152) puis le retour au premier modèle ont confirmé la réutilisation de l’index initial sur les quatre images.

Le moteur Majoor a généré une description et des tags bilingues sur un carré rouge avec Gemma 4 E2B IT INT8. La génération de 75 jetons sur CPU a pris environ cinq minutes, hors chargement. Le premier essai indépendant du script de contrôle avait émis un avertissement de libération mémoire à la fermeture de Python. Les performances GPU, les longues vidéos et les autres variantes de modèles de langage restent à évaluer.

Références — [Gemma 4 dans ComfyUI](https://docs.comfy.org/tutorials/llm/gemma4/gemma4), [génération de texte](https://github.com/Comfy-Org/ComfyUI/blob/master/comfy_extras/nodes_textgen.py), [encodeurs visuels](https://github.com/Comfy-Org/ComfyUI/blob/master/comfy/clip_vision.py), [SigLIP complet](https://huggingface.co/google/siglip-so400m-patch14-384).
