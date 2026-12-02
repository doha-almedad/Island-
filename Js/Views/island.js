App.views.island = id => {
  const i = islandOf(id); if (!i) return wrap('<p>لم نجد هذه الجزيرة.</p>');
  const m = mapOf(i.map);
  state.last = id; save();
  return `<section class="hero small"><span class="sign" style="font-size:1.1rem">${m.name}</span><h1>جزيرة ${i.name}</h1>
    <p><span class="tag${state.done[id] ? ' on' : ''}">${state.done[id] ? 'أنجزت درسها' : 'لم تبدأ بعد'}</span> ${i.ships} سفن • ${i.active} عضوًا نشطًا</p></section>
    ${wrap(`<p class="crumb"><a href="#maps">الخرائط</a> / <a href="#maps/${m.id}">${m.name}</a> / ${i.name}</p>
    <div class="switch"><a class="btn sm line" href="#maps/${m.id}" data-mode-set="visual">اعرض الجزيرة على الخريطة</a></div>
    <div class="zones">${ZONES.map(z => `<article class="plaque"><h3>${z[0] === 'council' ? i.council : z[1]}</h3><p>${z[2]}</p>
      ${z[0] === 'lessons' ? `<button class="btn sm" data-lesson="${i.id}">افتح الدرس</button>` : '<span class="soon">قريبًا في النسخة التالية</span>'}</article>`).join('')}</div>
    <div id="lessonBox"></div>`)}`;
};
App.openLesson = id => {
  $('#lessonBox').innerHTML = `<article class="lesson" aria-live="polite"><h2>${LESSON.title}</h2><p>${LESSON.text}</p>
    <div class="q"><strong>تمرين:</strong> ${LESSON.q}
    ${LESSON.opts.map((o, n) => `<label><input type="radio" name="a" value="${n}"> ${o}</label>`).join('')}
    <button class="btn sm" id="check">تحقق من إجابتي</button><p class="msg" id="msg"></p></div>
    <button class="btn line sm" id="closeLesson">أغلق الدرس وارجع</button></article>`;
  $('#lessonBox').scrollIntoView({ behavior: 'smooth', block: 'start' });
  $('#check').onclick = () => {
    const v = document.querySelector('input[name=a]:checked'), msg = $('#msg');
    if (!v) { msg.textContent = 'اختر إجابة أولًا.'; return; }
    if (+v.value === LESSON.ok) { state.done[id] = true; save(); msg.textContent = 'إجابة صحيحة، وحُفظ تقدمك.'; }
    else msg.textContent = 'ليست الإجابة الصحيحة. تذكّر أن المفعول به يقع عليه الفعل.';
  };
  $('#closeLesson').onclick = () => { $('#lessonBox').innerHTML = ''; window.scrollTo({ top: 0 }); };
};
