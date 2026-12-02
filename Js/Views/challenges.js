App.views.challenges = () => wrap(`<h1>التحديات</h1><p>الانضمام اختياري، والتعلم الهادئ متاح دائمًا دون رحلات.</p>
  <div class="grid">${TRIPS.map(t => `<article class="frame" style="--c:var(--blue);text-align:right"><h3>${t.name}</h3>
    <p><span class="tag">${t.status}</span> ${t.level} • ${t.tasks}</p>
    <p>الجزيرة: ${islandOf(t.island).name}<br>${t.ships} سفن • ${t.members} أعضاء<br>${t.when}</p>
    <p class="note">شروط الانضمام والفوز تُعلن قبل التسجيل.</p>
    ${t.status === 'سابقة' ? '' : `<button class="btn sm" data-join="${t.id}">أنشئ سفينتك</button>`}</article>`).join('')}</div>
  <section class="block"><h2>سفينتك</h2>${state.ship
    ? `<div class="card"><h3>${esc(state.ship.name)}</h3><p>رحلة: ${esc(state.ship.trip)}. أنت القائد.</p></div>`
    : '<p class="note">لم تنشئ سفينة بعد.</p>'}<div id="shipForm"></div></section>`);
