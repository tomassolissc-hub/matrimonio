// ============================================================
// items.js — FUENTE ÚNICA de ítems y cálculos de gastos
// Lo importan: gastos.html, index.html (Panel), familia.html y pagos.html.
// Para cambiar un monto, agregar un ítem o ajustar la UF: editar SOLO este archivo.
// ============================================================

// ── Items fijos (excluye Banquetera — viene de la API) ────────
// Reparto: Riedel Palma 50% · Chico 25% · Solís Soto 25%
// Cambios vs versión anterior:
//   · Maquilladora eliminada (pedido de Antonia)
//   · Flores ajustada a $1.530.000 neto (−$70k ramo novia)
//   · Coro ceremonia agregado: $265.000 / 0% IVA
//   · Atriles / caballetes (Comercial Dali): $57.983 neto / 19% IVA = $69.000 bruto
//   · 'Extras' desglosado en líneas propias (fuente: Excel v5). Staff = 7 × 0,5 UF (UF $41.131, actualizar). Arpillera queda dentro de Ceremonia.
export const ITEMS_FIXED = [
  { item:'Centro de Eventos', rn:4423284, rb:5263708, cn:2211642, cb:2631854, sn:2211642, sb:2631854 },
  { item:'DJ',                rn:777311,  rb:925000,  cn:388655,  cb:462500,  sn:388655,  sb:462500  },
  { item:'Fotógrafo',         rn:756303,  rb:900000,  cn:378151,  cb:450000,  sn:378151,  sb:450000  },
  { item:'Videógrafo',        rn:546218,  rb:650000,  cn:273109,  cb:325000,  sn:273109,  sb:325000  },
  { item:'Comida extra',      rn:30000,   rb:35700,   cn:15000,   cb:17850,   sn:15000,   sb:17850   },
  { item:'Pista de Baile',    rn:261765,  rb:311500,  cn:130882,  cb:155750,  sn:130882,  sb:155750  },
  { item:'Ceremonia',         rn:0,       rb:0,       cn:0,       cb:0,       sn:0,       sb:0,       est:true },
  { item:'Saxofonista',       rn:105042,  rb:125000,  cn:52521,   cb:62500,   sn:52521,   sb:62500   },
  { item:'Coro ceremonia',    rn:132500,  rb:132500,  cn:66250,   cb:66250,   sn:66250,   sb:66250   },
  { item:'Flores',            rn:765000,  rb:910350,  cn:382500,  cb:455175,  sn:382500,  sb:455175  },
  { item:'Atriles / caballetes', rn:28992, rb:34500,  cn:14496,   cb:17250,   sn:14496,   sb:17250   },
  { item:'Cabina de fotos',        rn:120000, rb:142800, cn:60000, cb:71400, sn:60000, sb:71400 },
  { item:'Staff adicional (7)',    rn:71979, rb:85655, cn:35990, cb:42828, sn:35990, sb:42828 },
  { item:'Arriendo lounge',        rn:433500, rb:515865, cn:216750, cb:257932, sn:216750, sb:257932 },
  { item:'Mesas granjeras',        rn:385000, rb:458150, cn:192500, cb:229075, sn:192500, sb:229075 },
  { item:'Mesa rectangular',       rn:30000, rb:35700, cn:15000, cb:17850, sn:15000, sb:17850 },
  { item:'Flete De Company',       rn:200000, rb:238000, cn:100000, cb:119000, sn:100000, sb:119000 },
  { item:'Iluminación carpa',      rn:425000, rb:425000, cn:212500, cb:212500, sn:212500, sb:212500 },
  { item:'Arriendo bar',           rn:200000, rb:238000, cn:100000, cb:119000, sn:100000, sb:119000 },
  { item:'Arriendo árboles',       rn:200000, rb:200000, cn:100000, cb:100000, sn:100000, sb:100000 },
  { item:'Follaje pista de baile', rn:225000, rb:267750, cn:112500, cb:133875, sn:112500, sb:133875 },
  { item:'Climatizadores',         rn:234999, rb:279649, cn:117500, cb:139824, sn:117500, sb:139824 },
  { item:'Alfombra altar',         rn:7950, rb:9460, cn:3975, cb:4730, sn:3975, sb:4730 },
  { item:'Mesa altar',             rn:0, rb:0, cn:0, cb:0, sn:0, sb:0, est:true },
  { item:'Cover (artista)',        rn:120000, rb:142800, cn:60000, cb:71400, sn:60000, sb:71400 },
  { item:'Mozos',                  rn:130000, rb:154700, cn:65000, cb:77350, sn:65000, sb:77350 },
  { item:'Aéreos',                 rn:160000, rb:160000, cn:80000, cb:80000, sn:80000, sb:80000 },
  { item:'Abanicos',               rn:80000, rb:80000, cn:40000, cb:40000, sn:40000, sb:40000 },
  { item:'Compra Temu',            rn:80356, rb:80356, cn:40178, cb:40178, sn:40178, sb:40178 },
  { item:'Jagger para shots',      rn:60735, rb:60735, cn:30368, cb:30368, sn:30368, sb:30368 },
  { item:'Impresiones papelería',  rn:134600, rb:134600, cn:67300, cb:67300, sn:67300, sb:67300 },
  { item:'Otros extras',           rn:0, rb:0, cn:0, cb:0, sn:0, sb:0, est:true },
];

// Banquetera no está acá: viene de la API (apiFetch('banquetera')).
// Los pagos se asocian por el campo "item" (exacto) o, si falta, por el inicio del concepto.
// Pagos antiguos registrados como "Extras — …" se reasignan por palabra clave:
export const LEGACY_EXTRAS = { 'abanicos':'Abanicos', 'temu':'Compra Temu', 'jagger':'Jagger para shots' };

// Nombres para el selector de pagos.html (Banquetera va en 2º lugar, como en gastos)
export const PAGO_ITEMS = [
  ITEMS_FIXED[0].item, 'Banquetera', ...ITEMS_FIXED.slice(1).map(x => x.item),
];

export function banqRowFrom(banq) {
  return {
    item: 'Banquetera',
    rn: banq.rn||0, rb: banq.rb||0,
    cn: banq.cn||0, cb: banq.cb||0,
    sn: banq.sn||0, sb: banq.sb||0,
  };
}

// Lista completa de ítems (con Banquetera si la API respondió)
export function buildItems(banq) {
  if (banq && !banq.error) {
    return [ITEMS_FIXED[0], banqRowFrom(banq), ...ITEMS_FIXED.slice(1)];
  }
  return ITEMS_FIXED.slice();
}

export function computeTotals(items) {
  return items.reduce((acc, x) => {
    acc.rb += x.rb; acc.rn += x.rn;
    acc.cb += x.cb; acc.cn += x.cn;
    acc.sb += x.sb; acc.sn += x.sn;
    acc.tb += x.rb + x.cb + x.sb;
    acc.tn += x.rn + x.cn + x.sn;
    return acc;
  }, { rb:0, rn:0, cb:0, cn:0, sb:0, sn:0, tb:0, tn:0 });
}

const famKey = f => f === 'Riedel Palma' ? 'r' : f === 'Chico' ? 'c' : 's';

// Pagado por ítem y por familia: { [item]: { r, c, s } }
export function computeItemPagos(pagos, items) {
  const result = {};
  items.forEach(x => { result[x.item] = { r:0, c:0, s:0 }; });

  (pagos || []).forEach(p => {
    const k     = famKey(p.familia);
    const monto = Number(p.monto) || 0;
    const concepto = String(p.concepto || '').toLowerCase();

    let target = null;
    if (p.item && result[p.item] !== undefined) {
      target = p.item;
    } else {
      for (const nombre of Object.keys(result)) {
        if (concepto.startsWith(nombre.toLowerCase())) { target = nombre; break; }
      }
      if (!target) {
        for (const [clave, nombre] of Object.entries(LEGACY_EXTRAS)) {
          if (concepto.includes(clave) && result[nombre] !== undefined) { target = nombre; break; }
        }
      }
    }
    // Banquetera sin datos de la API: no se mezcla con otros extras
    if (!target && (concepto.startsWith('banquetera') || concepto.startsWith('catering'))) return;
    if (!target && result['Otros extras']) target = 'Otros extras';
    if (target) result[target][k] += monto;
  });
  return result;
}

// Total pagado por familia
export function computePagado(pagos) {
  const p = { r:0, c:0, s:0 };
  (pagos || []).forEach(pago => { p[famKey(pago.familia)] += Number(pago.monto) || 0; });
  return p;
}

// Un ítem estimado (est:true) con pagos reales pasa a "confirmado" y su monto = lo pagado
export function esEst(x, itemPagado) {
  if (!x.est) return false;
  const ip = itemPagado[x.item] || { r:0, c:0, s:0 };
  return (ip.r + ip.c + ip.s) === 0;
}

export function normalizeItems(items, itemPagado) {
  return items.map(x => {
    if (!x.est) return x;
    const ip = itemPagado[x.item] || { r:0, c:0, s:0 };
    if (ip.r + ip.c + ip.s === 0) return x;
    return { ...x, rb: ip.r, cb: ip.c, sb: ip.s, rn: ip.r, cn: ip.c, sn: ip.s };
  });
}

// Resumen general — MISMA cuenta que las tarjetas de gastos.html
export function resumen(pagos, banq) {
  const items      = buildItems(banq);
  const itemPagado = computeItemPagos(pagos, items);
  const norm       = normalizeItems(items, itemPagado);
  const T          = computeTotals(norm);

  // Ítems sin presupuesto (ej. Ceremonia): lo pagado engrosa el total
  const z = { r:0, c:0, s:0 };
  norm.forEach(x => {
    if ((x.rb||0) + (x.cb||0) + (x.sb||0) === 0) {
      const ip = itemPagado[x.item] || { r:0, c:0, s:0 };
      z.r += ip.r; z.c += ip.c; z.s += ip.s;
    }
  });

  const bruto  = { r: T.rb + z.r, c: T.cb + z.c, s: T.sb + z.s };
  bruto.t = bruto.r + bruto.c + bruto.s;
  const neto   = { r: T.rn, c: T.cn, s: T.sn, t: T.tn };
  const pagado = computePagado(pagos);
  pagado.t = pagado.r + pagado.c + pagado.s;
  const pend = {
    r: Math.max(0, bruto.r - pagado.r),
    c: Math.max(0, bruto.c - pagado.c),
    s: Math.max(0, bruto.s - pagado.s),
    t: Math.max(0, bruto.t - pagado.t),
  };
  return { items, itemPagado, norm, bruto, neto, pagado, pend };
}
