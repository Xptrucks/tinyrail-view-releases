// View-local redirect shim, NOT a copy of the shared flasher.
//
// The View install page used to load a local flashing engine from here. It now
// links to the shared flasher (GitHub sign-in, production registry, D-174).
// This file only keeps old cached pages that still do
//   import { monterFlasheur } from './flasheur.js';
// working: it replaces the old widget with one constant link. No serial port,
// no download, no parameter read from the page or the URL.

const SHARED_FLASHER = 'https://flash.xptrucks.fr/';

export function monterFlasheur(racine) {
  const lien = document.createElement('a');
  lien.href = SHARED_FLASHER;
  lien.className = 'flash-go';
  lien.textContent = 'Ouvrir le flasheur commun, puis choisir TinyView';
  racine.replaceChildren(lien);
}
