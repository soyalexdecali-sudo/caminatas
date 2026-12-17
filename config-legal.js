/**
 * CONFIGURACIÓN LEGAL ÚNICA
 * ------------------------------------------------------------------
 * Todas las páginas (index, términos, política de datos, PQR) leen
 * los datos del organizador desde aquí. Edita SOLO este archivo.
 *
 * Reemplaza cada valor entre [CORCHETES] por el dato real.
 * Mientras quede algún [CORCHETE], las páginas mostrarán un aviso
 * amarillo de "configuración pendiente" para que no se publique así.
 */
window.LEGAL = {
  // ── Responsable / proveedor ─────────────────────────────────────
  organizador:   'Alexander Franco Ávila',
  tipoDocumento: 'C.C.',
  documento:     '94531114',
  marca:         'Alex y sus amigos – Caminatas',       // nombre comercial visible
  direccion:     'Cl 51 # 15A 15',
  ciudad:        'Cali, Valle del Cauca, Colombia',
  correo:        'soyalexdecali@gmail.com',
  telefono:      '3188097131',

  // Número del Registro Nacional de Turismo. Déjalo vacío ('') si no lo tienes;
  // en ese caso no se muestra.
  rnt: '',

  // ── Versiones de los documentos (cámbialas cuando edites los textos) ──
  versionTerminos: '1.0',
  versionPolitica: '1.0',
  fechaVigencia:   '2026-12-17',

  // ── Política comercial de cancelación (ajústala a tu operación) ──
  // Horas antes de la salida hasta las que el participante puede cancelar con reembolso.
  horasCancelacionConReembolso: 72,
  // Porcentaje que se descuenta por gastos administrativos y de reserva cuando el
  // participante cancela por su cuenta (fuera del retracto). Se reembolsa el resto.
  // OJO: este descuento NO puede aplicarse al retracto ni a cancelaciones del organizador.
  porcentajeGastos: 10,
  // Cupo mínimo para realizar la salida (0 = no aplica).
  cupoMinimo: 0,

  // ── Formas de pago ──────────────────────────────────────────────
  // Wompi solo se habilita cuando faltan estos días hábiles o menos para la caminata
  // (debe coincidir con DIAS_HABILES_VENTANA_WOMPI en Codigo.gs).
  diasHabilesVentanaWompi: 5,
  // Antes de esa ventana se paga por transferencia, con comprobante.
  pagoAnticipado: {
    medio:   'Nequi',
    numero:  '3176496194',
    titular: 'Alexander Franco Ávila',
    whatsappComprobantes: '3188097131'   // alternativa para enviar el comprobante
  },

  // ── Seguro ─────────────────────────────────────────────────────
  // Ahora el seguro se maneja POR CAMINATA en "Generador de Links":
  // columna E (Si/No) y columnas V (Aseguradora), W (Póliza), X (Coberturas).
  // Esto es solo un respaldo opcional; normalmente déjalo vacío.
  seguro: {
    aseguradora: '',   // Ej: 'Seguros XYZ S.A.'
    poliza:      '',   // Ej: 'AP-123456'
    coberturas:  ''    // Ej: 'Muerte accidental $20.000.000; gastos médicos $5.000.000'
  }
};

/** Indica si aún quedan campos sin configurar. */
window.LEGAL_PENDIENTE = (function () {
  var L = window.LEGAL;
  return ['organizador', 'tipoDocumento', 'documento', 'direccion', 'correo', 'telefono']
    .some(function (k) { return /\[.*\]/.test(String(L[k] || '')); });
})();

/** true si hay póliza real configurada. */
window.LEGAL_HAY_SEGURO = !!(window.LEGAL.seguro.aseguradora && window.LEGAL.seguro.poliza);

/** Rellena todos los elementos con data-legal="campo" en la página. */
window.pintarDatosLegales = function () {
  var L = window.LEGAL;
  document.querySelectorAll('[data-legal]').forEach(function (el) {
    var k = el.getAttribute('data-legal');
    var v = k.split('.').reduce(function (o, p) { return o ? o[p] : ''; }, L);
    el.textContent = (v === undefined || v === null) ? '' : String(v);
  });
  document.querySelectorAll('[data-legal-correo]').forEach(function (a) {
    a.href = 'mailto:' + L.correo;
    a.textContent = L.correo;
  });
  document.querySelectorAll('[data-legal-rnt]').forEach(function (el) {
    el.style.display = L.rnt ? '' : 'none';
  });
  if (window.LEGAL_PENDIENTE && !document.getElementById('aviso-config-legal')) {
    var d = document.createElement('div');
    d.id = 'aviso-config-legal';
    d.style.cssText = 'background:#fff3cd;color:#664d03;border:1px solid #ffe69c;' +
      'padding:10px 14px;font-size:13px;text-align:center;font-family:sans-serif;';
    d.textContent = '⚠️ Configuración legal pendiente: completa los datos del organizador en config-legal.js antes de publicar.';
    document.body.insertBefore(d, document.body.firstChild);
  }
};
