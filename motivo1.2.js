const Motivo = (function () {

  const messaggi = [
    "Non ti arrendere",
    "Credi in te stesso",
    "Sei più forte di quanto pensi",
    "La calma è forza",
    "Un passo alla volta",
    "Credi in Dio in ogni situazione della vita",
    "La vita è fatta di salite e di cadute, di successi e di fallimenti",
    "Ma alla fine il vero successo è quello che hai dentro al cuore",
    "Sorridi anche se sei triste",
    "Non sai mai chi può innamorarsi del tuo sorriso",
    "Nella vita non è importante non cadere mai",
    "Ma sapersi rialzare dopo ogni caduta"
  ];

  function random() {
    return messaggi[Math.floor(Math.random() * messaggi.length)];
  }

  function mostra(idMsg) {
    const el = document.getElementById(idMsg);
    if (!el) return;
    el.textContent = random();
    el.style.opacity = 1;
  }

  function orologio(id) {
    const el = document.getElementById(id);
    if (!el) return;

    setInterval(() => {
      const r = new Date();
      el.textContent =
        r.getDate().toString().padStart(2,"0") + "/" +
        (r.getMonth()+1).toString().padStart(2,"0") + "/" +
        r.getFullYear() + " - " +
        r.getHours().toString().padStart(2,"0") + ":" +
        r.getMinutes().toString().padStart(2,"0") + ":" +
        r.getSeconds().toString().padStart(2,"0");
    }, 1000);
  }

  return {
    mostra,
    orologio,
    version: "1.2"
  };

})();
