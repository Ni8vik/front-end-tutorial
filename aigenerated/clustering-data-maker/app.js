const canvas = document.querySelector("#dataCanvas");
const ctx = canvas.getContext("2d");
const colors = [
  "#ef735f",
  "#5775d8",
  "#f1be4b",
  "#9278d4",
  "#63b6a2",
  "#e58fbd",
];
let data = [];
let mode = "spiral";
let strokes = [];
let activeStroke = null;
let activePathPoint = null;
let gaussianCenters = [];
let activeCenterIndex = null;
let random = Math.random;
let drawFrame = null;

const $ = (id) => document.getElementById(id);
const randomNormal = () => {
  let u = 0;
  let v = 0;
  while (!u) u = random();
  while (!v) v = random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
function scheduleDraw() {
  if (drawFrame !== null) return;
  drawFrame = requestAnimationFrame(() => {
    drawFrame = null;
    draw();
  });
}
function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  draw();
}

function makeSpiral(count, turns, noise, labelCount) {
  const pointsPerLabel = Math.ceil(count / labelCount);
  return Array.from({ length: count }, (_, index) => {
    const label = index % labelCount;
    const labelIndex = Math.floor(index / labelCount);
    const t = labelIndex / Math.max(1, pointsPerLabel - 1);
    const angle = t * Math.PI * 2 * turns + (label * Math.PI * 2) / labelCount;
    const radius = 0.05 + t * 0.41;
    return {
      x: 0.5 + Math.cos(angle) * radius + randomNormal() * noise * 0.16,
      y: 0.5 + Math.sin(angle) * radius + randomNormal() * noise * 0.16,
      label,
    };
  });
}

function defaultCenters(clusterCount) {
  return Array.from({ length: clusterCount }, (_, index) => {
    const angle = (index / clusterCount) * Math.PI * 2 - Math.PI / 2;
    return { x: 0.5 + Math.cos(angle) * 0.27, y: 0.5 + Math.sin(angle) * 0.27 };
  });
}

function makeBlobs(count, clusterCount, noise) {
  if (gaussianCenters.length !== clusterCount) {
    gaussianCenters = defaultCenters(clusterCount);
  }
  return Array.from({ length: count }, (_, index) => {
    const label = index % clusterCount;
    const center = gaussianCenters[label];
    return {
      x: center.x + randomNormal() * noise * 0.58,
      y: center.y + randomNormal() * noise * 0.58,
      label,
    };
  });
}

function makeRings(count, ringCount, spacing, noise) {
  return Array.from({ length: count }, (_, index) => {
    const label = index % ringCount;
    const angle = random() * Math.PI * 2;
    const radius = 0.08 + label * spacing;
    const jitter = randomNormal() * noise * 0.2;
    return {
      x: 0.5 + Math.cos(angle) * (radius + jitter),
      y: 0.5 + Math.sin(angle) * (radius + jitter),
      label,
    };
  });
}
function makeMoons(count, noise) {
  return Array.from({ length: count }, (_, index) => {
    const label = index % 2;
    const angle = random() * Math.PI;
    const x =
      label === 0
        ? 0.32 + Math.cos(angle) * 0.22
        : 0.68 - Math.cos(angle) * 0.22;
    const y =
      label === 0 ? 0.48 + Math.sin(angle) * 0.2 : 0.52 - Math.sin(angle) * 0.2;
    return {
      x: x + randomNormal() * noise * 0.45,
      y: y + randomNormal() * noise * 0.45,
      label,
    };
  });
}

function generate() {
  random = seededRandom(Number($("seedInput").value) || 0);
  const count = Number($("pointsInput").value);
  const clusterCount = Number($("clustersInput").value);
  data =
    mode === "spiral"
      ? makeSpiral(
          count,
          Number($("secondaryInput").value),
          Number($("spreadInput").value),
          clusterCount,
        )
      : mode === "blobs"
        ? makeBlobs(count, clusterCount, Number($("spreadInput").value))
        : mode === "rings"
          ? makeRings(
              count,
              clusterCount,
              Number($("ringSpacingInput").value),
              Number($("spreadInput").value),
            )
          : makeMoons(count, Number($("spreadInput").value));
  strokes = [];
  $("boardHint").classList.add("hidden");
  draw();
  updateStats();
}

function pointFromEvent(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: clamp((event.clientX - rect.left) / rect.width, 0, 1),
    y: clamp((event.clientY - rect.top) / rect.height, 0, 1),
  };
}
function centerIndexFromEvent(event) {
  const position = pointFromEvent(event);
  const rect = canvas.getBoundingClientRect();
  return gaussianCenters.findIndex(
    (center) =>
      Math.hypot(
        (center.x - position.x) * rect.width,
        (center.y - position.y) * rect.height,
      ) < 30,
  );
}
function moveGaussianCenter(event) {
  if (activeCenterIndex === null || mode !== "blobs") return;
  gaussianCenters[activeCenterIndex] = pointFromEvent(event);
  data = makeBlobs(
    Number($("pointsInput").value),
    Number($("clustersInput").value),
    Number($("spreadInput").value),
  );
  draw();
}
function paintPoint(position, label) {
  const width = Number($("noiseWidthInput").value);
  const rect = canvas.getBoundingClientRect();
  const points = [{ ...position, label }];
  if (width === 0) {
    data.push(...points);
    return points;
  }

  for (let index = 0; index < 8; index += 1) {
    points.push({
      x: clamp(position.x + (randomNormal() * width) / rect.width / 2.5, 0, 1),
      y: clamp(position.y + (randomNormal() * width) / rect.height / 2.5, 0, 1),
      label,
    });
  }
  data.push(...points);
  return points;
}
function startPaint(event) {
  if (mode !== "paint") return;
  if (
    event.pointerId !== undefined &&
    canvas.hasPointerCapture?.(event.pointerId) === false
  ) {
    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {}
  }
  activeStroke = [];
  activePathPoint = pointFromEvent(event);
  $("boardHint").classList.add("hidden");
  activeStroke.push(...paintPoint(activePathPoint, strokes.length));
  draw();
  updateStats();
}
function movePaint(event) {
  if (!activeStroke || mode !== "paint") return;
  const point = pointFromEvent(event);
  const last = activePathPoint;
  if (Math.hypot(point.x - last.x, point.y - last.y) < 0.006) return;
  activePathPoint = point;
  activeStroke.push(...paintPoint(point, strokes.length));
  draw();
  updateStats();
}
function endPaint() {
  if (activeStroke?.length) strokes.push(activeStroke);
  activeStroke = null;
  activePathPoint = null;
}

function draw() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  ctx.clearRect(0, 0, width, height);
  const radius = mode === "paint" ? Number($("brushInput").value) / 2 : 3.5;
  data.forEach((point) => {
    ctx.beginPath();
    ctx.fillStyle = colors[point.label % colors.length];
    ctx.globalAlpha = 0.86;
    ctx.arc(point.x * width, point.y * height, radius, 0, Math.PI * 2);
    ctx.fill();
  });
  if (mode === "blobs") {
    gaussianCenters.forEach((center, index) => {
      const x = center.x * width;
      const y = center.y * height;
      ctx.beginPath();
      ctx.fillStyle = colors[index % colors.length];
      ctx.globalAlpha = 1;
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = "#faf9f4";
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  ctx.globalAlpha = 1;
}
function updateStats() {
  const labels = new Set(data.map((point) => point.label));
  $("pointCount").textContent = data.length;
  $("clusterCount").textContent = labels.size;
  $("legend").innerHTML = [...labels]
    .sort((a, b) => a - b)
    .map(
      (label) =>
        `<span class="legend-item"><i style="background:${colors[label % colors.length]}"></i>label ${label}</span>`,
    )
    .join("");
}
function setMode(nextMode) {
  mode = nextMode;
  document.querySelectorAll(".mode-button").forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", active);
  });
  $("generatedControls").classList.toggle("hidden", mode === "paint");
  $("paintControls").classList.toggle("hidden", mode !== "paint");
  $("gaussianHelp").classList.toggle("hidden", mode !== "blobs");
  $("resetCentersButton").classList.toggle("hidden", mode !== "blobs");
  document.querySelectorAll(".label-control").forEach((control) => {
    control.classList.toggle("hidden", mode === "moons");
  });
  document.querySelectorAll(".rings-only").forEach((control) => {
    control.classList.toggle("hidden", mode !== "rings");
  });
  $("canvasTitle").textContent =
    mode === "paint"
      ? "Freeform field"
      : mode === "blobs"
        ? "Gaussian field"
        : mode === "rings"
          ? "Concentric field"
          : mode === "moons"
            ? "Two moons field"
            : "Spiral field";
  if (mode === "paint") {
    data = [];
    strokes = [];
    $("boardHint").classList.remove("hidden");
    draw();
    updateStats();
  } else generate();
}
function download(extension, content, type) {
  const blob = new Blob([content], { type });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `cluster-canvas.${extension}`;
  link.click();
  URL.revokeObjectURL(link.href);
}
function exportCsv() {
  download(
    "csv",
    [
      "x1,x2,label",
      ...data.map(
        (point) => `${point.x.toFixed(5)},${point.y.toFixed(5)},${point.label}`,
      ),
    ].join("\n"),
    "text/csv",
  );
}
function exportJson() {
  download("json", JSON.stringify(data, null, 2), "application/json");
}
function undo() {
  if (!strokes.length) return;
  const removed = strokes.pop();
  data.splice(-removed.length, removed.length);
  draw();
  updateStats();
}

document
  .querySelectorAll(".mode-button")
  .forEach((button) =>
    button.addEventListener("click", () => setMode(button.dataset.mode)),
  );
$("generateButton").addEventListener("click", generate);
$("clearButton").addEventListener("click", () => {
  data = [];
  strokes = [];
  $("boardHint").classList.remove("hidden");
  draw();
  updateStats();
});
$("downloadCsv").addEventListener("click", exportCsv);
$("downloadJson").addEventListener("click", exportJson);
$("undoButton").addEventListener("click", undo);
$("pointsInput").addEventListener(
  "input",
  (event) => ($("pointsValue").textContent = event.target.value),
);
$("secondaryInput").addEventListener(
  "input",
  (event) => ($("secondaryValue").textContent = event.target.value),
);
$("spreadInput").addEventListener(
  "input",
  (event) => ($("spreadValue").textContent = event.target.value),
);
$("clustersInput").addEventListener(
  "input",
  (event) => ($("clustersValue").textContent = event.target.value),
);
$("ringSpacingInput").addEventListener(
  "input",
  (event) => ($("ringSpacingValue").textContent = event.target.value),
);
$("seedInput").addEventListener("input", (event) => {
  $("seedValue").textContent = event.target.value;
});
$("resetCentersButton").addEventListener("click", () => {
  gaussianCenters = defaultCenters(Number($("clustersInput").value));
  generate();
});
$("brushInput").addEventListener("input", (event) => {
  $("brushValue").textContent = event.target.value;
  scheduleDraw();
});
$("noiseWidthInput").addEventListener("input", (event) => {
  $("noiseWidthValue").textContent = `${event.target.value} px`;
});
canvas.addEventListener("pointerdown", (event) => {
  if (mode === "blobs") {
    activeCenterIndex = centerIndexFromEvent(event);
    if (activeCenterIndex >= 0) {
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {}
      canvas.classList.add("dragging-center");
    }
    return;
  }
  startPaint(event);
});
canvas.addEventListener("pointermove", (event) => {
  if (mode === "blobs") {
    moveGaussianCenter(event);
    return;
  }
  movePaint(event);
});
canvas.addEventListener("pointerup", (event) => {
  if (activeCenterIndex !== null) {
    try {
      canvas.releasePointerCapture(event.pointerId);
    } catch {}
  }
  canvas.classList.remove("dragging-center");
  activeCenterIndex = null;
  endPaint(event);
});
canvas.addEventListener("pointercancel", (event) => {
  canvas.classList.remove("dragging-center");
  activeCenterIndex = null;
  endPaint(event);
});
window.addEventListener("resize", resizeCanvas);
requestAnimationFrame(() => {
  resizeCanvas();
  generate();
});
