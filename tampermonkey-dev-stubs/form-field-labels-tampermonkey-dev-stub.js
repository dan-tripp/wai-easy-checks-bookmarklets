// ==UserScript==
// @name         WAI Easy Checks bookmarklet - form fields - dev stub
// @match        *://*/*
// @resource     bookmarkletCode file://wsl.localhost/Ubuntu/root/wai-easy-checks-bookmarklets/form-field-labels.js
// @run-at       document-idle
// @noframes
// @grant        GM_getResourceText
// @grant        GM_registerMenuCommand
// ==/UserScript==

let bookmarkletCode = new Function(GM_getResourceText('bookmarkletCode'));
GM_registerMenuCommand('Run', bookmarkletCode);
bookmarkletCode();
