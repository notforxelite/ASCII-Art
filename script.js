const img = document.getElementById("img");
const preview = document.getElementById("preview");

img.addEventListener("change", function(){
	const file =img.files[0];
	if (!file) return;
	preview.src = URL.createObjectURL(file);
});
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const output = document.getElementById("output");
const ramp = "@$B8&WM#*oahkbdpwmZO0QLCJUYXzcvunxrjft/|()1{}[]?-_+~<>i!lI;:,^'. ";
const chars = ramp.split("").reverse().join("");
preview.onload = function(){
	canvas.width = 250;
	canvas.height = 250 * preview.naturalHeight / preview.naturalWidth;
	ctx.drawImage(preview, 0, 0, canvas.width, canvas.height);
	const w = canvas.width;
	const h = canvas.height;
	const data = ctx.getImageData(0, 0, w, h).data;
	let text = "";
	for (let y = 0; y < h; y += 2) {
		for (let x = 0; x < w; x++) {
			const i = (y * w + x) * 4;
			const brightness = (data[i] + data[i + 1] + data[i + 2]) /3;
			const index = Math.floor(brightness / 256 * chars.length);
text += chars[index];
		}
		text += "\n";
	}
	output.textContent = text;
};
