/**
 * The reader's explicit choice lives in `data-theme` on <html> and in
 * localStorage. With no choice stored, CSS follows the system on its own.
 */
export const THEME_KEY = "nmv:theme";

export type Theme = "light" | "dark";

/** Runs in <head> before the first paint, so a stored choice never flashes. */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
