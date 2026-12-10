"use strict";

const OPENED_KEY = "advent:opened";

function openedDays() {
   try {
      if (new URLSearchParams(location.search).has("reset")) {
         localStorage.removeItem(OPENED_KEY);
      }
      return JSON.parse(localStorage.getItem(OPENED_KEY)) ?? [];
   } catch {
      return [];
   }
}

function markOpened(day) {
   try {
      localStorage.setItem(OPENED_KEY, JSON.stringify([...new Set([...openedDays(), day])]));
   } catch {
      return;
   }
}

function formatCountdown(seconds) {
   const days = Math.floor(seconds / 86400);
   const clock = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
      .map(n => String(n).padStart(2, "0"))
      .join(":");
   return days ? `${days}d ${clock}` : clock;
}

function startCountdowns() {
   const countdowns = document.querySelectorAll(".tile__countdown[data-seconds]");
   if (countdowns.length === 0) {
      return;
   }

   const startedAt = Date.now();
   const tick = () => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      for (const countdown of countdowns) {
         const remaining = Number(countdown.dataset.seconds) - elapsed;
         if (remaining <= 0) {
            location.reload();
            return;
         }
         countdown.textContent = formatCountdown(remaining);
      }
   };
   tick();
   setInterval(tick, 1000);
}

function showOpenedTiles() {
   const opened = openedDays();
   document.querySelectorAll(".tile[data-photo]").forEach(tile => {
      if (opened.includes(Number(tile.dataset.day))) {
         tile.classList.add("is-opened");
         tile.querySelector(".tile__art").innerHTML = `<img src="${tile.dataset.photo}" alt="">`;
      }
   });
}

async function fetchJoke() {
   const response = await fetch("/api/joke");
   const json = await response.json();
   return json.joke;
}

function setUpLockedTiles() {
   const toast = document.querySelector(".toast");
   let hideTimer;

   document.querySelectorAll(".tile.is-locked").forEach(tile => {
      tile.addEventListener("click", async event => {
         event.preventDefault();
         tile.classList.remove("is-shaking");
         void tile.offsetWidth;
         tile.classList.add("is-shaking");

         const joke = await fetchJoke().catch(() => null);
         toast.textContent = joke ?? "not yet!";
         toast.classList.add("is-shown");
         clearTimeout(hideTimer);
         hideTimer = setTimeout(() => toast.classList.remove("is-shown"), 5000);
      });
   });
}

function setUpJokeButton() {
   const button = document.querySelector("#anotherJoke");
   if (!button) {
      return;
   }

   button.addEventListener("click", async () => {
      const joke = await fetchJoke().catch(() => null);
      if (joke) {
         document.querySelector("#joke").textContent = joke;
      }
   });
}

function burst(host) {
   for (let i = 0; i < 14; i++) {
      const angle = (Math.PI * 2 * i) / 14;
      const piece = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      piece.setAttribute("viewBox", "0 0 100 92");
      piece.setAttribute("class", "confetti");
      piece.innerHTML = '<use href="#heart"/>';
      piece.style.setProperty("--dx", `${Math.cos(angle) * 140}px`);
      piece.style.setProperty("--dy", `${Math.sin(angle) * 110}px`);
      piece.style.setProperty("--rot", `${(i % 2 ? 1 : -1) * 90}deg`);
      piece.addEventListener("animationend", () => piece.remove());
      host.append(piece);
   }
}

function setUpReveal() {
   const reveal = document.querySelector(".reveal");
   if (!reveal) {
      return;
   }

   const day = Number(reveal.dataset.day);
   const cover = reveal.querySelector(".cover");
   cover.addEventListener("click", () => {
      cover.classList.add("is-gone");
      cover.addEventListener("transitionend", () => cover.hidden = true, { once: true });
      burst(reveal);
      markOpened(day);
   });
}

startCountdowns();
showOpenedTiles();
setUpLockedTiles();
setUpJokeButton();
setUpReveal();
