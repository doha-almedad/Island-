App.views.home = () => {
  const returning = state.visited;
  state.visited = true; save();
  const j = nextIsland(), total = ISLANDS.length, done = Object.keys(state.done).length;
  const lanterns = [[10, 30], [28, 58], [52, 24], [72, 52], [90, 34]].map(([x, y], n) =>
    `<span class="lantern" style="right:${x}%;top:${y}%;animation-delay:${n * .8}s"></span>`).join('');
  const hero = returning
    ? `<h1>أهلًا بعودتك</h1><p>أنجزت ${done} من ${total} جزر.</p><div class="bar" style="max-width:340px;margin:0 auto 1rem"><i style="width:${done / total * 100}%"></i></div>
       <div class="actions"><a class="btn" href="#island/${j.id}">أكمل من حيث توقفت</a><button class="btn ghost" data-guide>اسأل مرشدك</button></div>`
    : `<h1>أهلًا بك في الموقع الأدبي</h1><p>مكان لتتعلم اللغة والأدب وتقرأ وتكتب وتشارك غيرك، بهدوء أو عبر رحلات بحرية.</p>
       <div class="actions"><a class="btn" href="#maps">اكتشف حكايتنا</a><a class="btn ghost" href="#island/${j.id}">ابدأ أول درس</a></div>`;
  return `<section class="hero">${lanterns}${hero}</section>
    ${wrap(`<section class="block"><h2>اكتشف خرائطنا</h2><div class="grid">${MAPS.map((m, n) => mapCard(m, n, '#maps/' + m.id)).join('')}</div></section>
    <section class="block"><h2>دفتر رحلتك</h2><div class="journal"><div class="card">
      <p><strong>الآن:</strong> ${j.name} — ${LESSON.title}<br><strong>لاحقًا:</strong> ${ISLANDS.filter(i => i !== j).slice(0, 2).map(i => i.name).join('، ')}</p>
      <a class="btn sm" href="#island/${j.id}">تابع الخطة</a></div></div></section>
    <section class="block"><h2>المستجدات</h2><ul class="news">${NEWS.map(n => `<li>${n}</li>`).join('')}</ul></section>`)}`;
};
