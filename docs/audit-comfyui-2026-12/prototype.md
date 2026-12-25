# Essai de disposition à 313 px

Règles injectées dans Chromium sur la copie du frontend 1.63.0, après chargement du thème depuis un fichier CSS local. Le navigateur préfère le mode clair, ComfyUI est sombre. Le badge de version est masqué dans cette expérience. Pour une intégration permanente, préserver son lien dans le menu, vérifier le focus et remplacer la dépendance à la préférence système dans les styles source. Cette feuille est un essai à largeur fixe de panneau, le seuil de 550 px reste à valider.

```css
.mjr-assets-manager{container-type:inline-size; container-name:majoor-panel}
.mjr-assets-manager:not([data-theme-applied]){--mjr-surface-1:var(--interface-menu-surface,var(--comfy-menu-bg,#222)); --mjr-surface-2:var(--interface-panel-hover-surface,var(--comfy-menu-secondary-bg,#333)); --mjr-border:var(--border-default,rgba(150,150,150,.22))}
@container majoor-panel (max-width:550px){
 .mjr-assets-manager .mjr-am-header{padding:10px 12px}
 .mjr-assets-manager .mjr-am-header-row{display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px 4px}
 .mjr-assets-manager .mjr-am-header-left{overflow:hidden}
 .mjr-assets-manager .mjr-am-header-actions{display:contents}
 .mjr-assets-manager .mjr-am-header-tools{grid-area:1/2; gap:3px}
 .mjr-assets-manager .mjr-tabs{grid-column:1/-1; gap:2px; flex-wrap:wrap; justify-content:space-between}
 .mjr-assets-manager .mjr-tab{padding:5px 4px; font-size:12px}
 .mjr-assets-manager .mjr-am-search{flex-wrap:wrap; gap:6px}
 .mjr-assets-manager .mjr-am-search-pill{flex-basis:100%; height:34px}
 .mjr-assets-manager .mjr-am-search-tools{justify-content:space-between; flex:1}
 .mjr-assets-manager .mjr-am-header-title{white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
 .mjr-assets-manager .mjr-am-header-left a{display:none}
}
```
