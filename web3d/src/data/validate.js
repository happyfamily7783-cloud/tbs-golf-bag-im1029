export const SOURCES = ['TBS DOC', 'FIELD', 'GROUP READING', 'MODEL G-01'];
const BRANDS = /titleist|coach|vera\s*bradley|decathlon|osprey|kate\s*spade|oroton/i;
const HAS_DIGIT = /\d/;

const textOf = (v) => {
  if (v == null) return '';
  if (Array.isArray(v)) return v.map(textOf).join(' ');
  if (typeof v === 'object') return Object.values(v).map(textOf).join(' ');
  return String(v);
};

function checkSource(where, src, errors) {
  if (src != null && !SOURCES.includes(src)) errors.push(`${where}: unknown source "${src}"`);
}

function checkPopup(scene, p, ctx, errors) {
  const where = `${scene.id}/${p.id}`;
  checkSource(where, p.source, errors);
  const mainText = textOf([p.title, p.big, p.unit, p.rows, p.body]);
  if (HAS_DIGIT.test(mainText) && !p.source) errors.push(`${where}: has numbers but no source`);
  if (p.note && HAS_DIGIT.test(p.note) && !(p.noteSource || p.source)) errors.push(`${where}: note has numbers but no source`);
  if (p.anchor != null) {
    if (ctx.ANCHORS && !(p.anchor in ctx.ANCHORS)) errors.push(`${where}: unknown anchor "${p.anchor}"`);
    if (p.source === 'MODEL G-01' && ctx.zoneOf(p.anchor) !== 'bay') errors.push(`${where}: G-01 anchored in factory ("${p.anchor}")`);
  }
}

function checkPanel(scene, id, panel, errors) {
  const where = `${scene.id}/panel:${id}`;
  checkSource(where, panel.source, errors);
  (panel.items || []).forEach((it, i) => {
    checkSource(`${where}#${i}`, it.source, errors);
    if (HAS_DIGIT.test(textOf([it.text, it.value])) && !(it.source || panel.source)) {
      errors.push(`${where}#${i}: has numbers but no source`);
    }
  });
}

export function validateScenes(scenes, ctx) {
  const errors = [];
  scenes.forEach((scene) => {
    if (HAS_DIGIT.test(textOf([scene.title, scene.sub])) && !scene.titleSource) {
      errors.push(`${scene.id}: title/sub has numbers but no titleSource`);
    }
    checkSource(`${scene.id}/title`, scene.titleSource, errors);
    if (BRANDS.test(JSON.stringify(scene))) errors.push(`${scene.id}: contains a customer brand name`);
    Object.values(scene.popups || {}).forEach((p) => checkPopup(scene, p, ctx, errors));
    Object.entries(scene.panels || {}).forEach(([id, panel]) => checkPanel(scene, id, panel, errors));
    scene.steps.forEach((step, i) => {
      const where = `${scene.id}.${i}`;
      if (step.shot && !(step.shot in ctx.SHOTS)) errors.push(`${where}: unknown shot "${step.shot}"`);
      if (step.panel && !(scene.panels && step.panel in scene.panels)) errors.push(`${where}: unknown panel "${step.panel}"`);
      (step.popups || []).forEach((id) => {
        if (!scene.popups || !scene.popups[id]) errors.push(`${where}: unknown popup "${id}"`);
      });
      (step.highlight || []).forEach((id) => {
        if (ctx.ANCHORS && !(id in ctx.ANCHORS)) errors.push(`${where}: unknown highlight "${id}"`);
      });
    });
    if (!scene.steps[0].shot) errors.push(`${scene.id}.0: first step must set a shot`);
  });
  return errors;
}
