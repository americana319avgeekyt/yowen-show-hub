document.getElementById("year").textContent = new Date().getFullYear();

// Self-hosted player: episode mp4s live in this repo's GitHub Release (hub-videos-v2)
// at full quality. No YouTube embeds.
// School filter blocks github.com release downloads (Owen's 2026-12-21 screen
// recording: player stuck at 0:00, no duration), while github.io itself loads.
// So: try full quality first, and if it errors or metadata never arrives,
// fall back to the compressed copy served from this same github.io site.
const FALLBACKS = {};
for (let n = 1; n <= 9; n++) FALLBACKS[`bangor-e${n}.mp4`] = `assets/bangor/e${n}.mp4`;
for (let n = 1; n <= 7; n++) FALLBACKS[`hunting-e${n}.mp4`] = `assets/hunting/e${n}.mp4`;
FALLBACKS["hunting-s1a-e1.mp4"] = "assets/hunting/s1a-e1.mp4";
FALLBACKS["hunting-s1a-e2.mp4"] = "assets/hunting/s1a-e2.mp4";
FALLBACKS["games-aew-battle.mp4"] = "assets/games/aew-battle.mp4";
FALLBACKS["games-pokemon-sword.mp4"] = "assets/games/pokemon-sword.mp4";
FALLBACKS["games-monopoly.mp4"] = "assets/games/monopoly.mp4";
FALLBACKS["games-wwf-no-mercy.mp4"] = "assets/games/wwf-no-mercy.mp4";
FALLBACKS["games-brookhaven-1.mp4"] = "assets/games/brookhaven-1.mp4";
FALLBACKS["games-brookhaven-2.mp4"] = "assets/games/brookhaven-2.mp4";
FALLBACKS["games-mario-kart-8.mp4"] = "assets/games/mario-kart-8.mp4";
FALLBACKS["games-adopt-me.mp4"] = "assets/games/adopt-me.mp4";

function withFallback(video, src) {
  const file = src.split("/").pop();
  const fallback = FALLBACKS[file];
  if (!fallback || src === fallback) return;
  let done = false;
  const swap = () => {
    if (done) return;
    done = true;
    const wasPlaying = !video.paused;
    video.src = fallback;
    video.load();
    if (wasPlaying) video.play().catch(() => {});
  };
  video.addEventListener("error", swap, { once: true });
  const timer = setTimeout(() => { if (video.readyState < 1) swap(); }, 6000);
  video.addEventListener("loadedmetadata", () => { done = true; clearTimeout(timer); }, { once: true });
}

function playLocal(playerId, src, title) {
  const player = document.getElementById(playerId);
  player.innerHTML = `
    <div class="player-frame">
      <video controls autoplay playsinline preload="metadata" src="${src}"></video>
    </div>
    <p class="caption">▶ Now playing: ${title}</p>`;
  withFallback(player.querySelector("video"), src);
  player.scrollIntoView({ behavior: "smooth", block: "center" });
}

function episodeRow(containerId, playerId, episodes) {
  document.getElementById(containerId).innerHTML = episodes.map(([label, title, dur, src, thumb]) => src ? `
    <article class="ep playable" tabindex="0" role="button" data-player="${playerId}" data-src="${src}" data-title="${title.replace(/"/g, "&quot;")}">
      <div class="thumb-wrap">
        <img src="${thumb}" alt="${title} thumbnail" loading="lazy">
        <span class="play-badge">▶</span>
      </div>
      <div class="ep-body">
        <span class="num">${label}</span>
        <h4>${title}</h4>
        <p>${dur} &bull; tap to play here</p>
      </div>
    </article>` : `
    <article class="ep pending">
      <div class="thumb-wrap">
        <div class="css-poster games-poster"><span>OWEN<br>GAMES</span></div>
      </div>
      <div class="ep-body">
        <span class="num">${label}</span>
        <h4>${title}</h4>
        <p>${dur} &bull; coming soon — file pending</p>
      </div>
    </article>`).join("");
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-bangor]");
  if (btn) {
    const [src, caption] = btn.dataset.bangor.split("|");
    const video = document.getElementById("bangor-video");
    video.src = src;
    withFallback(video, src);
    document.getElementById("bangor-caption").textContent = caption;
    video.scrollIntoView({ behavior: "smooth", block: "center" });
    video.play();
    return;
  }
  const card = e.target.closest(".ep.playable[data-src]");
  if (card) playLocal(card.dataset.player, card.dataset.src, card.dataset.title);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.classList?.contains("playable")) e.target.click();
});

// Hunting Masters — full-quality mp4s in the hub-videos-v2 release (E1 still local, download blocked).
episodeRow("hunting-eps", "hunting-player", [
  ["S1 · E1", "Nature's Prank", "5:53", "assets/hunting/e1.mp4", "assets/img/hunting-e1.jpg"],
  ["S1 · E2", "Deer", "4:10", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/hunting-e2.mp4", "assets/img/hunting-e2.jpg"],
  ["S1 · E3", "Unexpected Finding", "14:47", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/hunting-e3.mp4", "assets/img/hunting-e3.jpg"],
  ["S1 · E4", "Taking Down Madawaska Cam", "15:01", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/hunting-e4.mp4", "assets/img/hunting-e4.jpg"],
  ["S1 · E5", "Lost Footage", "4:03", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/hunting-e5.mp4", "assets/img/hunting-e5.jpg"],
  ["S1 · E6", "Snow", "15:28", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/hunting-e6.mp4", "assets/img/hunting-e6.jpg"],
  ["S1 · E7", "Square Lake Rd", "15:43", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/hunting-e7.mp4", "assets/img/hunting-e7.jpg"],
  ["S1A · E1", "Season 1A Episode 1", "21:08", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/hunting-s1a-e1.mp4", "assets/img/hunting-s1a-e1.jpg"],
  ["S1A · E2", "Season 1A Episode 2", "5:39", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/hunting-s1a-e2.mp4", "assets/img/hunting-s1a-e2.jpg"]
]);

// Owen Games — all 8 originals in the hub-videos-v2 release (last 4 via YouTube Studio download Dec 21, 2026).
episodeRow("games-eps", "games-player", [
  ["GAME", "AEW Battle", "3:59", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/games-aew-battle.mp4", "assets/img/games-aew-battle.jpg"],
  ["GAME", "Brookhaven on Roblox", "19:51", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/games-brookhaven-1.mp4", "assets/img/games-brookhaven-1.jpg"],
  ["GAME", "Brookhaven on Roblox 2", "27:54", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/games-brookhaven-2.mp4", "assets/img/games-brookhaven-2.jpg"],
  ["GAME", "Mario Kart 8 for Nintendo Switch", "31:30", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/games-mario-kart-8.mp4", "assets/img/games-mario-kart-8.jpg"],
  ["GAME", "Pokémon Sword for Nintendo Switch", "23:57", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/games-pokemon-sword.mp4", "assets/img/games-pokemon-sword.jpg"],
  ["GAME", "Monopoly for Nintendo Switch", "17:10", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/games-monopoly.mp4", "assets/img/games-monopoly.jpg"],
  ["GAME", "WWF No Mercy — Music", "2:29", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/games-wwf-no-mercy.mp4", "assets/img/games-wwf-no-mercy.jpg"],
  ["GAME", "Adopt Me on Roblox", "11:34", "https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/games-adopt-me.mp4", "assets/img/games-adopt-me.jpg"]
]);
const bangorEps = [
  [1, "Bangor vs. Brewer", "The tent goes up on the bridge. Both towns lose their minds."],
  [2, "The Bridge Toll", "Somebody has to pay to cross. It is not going to be them."],
  [3, "631 F*** You Way", "Home sweet tent. The address says it all."],
  [4, "Newport", "Road trip. Newport was not ready."],
  [5, "Eddington", "Eddington gets a visit it did not ask for."],
  [6, "Holden", "Holden, Maine. Population: annoyed."],
  [7, "Famous", "Fame hits the bridge. It goes exactly as well as you'd think."],
  [8, "The Bridge", "Season finale energy: a letter, a landlord, and a cliffhanger."],
  [9, "The Trapple Watch", "Bonus episode. The Trapple Watch begins."]
];
document.getElementById("bangor-eps").innerHTML = bangorEps.map(([n, t, d]) => `
  <article class="ep playable" tabindex="0" role="button" data-bangor="https://github.com/americana319avgeekyt/yowen-show-hub/releases/download/hub-videos-v2/bangor-e${n}.mp4|▶ Now playing: Bangor, Maine S1E${n} — ${t} (TV-MA)">
    <div class="thumb-wrap">
      <img src="assets/img/bangor-e${n}.jpg" alt="Bangor, Maine S1E${n} still" loading="lazy">
      <span class="play-badge">▶</span>
    </div>
    <div class="ep-body">
      <span class="num">S1 &bull; E${n}</span>
      <h4>${t}</h4>
      <p>${d}</p>
      <p>TV-MA &bull; ~15 min &bull; tap to play here</p>
    </div>
  </article>`).join("");
