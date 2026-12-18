const img = document.getElementById("img");
const preview = document.getElementById("preview");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const output = document.getElementById("output");
const save = document.getElementById("save");

const ramp = "@$B8&WM#*oahkbdpwmZO0QLCJUYXzcvunxrjft/|()1{}[]?-_+~<>i!lI;:,^'. ";
const chars = ramp.split("").reverse().join("");
const cols = 250;

img.addEventListener("change", function () {
  const file = img.files[0];
  if (!file) return;
  preview.src = URL.createObjectURL(file);
});

preview.onload = function () {
  canvas.width = cols;
  canvas.height = cols * preview.naturalHeight / preview.naturalWidth;
  ctx.drawImage(preview, 0, 0, canvas.width, canvas.height);

  const w = canvas.width;
  const h = canvas.height;
  const data = ctx.getImageData(0, 0, w, h).data;
  let text = "";

  for (let y = 0; y < h; y += 2) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
      const index = Math.floor(brightness / 256 * chars.length);
      text += chars[index];
    }
    text += "\n";
  }

  output.textContent = text;
};

save.addEventListener("click", function () {
  if (!output.textContent) return;

  const lines = output.textContent.split("\n");
  const size = 10;
  const c = document.createElement("canvas");
  const cx = c.getContext("2d");

  cx.font = size + "px monospace";
  const cw = cx.measureText("M").width;

  c.width = Math.ceil(cw * lines[0].length);
  c.height = lines.length * size;

  cx.fillStyle = "#111";
  cx.fillRect(0, 0, c.width, c.height);
  cx.fillStyle = "#eee";
  cx.font = size + "px monospace";
  cx.textBaseline = "top";

  lines.forEach(function (line, i) {
    cx.fillText(line, 0, i * size);
  });

  c.toBlob(function (blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ascii-art.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }, "image/png");
});

const copy = document.getElementById("copy");

copy.addEventListener("click", function () {
  if (!output.textContent) return;
  navigator.clipboard.writeText(output.textContent);
  copy.textContent = "Copied!";
  setTimeout(function () { copy.textContent = "Copy"; }, 1500);
});
