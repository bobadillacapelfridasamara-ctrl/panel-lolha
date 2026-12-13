// ===== DATOS DE EJEMPLO (inventados) =====
// Cada línea es una reserva, como una fila de Excel.
// Si algún día usas datos reales, solo cambias esta lista.
const reservas = [
  { fecha: "2026-10-03", tipo: "Concierge", origen: "Concierge Marina", lugar: "Hotel Palma Azul", terapeuta: "B", horario: "10:00", masajes: 2, duracion: 60, cobrado: 3200, pago: 1400 },
  { fecha: "2026-10-05", tipo: "Concierge", origen: "Concierge Selva", lugar: "Villa Cenote", terapeuta: "A", horario: "16:00", masajes: 1, duracion: 90, cobrado: 2000, pago: 0 },
  { fecha: "2026-10-09", tipo: "Local", origen: "Cliente local", lugar: "Domicilio", terapeuta: "F", horario: "18:00", masajes: 1, duracion: 60, cobrado: 1600, pago: 0 },
  { fecha: "2026-10-12", tipo: "Concierge", origen: "Concierge Marina", lugar: "Hotel Palma Azul", terapeuta: "C", horario: "11:00", masajes: 2, duracion: 90, cobrado: 4000, pago: 1800 },
  { fecha: "2026-10-18", tipo: "Concierge", origen: "Concierge Caribe", lugar: "Casa Luna", terapeuta: "B", horario: "09:00", masajes: 3, duracion: 60, cobrado: 4800, pago: 2100 },
  { fecha: "2026-10-24", tipo: "Local", origen: "Cliente local", lugar: "Estudio", terapeuta: "A", horario: "17:00", masajes: 1, duracion: 90, cobrado: 2000, pago: 0 },
  { fecha: "2026-10-27", tipo: "Concierge", origen: "Concierge Selva", lugar: "Villa Cenote", terapeuta: "D", horario: "15:00", masajes: 2, duracion: 60, cobrado: 3200, pago: 1400 },
  { fecha: "2026-11-02", tipo: "Concierge", origen: "Concierge Marina", lugar: "Hotel Selva Mar", terapeuta: "B", horario: "10:00", masajes: 2, duracion: 90, cobrado: 4000, pago: 1800 },
  { fecha: "2026-11-06", tipo: "Concierge", origen: "Concierge Caribe", lugar: "Casa Luna", terapeuta: "E", horario: "12:00", masajes: 1, duracion: 60, cobrado: 1600, pago: 700 },
  { fecha: "2026-11-08", tipo: "Local", origen: "Cliente local", lugar: "Domicilio", terapeuta: "F", horario: "19:00", masajes: 2, duracion: 60, cobrado: 3200, pago: 0 },
  { fecha: "2026-11-13", tipo: "Concierge", origen: "Concierge Marina", lugar: "Hotel Palma Azul", terapeuta: "C", horario: "10:00", masajes: 2, duracion: 60, cobrado: 3200, pago: 1400 },
  { fecha: "2026-11-15", tipo: "Concierge", origen: "Concierge Selva", lugar: "Villa Cenote", terapeuta: "A", horario: "16:00", masajes: 2, duracion: 90, cobrado: 4000, pago: 0 },
  { fecha: "2026-11-21", tipo: "Concierge", origen: "Concierge Caribe", lugar: "Hotel Selva Mar", terapeuta: "B", horario: "14:00", masajes: 3, duracion: 60, cobrado: 4800, pago: 2100 },
  { fecha: "2026-11-28", tipo: "Local", origen: "Cliente local", lugar: "Estudio", terapeuta: "A", horario: "18:00", masajes: 1, duracion: 60, cobrado: 1600, pago: 0 },
  { fecha: "2026-12-01", tipo: "Concierge", origen: "Concierge Marina", lugar: "Hotel Palma Azul", terapeuta: "D", horario: "11:00", masajes: 2, duracion: 90, cobrado: 4000, pago: 1800 },
  { fecha: "2026-12-04", tipo: "Concierge", origen: "Concierge Selva", lugar: "Villa Cenote", terapeuta: "E", horario: "17:00", masajes: 1, duracion: 90, cobrado: 2000, pago: 900 },
  { fecha: "2026-12-06", tipo: "Local", origen: "Cliente local", lugar: "Domicilio", terapeuta: "F", horario: "19:30", masajes: 1, duracion: 90, cobrado: 2000, pago: 0 },
  { fecha: "2026-12-09", tipo: "Concierge", origen: "Concierge Caribe", lugar: "Casa Luna", terapeuta: "B", horario: "10:00", masajes: 2, duracion: 60, cobrado: 3200, pago: 1400 },
  { fecha: "2026-12-10", tipo: "Concierge", origen: "Concierge Marina", lugar: "Hotel Selva Mar", terapeuta: "C", horario: "13:00", masajes: 3, duracion: 90, cobrado: 6000, pago: 2700 },
  { fecha: "2026-12-11", tipo: "Concierge", origen: "Concierge Selva", lugar: "Villa Cenote", terapeuta: "A", horario: "15:00", masajes: 2, duracion: 60, cobrado: 3200, pago: 0 }
];

// Qué terapeutas son dueñas y cuáles son de apoyo
const tipoTerapeuta = { A: "Dueña", F: "Dueña", B: "Apoyo", C: "Apoyo", D: "Apoyo", E: "Apoyo" };

// ===== FUNCIONES AYUDANTES =====
// Convierte un número en dinero: 3200 -> "$3,200 MXN"
function dinero(n) {
  return "$" + n.toLocaleString("es-MX") + " MXN";
}
const nombresMes = { "10": "Octubre", "11": "Noviembre", "12": "Diciembre" };
// De "2026-10-03" saca solo el mes: "10"
function mesDe(fecha) {
  return fecha.substring(5, 7);
}

$(document).ready(function () {

  // ===== PESTAÑAS (evento de mouse: click) =====
  $(".tab").on("click", function () {
    $(".tab").removeClass("activo");      // quita el color a todas
    $(this).addClass("activo");           // pinta solo la que se tocó
    const vista = $(this).data("vista");  // lee data-vista del botón
    $(".vista").hide();                   // esconde todas las vistas
    $("#" + vista).fadeIn(500);           // muestra la elegida suavemente (efecto jQuery)
      // ===== RESERVAS: tabla + buscador =====
  function dibujarReservas(lista) {
    const $cuerpo = $("#tabla-reservas tbody");
    $cuerpo.empty();                       // vacía la tabla
    lista.forEach(function (r) {
      $cuerpo.append(
        "<tr><td>" + r.fecha + "</td><td>" + r.origen + "</td><td>" + r.lugar +
        "</td><td>Terapeuta " + r.terapeuta + "</td><td>" + r.horario +
        "</td><td>" + r.masajes + "</td><td>" + r.duracion + " min</td><td>" +
        dinero(r.cobrado) + "</td><td>" + dinero(r.pago) + "</td></tr>"
      );
    });
  }

  // Filtra la lista según un texto y vuelve a dibujar la tabla
  function filtrarReservas(texto) {
    texto = texto.toLowerCase();
    const filtradas = reservas.filter(function (r) {
      const todo = (r.origen + " " + r.lugar + " Terapeuta " + r.terapeuta).toLowerCase();
      return todo.includes(texto);
    });
    dibujarReservas(filtradas);
  }
  dibujarReservas(reservas);

  // EVENTO DE TECLADO keyup: se ejecuta cada vez que sueltas una tecla
  $("#buscar").on("keyup", function () {
    filtrarReservas($(this).val());
  });
  // EVENTO DE TECLADO keydown: la tecla Escape limpia el buscador
  $("#buscar").on("keydown", function (e) {
    if (e.key === "Escape") {
      $(this).val("");
      filtrarReservas("");
    }
  });

  // ===== CONCIERGES Y LUGARES =====
  const porOrigen = {};
  reservas.filter(r => r.tipo === "Concierge").forEach(function (r) {
    if (!porOrigen[r.origen]) {
      porOrigen[r.origen] = { reservas: 0, masajes: 0, cobrado: 0, lugares: [] };
    }
    const o = porOrigen[r.origen];
    o.reservas++;
    o.masajes += r.masajes;
    o.cobrado += r.cobrado;
    if (!o.lugares.includes(r.lugar)) o.lugares.push(r.lugar);
  });

  const maxOrigen = Math.max(...Object.values(porOrigen).map(o => o.cobrado));
  Object.keys(porOrigen)
    .sort((a, b) => porOrigen[b].cobrado - porOrigen[a].cobrado)   // de mayor a menor
    .forEach(function (nombre) {
      const o = porOrigen[nombre];
      const ancho = (o.cobrado / maxOrigen) * 100;
      $("#grafica-origen").append(
        '<div class="fila" data-nombre="' + nombre + '"><span class="etiqueta">' + nombre + '</span>' +
        '<div class="pista"><div class="relleno" style="width:' + ancho + '%"></div></div>' +
        '<span class="valor">' + dinero(o.cobrado) + '</span></div>'
      );
    });

  function textoOrigen(nombre) {
    const o = porOrigen[nombre];
    return "<strong>" + nombre + "</strong>: " + o.reservas + " reservas, " + o.masajes +
           " masajes, " + dinero(o.cobrado) + " cobrados. Lugares: " + o.lugares.join(", ") + ".";
  }

  // EVENTO DE MOUSE hover (mouseenter): al pasar el cursor muestra el detalle
  $("#grafica-origen").on("mouseenter", ".fila", function () {
    $("#detalle-origen").html(textoOrigen($(this).data("nombre")));
  });
  // EVENTO DE MOUSE click: filtra la tabla de reservas y muestra el detalle deslizándose
  $("#grafica-origen").on("click", ".fila", function () {
    const nombre = $(this).data("nombre");
    $("#buscar").val(nombre);
    filtrarReservas(nombre);
    $("#detalle-origen")
      .html(textoOrigen(nombre) + "<br><em>Ya quedó filtrada su lista en la pestaña Reservas.</em>")
      .hide()
      .slideToggle(300);                    // efecto jQuery slideToggle
  });

  // ===== TERAPEUTAS =====
  const stats = {};
  Object.keys(tipoTerapeuta).forEach(function (t) {
    stats[t] = { servicios: 0, horas: 0, cobrado: 0 };
  });
  reservas.forEach(function (r) {
    stats[r.terapeuta].servicios++;
    stats[r.terapeuta].horas += (r.masajes * r.duracion) / 60;
    stats[r.terapeuta].cobrado += r.cobrado;
  });

  const maxServ = Math.max(...Object.values(stats).map(s => s.servicios));
  Object.keys(stats).sort().forEach(function (t) {
    const s = stats[t];
    const ancho = (s.servicios / maxServ) * 100;
    const clase = tipoTerapeuta[t] === "Dueña" ? "relleno dorado" : "relleno";
    $("#grafica-terapeutas").append(
      '<div class="fila"><span class="etiqueta">Terapeuta ' + t + ' (' + tipoTerapeuta[t] + ')</span>' +
      '<div class="pista"><div class="' + clase + '" style="width:' + ancho + '%"></div></div>' +
      '<span class="valor">' + s.servicios + ' serv. · ' + s.horas.toFixed(1) + ' h</span></div>'
    );
  });

  // Nota de equidad: solo compara a las terapeutas de apoyo
  const apoyo = Object.keys(stats).filter(t => tipoTerapeuta[t] === "Apoyo");
  const promedio = apoyo.reduce((suma, t) => suma + stats[t].servicios, 0) / apoyo.length;
  let mas = apoyo[0], menos = apoyo[0];
  apoyo.forEach(function (t) {
    if (stats[t].servicios > stats[mas].servicios) mas = t;
    if (stats[t].servicios < stats[menos].servicios) menos = t;
  });
  let enCasa = 0;
  Object.keys(stats).filter(t => tipoTerapeuta[t] === "Dueña").forEach(function (t) {
    enCasa += stats[t].cobrado;
  });
  $("#nota-equidad").html(
    "Reparto parejo entre terapeutas de apoyo: <strong>" + promedio.toFixed(1) + "</strong> servicios cada una. " +
    "Con más trabajo: <strong>Terapeuta " + mas + "</strong> (" + stats[mas].servicios + "). " +
    "Con menos: <strong>Terapeuta " + menos + "</strong> (" + stats[menos].servicios + "). " +
    "Lo cobrado por las dueñas, que se queda en casa: <strong>" + dinero(enCasa) + "</strong>."
  );

  // ===== CLIENTES LOCALES =====
  reservas.filter(r => r.tipo === "Local").forEach(function (r) {
    $("#tabla-locales tbody").append(
      "<tr><td>" + r.fecha + "</td><td>" + r.lugar + "</td><td>Terapeuta " + r.terapeuta +
      "</td><td>" + r.horario + "</td><td>" + r.masajes + "</td><td>" + r.duracion +
      " min</td><td>" + dinero(r.cobrado) + "</td></tr>"
    );
  });
  });

  // ===== RESUMEN: tarjetas de números =====
  let totalCobrado = 0, totalPagos = 0, totalMasajes = 0;
  reservas.forEach(function (r) {
    totalCobrado += r.cobrado;
    totalPagos += r.pago;
    totalMasajes += r.masajes;
  });

  const tarjetas = [
    { num: reservas.length, txt: "Reservas" },
    { num: totalMasajes, txt: "Masajes realizados" },
    { num: dinero(totalCobrado), txt: "Total cobrado" },
    { num: dinero(totalCobrado - totalPagos), txt: "Se queda en casa" }
  ];
  tarjetas.forEach(function (t) {
    $("#kpis").append('<div class="kpi"><div class="num">' + t.num + '</div><div class="txt">' + t.txt + '</div></div>');
  });
  $("#kpis .kpi").hide().fadeIn(900);     // las tarjetas aparecen suavemente

  // ===== RESUMEN: gráfica de ingresos por mes =====
  const porMes = {};
  reservas.forEach(function (r) {
    const m = mesDe(r.fecha);
    porMes[m] = (porMes[m] || 0) + r.cobrado;   // va sumando lo cobrado de cada mes
  });
  const maxMes = Math.max(...Object.values(porMes));

  Object.keys(porMes).sort().forEach(function (m) {
    const ancho = (porMes[m] / maxMes) * 100;   // el mes más alto mide 100%
    $("#grafica-mes").append(
      '<div class="fila"><span class="etiqueta">' + nombresMes[m] + '</span>' +
      '<div class="pista"><div class="relleno" style="width:' + ancho + '%"></div></div>' +
      '<span class="valor">' + dinero(porMes[m]) + '</span></div>'
    );
  });

});