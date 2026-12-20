document.getElementById("year").textContent = new Date().getFullYear();

// In-page YouTube player: clicking an episode card loads it at the top of its section.
function playYouTube(playerId, videoId, title) {
  const player = document.getElementById(playerId);
  player.innerHTML = `
    <div class="player-frame">
      <iframe src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0"
        title="${title}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
        allowfullscreen loading="lazy"></iframe>
    </div>
    <p class="caption">▶ Now playing: ${title}</p>`;
  player.scrollIntoView({ behavior: "smooth", block: "center" });
}

function episodeRow(containerId, playerId, episodes) {
  document.getElementById(containerId).innerHTML = episodes.map(([label, title, dur, id]) => `
    <article class="ep playable" tabindex="0" role="button" data-player="${playerId}" data-id="${id}" data-title="${title.replace(/"/g, "&quot;")}">
      <div class="thumb-wrap">
        <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="${title} thumbnail" loading="lazy">
        <span class="play-badge">▶</span>
      </div>
      <div class="ep-body">
        <span class="num">${label}</span>
        <h4>${title}</h4>
        <p>${dur} &bull; tap to play here</p>
      </div>
    </article>`).join("");
}

document.addEventListener("click", (e) => {
  const card = e.target.closest(".ep.playable");
  if (card) playYouTube(card.dataset.player, card.dataset.id, card.dataset.title);
  const btn = e.target.closest("[data-bangor]");
  if (btn) {
    const [src, caption] = btn.dataset.bangor.split("|");
    const video = document.getElementById("bangor-video");
    video.src = src;
    document.getElementById("bangor-caption").textContent = caption;
    video.play();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.classList?.contains("playable")) e.target.click();
});

// Hunting Masters — IDs verified from @HuntingMasters channel listing, Dec 19, 2026.
episodeRow("hunting-eps", "hunting-player", [
  ["S1 · E1", "Nature's Prank", "5:53", "2Ov2j_lHVeY"],
  ["S1 · E2", "Deer", "4:10", "YMISz-4SSV8"],
  ["S1 · E3", "Unexpected Finding", "14:47", "7TOYkYrqMGI"],
  ["S1 · E4", "Taking Down Madawaska Cam", "15:01", "ngQ-jUIM5fA"],
  ["S1 · E5", "Lost Footage", "4:03", "yB-AZNsm-_M"],
  ["S1 · E6", "Snow", "15:28", "KMR3YHcKxS0"],
  ["S1 · E7", "Square Lake Rd", "15:43", "O8r6U0xUS7o"],
  ["S1A · E1", "Season 1A Episode 1", "21:08", "JFLUFBukR8A"],
  ["S1A · E2", "Season 1A Episode 2", "5:39", "DoOvvrGC0kQ"]
]);

// Owen Games — IDs verified from American A319 Gaming channel listing, Dec 19, 2026.
episodeRow("games-eps", "games-player", [
  ["GAME", "AEW Battle", "3:59", "zGLAR8QpIgY"],
  ["GAME", "Brookhaven on Roblox", "19:51", "0WPNeVsLJiE"],
  ["GAME", "Brookhaven on Roblox 2", "27:54", "T6WSyQHiepM"],
  ["GAME", "Mario Kart 8 for Nintendo Switch", "31:30", "1G1Bm9sxc1U"],
  ["GAME", "Pokémon Sword for Nintendo Switch", "23:57", "J-ShkE7FKMQ"],
  ["GAME", "Monopoly for Nintendo Switch", "17:10", "S88t08wkV5Q"],
  ["GAME", "WWF No Mercy — Music", "2:29", "-uKvXZZ3rBI"],
  ["GAME", "Adopt Me on Roblox", "11:34", "x_YeWwZ_ls8"]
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
  <article class="ep">
    <img src="assets/img/bangor-e${n}.jpg" alt="Bangor, Maine S1E${n} still" loading="lazy">
    <div class="ep-body">
      <span class="num">S1 &bull; E${n}</span>
      <h4>${t}</h4>
      <p>${d}</p>
      <p>TV-MA &bull; ~15 min &bull; in distribution QC — not streaming yet</p>
    </div>
  </article>`).join("");
