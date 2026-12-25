// Which set of files this device gets. Phones and data savers get the lighter one in assets/m/ (made by web_phone.py and phone_models.py).
// index.html makes the same choice a moment earlier, so that both ask for the same files. ?lite=1 or ?lite=0 forces it.
export const LITE = !!window.__lite;
const LIGHT = /^tex\/|_lm_\w+\.jpg$|_probe\.jpg$|_plan_\w+\.jpg$|\.glb$/;
export const file = f => './assets/' + (LITE && LIGHT.test(f) ? 'm/' : '') + f;
