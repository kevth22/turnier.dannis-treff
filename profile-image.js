export const DEFAULT_IMAGE = "dart11enlogo.png";

export function profileImage(member) { return member.profilBild || member.profilbild || member.foto || legacyImage(member) || DEFAULT_IMAGE; }
function legacyImage(member) {
  const key = String(member.nickname || member.benutzername || "").trim().toLowerCase();
  const known = {
    "red dart": "images/red dart.jpeg", lena: "images/lena.jpeg", axel: "images/axel.jpeg",
    bandit: "images/bandit.jpeg", pinki: "images/pinki.jpeg", buddha: "images/buddha.jpeg",
    "de mötz": "images/de mötz.jpeg", kraudi: "images/kraudi.jpeg", matthes: "images/matthes.jpeg",
    czek: "images/czek.jpeg", "päule": "images/päule.jpeg", siggi: "images/siggi.jpeg",
    sasi: "images/sasi.jpeg", shadow: "images/shadow.jpeg", rolifant: "images/rolifant.jpeg",
    eisprinzessin: "images/eisprinzessin.jpeg", danni: "images/danni.jpeg"
  };
  return known[key] || "";
}
