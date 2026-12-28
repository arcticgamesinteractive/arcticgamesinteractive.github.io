// The pages behind the links that friends send each other: add/ and join/.
// What comes after "#" in a link stays in this browser: the website never gets the code.

// The addresses in the stores, once ReRound is there. Until then the pages say that it is coming.
const STORES = { android: "", ios: "" };

// The same links as in the app. A group has two: whoever opens the one of its owner is let in, the others ask.
const LINKS = {
  add: { codes: [12], goal: () => "to become friends" },
  join: { codes: [12, 8], goal: (code) => (code.length === 12 ? "to join the group" : "to ask to join the group") },
};

const $ = (id) => document.getElementById(id);
const phone = /android/i.test(navigator.userAgent) ? "android" : /iphone|ipad|ipod/i.test(navigator.userAgent) || (/mac/i.test(navigator.platform) && navigator.maxTouchPoints > 1) ? "ios" : null;

const page = document.body.dataset.page;
const { codes, goal } = LINKS[page];
const pattern = new RegExp(`^#(?:([a-z][a-z0-9_]{2,19})-)?(${codes.map((length) => `[a-hj-np-z2-9]{${length}}`).join("|")})(?![a-z0-9_-])`, "i");

function show() {
  const link = pattern.exec(location.hash);
  const username = link?.[1]?.toLowerCase();
  const code = link?.[2].toLowerCase();
  if (link) {
    $("title").innerHTML = "<span></span>invited you";
    $("title").firstChild.textContent = username ? `@${username}` : "Your friend";
    $("title").classList.toggle("long", (username ?? "").length > 13);
    $("lead").textContent = `${phone ? "Open it in ReRound" : "Open this link on your phone"} ${goal(code)}.`;
    $("open").href = `reround://${page}/${username ? `${username}-` : ""}${code}`;
  } else if (location.hash) {
    $("title").textContent = "This link isn't complete";
    $("lead").textContent = "Ask your friend to send it again.";
  }
  $("open").hidden = !link || !phone;
  // The first letter of the username. Without one, somebody.
  $("letter").textContent = username ? username[0].toUpperCase() : "";
  $("letter").toggleAttribute("hidden", !username);
  $("somebody").toggleAttribute("hidden", Boolean(username));
}
show();
addEventListener("hashchange", show);

const stores = [["android", "Google Play"], ["ios", "App Store"]].filter(([name]) => STORES[name] && (!phone || phone === name));
for (const [name, label] of stores) {
  const store = document.createElement("a");
  store.href = STORES[name];
  store.textContent = label;
  $("stores").append(store);
}
$("stores").hidden = $("then").hidden = stores.length === 0;
$("soon").hidden = stores.length > 0;

// Browsers don't say whether an app is there. If the page is still visible a moment later, it isn't.
$("open").addEventListener("click", () => {
  setTimeout(() => {
    if (document.visibilityState === "visible") $("get").textContent = "Nothing happened? Then ReRound isn't on this phone yet.";
  }, 1500);
});
