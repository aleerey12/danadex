(() => {
  // ✏️ TU CARTA: reemplazá el texto entre las comillas invertidas
  const CARTA = `Mi amoOooOor, feliz año nuevoOoOooo. Mi todo, mi solcito, mi vida.
No quería que terminara este año sin dejarte unas palabras y decirte lo importante que sos para mí. Si hay algo que me llevo de este año, sin dudas, sos vos. Todo lo que compartimos, las charlas, las risas, los momentos lindos y también aquellos en los que las cosas no fueron tan fáciles. Porque sí, tuvimos nuestros momentos, nos equivocamos, discutimos y hubo cosas que nos costaron, pero incluso en medio de todo eso sigo eligiéndote y sigo teniendo unas ganas enormes de que lo nuestro salga bien.
Quiero que este año que empieza nos encuentre mejor, más unidos, más compañeros y, sobre todo, aprendiendo a querernos cada vez mejor mi amorrrrrrr.
Quiero escucharte de verdad, acompañarte, cuidarte y demostrarte con hechos todo eso que tantas veces te digo con palabras. Sé que no alcanza con decir que uno quiere hacer las cosas bien, también hay que demostrarlo, y quiero que puedas sentirlo, lo sé realmente.
Tengo muchas ganas de todo lo que nos espera.
De nuestros planes, de las salidas, de las meriendas, de los viajes, de conocer lugares juntos y de seguir sumando recuerdos. Me hace mucha ilusión pensar en todas esas cosiiitas que todavía tenemos por vivir. Quiero que tengamos nuestras experiencias, nuestras anécdotas y esos momentos que después recordemos con una sonrisa. Todo nuestro, de nadie más.
Gracias por estar en mi vida, por quererme, por tenerme paciencia y por darme un lugar en la tuya. Sos una persona hermosa, y no hablo solamente de lo linda que sos, sino de todo lo que sos y de lo que generás en mí. Ojalá nunca te falten motivos para sonreír, para sentirte querida y para saber lo valiosa que sos.
No sé exactamente qué nos va a traer este año, pero sí sé que me encantaría vivirlo con vos. Seguir construyendo lo nuestro, a nuestro ritmo, con amor, con ganas y con la intención de que cada día podamos estar un poquito mejor.
Te amo muchísimo, Dana. Feliz 2027, mi amor. Ojalá sea un año hermoso para los dos. Y ojalá cuando termine podamos mirar atrás y sentirnos felices por todo lo que vivimos y construimos juntos.
Por nosotros y por todo lo que todavía nos queda por compartir. ❤️`;
  const $ = (s) => document.querySelector(s);
  const env = $("#nyEnv"), paper = $("#nyPaper"), dl = $("#nyDl");
  $("#nyText").textContent = CARTA;
  env.addEventListener("click", () => {
    env.hidden = true; paper.hidden = false; dl.hidden = false;
  });
  $("#nySave").addEventListener("click", async () => {
    await Promise.all([document.fonts.load('46px "Caveat"'), document.fonts.load('34px "Press Start 2P"')]);
    const c = document.createElement("canvas"), x = c.getContext("2d");
    const W = 1080, font = '46px "Caveat", cursive';
    x.font = font;
    const lines = [];
    CARTA.split("\n").forEach((p) => {
      let l = "";
      p.split(" ").forEach((w) => {
        const t = l ? l + " " + w : w;
        if (x.measureText(t).width > 880 && l) { lines.push(l); l = w; } else l = t;
      });
      lines.push(l);
    });
    c.width = W; c.height = 300 + lines.length * 62;
    x.fillStyle = "#14243d"; x.fillRect(0, 0, W, c.height);
    x.fillStyle = "#fff0c9"; x.fillRect(36, 36, W - 72, c.height - 72);
    x.textAlign = "center"; x.fillStyle = "#c3303f";
    x.font = '34px "Press Start 2P", monospace';
    x.fillText("FELIZ 2027, DANA", W / 2, 140);
    x.textAlign = "left"; x.fillStyle = "#14243d"; x.font = font;
    lines.forEach((l, i) => x.fillText(l, 100, 240 + i * 62));
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png"); a.download = "carta-para-dana-2027.png"; a.click();
  });
})();
