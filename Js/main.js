/* التفاعلات العامة ثم التشغيل */
document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (!t) return;
  if (t.dataset.mode) { state.mode = t.dataset.mode; save(); App.route(); }
  if (t.dataset.modeSet) { state.mode = t.dataset.modeSet; save(); }
  if (t.dataset.lesson) App.openLesson(t.dataset.lesson);
  if (t.dataset.guide !== undefined) App.toggleGuide(true);
  if (t.dataset.isle) {
    const i = islandOf(t.dataset.isle);
    document.querySelectorAll('.isle').forEach(b => b.setAttribute('aria-pressed', b === t));
    $('#isleCard').innerHTML = `<h3>${i.name}</h3><p>${i.ships} سفن مبحرة • ${i.active} عضوًا نشطًا</p><a class="btn sm" href="#island/${i.id}">ادخل الجزيرة</a>`;
  }
  if (t.dataset.join) {
    const trip = TRIPS.find(x => x.id === t.dataset.join);
    $('#shipForm').innerHTML = `<form class="ship-form"><input required aria-label="اسم السفينة" placeholder="اسم سفينتك" maxlength="30"><button class="btn">أنشئ السفينة</button></form>`;
    $('#shipForm form').onsubmit = ev => { ev.preventDefault();
      state.ship = { name: $('#shipForm input').value, trip: trip.name }; save(); App.route(); };
    $('#shipForm input').focus();
  }
});
App.route();
