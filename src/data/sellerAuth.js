// shortcut: the check runs in the browser against hashes shipped in the bundle, so it only keeps casual visitors out of a kitchen's channel; move to a server login before real data lives here.
// Each kitchen signs in as `<kitchen id>` + its own password; the hash is sha256("<kitchen id>:<password>").
const HASHES = {
  'bep-nang': '2222b492c62f50d1ce13520ec827ef3b9868056dc6179ea75a63bf69d4986450',
  'bep-xanh': 'a14e2d378fc897ba35fa5211c3fb47063af6dd56d100ee5a9c30e995e6e5016d',
  'bep-pho': 'bfdb6e3e70b476d8cfb2f31cbf4fa745fb8530e7da812c4fceb71ffa01f3ed62',
  'bep-ma-nau': 'b7400ed1f4571f585b1d2e43a1fa78ba59a0e04bb50b4b2de21a2689586a0695',
  'bep-hue': 'aadab156a6febd368436251b91a6eeecf7aba1494c838a289c5eb93680293027',
};
const SESSION_KEY = 'mam-nha-seller-session';

async function sha256(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** The kitchen id signed in for this browser tab, or null. */
export function readSellerSession() {
  try {
    const [id, hash] = (sessionStorage.getItem(SESSION_KEY) ?? '').split(':');
    return HASHES[id] && HASHES[id] === hash ? id : null;
  } catch {
    // blocked storage: ask to sign in again
    return null;
  }
}

/** Returns the kitchen id when the id and password match, else null. */
export async function sellerSignIn(user, password) {
  const id = user.trim().toLowerCase();
  const hash = await sha256(`${id}:${password}`);
  if (!HASHES[id] || HASHES[id] !== hash) return null;
  try {
    sessionStorage.setItem(SESSION_KEY, `${id}:${hash}`);
  } catch {
    // blocked storage: stay signed in for this page view only
  }
  return id;
}

export function sellerSignOut() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // blocked storage: the page state signs out anyway
  }
}
