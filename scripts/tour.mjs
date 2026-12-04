// HTML for the interactive case-study blocks. Everything is readable without JavaScript (js/case.js adds the tabs).
import { TOUR, TRIAGE, SCORES } from '../content/tour.mjs';

export function tourHtml(l, { esc, escAttr }) {
  const x = (v) => esc(typeof v === 'string' ? v : v[l]);
  const triage = () => `<div class="triage">
<p class="triage-pick">${x(TRIAGE.pick)}</p>
<ul class="mails">${TRIAGE.mails.map(([subject, cat, route, tg]) => `<li><button type="button" aria-pressed="false" data-tg="${tg ? 1 : 0}">${x(subject)}</button><p class="verdict ${tg ? 'tg' : 'stay'}"><strong>${x(cat)}</strong> <span>${x(route)}</span></p></li>`).join('\n')}</ul>
<div class="triage-out" role="status" hidden></div>
<p class="small">${x(TRIAGE.safety)} ${x(TRIAGE.note)}</p>
</div>`;
  const shot = ([name, w, h, label], i) => `<figure data-shot="${i}"><div class="phone"><img src="/assets/home/${name}.webp" width="${w}" height="${h}" loading="lazy" alt="Kernbohr-Expert: ${escAttr(label[l])}"></div><figcaption>${x(label)}</figcaption></figure>`;
  return `<section class="tour" aria-labelledby="tour-h">
<h2 id="tour-h">${x(TOUR.title)}</h2>
<p class="tour-hint">${x(TOUR.hint)}</p>
<div class="tabs" hidden>${TOUR.steps.map((s, i) => `<button type="button" id="tab-${i}" aria-controls="step-${i}"><b>${i + 1}</b><span>${x(s.name)}</span></button>`).join('')}</div>
${TOUR.steps.map((s, i) => `<div class="step" id="step-${i}">
<div class="step-text"><h3>${x(s.name)}</h3><p>${x(s.text)}</p>${i < TOUR.steps.length - 1 ? `<button type="button" class="btn next" hidden>${x(TOUR.next)}</button>` : ''}</div>
${s.triage ? triage() : `<div class="shots">${s.shots.map(shot).join('')}</div>`}
</div>`).join('\n')}
</section>`;
}

export const scoresHtml = (l, { esc }) => `<ul class="scores">${SCORES.map(([name, v]) => `<li><span>${esc(typeof name === 'string' ? name : name[l])}</span><meter min="0" max="100" value="${v}">${v}</meter><b>${v}/100</b></li>`).join('\n')}</ul>`;
