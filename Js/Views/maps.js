App.views.maps = id => {
  const m = id && mapOf(id);
  if (!m) return wrap(`<h1>الخرائط</h1><p>اختر خريطة لترى مجالاتها.</p><div class="grid">${MAPS.map((x, n) => mapCard(x, n, '#maps/' + x.id)).join('')}</div>`);
  const sw = `<div class="switch" role="group" aria-label="طريقة العرض">
    <button class="btn sm" data-mode="visual" aria-pressed="${state.mode === 'visual'}">العرض البصري</button>
    <button class="btn sm" data-mode="calm" aria-pressed="${state.mode === 'calm'}">العرض المباشر</button></div>`;
  let body;
  if (!m.islands.length) body = '<p class="note">لم تُحدَّد وظيفة هذه الخريطة بعد.</p>';
  else if (state.mode === 'visual') {
    body = `<div class="sea" role="group" aria-label="خريطة ${m.name}"><span class="sign sea-title">${m.name}</span>
      ${m.islands.map((i, n) => `<button class="isle" style="right:${i.x}%;top:${i.y}%" data-isle="${i.id}" aria-pressed="false" aria-label="جزيرة ${i.name}">${isleSVG(n)}<span class="sign">${i.name}</span></button>
        <span class="ship" style="right:${Math.max(i.x - 16, 4)}%;top:${Math.min(i.y + 16, 88)}%;animation-delay:${n * 1.1}s">${shipSVG()}</span>`).join('')}
      ${compassSVG()}</div>
      <div id="isleCard" class="card isle-card" aria-live="polite"><p>المس جزيرة لتعرف حالتها.</p></div>`;
  } else {
    body = `<div class="grid">${m.islands.map(i => `<article class="card"><h3>${i.name}</h3><p>${i.ships} سفن • ${i.active} عضوًا نشطًا</p>
      <a class="btn sm" href="#island/${i.id}">افتح المجال</a></article>`).join('')}</div>`;
  }
  return wrap(`<p class="crumb"><a href="#maps">الخرائط</a> / ${m.name}</p><h1>${m.name}</h1><p>${m.blurb}</p>${sw}${body}
    <p class="note">أعداد السفن والأعضاء تجريبية، وتصبح فعلية عند الربط بالخادم.</p>`);
};
