/*
 * Skybound — "Meet Our People" portrait cards
 * Shuffles the adviser photos, makes 2 cards blank, then swaps photo <-> blank
 * with a circle reveal. The layout itself is pure CSS (team-cards-embed.css).
 *
 * Needs:
 *   .team_cards_visual_wrap                     the clipped photo area (one per section)
 *   .team_cards_visual_list .team_cards_item    Collection Items, each with .team_cards_face > img.team_cards_img
 */
(function () {
  const shownCount = 20;    // must match .team_cards_item:nth-child(n+21) in the CSS
  const blankCount = 2;
  const swapEvery = 2000;   // ms between swaps
  const arriveDelay = 450;  // ms between a photo leaving and the next arriving

  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function takeRandom(list) {
    return list.splice(Math.floor(Math.random() * list.length), 1)[0];
  }

  function initCards(area) {
    if (area.dataset.scriptInitialized) return;
    area.dataset.scriptInitialized = "true";

    const items = Array.from(area.querySelectorAll(".team_cards_visual_list .team_cards_item"));
    if (items.length < 2) return;

    // Copy every photo first, before any card changes
    const sources = items.map(function (item) {
      const img = item.querySelector(".team_cards_img");
      return img ? img.cloneNode(true) : null;
    }).filter(Boolean);
    if (!sources.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Each shown card gets a reveal layer: an empty copy of its own face, on top
    const cards = items.slice(0, shownCount).map(function (item) {
      const base = item.querySelector(".team_cards_face");
      const reveal = base.cloneNode(false);
      reveal.classList.add("is-reveal");
      item.appendChild(reveal);
      return { el: item, base: base, reveal: reveal, person: null };
    });

    function fillFace(face, card, person) {
      const isReveal = face.classList.contains("is-reveal");
      face.className = "team_cards_face" + (isReveal ? " is-reveal" : "") + (person === null ? " is-blank" : "");
      if (person === null) {
        face.replaceChildren();
        return;
      }
      const img = sources[person].cloneNode(true);
      img.alt = "";
      img.loading = "eager";
      img.sizes = Math.ceil(card.el.getBoundingClientRect().width) + "px";
      face.replaceChildren(img);
    }

    // Puts new content on the hidden face, then flips .is-active so the circle reveals it
    function showOnCard(card, person) {
      const isActive = card.el.classList.contains("is-active");
      fillFace(isActive ? card.base : card.reveal, card, person);
      card.el.classList.toggle("is-active", !isActive);
      card.person = person;
    }

    // A card counts as visible when at least 40% of its height shows inside the photo area
    function isVisible(card) {
      const box = card.el.getBoundingClientRect();
      const frame = area.getBoundingClientRect();
      const shownHeight = Math.min(box.bottom, frame.bottom) - Math.max(box.top, frame.top);
      const shownWidth = Math.min(box.right, frame.right) - Math.max(box.left, frame.left);
      return box.height > 0 && shownHeight >= box.height * 0.4 && shownWidth >= box.width * 0.6;
    }

    // Random photos on every visit
    const order = shuffle(sources.map(function (_, index) { return index; }));
    cards.forEach(function (card, index) {
      const person = index < order.length ? order[index] : null;
      fillFace(card.base, card, person);
      fillFace(card.reveal, card, null);
      card.person = person;
    });
    const pool = order.slice(cards.length);

    // Start with a few blanks among the visible cards
    shuffle(cards.filter(isVisible)).slice(0, blankCount).forEach(function (card) {
      if (card.person !== null) pool.push(card.person);
      fillFace(card.base, card, null);
      card.person = null;
    });

    let timer = null;
    let arriveTimer = null;
    let inView = false;

    function swap() {
      const visible = cards.filter(isVisible);
      const photos = visible.filter(function (card) { return card.person !== null; });
      const blanks = visible.filter(function (card) { return card.person === null; });
      if (!photos.length || !blanks.length) return;

      const leaving = pick(photos);
      const arriving = pick(blanks);
      const leftPerson = leaving.person;
      showOnCard(leaving, null);

      let incoming = leftPerson;
      if (pool.length) {
        incoming = takeRandom(pool);
        pool.push(leftPerson);
      }

      clearTimeout(arriveTimer);
      arriveTimer = setTimeout(function () {
        if (arriving.person === null) showOnCard(arriving, incoming);
      }, arriveDelay);
    }

    function stop() {
      clearInterval(timer);
      timer = null;
    }

    function start() {
      stop();
      if (reduceMotion || !inView || document.hidden) return;
      timer = setInterval(swap, swapEvery);
    }

    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView) start(); else stop();
    }).observe(area);

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });
  }

  function run() {
    document.querySelectorAll(".team_cards_visual_wrap").forEach(initCards);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
