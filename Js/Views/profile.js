App.views.profile = () => {
  const done = Object.keys(state.done).length;
  return wrap(`<h1>الملف الشخصي</h1><div class="grid">
    <div class="card"><h3>المستوى</h3><p>${done > 1 ? 'متوسط' : 'مبتدئ'}</p></div>
    <div class="card"><h3>النقاط</h3><p>${done * 50}</p></div>
    <div class="card"><h3>الإنجازات</h3><p>${done ? 'أنجزت ' + done + ' جزر' : 'لا إنجازات بعد'}</p></div></div>
    <section class="block"><h2>بيتك على الخريطة</h2><a class="btn" href="#maps">رؤية بيت العضو على الخريطة</a></section>
    <p class="note">يمكنك قراءة ملفك دون دخول الخريطة.</p>`);
};
