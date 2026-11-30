export function parseHash(hash) {
  const result = { engine: undefined, part: undefined, layer: undefined };
  if (!hash || typeof hash !== 'string') return result;
  const clean = hash.replace(/^#/, '');
  const params = new URLSearchParams(clean);
  if (params.has('engine')) {
    const val = params.get('engine');
    if (val) result.engine = val;
  }
  if (params.has('part')) {
    const val = params.get('part');
    if (val) result.part = val;
  }
  if (params.has('layer')) {
    const val = Number(params.get('layer'));
    if (Number.isInteger(val)) {
      result.layer = val;
    }
  }
  return result;
}

export function writeHash({ engine, part, layer }) {
  const params = new URLSearchParams();
  if (engine) params.set('engine', engine);
  if (part) params.set('part', part);
  if (layer !== undefined && layer !== 0) params.set('layer', layer);
  const str = params.toString();
  return str ? '#' + str : '';
}
