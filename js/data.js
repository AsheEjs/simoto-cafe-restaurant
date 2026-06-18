// ─── Default Data ─────────────────────────────────────────────
const DEFAULT_INFO = {
  name: 'سیموتو',
  tagline: 'جایی که هر وعده، حس خانه رو داره',
  address: 'خیابان ولیعصر، پلاک ۲۴، تهران',
  phone: '۰۲۱-۸۸۸۸۴۴۴۴',
  email: 'info@simoto.ir',
  hours: 'شنبه تا پنجشنبه: ۱۱ صبح تا ۱۱ شب | جمعه: ۱۲ ظهر تا ۱۲ شب',
  instagram: '#',
  telegram: '#',
  whatsapp: '#'
};

const DEFAULT_MENU = {
  specials: [
    { id: 's1', name: 'جوجه کباب لیمویی', desc: 'جوجه مرینید شده در لیمو و زعفران، با برنج زعفرانی', price: '۲۸۵,۰۰۰', image: 'https://loremflickr.com/300/300/chicken,kebab,grilled?lock=11' },
    { id: 's2', name: 'فسنجان خانگی', desc: 'خورش فسنجان با گردوی تازه و رب انار اصیل', price: '۳۲۰,۰۰۰', image: 'https://loremflickr.com/300/300/chicken,walnut,stew?lock=12' },
    { id: 's3', name: 'آش رشته سنتی', desc: 'آش رشته با اسفناج، حبوبات و کشک خانگی', price: '۸۵,۰۰۰', image: 'https://loremflickr.com/300/300/soup,noodle,bowl?lock=13' },
  ],
  starters: [
    { id: 1, name: 'سالاد شیرازی', category: 'starters', desc: 'خیار، گوجه، پیاز، نعناع تازه و آبلیمو', price: '۵۵,۰۰۰', image: 'https://loremflickr.com/400/300/salad,tomato,cucumber?lock=21', isNew: false, isVeg: true, allergens: 'بدون آلرژن', time: '۵ دقیقه' },
    { id: 2, name: 'میرزاقاسمی', category: 'starters', desc: 'بادمجان کبابی با گوجه، تخم‌مرغ و سیر تفت‌داده شده', price: '۷۵,۰۰۰', image: 'https://loremflickr.com/400/300/eggplant,food,roasted?lock=22', isNew: true, isVeg: true, allergens: 'تخم‌مرغ', time: '۱۰ دقیقه' },
    { id: 3, name: 'دلمه برگ مو', category: 'starters', desc: 'برگ مو پر شده از برنج، سبزیجات معطر و گوشت', price: '۸۵,۰۰۰', image: 'https://loremflickr.com/400/300/dolma,stuffed,leaves?lock=23', isNew: false, isVeg: false, allergens: 'گلوتن', time: '۱۵ دقیقه' },
    { id: 4, name: 'آش رشته سنتی', category: 'starters', desc: 'آش غلیظ با رشته، اسفناج، حبوبات و کشک خانگی', price: '۸۵,۰۰۰', image: 'https://loremflickr.com/400/300/soup,noodle,thick?lock=24', isNew: false, isVeg: true, allergens: 'لبنیات، گلوتن', time: '۱۰ دقیقه' },
  ],
  mains: [
    { id: 5, name: 'کباب کوبیده', category: 'mains', desc: 'کباب سنتی ایرانی از گوشت گوسفند چرخ شده با ادویه‌های اصیل، سرو شده با برنج زعفرانی', price: '۲۴۰,۰۰۰', image: 'https://loremflickr.com/400/300/kebab,grilled,skewer?lock=31', isNew: false, isVeg: false, allergens: 'بدون آلرژن', time: '۲۵ دقیقه' },
    { id: 6, name: 'قرمه سبزی', category: 'mains', desc: 'خورش سبزیجات معطر با گوشت گوسفند و لوبیا قرمز، با برنج کته', price: '۲۸۰,۰۰۰', image: 'https://loremflickr.com/400/300/stew,herb,green?lock=32', isNew: false, isVeg: false, allergens: 'بدون آلرژن', time: '۳۰ دقیقه' },
    { id: 7, name: 'جوجه کباب زعفرانی', category: 'mains', desc: 'سینه مرغ مرینید شده در زعفران و لیمو، گریل شده روی زغال', price: '۲۸۵,۰۰۰', image: 'https://loremflickr.com/400/300/chicken,grilled,skewer?lock=33', isNew: true, isVeg: false, allergens: 'بدون آلرژن', time: '۲۵ دقیقه' },
    { id: 8, name: 'فسنجان', category: 'mains', desc: 'خورش مرغ با گردوی تازه و رب انار غلیظ، طعمی ترش و شیرین', price: '۳۲۰,۰۰۰', image: 'https://loremflickr.com/400/300/chicken,walnut,pomegranate?lock=34', isNew: false, isVeg: false, allergens: 'آجیل', time: '۳۵ دقیقه' },
    { id: 9, name: 'بقلی پلو با ماهی', category: 'mains', desc: 'برنج با باقلا سبز و شوید، سرو شده با ماهی سفید کبابی', price: '۳۵۰,۰۰۰', image: 'https://loremflickr.com/400/300/fish,rice,herb?lock=35', isNew: false, isVeg: false, allergens: 'ماهی', time: '۳۵ دقیقه' },
    { id: 10, name: 'کباب برگ', category: 'mains', desc: 'فیله گوسفند ماریناد شده در پیاز و زعفران، کبابی ملایم', price: '۳۸۰,۰۰۰', image: 'https://loremflickr.com/400/300/lamb,grilled,bbq?lock=36', isNew: true, isVeg: false, allergens: 'بدون آلرژن', time: '۳۰ دقیقه' },
  ],
  desserts: [
    { id: 11, name: 'فالوده شیرازی', category: 'desserts', desc: 'نودل یخی سنتی با شربت گلاب و لیموترش تازه', price: '۶۵,۰۰۰', image: 'https://loremflickr.com/400/300/sorbet,frozen,dessert?lock=41', isNew: false, isVeg: true, allergens: 'گلوتن', time: '۵ دقیقه' },
    { id: 12, name: 'زولبیا و بامیه', category: 'desserts', desc: 'شیرینی سنتی ایرانی غوطه‌ور در شربت عسل و زعفران', price: '۵۵,۰۰۰', image: 'https://loremflickr.com/400/300/fried,dough,sweet?lock=42', isNew: false, isVeg: true, allergens: 'گلوتن، تخم‌مرغ', time: '۵ دقیقه' },
    { id: 13, name: 'شله زرد', category: 'desserts', desc: 'پودینگ برنج با زعفران، گلاب، هل و مغز پسته', price: '۶۰,۰۰۰', image: 'https://loremflickr.com/400/300/pudding,saffron,yellow?lock=43', isNew: false, isVeg: true, allergens: 'آجیل', time: '۱۰ دقیقه' },
    { id: 14, name: 'باقلوا', category: 'desserts', desc: 'لایه‌های خمیر نازک با مغز گردو و پسته، خیس شده در شربت', price: '۷۵,۰۰۰', image: 'https://loremflickr.com/400/300/baklava,pastry,honey?lock=44', isNew: true, isVeg: true, allergens: 'آجیل، گلوتن', time: '۵ دقیقه' },
  ],
  drinks: [
    { id: 15, name: 'دوغ خانگی', category: 'drinks', desc: 'دوغ تازه با نعناع و نمک، سرد و گوارا', price: '۳۵,۰۰۰', image: 'https://loremflickr.com/400/300/yogurt,drink,glass?lock=51', isNew: false, isVeg: true, allergens: 'لبنیات', time: '۲ دقیقه' },
    { id: 16, name: 'شربت آلبالو', category: 'drinks', desc: 'شربت تازه آلبالو با یخ خرد شده و برگ نعناع', price: '۴۵,۰۰۰', image: 'https://loremflickr.com/400/300/cherry,juice,red?lock=52', isNew: false, isVeg: true, allergens: 'بدون آلرژن', time: '۲ دقیقه' },
    { id: 17, name: 'چای ایرانی', category: 'drinks', desc: 'چای سیاه دم‌کشیده با هل، سرو با نبات زعفرانی', price: '۳۵,۰۰۰', image: 'https://loremflickr.com/400/300/tea,glass,hot?lock=53', isNew: false, isVeg: true, allergens: 'بدون آلرژن', time: '۵ دقیقه' },
    { id: 18, name: 'آبمیوه تازه', category: 'drinks', desc: 'آبمیوه فصل: هندوانه، طالبی یا پرتقال تازه', price: '۵۵,۰۰۰', image: 'https://loremflickr.com/400/300/juice,fresh,fruit?lock=54', isNew: true, isVeg: true, allergens: 'بدون آلرژن', time: '۵ دقیقه' },
  ]
};

const DEFAULT_BLOG = [
  { id: 1, title: 'راز طبخ کباب کوبیده اصیل ایرانی', excerpt: 'از انتخاب گوشت تا فوت‌وفن مخلوط کردن و کبابی کردن روی زغال — همه چیز درباره کباب کوبیده که باید بدانید.', content: 'کباب کوبیده شاید ساده‌ترین غذای ایرانی به نظر برسد، اما رسیدن به طعم واقعی آن نیاز به تجربه دارد...', date: '۱۴۰۳/۰۳/۱۵', category: 'دستور پخت', image: 'https://loremflickr.com/800/500/kebab,grilled,persian?lock=61', featured: true },
  { id: 2, title: 'تاریخچه آش رشته و آداب سنتی پخت آن', excerpt: 'آش رشته یکی از کهن‌ترین غذاهای ایرانی است که هر خانواده نسخه خاص خودش را دارد.', content: 'آش رشته قدمتی چند صد ساله در فرهنگ ایرانی دارد...', date: '۱۴۰۳/۰۳/۰۵', category: 'فرهنگ غذایی', image: 'https://loremflickr.com/800/500/soup,noodle,bowl?lock=62', featured: false },
  { id: 3, title: 'فواید دوغ برای سلامتی', excerpt: 'دوغ تنها یک نوشیدنی سنتی نیست؛ منبعی غنی از پروبیوتیک‌ها و کلسیم است.', content: 'دوغ، این نوشیدنی لبنی تخمیر شده، یکی از سالم‌ترین انتخاب‌ها در کنار وعده‌های غذایی ایرانی است...', date: '۱۴۰۳/۰۲/۲۸', category: 'سلامت', image: 'https://loremflickr.com/800/500/yogurt,drink,healthy?lock=63', featured: false },
  { id: 4, title: 'بهترین ادویه‌های ایرانی که باید بشناسید', excerpt: 'از زعفران گران‌بها تا آویشن کوهی؛ ادویه‌هایی که طعم آشپزی ایرانی را خاص می‌کنند.', content: 'آشپزی ایرانی بدون ادویه‌های مناسب معنا ندارد...', date: '۱۴۰۳/۰۲/۱۸', category: 'مواد اولیه', image: 'https://loremflickr.com/800/500/spice,saffron,cooking?lock=64', featured: false },
  { id: 5, title: 'فسنجان؛ پادشاه خورش‌های ایرانی', excerpt: 'خورش فسنجان با طعم منحصربه‌فرد ترش و شیرینش، یکی از محبوب‌ترین غذاهای ایرانی در سرتاسر دنیاست.', content: 'فسنجان خورشی است که هیچ میهمانی ایرانی بدون آن کامل نیست...', date: '۱۴۰۳/۰۲/۰۸', category: 'دستور پخت', image: 'https://loremflickr.com/800/500/chicken,walnut,stew?lock=65', featured: false },
];

const DEFAULT_GALLERY = [
  { id: 1, image: 'https://loremflickr.com/600/400/restaurant,cozy,interior?lock=71', caption: 'فضای داخلی رستوران', category: 'فضا' },
  { id: 2, image: 'https://loremflickr.com/600/800/kebab,grilled,meat?lock=72', caption: 'کباب کوبیده تازه', category: 'غذا' },
  { id: 3, image: 'https://loremflickr.com/600/500/restaurant,table,setting?lock=73', caption: 'چیدمان میز', category: 'فضا' },
  { id: 4, image: 'https://loremflickr.com/600/700/sorbet,dessert,sweet?lock=74', caption: 'دسر فالوده', category: 'غذا' },
  { id: 5, image: 'https://loremflickr.com/600/400/chef,cooking,kitchen?lock=75', caption: 'تیم آشپزخانه', category: 'تیم' },
  { id: 6, image: 'https://loremflickr.com/600/600/cherry,juice,red?lock=76', caption: 'شربت آلبالو', category: 'نوشیدنی' },
  { id: 7, image: 'https://loremflickr.com/600/450/stew,herb,green?lock=77', caption: 'قرمه سبزی', category: 'غذا' },
  { id: 8, image: 'https://loremflickr.com/600/550/restaurant,garden,dining?lock=78', caption: 'حیاط رستوران', category: 'فضا' },
  { id: 9, image: 'https://loremflickr.com/600/400/tea,glass,hot?lock=79', caption: 'چای ایرانی', category: 'نوشیدنی' },
];

// ─── Storage API ───────────────────────────────────────────────
const HH = {
  _get(key, def) {
    try { const s = localStorage.getItem('hh_' + key); return s ? JSON.parse(s) : def; }
    catch { return def; }
  },
  _save(key, val) {
    try { localStorage.setItem('hh_' + key, JSON.stringify(val)); } catch {}
  },
  menu: {
    get()        { return HH._get('menu', DEFAULT_MENU); },
    save(data)   { HH._save('menu', data); },
    allItems()   { const m = HH.menu.get(); return [...m.starters, ...m.mains, ...m.desserts, ...m.drinks]; },
    addItem(item){ const m = HH.menu.get(); const cat = item.category + 's'; if(!m[cat]) m[cat]=[]; item.id = Date.now(); m[cat].push(item); HH.menu.save(m); },
    deleteItem(id){ const m = HH.menu.get(); ['starters','mains','desserts','drinks'].forEach(c=>{ m[c]=m[c].filter(i=>i.id!=id); }); HH.menu.save(m); },
    updateItem(updated){ const m = HH.menu.get(); ['starters','mains','desserts','drinks'].forEach(c=>{ const idx=m[c].findIndex(i=>i.id==updated.id); if(idx>-1) m[c][idx]=updated; }); HH.menu.save(m); },
  },
  blog: {
    get()        { return HH._get('blog', DEFAULT_BLOG); },
    save(data)   { HH._save('blog', data); },
    add(post)    { const b = HH.blog.get(); post.id = Date.now(); b.unshift(post); HH.blog.save(b); },
    delete(id)   { HH.blog.save(HH.blog.get().filter(p=>p.id!=id)); },
    update(updated){ HH.blog.save(HH.blog.get().map(p=>p.id==updated.id?updated:p)); },
  },
  gallery: {
    get()        { return HH._get('gallery', DEFAULT_GALLERY); },
    save(data)   { HH._save('gallery', data); },
  },
  info: {
    get()        { return HH._get('info', DEFAULT_INFO); },
    save(data)   { HH._save('info', data); },
  },
  auth: {
    PASSWORD: 'admin1234',
    check(p)     { return p === HH.auth.PASSWORD; },
    isLoggedIn() { return sessionStorage.getItem('hh_auth') === '1'; },
    login()      { sessionStorage.setItem('hh_auth', '1'); },
    logout()     { sessionStorage.removeItem('hh_auth'); },
  }
};
