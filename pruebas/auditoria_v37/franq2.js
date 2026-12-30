// Prueba de franquicias (canon visual, continuaciones en 6 medios, crossover, personajes, licencias).
// Uso: NODE_PATH=<node_modules con playwright> node franq2.js /ruta/INDUSTRY_ART.html /carpeta/capturas
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 412, height: 915 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + process.argv[2]); await p.waitForTimeout(800);
  const r = await p.evaluate(() => {
    const N = ART.n, F = ART.franquicias, J = ART.juego, U = ART.ui, A = U.acciones, out = { err: [] };
    J.nuevaPartida({ semilla: 'franq2', anio: 2000, nombre: 'Fr', avatar: { nombre: 'Yo' } }); U.cerrarModal();
    const P = ART.pruebas, est = P.ESTRATEGIAS.normal;
    for (let i = 0; i < 140; i++) { P.decidir(est); J.avanzarSemana(); }
    const S = N.S; S.estudios[0].caja = 1e13; ART.negocio.capacidad = function () { return 99; };
    const mias = S.obras.filter(o => o.est === 0 && o.pub !== undefined && o.et === 'terminada').slice(0, 3);
    mias.forEach((o, i) => F.registrar(o.id, ['THE OVERALL', 'AREX', 'NOVA'][i], o.gen[0]));
    const f0 = F.de(mias[0]), f1 = F.de(mias[1]);
    const iniciarDesdeUI = (camino, med, nc, persK, soc) => {
      A.tvVerFr(String(f0.id)); A.tvContinuar(String(mias[0].id));
      A.tvCam(camino); A.tvMed(med); if (persK !== undefined) A.tvPersK(String(persK)); if (nc) A.tvNc('1'); (soc || []).forEach(s => A.tvSoc(String(s)));
      const txt = document.getElementById('modal').innerText;
      A.tvLlamar();
      if (['musica', 'juegos', 'teatro', 'libros'].indexOf(med) >= 0) { const n0 = ART.medios.proyectos(med).length; try { A.mdIniciar(); } catch (e) { out.err.push(med + ' ' + e.message); } U.cerrarFicha(); return [txt.slice(0, 400), ART.medios.proyectos(med).length > n0]; }
      try { A.tvAbrirCrear(); } catch (e) { }
      const n0 = S.obras.length; try { A.crIniciar(); } catch (e) { out.err.push(camino + ' ' + e.message); }
      U.cerrarFicha(); U.cerrarModal();
      return [txt.slice(0, 400), S.obras.length > n0];
    };
    out.modal = iniciarDesdeUI('secuela', 'cine')[0];
    out.res = {};
    [['precuela', 'cine'], ['spinoff', 'cine', 0, 0], ['remake', 'cine'], ['paralela', 'tv'], ['reboot', 'cine'], ['secuela', 'musica'], ['spinoff', 'juegos', 0, 0], ['paralela', 'teatro'], ['secuela', 'libros'], ['softreboot', 'cine', 1]].forEach(x => { out.res[x.join('/')] = iniciarDesdeUI(x[0], x[1], x[2], x[3])[1]; });
    out.xo = F.crossover(f0.id, f1.id);
    out.res['cruce'] = iniciarDesdeUI('secuela', 'cine', 0, undefined, [f1.id])[1];
    A.tvVerFr(String(f0.id)); A.tvLicModo('0');
    const pk = f0.pers[0] ? f0.pers[0].k : 0; A.tvPersObra(f0.id + '|' + pk);
    out.persModal = document.getElementById('modal').innerText.slice(0, 200);
    A.tvLlamar(); try { A.tvAbrirCrear(); A.crIniciar(); } catch (e) { out.err.push('pers ' + e.message); } U.cerrarFicha(); U.cerrarModal();
    A.tvVerFr(String(f0.id)); A.tvLicModo('1');
    const prod = F.productos(N.anio())[0]; if (prod) { A.tvLicChip(f0.id + '|' + pk + '|' + prod.id); out.lic = f0.lic.length; }
    for (let i = 0; i < 70; i++) J.avanzarSemana();
    const cn = F.canon(f0);
    out.ramas = cn.ramas.map(r => r.c.nom + ' [' + r.obras.map(o => o.tit + ':' + (o.med || (o.tv ? 'tv' : 'cine'))).join(' | ') + ']');
    out.fuera = cn.fuera.map(o => o.tit);
    out.obrasMedios = F.obras(f0).filter(o => F.esMedio(o)).map(o => o.tit + ' ' + o.et + ' pub ' + o.pub);
    out.fat = f0.fat;
    A.tvVerFr(String(f0.id));
    const ids = F.obras(f0).filter(o => o.pub !== undefined && o.et !== 'lista').map(o => o.id); A.tvSel(f0.id + '|' + ids[1]);
    const m = document.getElementById('modal').innerText;
    out.ui = ['Canon · orden cronológico', 'Origen · fecha de lanzamiento', 'Taquilla por obra', 'Personajes', 'Crossovers', 'Antes', 'Después', 'Continuación', 'Popularidad / hype', 'Obra propia de'].map(k => k + ':' + m.includes(k));
    out.malo = (m.match(ART.verificador.MALO) || [null])[0];
    out.nodos = document.querySelectorAll('#modal .fr-nodo').length;
    return out;
  });
  if (process.argv[3]) {
    await p.evaluate(() => { const c = document.getElementById('frCanon'); if (c) c.scrollIntoView(); });
    await p.waitForTimeout(500); await p.screenshot({ path: process.argv[3] + '/fr_a.png' });
  }
  const v = await p.evaluate(() => ART.verificador.correr({ anios: [2000], vistas: 80, clics: 250, semanas: 52 }).errores);
  console.log(JSON.stringify(r, null, 1), 'verif', JSON.stringify(v), 'errs', JSON.stringify(errs.slice(0, 8)));
  await b.close();
})();
