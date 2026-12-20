document.getElementById("year").textContent = new Date().getFullYear();

// Self-hosted player: every episode is a local mp4 on this site. No external video embeds
// (external video sites are blocked at school), so playback works anywhere this page loads.
function playLocal(playerId, src, title) {
  const player = document.getElementById(playerId);
  player.innerHTML = `
    <div class="player-frame">
      <video controls autoplay playsinline preload="metadata" src="${src}"></video>
    </div>
    <p class="caption">▶ Now playing: ${title}</p>`;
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

// Hunting Masters — self-hosted mp4s in assets/hunting/, compressed Dec 19, 2026.
episodeRow("hunting-eps", "hunting-player", [
  ["S1 · E1", "Nature's Prank", "5:53", "assets/hunting/e1.mp4", "assets/img/hunting-e1.jpg"],
  ["S1 · E2", "Deer", "4:10", "assets/hunting/e2.mp4", "assets/img/hunting-e2.jpg"],
  ["S1 · E3", "Unexpected Finding", "14:47", "assets/hunting/e3.mp4", "assets/img/hunting-e3.jpg"],
  ["S1 · E4", "Taking Down Madawaska Cam", "15:01", "assets/hunting/e4.mp4", "assets/img/hunting-e4.jpg"],
  ["S1 · E5", "Lost Footage", "4:03", "assets/hunting/e5.mp4", "assets/img/hunting-e5.jpg"],
  ["S1 · E6", "Snow", "15:28", "assets/hunting/e6.mp4", "assets/img/hunting-e6.jpg"],
  ["S1 · E7", "Square Lake Rd", "15:43", "assets/hunting/e7.mp4", "assets/img/hunting-e7.jpg"],
  ["S1A · E1", "Season 1A Episode 1", "21:08", "assets/hunting/s1a-e1.mp4", "assets/img/hunting-s1a-e1.jpg"],
  ["S1A · E2", "Season 1A Episode 2", "5:39", "assets/hunting/s1a-e2.mp4", "assets/img/hunting-s1a-e2.jpg"]
]);

// Owen Games — self-hosted where the file is in hand; 4 files still pending download.
episodeRow("games-eps", "games-player", [
  ["GAME", "AEW Battle", "3:59", "assets/games/aew-battle.mp4", "assets/img/games-aew-battle.jpg"],
  ["GAME", "Brookhaven on Roblox", "19:51", null, null],
  ["GAME", "Brookhaven on Roblox 2", "27:54", null, null],
  ["GAME", "Mario Kart 8 for Nintendo Switch", "31:30", null, null],
  ["GAME", "Pokémon Sword for Nintendo Switch", "23:57", "assets/games/pokemon-sword.mp4", "assets/img/games-pokemon-sword.jpg"],
  ["GAME", "Monopoly for Nintendo Switch", "17:10", "assets/games/monopoly.mp4", "assets/img/games-monopoly.jpg"],
  ["GAME", "WWF No Mercy — Music", "2:29", "assets/games/wwf-no-mercy.mp4", "assets/img/games-wwf-no-mercy.jpg"],
  ["GAME", "Adopt Me on Roblox", "11:34", null, null]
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
  <article class="ep playable" tabindex="0" role="button" data-bangor="assets/bangor/e${n}.mp4|▶ Now playing: Bangor, Maine S1E${n} — ${t} (TV-MA)">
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
