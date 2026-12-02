/* الخرائط والجزر — بيانات تجريبية. x و y نسبة مئوية داخل البحر */
const MAPS = [
  { id: 'language', name: 'علوم اللغة', c: 'var(--green)', blurb: 'النحو والصرف والبلاغة وأدوات الكلام.',
    islands: [
      { id: 'grammar', name: 'النحو', x: 26, y: 42, council: 'مجلس الإعراب' },
      { id: 'rhetoric', name: 'البلاغة', x: 66, y: 34, council: 'مجلس البيان' },
      { id: 'research', name: 'البحث', x: 50, y: 74, council: 'مجلس البحث' } ] },
  { id: 'heritage', name: 'التراث', c: 'var(--red)', blurb: 'نصوص الأولين وأخبارهم ومصادرهم.',
    islands: [
      { id: 'poetry-old', name: 'الشعر القديم', x: 30, y: 45, council: 'مجلس الرواة' },
      { id: 'reading', name: 'القراءة', x: 70, y: 62, council: 'مجلس القراء' } ] },
  { id: 'literature', name: 'الأدب', c: 'var(--blue)', blurb: 'الشعر والنثر والسرد، قراءةً وكتابة.',
    islands: [
      { id: 'writing', name: 'الكتابة', x: 34, y: 40, council: 'مجلس الكتّاب' },
      { id: 'story', name: 'السرد', x: 68, y: 58, council: 'مجلس الحكاية' } ] },
  { id: 'unknown', name: 'المجهولة', c: 'var(--purple)', blurb: 'خريطة لم تُحدَّد وظيفتها بعد.', islands: [] }
];
const ISLANDS = MAPS.flatMap(m => m.islands.map(i => ({ ...i, map: m.id })));
/* أعداد السفن والأعضاء تجريبية؛ تأتي لاحقًا من الخادم */
ISLANDS.forEach((i, n) => { i.ships = 2 + (n * 3) % 7; i.active = 10 + (n * 17) % 40; });
const mapOf = id => MAPS.find(m => m.id === id);
const islandOf = id => ISLANDS.find(i => i.id === id);
const nextIsland = () => ISLANDS.find(i => !state.done[i.id]) || ISLANDS[0];
