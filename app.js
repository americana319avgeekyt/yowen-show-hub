document.getElementById("year").textContent = new Date().getFullYear();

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
      <p>TV-MA &bull; ~15 min &bull; in distribution QC</p>
    </div>
  </article>`).join("");

const games = ["AEW Battle", "Brookhaven", "Mario Kart 8", "Pok\u00e9mon Sword", "Monopoly", "WWF No Mercy", "Adopt Me"];
document.getElementById("games-list").innerHTML =
  games.map(g => `<li><span>GAME</span> ${g}</li>`).join("");
