/* المرشد: ردود جاهزة الآن، ويُربط لاحقًا بمحادثة ذكية */
App.toggleGuide = open => {
  $('#guide').hidden = !open; $('#guideBtn').setAttribute('aria-expanded', open);
  if (open && !$('#guideOpts').children.length) {
    $('#guideLog').textContent = 'مرحبًا! اختر سؤالًا:';
    Object.keys(ANSWERS).forEach(q => {
      const b = document.createElement('button');
      b.className = 'btn sm'; b.textContent = q;
      b.onclick = () => { $('#guideLog').textContent = ANSWERS[q]; };
      $('#guideOpts').append(b);
    });
  }
};
$('#guideBtn').innerHTML = mascotSVG();
$('#guideBtn').onclick = () => App.toggleGuide($('#guide').hidden);
$('#guideClose').onclick = () => App.toggleGuide(false);
