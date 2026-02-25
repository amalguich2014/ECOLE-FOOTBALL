const sharp = require("sharp");

(async () => {
  await sharp("icon.svg").resize(192, 192).png().toFile("icon-192.png");
  await sharp("icon.svg").resize(512, 512).png().toFile("icon-512.png");
  console.log("Icons generated successfully!");
})();