/* Identidade visual das personagens da KIBOAS.
   Mantém os detalhes das fardas fora do motor principal da cena. */
(() => {
  const label = (ctx, text, x, y, width, fontSize = 9) => {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "900 " + fontSize + "px Arial, sans-serif";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(8,18,28,.72)";
    ctx.strokeText(text, x, y, width);
    ctx.fillStyle = "#fff";
    ctx.fillText(text, x, y, width);
    ctx.restore();
  };
  window.KiboasCharacterBranding = Object.freeze({
    retiredWoman(ctx) { label(ctx, "VIP", 0, -55, 30, 12); },
    fatMan(ctx) { label(ctx, "MANUTENZZZZ", 0, -57, 68, 8); }
  });
})();