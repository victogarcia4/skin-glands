"use strict";
const $ = (id) => document.getElementById(id);
const video = $("film"),
  sound = $("listen"),
  experiment = $("explain");
let player = video,
  current = -1,
  shortcuts = true;
try {
  shortcuts = localStorage.getItem("skin-glands-keys") !== "off";
} catch {}
// Browsers commonly block external caption requests under file://.
if (location.protocol === "file:" && typeof VTTCue === "function") {
  const track = video.querySelector("track");
  track.remove();
  const local = video.addTextTrack("captions", "English", "en");
  local.mode = "hidden";
  for (const [start,end,line] of [[1.0, 3.474, "Run a finger over the\nback of your hand. The"], [3.474, 5.919, "hair you feel is only the exposed shaft."], [6.159, 9.712, "Follow the root into a tube of\nepithelium called a follicle."], [9.952, 12.359, "At its base, the bulb\nsurrounds a connective"], [12.359, 14.743, "tissue papilla with small blood vessels."], [14.983, 17.847, "Living matrix cells divide\nhere. Their descendants"], [17.847, 20.221, "fill with keratin as they move upward."], [21.631, 25.995, "Watch the lower follicle lengthen\nduring anagen, the active growth phase."], [26.235, 28.884, "During catagen, growth\nslows and the lower"], [28.884, 32.05, "follicle regresses. Telogen\nis a resting phase."], [32.29, 35.003, "The old hair can shed\nas a new cycle begins."], [35.003, 38.595, "Neighboring follicles usually\ncycle at different times."], [38.835, 41.168, "In pattern hair loss, affected follicles"], [41.168, 43.583, "can produce progressively finer hairs."], [44.993, 48.248, "Why does cold air make tiny\nbumps appear around hairs?"], [48.488, 52.233, "An arrector pili muscle connects\nthe follicle to the upper dermis."], [52.473, 54.943, "When this smooth muscle\nshortens, it pulls the"], [54.943, 57.392, "hair more upright and\npuckers the surface."], [57.632, 60.003, "In humans, this response provides little"], [60.003, 62.871, "insulation compared with\na thick coat of fur."], [64.281, 67.55799999999999, "Find the cluster of lobules\nbeside the follicle. This"], [67.55799999999999, 71.098, "sebaceous gland produces an\noily mixture called sebum."], [71.338, 74.678, "Its cells accumulate lipids\nand break apart, releasing"], [74.678, 77.601, "their contents. This is\nholocrine secretion."], [77.84100000000001, 81.181, "Follow the oil into the follicle\nand up toward the surface."], [81.42099999999999, 83.694, "Sebum helps lubricate the hair and skin."], [85.104, 88.508, "What happens if shed cells and\nsebum collect at the opening?"], [88.748, 92.899, "A plug can form, creating a comedo.\nMaterial collects below it."], [93.13900000000001, 97.247, "Inflammation can develop around the\nfollicle, producing a tender bump."], [97.487, 101.936, "This helps explain why acne often\naffects areas rich in sebaceous glands."], [103.346, 106.174, "Compare the oil gland with\nthis tightly coiled tube."], [106.414, 109.327, "An eccrine duct opens\ndirectly onto the surface,"], [109.327, 112.805, "including on palms and soles\nwhere there are no hairs."], [113.045, 115.76599999999999, "Watery sweat can evaporate\nand carry heat away."], [116.006, 120.391, "Reduced sweating over a large area\ncan limit cooling during exercise."], [121.801, 123.889, "In the armpit, a different kind of sweat"], [123.889, 126.379, "gland typically drains\ninto a hair follicle."], [126.619, 129.307, "Apocrine glands become\nactive around puberty"], [129.307, 131.708, "and can respond to emotional stress."], [131.948, 135.119, "Skin bacteria break down\ncomponents of the secretion"], [135.119, 138.125, "and produce compounds\nthat contribute to odor."], [138.365, 142.089, "Trace the outlet to distinguish\nthis gland from an eccrine gland."], [143.499, 146.57999999999998, "Turn a fingertip sideways.\nThe hard nail plate rests"], [146.57999999999998, 149.74099999999999, "on the nail bed and protects\nthe end of the digit."], [149.981, 153.513, "Find the proximal nail fold,\nwhere skin overlaps the root."], [153.753, 157.541, "Under that fold, cells in the nail\nmatrix produce most of the plate."], [157.781, 160.192, "In the developing nail at\nthe right, look for the"], [160.192, 162.891, "matrix near the base and\nthe bed beneath the plate."], [164.301, 168.047, "New keratinized material pushes\nthe plate toward the fingertip."], [168.287, 172.523, "The pale crescent, or lunula, shows\npart of the matrix in some nails."], [172.763, 176.005, "The plate provides support\nwhen you pinch a small object."], [176.005, 179.559, "Its free edge can be trimmed\nwithout cutting living tissue."], [179.799, 184.227, "The sensitive tissue underneath has a\nvery different blood and nerve supply."], [185.637, 189.915, "Suppose an illness temporarily slows\ncell division in the nail matrix."], [190.155, 193.208, "A transverse groove can\nform in the plate. Watch it"], [193.208, 196.461, "move away from the proximal\nfold as growth resumes."], [196.701, 200.041, "Its movement tells us that the\ndefect travels with the plate."], [200.281, 203.32, "Hair and nails share a\nprinciple. Living matrix"], [203.32, 206.565, "cells supply a durable\nproduct made of keratin."]]) local.addCue(new VTTCue(start,end,line));
}
const slides = chapters.map((_, i) => "scene" + i);
const stamp = (t) =>
  String(Math.floor(t / 60)).padStart(2, "0") +
  ":" +
  String(Math.floor(t % 60)).padStart(2, "0");
const press = (el, b) => el.setAttribute("aria-pressed", String(b));
$("chapters").innerHTML = chapters
  .map(
    (ch, i) =>
      "<button><b>" +
      String(i + 1).padStart(2, "0") +
      "</b><span>" +
      ch.title +
      "</span><time>" +
      stamp(ch.start) +
      "</time></button>",
  )
  .join("");
const buttons = [...$("chapters").children];
buttons.forEach(
  (b, i) =>
    (b.onclick = () =>
      jump(
        chapters[i].start + 0.46,
        !player.paused,
        window.innerWidth <= 1040,
      )),
);
function update() {
  const t = player.currentTime;
  const n = Math.max(
    0,
    chapters.findLastIndex((ch) => ch.start <= t),
  );
  const ch = chapters[n];
  if (n !== current) {
    buttons.forEach((b, i) => b.setAttribute("aria-current", String(i === n)));
    $("where").textContent = String(n + 1).padStart(2, "0") + "  /  " + ch.loc;
    const still = $("still").querySelector("img");
    still.src = "media/" + slides[n] + ".jpg";
    still.alt = descriptions[n];
    current = n;
  }
  const phrase = ch.lines.findLast((l) => l[0] <= t);
  $("words").textContent =
    t >= ch.end
      ? "Created by Dr. Victor Garcia Martinez, MSN-FNP, RN · Lone Star College-North Harris"
      : phrase?.[2] || (n === 0 ? ch.lines[0][2] : descriptions[n]);
  $("watch").textContent = player.ended
    ? "Replay journey"
    : player.paused
      ? "Play journey"
      : "Pause journey";
}
function toggle() {
  if (player.paused)
    player.play().catch(() => {
      $("words").textContent = "Use the media controls to start playback.";
    });
  else player.pause();
}
function jump(t, resume = false, focus = false) {
  experiment.pause();
  player.pause();
  player.currentTime = t;
  update();
  if (resume) toggle();
  if (focus) {
    $("journey").focus();
    $("journey").scrollIntoView({ block: "start" });
  }
}
function mode(reduce) {
  const next = reduce ? sound : video;
  if (next === player) return;
  player.pause();
  const t = player.currentTime;
  next.preload = "metadata";
  next.volume = player.volume;
  next.muted = player.muted;
  next.defaultPlaybackRate = next.playbackRate = player.playbackRate;
  next.currentTime = t;
  player = next;
  video.hidden = reduce;
  $("still").hidden = !reduce;
  press($("motion"), reduce);
  $("cc").hidden = reduce;
  update();
}
$("watch").onclick = toggle;
$("motion").onclick = () => mode(player === video);
document.addEventListener("lsc-accessibility-change", (e) =>
  mode(e.detail.reduceMotion),
);
mode(window.LSCAccessibility?.prefersReducedMotion() || false);
for (const el of [sound, video]) {
  for (const ev of ["play", "timeupdate", "pause", "ended", "seeked"])
    el.addEventListener(ev, () => {
      if (el === player) update();
    });
  el.onplay = () => experiment.pause();
  el.onratechange = () => {
    if (el === player) {
      $("rate").value = el.playbackRate + "×";
      experiment.playbackRate = el.playbackRate;
    }
  };
  el.onvolumechange = () => {
    experiment.volume = el.volume;
    experiment.muted = el.muted;
  };
}
experiment.onplay = () => player.pause();
$("rate").onchange = () =>
  (player.defaultPlaybackRate = player.playbackRate =
    parseFloat($("rate").value));
function captions() {
  const track = video.textTracks[0];
  track.mode = track.mode === "showing" ? "disabled" : "showing";
  press($("cc"), track.mode === "showing");
}
$("cc").onclick = captions;
video.textTracks.onchange = () =>
  press($("cc"), video.textTracks[0].mode === "showing");
update();
function showDialog(script) {
  player.pause();
  experiment.pause();
  $("dialogtitle").textContent = script ? "Transcript" : "Keyboard shortcuts";
  $("inside").innerHTML = script
    ? '<a href="transcript.txt">Descriptive transcript</a>' +
      chapters
        .map(
          (ch, i) =>
            "<h3>" +
            ch.title +
            '</h3><p class="muted">' +
            descriptions[i] +
            "</p>" +
            ch.lines
              .map(
                ([t, end, s]) =>
                  '<button data-sec="' +
                  t +
                  '"><time>' +
                  stamp(t) +
                  "</time>" +
                  s +
                  "</button>",
              )
              .join(""),
        )
        .join("")
    : "<p><b>K</b> plays or pauses the journey.</p><p><b>J</b> goes back 10 seconds. <b>L</b> skips ahead 10 seconds.</p><p><b>C</b> toggles video captions.</p><p><b>T</b> opens the transcript. Select a line to hear it.</p><p><b>Alt + A</b> opens accessibility preferences.</p><p><b>Escape</b> closes a dialog.</p><p>These shortcuts are active outside media controls, form fields and dialogs.</p>";
  if (!script) {
    const label = document.createElement("label"),
      checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = shortcuts;
    checkbox.onchange = () => {
      shortcuts = checkbox.checked;
      try {
        localStorage.setItem("skin-glands-keys", shortcuts ? "on" : "off");
      } catch {}
    };
    label.append(checkbox, "Enable single-letter shortcuts");
    $("inside").prepend(label);
  }
  $("modal").showModal();
  $("modal").scrollTop = 0;
}
$("inside").onclick = (e) => {
  const b = e.target.closest("[data-sec]");
  if (b) {
    $("modal").close();
    jump(+b.dataset.sec, true, true);
  }
};
$("script").onclick = () => showDialog(true);
$("keys").onclick = () => showDialog(false);
$("close").onclick = () => $("modal").close();
document.addEventListener("keydown", (e) => {
  if (
    !shortcuts ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    document.querySelector("dialog[open]") ||
    e.target.closest("input,select,audio,video,textarea")
  )
    return;
  const key = e.key.toLowerCase();
  if (key === "k") toggle();
  if (key === "j" || key === "l")
    jump(
      Math.max(
        0,
        Math.min(
          player.duration || chapters.at(-1).end + 4,
          player.currentTime + (key === "j" ? -10 : 10),
        ),
      ),
      !player.paused,
    );
  if (key === "c" && player === video) captions();
  if (key === "t") showDialog(true);
});

// Keep each exercise in progress when learners switch to the atlas or another activity.
document.querySelector(".studyLink").onclick = () => {
  player.pause();
  experiment.pause();
};
document.querySelectorAll("[data-view]").forEach((button) => {
  button.onclick = () => {
    player.pause();
    experiment.pause();
    document
      .querySelectorAll("[data-view]")
      .forEach((b) => press(b, b === button));
    document
      .querySelectorAll(".activity")
      .forEach((panel) => (panel.hidden = panel.id !== button.dataset.view));
  };
});
function shuffle(items) {
  const pool = [...items];
  for (let j = pool.length - 1; j > 0; j--) {
    const i = Math.floor(Math.random() * (j + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}
function photo(pic, tissue) {
  pic.src = "slides/" + tissue.id + ".jpg";
  pic.alt = tissue.shape;
}
function deck(root, title, build) {
  let cards, n, points;
  function restart(focus = true) {
    cards = build();
    n = points = 0;
    render(focus);
  }
  function render(focus) {
    const { item, prompt, choices, why, correct } = cards[n];
    if (item) photo($("specimen"), item);
    root.innerHTML =
      '<div class="row"><h2 class="grow">' +
      title +
      '</h2><button class="reset">Restart</button></div>' +
      '<p class="muted">' +
      (n + 1) +
      " of " +
      cards.length +
      ' · <span class="points">' +
      points +
      "</span> correct on the first try</p>" +
      '<h3 tabindex="-1">' +
      prompt +
      '</h3><div class="answers"></div>' +
      '<p class="feedback" role="status"></p><button class="primary advance" hidden>Next</button>';
    const next = root.querySelector(".advance");
    const status = root.querySelector(".feedback");
    const answers = root.querySelector(".answers");
    root.querySelector(".reset").onclick = () => restart();
    if (focus) {
      root.querySelector("h3").focus({ preventScroll: true });
      (item ? $("identify") : root).scrollIntoView({ block: "start" });
    }
    let first = true,
      solved = false;
    choices.forEach((choice, i) => {
      const b = document.createElement("button");
      b.textContent = choice;
      b.onclick = () => {
        if (solved || b.getAttribute("aria-disabled") === "true") return;
        b.setAttribute("aria-disabled", "true");
        if (i !== correct) {
          first = false;
          b.textContent = choice + " · Try again";
          b.className = "miss";
          status.textContent =
            "Try another answer. " +
            (item
              ? item.shape
              : "Use the atlas to compare the choices, then try again.");
          return;
        }
        solved = true;
        if (first) points++;
        root.querySelector(".points").textContent = points;
        b.textContent = choice + " · Correct";
        b.className = "success";
        for (const other of answers.children)
          other.setAttribute("aria-disabled", "true");
        status.textContent = "Correct. " + why;
        if (n === cards.length - 1) {
          status.textContent +=
            " You finished with " +
            points +
            " of " +
            cards.length +
            " correct on the first try.";
          next.textContent = "Try a new round";
        }
        next.hidden = false;
      };
      answers.append(b);
    });
    next.onclick = () => {
      n++;
      if (n === cards.length) restart();
      else render(true);
    };
  }
  restart(false);
}
function specimenCard(t, show) {
  const similar = shuffle(atlas.filter((a) => a !== t && a.group === t.group));
  const rest = shuffle([]);
  const options = shuffle([t, ...similar.concat(rest).slice(0, 3)]);
  return {
    item: show ? t : null,
    prompt: show ? t.prompt : t.job,
    choices: options.map((x) => x.name),
    correct: options.indexOf(t),
    why: t.name + ". " + (show ? t.job : t.shape),
  };
}
deck($("idRound"), "Identify a model", () => {
  return shuffle(atlas.filter(t=>t.prompt)).slice(0,8).map(t=>specimenCard(t,true));
});
deck($("jobRound"), "Match the function or process", () =>
  shuffle(atlas.filter(t=>t.prompt)).map(t=>specimenCard(t,false)),
);
deck($("testRound"), "Check your understanding", () =>
  shuffle(questions).map(([prompt, choices, correct, why]) => ({
    prompt,
    choices,
    correct,
    why,
  })),
);

atlas.forEach((t, i) => $("slide").add(new Option(t.id + " · " + t.name, i)));
function selectSlide(i) {
  i = (i + atlas.length) % atlas.length;
  $("slide").selectedIndex = i;
  const t = atlas[i];
  photo($("atlasPic"), t);
  $("full").href = $("atlasPic").src;
  $("facts").innerHTML =
    '<p class="muted">' +
    t.group +
    " · View " +
    t.id +
    "</p><h3>" +
    t.name +
    "</h3><p><b>Look for</b> " +
    t.shape +
    "</p><p><b>Video chapter</b> " +
    t.site +
    ".</p><p><b>Connection</b> " +
    t.job +
    "</p>";
  $("revisit").hidden = t.chapter === undefined;
  $("revisit").onclick = () =>
    jump(chapters[t.chapter].start + 0.38, true, true);
}
$("slide").onchange = () => selectSlide($("slide").selectedIndex);
$("nextSlide").onclick = () => selectSlide($("slide").selectedIndex + 1);
$("prevSlide").onclick = () => selectSlide($("slide").selectedIndex - 1);
selectSlide(0);
problems.forEach(([s], i) => $("condition").add(new Option(s, i)));
function reveal(visible) {
  $("effect").hidden = !visible;
  $("reveal").textContent = visible ? "Hide explanation" : "Reveal explanation";
  $("reveal").setAttribute("aria-expanded", String(visible));
  if (!visible) experiment.pause();
}
function setCase() {
  const i = $("condition").selectedIndex;
  reveal(false);
  const [, question, scene] = problems[i];
  $("predict").textContent = question;
  $("result").textContent = cases[i];
  experiment.src = "media/case" + i + ".mp3";
  experiment.playbackRate=player.playbackRate;
  $("casepic").src = "media/scene" + scene + ".jpg";
  $("casepic").alt = descriptions[scene];
}
$("condition").onchange = setCase;
$("caseReset").onclick=()=>{$("condition").selectedIndex=0; setCase(); $("condition").focus();};
$("reveal").onclick = () => reveal($("effect").hidden);
setCase();
