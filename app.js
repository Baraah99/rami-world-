/* عالم رامي — personal organiser, stored in Google Drive */
(() => {
  'use strict';

  const CHUNK_SIZE = 4 * 1024 * 1024; /* must be a multiple of 256 KB */
  const ICON = 'logo-new.png';
  const API_URL = 'https://script.google.com/macros/s/AKfycbyuGiuXRp0dpocLglhwqnkRCozyKrH1Xbe35OTlhJeMm8ne4Bxo0DjA-W1k-qTOQ-4/exec';
  const LEGACY_KEY = 'rami-world-data-v2';
  const PASS_KEY = 'rami-world-device-key'; /* password remembered on this device after first sign-in */ /* data saved by the old version in this browser */
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const app = $('#app');

  const copy = {
    ar: {
      loading: 'جارٍ تحميل بياناتك…', loadFailed: 'تعذر تحميل البيانات من Google Drive.', retry: 'إعادة المحاولة', saving: 'جارٍ الحفظ…', allSaved: 'محفوظ في Drive ✓', saveFailed: 'لم يتم الحفظ بعد. تحقق من الإنترنت — ستُعاد المحاولة.', uploading: 'جارٍ الرفع', fileTooBig: 'الملف أكبر من 500 MB. ارفعه مباشرة إلى Drive.', emptyFile: 'الملف فارغ.', openDrive: 'فتح مجلد التطبيق في Drive', reload: 'تحديث من Drive', lastSaved: 'آخر حفظ', importing: 'جارٍ الاستيراد…',
      password: 'كلمة المرور', enter: 'دخول', logout: 'خروج', badPassword: 'كلمة المرور غير صحيحة.', noPassword: 'أضف APP_PASSWORD (12 حرفًا على الأقل) في Apps Script.', oldCopy: 'بيانات قديمة على هذا الجهاز', moveOld: 'نقلها إلى Drive', moveOldQuestion: 'وجدنا بيانات قديمة على هذا الجهاز. هل تريد نقلها إلى Google Drive؟', replaceQuestion: 'سيتم استبدال بيانات التطبيق في Drive بالبيانات القديمة. متابعة؟', deleteOldQuestion: 'حذف النسخة القديمة من هذا الجهاز نهائيًا؟ تأكد أولًا أن كل شيء موجود في Drive.',
      app: 'عالم رامي', appSub: 'My World', private: 'بياناتك وملفاتك محفوظة في Google Drive الخاص بك.',
      home: 'الرئيسية', daily: 'يومي', calendar: 'التقويم', schools: 'المدارس والمؤسسات', events: 'المحاضرات والفعاليات',
      payments: 'المدفوعات', documents: 'المستندات', media: 'الصور والفيديوهات', designs: 'التصاميم', reports: 'التقارير', settings: 'الإعدادات',
      designsHint: 'ارفع ملفات PSD وعدّلها مباشرةً في المتصفح', newDesign: 'تصميم جديد', uploadPsd: 'رفع ملف PSD', openEditor: 'فتح المحرر', editDesign: 'تعديل التصميم', exportPng: 'تصدير PNG', exportJpg: 'تصدير JPG', designName: 'اسم التصميم', noDesigns: 'لا يوجد تصاميم بعد', addDesign: 'إضافة تصميم', designNote: 'يُفتح التصميم في محرر Photopea المجاني داخل المتصفح.',
      greeting: 'يومك موفق ومثمر وسعيد، مستر رامي 😇', today: 'اليوم', add: 'إضافة', newEvent: 'إضافة محاضرة 📚', newSimpleEvent: 'إضافة حدث ➕', simpleEventName: 'اسم الحدث', simpleEventAdded: 'تمت إضافة الحدث', simpleEventUpdated: 'تم تحديث الحدث', simpleEventRequired: 'يرجى إدخال اسم الحدث والتاريخ والساعة.', addSchool: 'إضافة مدرسة', addTask: 'إضافة مهمة', addNote: 'إضافة ملاحظة',
      viewCalendar: 'عرض التقويم', routine: 'برنامج اليوم', upcoming: 'المحاضرات القادمة', viewAll: 'عرض الكل',
      eyeQuestion: 'كيف عيونك اليوم؟', shower: 'حمام كامل 💦😶‍🌫️🛁', noShower: 'فش حمام كامل 💦😶‍🌫️🛁', start: 'البداية', eyesHappyReaction: 'ممتاز,ان شاء الله بضلهن هيك على طول وكل يوم 🤍', eyesTiredReaction: 'ان شاء الله بصير اشي وبرجعو يفرحو 😚',
      scheduled: 'مجدولة', completed: 'مكتملة', postponed: 'مؤجلة', canceled: 'ملغاة',
      lecture: 'محاضرة', activity: 'فعالية', both: 'محاضرة وفعالية', national: 'السلطة الوطنية', gefen: 'גפ״ן',
      school: 'المدرسة', schoolName: 'اسم المدرسة أو المجلس', title: 'عنوان مختصر', type: 'النوع', quantity: 'الكمية', provider: 'גורם מספק', date: 'التاريخ', time: 'الوقت', amount: 'المبلغ المتفق عليه ₪', status: 'الحالة', stage: 'المرحلة',
      address: 'العنوان', town: 'البلد', country: 'البلد', contact: 'اسم مدير القسم / مدير المدرسة', phone: 'رقم هاتف مدير القسم / مدير المدرسة', teacher: 'اسم المعلم المسؤول', teacherPhone: 'رقم هاتف المعلم المسؤول', map: 'رابط الخريطة', notes: 'ملاحظات',
      elementary: 'ابتدائية', middle: 'إعدادية', high: 'ثانوية', parents: 'أهالي', women: 'نسائية',
      save: 'حفظ', cancel: 'إلغاء', edit: 'تعديل', delete: 'حذف', close: 'إغلاق', search: 'بحث...', all: 'الكل', filters: 'تصفية', clear: 'مسح',
      upcomingMetric: 'المحاضرات القادمة', thisMonth: 'هذا الشهر', lecturesMetric: 'المحاضرات', activitiesMetric: 'المحاضرات والفعاليات',
      agreed: 'إجمالي المتفق عليه', received: 'المدفوع', unpaid: 'غير مدفوع', paid: 'مدفوع', paymentStatus: 'مدفوع', markPaid: 'تسجيل كمدفوع', markUnpaid: 'تسجيل كغير مدفوع', paymentDate: 'تاريخ الدفع',
      firstShower: 'أول يوم استحمام', alternateHint: 'يتكرر يوم الاستحمام كل يومين.', markShower: 'اجعله يوم استحمام', postponeShower: 'تأجيل الاستحمام', resetSchedule: 'إعادة للجدول',
      prev: 'السابق', next: 'التالي', month: 'شهري', week: 'أسبوعي', selectedDay: 'اليوم المحدد', dayTasks: 'مهام اليوم', addToDay: 'إضافة لهذا اليوم',
      taskText: 'الأمر الذي قمت به أو عليّ فعله', taskDone: 'تم الإنجاز', taskDeleted: 'تم حذف المهمة', taskAdded: 'تمت إضافة المهمة',
      dailyNotes: 'ملاحظات اليوم', saveNotes: 'حفظ الملاحظات', quickActions: 'إجراءات سريعة ⚡️', quickAddLecture: 'إضافة محاضرة 📚', quickAddEvent: 'إضافة حدث ➕',
      noItems: 'لا يوجد شيء هنا بعد.', noEvents: 'لا توجد محاضرات مطابقة.', noSchools: 'أضف أول مدرسة، ثم أضف المحاضرات والفعاليات لها.',
      eventAdded: 'تمت إضافة المحاضرة', eventUpdated: 'تم تحديث المحاضرة', schoolAdded: 'تمت إضافة المدرسة', schoolUpdated: 'تم تحديث بيانات المدرسة', deleted: 'تم الحذف', saved: 'تم الحفظ',
      documentsFor: 'مستندات المحاضرة', document: 'المستند', documentType: 'نوع المستند', quote: 'הצעת מחיר', invoice: 'חשבונית', receipt: 'קבלה', workOrder: 'הזמנת עבודה', otherDocument: 'مستند آخر', checked: 'مكتمل', missing: 'ناقص', addDocument: 'إضافة مستند 📄', addAnotherDocument: 'إضافة مستند 📄', removeDocument: 'إزالة', documentRowsHint: 'اختر نوع المستند ثم ارفع الملف بجانبه. يمكنك إضافة أي عدد من الملفات.',
      documentAdded: 'تمت إضافة المستند', uploadNames: 'الملفات تُحفظ في Google Drive داخل مجلد المحاضرة.', uploadFile: 'رفع ملف', chooseFile: 'اختر ملفًا من جهازك', openFile: 'فتح الملف', fileAttached: 'تم إرفاق الملف', noFileAttached: 'لم يُرفق ملف بعد', 
      selectEvent: 'اختر المحاضرة', addMedia: 'إضافة وسائط', selectFiles: 'اختر صورًا أو فيديوهات', mediaNote: 'الصور والفيديوهات تُحفظ في Google Drive داخل مجلد المحاضرة نفسها.', mediaAdded: 'تمت إضافة الوسائط', lectureFolders: 'ملفات المحاضرات', openFolder: 'فتح الملف', backToLectures: 'كل المحاضرات', mediaFolderHint: 'اختر ملف محاضرة لعرض وإضافة صورها وفيديوهاتها.', noMediaForLecture: 'لا توجد صور أو فيديوهات لهذه المحاضرة بعد.', addMediaFromDevice: 'رفع صور أو فيديوهات من الجهاز', lectureFolder: 'ملف المحاضرة',
      total: 'الإجمالي', photos: 'صور', videos: 'فيديوهات', topSchools: 'أكثر المدارس نشاطًا', paymentState: 'حالة المدفوعات', monthlyActivity: 'عدد المحاضرات والفعاليات شهريًا', latestActivity: 'آخر الأنشطة',
      language: 'English', theme: 'الوضع الداكن', textSize: 'حجم النص', data: 'البيانات', export: 'تصدير نسخة', import: 'استيراد نسخة', reset: 'حذف كل البيانات', drive: 'Google Drive', 
      exportHint: 'نزّل نسخة احتياطية من بياناتك.', importHint: 'استورد ملف نسخة من عالم رامي.', resetHint: 'يمحو بيانات التطبيق من كل الأجهزة. الملفات تبقى في Drive.',
      confirm: 'تأكيد', confirmDelete: 'هل تريد الحذف؟ ملفات المستندات والوسائط المحذوفة تنتقل إلى سلة مهملات Drive.', confirmDeleteSchool: 'سيتم حذف هذه الجهة نهائيًا مع كل محاضراتها وفعالياتها ودفعاتها ومستنداتها وصورها وفيديوهاتها. هل تريد المتابعة؟', confirmDeleteEvent: 'سيتم حذف هذه المحاضرة نهائيًا مع كل ما يتبعها: الدفعة والمستندات والصور والفيديوهات. هل تريد المتابعة؟', confirmReset: 'هل تريد حذف كل بيانات عالم رامي من كل الأجهزة؟ تُحفظ نسخة احتياطية في Google Drive أولًا.',
      choose: 'اختيار', openMap: 'فتح الخريطة', call: 'اتصال', eventCount: 'محاضرة', schoolDeleted: 'تم حذف المدرسة', languageName: 'العربية',
      current: 'الحالي', fontNormal: 'عادي', fontLarge: 'كبير', fontXLarge: 'أكبر', invalidImport: 'ملف النسخة غير صالح.', importSuccess: 'تم استيراد بياناتك.',
      eventDetails: 'تفاصيل المحاضرة', schoolDetails: 'بيانات المدرسة', unnamedEvent: 'محاضرة بدون اسم', more: 'المزيد',
      formRequired: 'يرجى إدخال اسم المدرسة والتاريخ والوقت.', noMap: 'لم تضف رابط خريطة لهذه المدرسة بعد.', errorStorage: 'تعذر رفع الملف. تحقق من الإنترنت وحاول مرة أخرى.',
    },
    en: {
      loading: 'Loading your data…', loadFailed: 'Your data could not be loaded from Google Drive.', retry: 'Try again', saving: 'Saving…', allSaved: 'Saved to Drive ✓', saveFailed: 'Not saved yet. Check your connection — retrying.', uploading: 'Uploading', fileTooBig: 'The file is over 500 MB. Upload it to Drive directly.', emptyFile: 'The file is empty.', openDrive: 'Open the app folder in Drive', reload: 'Refresh from Drive', lastSaved: 'Last saved', importing: 'Importing…',
      password: 'Password', enter: 'Enter', logout: 'Log out', badPassword: 'Wrong password.', noPassword: 'Add APP_PASSWORD (at least 12 characters) in Apps Script.', oldCopy: 'Old data on this device', moveOld: 'Move to Drive', moveOldQuestion: 'Old data was found on this device. Move it to Google Drive?', replaceQuestion: 'This replaces the app data in Drive with the old data. Continue?', deleteOldQuestion: 'Permanently delete the old copy on this device? Check first that everything is in Drive.',
      app: 'My World', appSub: 'RAMI’S ORGANISER', private: 'Your data and files are saved in your Google Drive.',
      home: 'Home', daily: 'Daily', calendar: 'Calendar', schools: 'Schools & institutions', events: 'Lectures & Activities',
      payments: 'Payments', documents: 'Documents', media: 'Photos & Videos', designs: 'التصاميم', reports: 'Reports', settings: 'Settings',
      designsHint: 'Upload PSD files and edit them directly in your browser', newDesign: 'New design', uploadPsd: 'Upload PSD', openEditor: 'Open editor', editDesign: 'Edit design', exportPng: 'Export PNG', exportJpg: 'Export JPG', designName: 'Design name', noDesigns: 'No designs yet', addDesign: 'Add design', designNote: 'Opens in the free Photopea editor inside your browser.',
      greeting: 'Have a productive and happy day, Mr. Rami 😇', today: 'Today', add: 'Add', newEvent: 'Add lecture 📚', newSimpleEvent: 'Add event ➕', simpleEventName: 'Event name', simpleEventAdded: 'Event added', simpleEventUpdated: 'Event updated', simpleEventRequired: 'Please enter an event name, date, and time.', addSchool: 'Add school', addTask: 'Add task',
      viewCalendar: 'View calendar', routine: 'Today’s programme', upcoming: 'Upcoming', viewAll: 'View all',
      eyeQuestion: 'How are your eyes today?', shower: 'Full bath 💦😶‍🌫️🛁', noShower: 'No full bath 💦😶‍🌫️🛁', start: 'Start', eyesHappyReaction: 'Excellent — may they stay this way every day 🤍', eyesTiredReaction: 'Hopefully something will happen and they will feel happy again 😚',
      scheduled: 'Scheduled', completed: 'Completed', postponed: 'Postponed', canceled: 'Canceled',
      lecture: 'Lecture', activity: 'Activity', both: 'Lecture & activity', national: 'National Authority', gefen: 'גפ״ן',
      school: 'School', schoolName: 'School or council name', title: 'Short title', type: 'Type', quantity: 'Quantity', provider: 'Provider', date: 'Date', time: 'Time', amount: 'Agreed amount ₪', status: 'Status', stage: 'Stage',
      address: 'Address', town: 'Town', country: 'Country / locality', contact: 'Department / school manager name', phone: 'Department / school manager phone', teacher: 'Responsible teacher name', teacherPhone: 'Responsible teacher phone', map: 'Map link', notes: 'Notes',
      elementary: 'Elementary', middle: 'Middle school', high: 'High school', parents: 'Parents', women: 'Women',
      save: 'Save', cancel: 'Cancel', edit: 'Edit', delete: 'Delete', close: 'Close', search: 'Search...', all: 'All', filters: 'Filters', clear: 'Clear',
      upcomingMetric: 'Upcoming', thisMonth: 'This month', lecturesMetric: 'Lectures', activitiesMetric: 'Activities',
      agreed: 'Agreed total', received: 'Paid', unpaid: 'Unpaid', paid: 'Paid', paymentStatus: 'Paid', markPaid: 'Mark paid', markUnpaid: 'Mark unpaid', paymentDate: 'Payment date',
      firstShower: 'First shower day', alternateHint: 'Shower day repeats every two days.', markShower: 'Make it a shower day', postponeShower: 'Postpone shower', resetSchedule: 'Return to schedule',
      prev: 'Previous', next: 'Next', month: 'Month', week: 'Week', selectedDay: 'Selected day', dayTasks: 'Today’s tasks', addToDay: 'Add to this day',
      taskText: 'Something done or still to do', taskDone: 'Done', taskDeleted: 'Task deleted', taskAdded: 'Task added',
      dailyNotes: 'Daily notes', saveNotes: 'Save notes', quickActions: 'Quick actions ⚡️', quickAddLecture: 'Add lecture 📚', quickAddEvent: 'Add event ➕',
      noItems: 'Nothing here yet.', noEvents: 'No matching events.', noSchools: 'Add your first school, then add its lectures and activities.',
      eventAdded: 'Event added', eventUpdated: 'Event updated', schoolAdded: 'School added', schoolUpdated: 'School details updated', deleted: 'Deleted', saved: 'Saved',
      documentsFor: 'Lecture documents', document: 'Document', documentType: 'Document type', quote: 'Quote', invoice: 'Invoice', receipt: 'Receipt', workOrder: 'Work order', otherDocument: 'Other document', checked: 'Complete', missing: 'Missing', addDocument: 'Add document', addAnotherDocument: 'Add another document', removeDocument: 'Remove', documentRowsHint: 'Choose a document type, then upload its file. You can add as many files as needed.',
      documentAdded: 'Document added', uploadNames: 'Files are saved in your Google Drive, inside the lecture folder.', uploadFile: 'Upload file', chooseFile: 'Choose a file from your device', openFile: 'Open file', fileAttached: 'File attached', noFileAttached: 'No file attached yet', 
      selectEvent: 'Select event', addMedia: 'Add media', selectFiles: 'Choose photos or videos', mediaNote: 'Photos and videos are saved in Google Drive inside their lecture folder.', mediaAdded: 'Media added', lectureFolders: 'Lecture folders', openFolder: 'Open folder', backToLectures: 'All lectures', mediaFolderHint: 'Choose a lecture folder to view and add its photos and videos.', noMediaForLecture: 'There are no photos or videos for this lecture yet.', addMediaFromDevice: 'Upload photos or videos from your device', lectureFolder: 'Lecture folder',
      total: 'Total', photos: 'Photos', videos: 'Videos', topSchools: 'Most active schools', paymentState: 'Payment state', monthlyActivity: 'Lectures & activities by month', latestActivity: 'Latest activity',
      language: 'العربية', theme: 'Dark theme', textSize: 'Text size', data: 'Data', export: 'Export backup', import: 'Import backup', reset: 'Delete all data', drive: 'Google Drive', 
      exportHint: 'Download a backup copy of your data.', importHint: 'Import a My World backup file.', resetHint: 'Clears the app data on all devices. Files stay in Drive.',
      confirm: 'Confirm', confirmDelete: 'Do you want to delete this? Deleted documents and media files move to the Drive trash.', confirmDeleteSchool: 'This will permanently delete this school and all its lectures, events, payments, documents, photos and videos. Continue?', confirmDeleteEvent: 'This will permanently delete this lecture and everything attached to it: payment, documents, photos and videos. Continue?', confirmReset: 'Delete all My World data on every device? A backup copy is saved to Google Drive first.',
      choose: 'Choose', openMap: 'Open map', call: 'Call', eventCount: 'event', schoolDeleted: 'School deleted', languageName: 'English',
      current: 'Current', fontNormal: 'Normal', fontLarge: 'Large', fontXLarge: 'Largest', invalidImport: 'This backup file is not valid.', importSuccess: 'Your data was imported.',
      eventDetails: 'Event details', schoolDetails: 'School details', unnamedEvent: 'Untitled event', more: 'More',
      formRequired: 'Please enter a school name, date, and time.', noMap: 'No map link has been added for this school yet.', errorStorage: 'The file could not be uploaded. Check your connection and try again.',
    },
  };

  const navItems = [
    ['home', '⌂'], ['daily', '◷'], ['calendar', '▦'], ['schools', '⌂'], ['events', '▤'],
    ['payments', '₪'], ['documents', '▧'], ['media', '▣'], ['designs', '🧾'], ['reports', '◔'], ['settings', '⚙'],
  ];

  const makeInitialData = () => ({
    version: 2,
    settings: { lang: 'ar', theme: 'light', textSize: 0 },
    profile: { firstShower: '2026-11-30' },
    schools: [], events: [], tasks: {}, notes: {}, eyes: {}, showerOverrides: {}, media: [], designs: [], designFiles: [], quoteDrafts: null, workOrders: [],
  });

  function hydrate(input) {
    const base = makeInitialData();
    const safe = input && typeof input === 'object' ? input : {};
    const output = { ...base, ...safe };
    output.settings = { ...base.settings, ...(safe.settings || {}) };
    delete output.settings.driveUrl;
    output.profile = { ...base.profile, ...(safe.profile || {}) };
    output.profile.firstShower = '2026-11-30';
    ['schools', 'events', 'media', 'designs', 'designFiles', 'workOrders'].forEach((key) => { output[key] = Array.isArray(safe[key]) ? safe[key] : []; });
    ['tasks', 'notes', 'eyes', 'showerOverrides'].forEach((key) => { output[key] = safe[key] && typeof safe[key] === 'object' ? safe[key] : {}; });
    output.quoteDrafts = safe.quoteDrafts && typeof safe.quoteDrafts === 'object' ? safe.quoteDrafts : null;
    output.schools = output.schools.map((school) => ({ country: school.country || school.town || '', contact: '', phone: '', teacher: '', teacherPhone: '', ...school }));
    output.events = output.events.map((event) => {
      const mapped = {
        docs: [], status: 'scheduled', quantity: 1, provider: 'national', type: 'lecture', stage: 'elementary', ...event,
        type: event.simpleEvent ? 'event' : (event.type === 'activity' ? 'both' : (event.type || 'lecture')),
        docs: (event.docs || []).map((doc) => ({ ...doc, type: doc.type === 'eligibility' ? 'quote' : doc.type })),
      };
      /* payments are tracked exclusively in workOrders — strip from events */
      delete mapped.paid;
      delete mapped.paidAt;
      delete mapped.amount;
      return mapped;
    });
    return output;
  }

  let data = makeInitialData();
  let password = ''; /* kept in memory only */
  const sync = { ready: false, revision: 0, base: null, savedAt: '', folderUrl: '', dirty: false, saving: false, failed: false, checking: false, renderLater: false, timer: 0, trash: [] };
  const uploads = { chain: Promise.resolve(), pending: 0, name: '', percent: 0 };
  const thumbnails = new Map();
  const state = {
    view: 'home',
    day: ymd(new Date()), selectedDate: ymd(new Date()), calendarMonth: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    calendarMode: 'month', eventFilter: { query: '', stage: '', paid: '', provider: '', country: '' }, paymentFilter: { query: '', state: '', country: '' }, paymentSort: 'newest', reportSort: 'newest', docFilter: { query: '', type: '', country: '' }, reportFilter: { year: '', month: '', date: '', paid: '' }, mediaEventId: '', mediaFilter: { query: '', stage: '', country: '', provider: '' }, docSchoolId: '',
    modal: null, mobileMore: false, schoolFilter: { query: '', stage: '', provider: '' }, schoolSort: 'newest', eventSort: 'date', designEditorId: '', quoteSelectedLayer: 'toName',
    schoolPage: 0, eventPage: 0, paymentPage: 0, docPage: 0, reportPage: 0, workOrderPage: 0,
    workOrderFilter: { state: '', country: '' }, docWorkOrderFolder: false,
  };
  const PAGE_SIZE = 10;

  function t(key) { return copy[data.settings.lang]?.[key] || copy.ar[key] || key; }

  function paginate(items, page, pageKey) {
    const total = items.length;
    const totalPages = Math.ceil(total / PAGE_SIZE) || 1;
    const safePage = Math.max(0, Math.min(page, totalPages - 1));
    if (state[pageKey] !== safePage) state[pageKey] = safePage;
    const slice = items.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
    const isAr = data.settings.lang !== 'en';
    const prev = isAr ? '→' : '←';
    const next = isAr ? '←' : '→';
    const pagerHtml = totalPages <= 1 ? '' : `<div class="pager" data-pager="${pageKey}"><button class="btn compact secondary" data-action="page-prev" data-key="${pageKey}" ${safePage === 0 ? 'disabled' : ''}>${prev}</button><span class="pager-info">${safePage + 1} / ${totalPages}</span><button class="btn compact secondary" data-action="page-next" data-key="${pageKey}" data-total="${totalPages}" ${safePage >= totalPages - 1 ? 'disabled' : ''}>${next}</button></div>`;
    return { slice, pagerHtml };
  }
  function esc(value = '') { return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char])); }
  function id(prefix = 'id') { return `${prefix}-${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`; }
  function pad(value) { return String(value).padStart(2, '0'); }
  function ymd(value) { const date = value instanceof Date ? value : new Date(value); return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`; }
  function dateFrom(value) { return new Date(`${value}T12:00:00`); }
  function shiftDate(value, amount) { const date = dateFrom(value); date.setDate(date.getDate() + amount); return ymd(date); }
  function monthKey(date) { return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`; }
  function today() { return ymd(new Date()); }
  function locale() { return data.settings.lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB'; }
  function dateLong(value, options) { return dateFrom(value).toLocaleDateString(locale(), options || { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  function shortDate(value) { return dateFrom(value).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' }); }
  function timeText(value) { return value || '—'; }
  function money(value) { return new Intl.NumberFormat(locale(), { style: 'currency', currency: 'ILS', maximumFractionDigits: 0 }).format(Number(value || 0)); }
  function schoolFor(event) { return data.schools.find((school) => school.id === event.schoolId); }
  function schoolName(id) { return schoolFor({ schoolId: id })?.name || '—'; }
  function eventName(event) { return event.title?.trim() || `${t(event.type || 'lecture')} — ${schoolFor(event)?.name || '—'}`; }
  function statusLabel(status) { return t(status || 'scheduled'); }
  function typeLabel(type) { return t(type || 'lecture'); }
  function providerLabel(provider) { return t(provider || 'national'); }
  function statusPill(status) { return `<span class="status-pill status-${esc(status || 'scheduled')}">${esc(statusLabel(status))}</span>`; }
  function paymentTag(event) { return `<span class="tag ${event.paid ? 'green' : 'yellow'}">${event.paid ? '✓ ' + esc(t('paid')) : '◷ ' + esc(t('unpaid'))}</span>`; }
  function eventCount(schoolId) { return data.events.filter((event) => event.schoolId === schoolId && event.status !== 'canceled').length; }
  function docsFor(event) { return Array.isArray(event.docs) ? event.docs : []; }
  function activeEvents() { return data.events.filter((event) => event.status !== 'canceled'); }
  function showEventsFor(date) { return data.events.filter((event) => event.date === date).sort((a, b) => (a.time || '').localeCompare(b.time || '')); }
  function tasksFor(date) { return Array.isArray(data.tasks[date]) ? data.tasks[date] : []; }
  function isShowerDay(date) {
    if (typeof data.showerOverrides[date]?.shower === 'boolean') return data.showerOverrides[date].shower;
    const difference = Math.round((Date.UTC(dateFrom(date).getFullYear(), dateFrom(date).getMonth(), dateFrom(date).getDate()) - Date.UTC(dateFrom(data.profile.firstShower).getFullYear(), dateFrom(data.profile.firstShower).getMonth(), dateFrom(data.profile.firstShower).getDate())) / 86400000);
    return ((difference % 2) + 2) % 2 === 0;
  }
  function routineTime(date) { return data.showerOverrides[date]?.time || (isShowerDay(date) ? '07:00' : '08:00'); }
  function dayItems(date) {
    const items = [{ kind: 'routine', time: routineTime(date), label: t('routine') }];
    showEventsFor(date).forEach((event) => items.push({ kind: 'event', time: event.time, label: eventName(event), event }));
    tasksFor(date).forEach((task) => items.push({ kind: 'task', time: task.time || '', label: task.text, task }));
    return items.sort((a, b) => (a.time || '99:99').localeCompare(b.time || '99:99'));
  }
  function weekStart(date) { const current = dateFrom(date); return shiftDate(ymd(current), -current.getDay()); }
  function metric(label, value, note = '') { return `<div class="metric"><div class="metric-label">${esc(label)}</div><strong class="metric-value">${esc(value)}</strong>${note ? `<div class="metric-note">${esc(note)}</div>` : ''}</div>`; }
  function empty(icon, message, action = '') { return `<div class="empty"><div><div class="empty-icon">${icon}</div><p>${esc(message)}</p>${action}</div></div>`; }
  function option(value, label, selected) { return `<option value="${esc(value)}" ${String(value) === String(selected) ? 'selected' : ''}>${esc(label)}</option>`; }
  function countrySelect(name, selected) { const countries = [...new Set(data.schools.map((school) => school.country || school.town).filter(Boolean))].sort((a, b) => a.localeCompare(b, locale())); return `<select name="${esc(name)}"><option value="">${esc(t('all'))}</option>${countries.map((country) => option(country, country, selected)).join('')}</select>`; }
  function eventOptions(selected) { return data.events.filter((event) => !event.simpleEvent).slice().sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`)).map((event) => option(event.id, `${schoolFor(event)?.name || '—'} — ${shortDate(event.date)}`, selected)).join(''); }
  function navButton(view, icon, extra = '') { return `<button class="nav-item ${state.view === view ? 'active' : ''}" data-action="navigate" data-view="${view}" ${extra}><span class="nav-icon">${icon}</span><span>${esc(t(view))}</span></button>`; }

  function notify(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function applyDocumentSettings() {
    document.documentElement.lang = data.settings.lang;
    document.documentElement.dir = data.settings.lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dataset.theme = data.settings.theme;
    document.documentElement.style.setProperty('--font-size', `${[16, 18, 20][data.settings.textSize] || 16}px`);
    document.title = t('app');
  }

  function homePage() {
    const now = today();
    const future = activeEvents().filter((event) => !event.simpleEvent && event.date >= now && event.status === 'scheduled');
    const monthly = activeEvents().filter((event) => !event.simpleEvent && event.date?.slice(0, 7) === now.slice(0, 7));
    const upcoming = future.sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)).slice(0, 4);
    const feeling = data.eyes[now];
    const orders = Array.isArray(data.workOrders) ? data.workOrders : [];
    const paidOrders = orders.filter((o) => o.paid);
    const unpaidOrders = orders.filter((o) => !o.paid);
    const paidTotal = paidOrders.reduce((sum, o) => sum + Number(o.amount || 0), 0);
    const unpaidTotal = unpaidOrders.reduce((sum, o) => sum + Number(o.amount || 0), 0);
    return `
      <section class="hero card">
        <p class="eyebrow">${esc(t('today'))} · ${esc(dateLong(now))}</p>
        <h1>${esc(t('greeting'))}</h1>
        <span class="hero-date">${isShowerDay(now) ? esc(t('shower')) : esc(t('noShower'))}</span>
        <img class="hero-art" src="hero.webp" alt="">
      </section>
      <section class="metrics" style="margin-top:18px">
        ${metric(t('upcomingMetric'), String(future.length), t('scheduled'))}
        ${metric(t('thisMonth'), String(monthly.length), `${t('lecture')} / ${t('activity')}`)}
        ${metric(t('unpaid'), money(unpaidTotal), `${unpaidOrders.length} ${t('eventCount')}`)}
        ${metric(t('paid'), money(paidTotal), `${paidOrders.length} ${t('eventCount')}`)}
      </section>
      <section class="grid-2">
        <div class="card card-pad">
          <div class="section-title"><h2>${esc(t('routine'))}</h2><button class="btn compact secondary" data-action="navigate" data-view="daily">${esc(t('viewAll'))}</button></div>
          <div class="routine-card">
            <div class="routine-top"><div class="routine-display"><div class="routine-time">${esc(routineTime(now))}</div><span class="tag ${isShowerDay(now) ? '' : 'yellow'}">${isShowerDay(now) ? esc(t('shower')) : esc(t('noShower'))}</span></div><button class="btn secondary compact" data-action="navigate" data-view="calendar">${esc(t('viewCalendar'))}</button></div>
            ${dailyScheduleMarkup(now)}
          </div>
        </div>
        <div class="card card-pad home-upcoming">
          <div class="section-title"><h2>${esc(t('upcoming'))}</h2><button class="btn compact secondary" data-action="navigate" data-view="events">${esc(t('viewAll'))}</button></div>
          <div class="documents-list">${upcoming.length ? upcoming.map(upcomingRow).join('') : empty('📅', t('noEvents'), `<button class="btn compact" data-action="open-event">${esc(t('newEvent'))}</button>`)}</div>
        </div>
      </section>
      <section class="grid-2">
        <div class="card card-pad"><div class="section-title"><h2>${esc(t('dayTasks'))}</h2><button class="btn compact" data-action="open-task" data-date="${now}">＋ ${esc(t('add'))}</button></div>${taskList(now)}</div>
        <div class="card card-pad"><div class="section-title"><h2>${esc(t('quickActions'))}</h2></div><div class="action-row"><button class="btn" data-action="open-event">${esc(t('quickAddLecture'))}</button><button class="btn" data-action="open-simple-event">${esc(t('quickAddEvent'))}</button></div><div class="eyes-inline"><div><h3>${esc(t('eyeQuestion'))}</h3><p class="page-subtitle">${feeling === 'happy' ? esc(t('eyesHappyReaction')) : feeling === 'tired' ? esc(t('eyesTiredReaction')) : ''}</p></div><div class="eye-reaction-actions"><button class="eye-reaction ${feeling === 'happy' ? 'active' : ''}" data-action="set-eye" data-value="happy" aria-label="${esc(t('eyesHappyReaction'))}">😍</button><button class="eye-reaction ${feeling === 'tired' ? 'active' : ''}" data-action="set-eye" data-value="tired" aria-label="${esc(t('eyesTiredReaction'))}">🥲</button></div></div></div>
      </section>
      `;
  }

  function activityParts(event, withDate = true) {
    const school = schoolFor(event);
    const place = school?.country || school?.town || '—';
    return {
      title: `${esc(typeLabel(event.type))} — 🏫 ${esc(school?.name || '—')}${withDate ? ` · ${esc(shortDate(event.date))}` : ''}`,
      meta: `<span>📍 ${esc(place)}</span><span>📚 ${esc(t(event.stage || 'elementary'))}</span><span>📋 ${esc(typeLabel(event.type))} ×${esc(String(event.quantity || 1))}</span>`,
    };
  }

  function upcomingRow(event) {
    const part = activityParts(event);
    return `<div class="activity-row"><div class="activity-title">${part.title}</div><div class="activity-meta">${part.meta}</div></div>`;
  }

  function timelineMarkup(event) {
    return `<div class="timeline-item"><div class="timeline-time">${esc(event.time || '—')}</div><div class="timeline-body"><div class="timeline-title">${esc(eventName(event))}</div><div class="timeline-meta">${esc(schoolFor(event)?.name || '—')} · ${esc(shortDate(event.date))}</div></div></div>`;
  }

  function taskList(date) {
    const tasks = tasksFor(date);
    if (!tasks.length) return empty('✓', t('noItems'));
    return `<div>${tasks.map((task) => `<div class="task ${task.done ? 'done' : ''}"><button class="task-check" aria-label="${esc(t('taskDone'))}" data-action="task-toggle" data-date="${date}" data-id="${task.id}">${task.done ? '✓' : ''}</button><div class="task-time">${esc(task.time || '—')}</div><div class="task-label">${esc(task.text)}${task.note ? `<span class="task-note">📝 ${esc(task.note)}</span>` : ''}</div><button class="delete-link" aria-label="${esc(t('delete'))}" data-action="task-delete" data-date="${date}" data-id="${task.id}">×</button></div>`).join('')}</div>`;
  }

  function dailyScheduleMarkup(date) {
    const dayEvents = showEventsFor(date);
    return `<div class="daily-schedule">${dayEvents.length ? dayEvents.map((event) => `<div class="daily-schedule-item"><span class="daily-dot">•</span><span class="daily-time">${esc(event.time || '—')}</span><div><span>${event.simpleEvent ? esc(eventName(event)) : activityParts(event, false).title}</span>${event.simpleEvent ? '' : `<div class="activity-meta">${activityParts(event).meta}</div>`}</div></div>`).join('') : `<p class="page-subtitle">${esc(t('noEvents'))}</p>`}</div>`;
  }

  function dailyPage() {
    const date = state.day;
    const showerToday = isShowerDay(date);
    return `
      <div class="page-head"><div><h1>${esc(t('routine'))} 📆</h1></div><div class="head-actions"><button class="btn" data-action="open-simple-event" data-date="${date}">${esc(t('newSimpleEvent'))}</button></div></div>
      <div class="date-pager daily-date-pager"><button class="day-arrow" data-action="day-shift" data-step="-1" aria-label="${esc(t('prev'))}">→</button><div><h2>⏱️ ${esc(t('today'))}</h2><p class="page-subtitle">${esc(dateLong(date))}</p></div><button class="day-arrow" data-action="day-shift" data-step="1" aria-label="${esc(t('next'))}">←</button></div>
      <section class="daily-stack">
        <div class="card card-pad"><div class="section-title"><h2>${esc(t('routine'))}</h2><span class="tag">⏱️</span></div>${dailyScheduleMarkup(date)}</div>
        <div class="card card-pad"><div class="section-title"><h2>${esc(t('quickActions'))}</h2></div><div class="action-row"><button class="btn" data-action="open-event" data-date="${date}">${esc(t('quickAddLecture'))}</button><button class="btn" data-action="open-simple-event" data-date="${date}">${esc(t('newSimpleEvent'))}</button><button class="btn" data-action="toggle-shower" data-date="${date}">${esc(showerToday ? t('postponeShower') : t('markShower'))} 💦</button></div></div>
        <div class="card card-pad"><div class="section-title"><h2>${esc(t('dailyNotes'))}</h2></div><form data-form="notes" data-date="${date}"><textarea name="notes" placeholder="${esc(t('notes'))}">${esc(data.notes[date] || '')}</textarea><div class="form-actions"><button class="btn" type="submit">${esc(t('saveNotes'))}</button></div></form></div>
      </section>`;
  }

  function calendarPage() {
    const selected = state.selectedDate;
    const year = state.calendarMonth.getFullYear();
    const month = state.calendarMonth.getMonth();
    const monthLabel = new Date(year, month, 1).toLocaleDateString(locale(), { month: 'long', year: 'numeric' });
    const arabic = data.settings.lang === 'ar';
    return `
      <div class="gcal-page-header">
        <div class="gcal-nav">
          <button class="gcal-today-btn" data-action="select-date" data-date="${today()}">${arabic ? 'اليوم' : 'Today'}</button>
          <div class="gcal-nav-arrows">
            <button class="gcal-arrow" data-action="calendar-shift" data-step="-1" aria-label="${esc(t('prev'))}">‹</button>
            <button class="gcal-arrow" data-action="calendar-shift" data-step="1" aria-label="${esc(t('next'))}">›</button>
          </div>
          <h2 class="gcal-month-title">${esc(state.calendarMode === 'week' ? weekRangeLabel(selected) : monthLabel)}</h2>
        </div>
        <div class="gcal-view-toggle">
          <div class="segment">
            <button class="${state.calendarMode === 'month' ? 'active' : ''}" data-action="calendar-mode" data-mode="month">${esc(t('month'))}</button>
            <button class="${state.calendarMode === 'week' ? 'active' : ''}" data-action="calendar-mode" data-mode="week">${esc(t('week'))}</button>
          </div>
          <button class="btn compact" data-action="open-event" data-date="${selected}">＋ ${arabic ? 'محاضرة' : 'Lecture'}</button>
        </div>
        <div class="gcal-picker-row">${monthYearPicker()}</div>
      </div>
      ${state.calendarMode === 'month' ? monthGrid() : weekGrid()}
      <div class="gcal-day-panel card">
        <div class="gcal-day-panel-head">
          <div>
            <div class="gcal-day-panel-date">${esc(dateLong(selected, { weekday: 'long' }))}</div>
            <div class="gcal-day-panel-full">${esc(dateLong(selected, { day: 'numeric', month: 'long', year: 'numeric' }))}</div>
          </div>
          <div class="gcal-day-panel-actions">
            <button class="btn compact" data-action="toggle-shower" data-date="${selected}">${isShowerDay(selected) ? '💦 تأجيل' : '💦 اجعله حمام'}</button>
            <button class="btn compact" data-action="open-simple-event" data-date="${selected}">＋ ${esc(t('newSimpleEvent'))}</button>
          </div>
        </div>
        <div class="gcal-timeline">${dayItems(selected).length ? dayItems(selected).map((item) => {
          if (item.kind === 'routine') {
            return `<div class="gcal-tl-row gcal-tl-routine">
              <div class="gcal-tl-time">${esc(item.time)}</div>
              <div class="gcal-tl-block gcal-tl-block-routine">
                <span class="gcal-tl-icon">🛁</span>
                <span class="gcal-tl-title"><span class="tag ${isShowerDay(selected) ? '' : 'yellow'} routine-banner-tag">${isShowerDay(selected) ? esc(t('shower')) : esc(t('noShower'))}</span></span>
              </div>
            </div>`;
          }
          if (item.kind === 'task') {
            return `<div class="gcal-tl-row">
              <div class="gcal-tl-time">${esc(item.time || '—')}</div>
              <div class="gcal-tl-block gcal-tl-block-task">
                <span class="gcal-tl-icon">✓</span>
                <span class="gcal-tl-title">${esc(item.label)}</span>
              </div>
            </div>`;
          }
          const event = item.event;
          const school = schoolFor(event);
          const isActivity = event.simpleEvent || event.type === 'activity';
          return `<div class="gcal-tl-row">
            <div class="gcal-tl-time">${esc(event.time || '—')}</div>
            <div class="gcal-tl-block ${isActivity ? 'gcal-tl-block-activity' : 'gcal-tl-block-lecture'}">
              <div class="gcal-tl-block-inner">
                <div class="gcal-tl-title">${event.simpleEvent ? esc(eventName(event)) : esc(school?.name || t('lecture'))}</div>
                ${event.simpleEvent ? '' : `<div class="gcal-tl-meta"><span>📍 ${esc(school?.country || school?.town || '—')}</span><span>📚 ${esc(t(event.stage || 'elementary'))}</span><span>${esc(typeLabel(event.type))} ×${esc(String(event.quantity || 1))}</span></div>`}
              </div>
              <div class="calendar-card-actions"><button class="btn compact secondary calendar-edit-btn" aria-label="${esc(t('edit'))}" data-action="open-event" data-id="${event.id}" data-date="${event.date}">✎</button><button class="btn compact danger calendar-delete-btn" aria-label="${esc(t('delete'))}" data-action="confirm-delete" data-kind="event" data-id="${event.id}">×</button></div>
            </div>
          </div>`;
        }).join('') : `<div class="gcal-tl-empty">${arabic ? 'لا يوجد شيء لهذا اليوم' : 'Nothing scheduled'}</div>`}
        </div>
      </div>`;
  }

  function weekRangeLabel(date) {
    const start = weekStart(date); const end = shiftDate(start, 6);
    const a = dateFrom(start); const b = dateFrom(end);
    const left = a.toLocaleDateString(locale(), { day: 'numeric', month: 'short', ...(a.getFullYear() !== b.getFullYear() ? { year: 'numeric' } : {}) });
    const right = b.toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' });
    return `${left} – ${right}`;
  }

  function monthYearPicker() {
    const year = state.calendarMonth.getFullYear();
    const month = state.calendarMonth.getMonth();
    const months = Array.from({ length: 12 }, (_, index) => option(index, new Date(2026, index, 1).toLocaleDateString(locale(), { month: 'long' }), month)).join('');
    const first = Math.min(2020, year - 5);
    const last = Math.max(new Date().getFullYear() + 15, year + 5);
    const years = Array.from({ length: last - first + 1 }, (_, index) => option(first + index, first + index, year)).join('');
    const arabic = data.settings.lang === 'ar';
    return `<div class="calendar-picker"><select data-change="calendar-jump" data-part="month" aria-label="${arabic ? 'الشهر' : 'Month'}">${months}</select><select data-change="calendar-jump" data-part="year" aria-label="${arabic ? 'السنة' : 'Year'}">${years}</select></div>`;
  }

  /* Move to the chosen month, keeping the same day number where that month has it. */
  function jumpCalendar(part, value) {
    const year = part === 'year' ? value : state.calendarMonth.getFullYear();
    const month = part === 'month' ? value : state.calendarMonth.getMonth();
    const day = Math.min(dateFrom(state.selectedDate).getDate(), new Date(year, month + 1, 0).getDate());
    state.calendarMonth = new Date(year, month, 1);
    state.selectedDate = ymd(new Date(year, month, day));
    render();
  }

  function weekDayNames() {
    const base = new Date(2026, 10, 1);
    return Array.from({ length: 7 }, (_, index) => new Date(base.getFullYear(), base.getMonth(), base.getDate() + index).toLocaleDateString(locale(), { weekday: 'short' }));
  }

  function monthGrid() {
    const year = state.calendarMonth.getFullYear();
    const month = state.calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    /* ── day-name header row ── */
    const names = weekDayNames().map((name) =>
      `<div class="gcal-day-name">${esc(name)}</div>`
    ).join('');

    /* ── cells: leading ghost days from previous month ── */
    let cells = '';
    for (let g = firstDay - 1; g >= 0; g -= 1) {
      cells += `<div class="gcal-cell other-month"><span class="gcal-num">${prevMonthDays - g}</span></div>`;
    }

    /* ── cells: actual days ── */
    for (let day = 1; day <= totalDays; day += 1) {
      const date = `${year}-${pad(month + 1)}-${pad(day)}`;
      const events = showEventsFor(date);
      const isToday = today() === date;
      const isSelected = state.selectedDate === date;
      const shower = isShowerDay(date);

      const MAX_CHIPS = 2;
      const chips = events.slice(0, MAX_CHIPS).map((ev) => {
        const isActivity = ev.simpleEvent || ev.type === 'activity';
        const label = ev.simpleEvent ? ev.title : (schoolFor(ev)?.name || t(ev.type || 'lecture'));
        const timeStr = ev.time ? `<span class="gcal-chip-time">${esc(ev.time)}</span>` : '';
        return `<div class="gcal-chip ${isActivity ? 'chip-activity' : 'chip-lecture'}">${timeStr}<span class="gcal-chip-label">${esc(label)}</span></div>`;
      }).join('');
      const overflow = events.length > MAX_CHIPS
        ? `<div class="gcal-chip chip-more">+${events.length - MAX_CHIPS}</div>`
        : '';
      /* Dots for very small screens (shown via CSS when chips are hidden) */
      const dots = events.slice(0, 5).map((ev) => {
        const isActivity = ev.simpleEvent || ev.type === 'activity';
        return `<span class="gcal-dot${isActivity ? ' dot-activity' : ''}"></span>`;
      }).join('');
      const showerDot = shower
        ? `<span class="gcal-shower-dot" title="${esc(t('shower'))}">💦</span>`
        : '';

      cells += `<button
        class="gcal-cell${isToday ? ' gcal-today' : ''}${isSelected ? ' gcal-selected' : ''}${shower ? ' gcal-has-shower' : ''}"
        data-action="select-date" data-date="${date}">
        <div class="gcal-cell-head">
          <span class="gcal-num">${day}</span>
          ${showerDot}
        </div>
        <div class="gcal-chips">${chips}${overflow}</div>
        ${events.length ? `<div class="gcal-cell-dots">${dots}</div>` : ''}
      </button>`;
    }

    /* ── trailing ghost days to fill the last row ── */
    const filled = firstDay + totalDays;
    const trailing = filled % 7 === 0 ? 0 : 7 - (filled % 7);
    for (let t2 = 1; t2 <= trailing; t2 += 1) {
      cells += `<div class="gcal-cell other-month"><span class="gcal-num">${t2}</span></div>`;
    }

    return `<div class="gcal-wrap card"><div class="gcal-grid">${names}${cells}</div></div>`;
  }

  function weekGrid() {
    const start = weekStart(state.selectedDate);
    const days = Array.from({ length: 7 }, (_, index) => shiftDate(start, index));
    return `<section class="week-view-stack">${days.map((date) => `<button class="week-day-row ${state.selectedDate === date ? 'selected' : ''}" data-action="select-date" data-date="${date}"><div class="week-row-header"><span class="week-row-day">${esc(dateFrom(date).toLocaleDateString(locale(), { weekday: 'short' }))}</span><span class="week-row-num">${esc(dateFrom(date).getDate())}</span></div><div class="week-row-events">${showEventsFor(date).map((event) => `<div class="week-event">${esc(event.time)} · ${esc(eventName(event))}</div>`).join('') || `<span class="week-empty">—</span>`}</div></button>`).join('')}</section>`;
  }

  function schoolsPage() {
    const filter = state.schoolFilter;
    const stageOrder = { elementary: 0, middle: 1, high: 2, parents: 3, women: 4 };
    const schools = data.schools.filter((school) => {
      const events = data.events.filter((event) => event.schoolId === school.id && !event.simpleEvent && event.status !== 'canceled');
      const stages = events.map((event) => event.stage || 'elementary');
      const providers = events.map((event) => event.provider || 'national');
      return (!filter.query || `${school.name} ${school.country || school.town || ''}`.toLowerCase().includes(filter.query.toLowerCase())) && (!filter.country || (school.country || school.town || '') === filter.country) && (!filter.stage || stages.includes(filter.stage)) && (!filter.provider || providers.includes(filter.provider));
    }).sort((a, b) => {
      if (state.schoolSort === 'newest' || state.schoolSort === 'oldest') {
        const lastDate = (school) => data.events.filter((e) => e.schoolId === school.id && !e.simpleEvent && e.status !== 'canceled').reduce((max, e) => (e.date > max ? e.date : max), '');
        const dA = lastDate(a); const dB = lastDate(b);
        if (!dA !== !dB) return dA ? -1 : 1; /* schools without lectures go last */
        if (dA !== dB) return state.schoolSort === 'newest' ? (dA < dB ? 1 : -1) : (dA < dB ? -1 : 1);
        return a.name.localeCompare(b.name, locale());
      }
      if (state.schoolSort === 'stage') {
        const evA = data.events.find((e) => e.schoolId === a.id && !e.simpleEvent && e.status !== 'canceled');
        const evB = data.events.find((e) => e.schoolId === b.id && !e.simpleEvent && e.status !== 'canceled');
        const sA = stageOrder[evA?.stage || 'elementary'] ?? 99;
        const sB = stageOrder[evB?.stage || 'elementary'] ?? 99;
        return sA !== sB ? sA - sB : a.name.localeCompare(b.name, locale());
      }
      return a.name.localeCompare(b.name, locale());
    });
    const sortBar = `<div class="sort-bar"><span class="sort-label">ترتيب:</span><button class="btn compact ${state.schoolSort === 'stage' ? '' : 'secondary'}" data-action="toggle-school-sort" data-sort="stage">المرحلة</button><button class="btn compact ${state.schoolSort === 'newest' ? '' : 'secondary'}" data-action="toggle-school-sort" data-sort="newest">الأحدث</button><button class="btn compact ${state.schoolSort === 'oldest' ? '' : 'secondary'}" data-action="toggle-school-sort" data-sort="oldest">الأقدم</button></div>`;
    const { slice: schoolSlice, pagerHtml: schoolPager } = paginate(schools, state.schoolPage, 'schoolPage');
    return `<div class="page-head"><div><h1>${esc(t('schools'))} 🏫</h1><p class="page-subtitle">${data.schools.length} ${esc(t('total'))}</p></div></div><form class="filter-bar card" data-form="school-filter"><div class="field"><label>${esc(t('schoolName'))}</label><input name="query" value="${esc(filter.query)}" placeholder="${esc(t('search'))}"></div><div class="field"><label>${esc(t('country'))}</label><input name="country" value="${esc(filter.country || '')}" placeholder="${esc(t('country'))}"></div><div class="field filter-short"><label>${esc(t('stage'))}</label><select name="stage"><option value="">${esc(t('all'))}</option>${option('elementary', t('elementary'), filter.stage)}${option('middle', t('middle'), filter.stage)}${option('high', t('high'), filter.stage)}${option('parents', t('parents'), filter.stage)}${option('women', t('women'), filter.stage)}</select></div><div class="field filter-short"><label>${esc(t('provider'))}</label><select name="provider"><option value="">${esc(t('all'))}</option>${option('national', providerLabel('national'), filter.provider)}${option('gefen', providerLabel('gefen'), filter.provider)}</select></div><button class="btn secondary" type="submit">${esc(t('filters'))}</button></form>${sortBar}<section class="list">${schools.length ? schoolSlice.map(schoolCard).join('') : empty('🏫', t('noSchools'))}</section>${schoolPager}`;
  }

  function waNumber(value) {
    let digits = String(value).replace(/\D/g, '');
    if (digits.startsWith('00')) digits = digits.slice(2);
    else if (digits.startsWith('0')) digits = `972${digits.slice(1)}`;
    return digits;
  }

  function phoneValue(number) {
    if (!number) return '—';
    return `<span class="phone-value" dir="ltr">${esc(number)}</span><span class="contact-actions"><a class="btn compact secondary contact-link" dir="ltr" href="tel:${esc(number)}">📞 ${esc(t('call'))}</a><a class="btn compact secondary contact-link wa" href="https://wa.me/${esc(waNumber(number))}" target="_blank" rel="noopener">💬 واتساب</a></span>`;
  }

  function schoolCard(school) {
    const events = data.events.filter((event) => event.schoolId === school.id && !event.simpleEvent && event.status !== 'canceled').sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));
    const latest = events[0];
    const amount = 0; /* payments tracked in workOrders only */
    const rawMapUrl = school.map || (school.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.address)}` : '');
    const place = school.country || school.town || '—';
    const field = (label, value) => `<div><b>${esc(label)}</b><div class="school-value">${value}</div></div>`;
    const text = (value) => esc(value || '—');
    /* build address field with map buttons when address exists */
    const mapQuery = school.address ? encodeURIComponent(school.address) : encodeURIComponent(school.name || '');
    const gmapsUrl = rawMapUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
    /* convert google maps link to waze deep-link when possible */
    let wazeUrl;
    if (school.map && /maps\.google|google\.com\/maps/i.test(school.map)) {
      const coordMatch = school.map.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
      if (coordMatch) {
        wazeUrl = `https://waze.com/ul?ll=${coordMatch[1]},${coordMatch[2]}&navigate=yes`;
      } else {
        wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(school.map)}&navigate=yes`;
      }
    } else if (school.map) {
      wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(school.map)}&navigate=yes`;
    } else {
      wazeUrl = `https://waze.com/ul?q=${mapQuery}&navigate=yes`;
    }
    const hasMap = true;
    const wazeIcon = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#33CCFF" d="M12 2.5c-4.7 0-8.3 3.4-8.3 7.7 0 1.3.3 2.4.9 3.5-.4 1.2-1 2-1.8 2.6 1.4.2 2.7 0 3.7-.6 1.4.9 3 1.4 5.5 1.4 4.800 0 8.300-3.400 8.300-7.700S16.800 2.500 12 2.500z"/><circle cx="9.200" cy="9.800" r="1.100" fill="#1b1b1b"/><circle cx="14.800" cy="9.800" r="1.100" fill="#1b1b1b"/><path d="M9 13c1.800 1.400 4.200 1.400 6 0" stroke="#1b1b1b" stroke-width="1.100" fill="none" stroke-linecap="round"/></svg>';
    const gmapsIcon = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M12 2C8.100 2 5 5.100 5 9c0 5.200 7 13 7 13s7-7.800 7-13c0-3.900-3.100-7-7-7z"/><circle cx="12" cy="9" r="2.600" fill="#fff"/></svg>';
    const mapBtns = hasMap ? `<span class="map-icon-btns"><a class="map-icon-btn" href="${esc(gmapsUrl)}" target="_blank" rel="noopener" title="Google Maps" aria-label="Google Maps">${gmapsIcon}</a><a class="map-icon-btn" href="${esc(wazeUrl)}" target="_blank" rel="noopener" title="Waze" aria-label="Waze">${wazeIcon}</a></span>` : '';
    const addressField = `<div class="address-row">${mapBtns}</div>`;
    return `<article class="event-card card school-card"><div class="event-head"><div><div class="event-title">🏫 ${esc(school.name)}${latest ? ` <span class="school-inline-meta"><span class="tag mini school-meta-larger">📍 ${esc(place)}</span><span class="tag mini school-meta-larger">📚 ${esc(t(latest.stage || 'elementary'))}</span><span class="tag mini school-meta-larger">📋 ${esc(typeLabel(latest.type))} ×${esc(String(latest.quantity || 1))}</span></span>` : ''}</div></div>${events.length ? `<div class="school-head-right"><span class="tag yellow">${esc(providerLabel(latest?.provider || 'national'))}</span></div>` : ''}</div><div class="school-info">${field(t('contact'), text(school.contact))}${field(t('phone'), phoneValue(school.phone))}${field(t('teacher'), text(school.teacher))}${field(t('teacherPhone'), phoneValue(school.teacherPhone))}<div class="notes-box"><b>${esc(t('notes'))}</b><div class="school-value">${text(school.notes)}</div></div>${addressField}</div><div class="event-footer"><strong class="event-amount">${esc(money(amount))}</strong><div class="inline-actions"><button class="btn compact secondary" data-action="navigate" data-view="documents">▧ ${esc(t('documents'))}</button><button class="btn compact secondary" data-action="navigate" data-view="media">▣ ${esc(t('media'))}</button>${latest ? `<button class="btn compact secondary" data-action="open-event" data-id="${latest.id}">✎ ${esc(t('edit'))}</button>` : `<button class="btn compact secondary" data-action="open-school" data-id="${school.id}">✎ ${esc(t('edit'))}</button>`}<button class="btn compact danger" data-action="confirm-delete" data-kind="school" data-id="${school.id}">× ${esc(t('delete'))}</button></div></div></article>`;
  }

  function eventsPage() {
    const filter = state.eventFilter;
    const stageOrder = { elementary: 0, middle: 1, high: 2, parents: 3, women: 4 };
    const entries = data.events.filter((event) => {
      if (event.simpleEvent) return false;
      const haystack = `${schoolFor(event)?.name || ''} ${event.title || ''}`.toLowerCase();
      return (!filter.query || haystack.includes(filter.query.toLowerCase())) && (!filter.country || (schoolFor(event)?.country || schoolFor(event)?.town || '') === filter.country) && (!filter.stage || filter.stage === (event.stage || 'elementary')) && (!filter.provider || filter.provider === (event.provider || 'national'));
    }).sort((a, b) => {
      if (state.eventSort === 'stage') {
        const sA = stageOrder[a.stage || 'elementary'] ?? 99;
        const sB = stageOrder[b.stage || 'elementary'] ?? 99;
        return sA !== sB ? sA - sB : `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`);
      }
      if (state.eventSort === 'oldest') {
        return `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`);
      }
      return `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`);
    });
    const active = activeEvents().filter((event) => !event.simpleEvent);
    const now = today();
    const sortBar = `<div class="sort-bar"><span class="sort-label">ترتيب:</span><button class="btn compact ${state.eventSort === 'date' ? '' : 'secondary'}" data-action="toggle-event-sort" data-sort="date">الأحدث</button><button class="btn compact ${state.eventSort === 'oldest' ? '' : 'secondary'}" data-action="toggle-event-sort" data-sort="oldest">الأقدم</button><button class="btn compact ${state.eventSort === 'stage' ? '' : 'secondary'}" data-action="toggle-event-sort" data-sort="stage">المرحلة</button></div>`;
    const { slice: eventSlice, pagerHtml: eventPager } = paginate(entries, state.eventPage, 'eventPage');
    return `<div class="page-head"><div><h1>${esc(t('events'))} 🎯</h1><p class="page-subtitle">${active.length} ${esc(t('total'))}</p></div><div class="head-actions"><button class="btn" data-action="open-event">${esc(t('newEvent'))}</button></div></div><section class="metrics" style="margin-bottom:18px">${metric(t('upcomingMetric'), String(active.filter((event) => event.date >= now).length))}${metric(t('thisMonth'), String(active.filter((event) => event.date.slice(0, 7) === now.slice(0, 7)).length))}${metric(t('lecturesMetric'), String(active.filter((event) => event.type !== 'activity').length))}${metric(t('activitiesMetric'), String(active.filter((event) => event.type !== 'lecture').length))}</section><form class="filter-bar card" data-form="event-filter"><div class="field"><label>${esc(t('search'))}</label><input name="query" value="${esc(filter.query)}" placeholder="${esc(t('schoolName'))}"></div><div class="field"><label>${esc(t('country'))}</label><input name="country" value="${esc(filter.country)}" placeholder="${esc(t('country'))}"></div><div class="field filter-short"><label>${esc(t('stage'))}</label><select name="stage"><option value="">${esc(t('all'))}</option>${option('elementary', t('elementary'), filter.stage)}${option('middle', t('middle'), filter.stage)}${option('high', t('high'), filter.stage)}${option('parents', t('parents'), filter.stage)}${option('women', t('women'), filter.stage)}</select></div><div class="field filter-short"><label>${esc(t('provider'))}</label><select name="provider"><option value="">${esc(t('all'))}</option>${option('national', providerLabel('national'), filter.provider)}${option('gefen', providerLabel('gefen'), filter.provider)}</select></div><button class="btn secondary" type="submit">${esc(t('filters'))}</button></form>${sortBar}<section class="list">${entries.length ? eventSlice.map(eventCard).join('') : empty('🗓️', t('noEvents'), `<button class="btn" data-action="open-event">${esc(t('newEvent'))}</button>`)}</section>${eventPager}`;
  }

  function eventCard(event) {
    const school = schoolFor(event);
    const schoolCount = data.events.filter((item) => item.schoolId === event.schoolId && !item.simpleEvent && item.status !== 'canceled').length;
    return `<article class="event-card card"><div class="event-head"><div><div class="activity-title">${activityParts(event, false).title}</div><div class="activity-meta">${activityParts(event).meta}</div></div><div class="event-head-right"><span class="event-date-tag">${esc(shortDate(event.date))}</span></div></div><div class="event-summary"><span class="tag">${esc(typeLabel(event.type))} ×${esc(event.quantity || 1)}</span><span class="tag">${esc(t(event.stage || 'elementary'))}</span><span class="tag yellow">${esc(providerLabel(event.provider))}</span></div><div class="event-footer"><div class="inline-actions event-actions"><button class="btn compact secondary" aria-label="${esc(t('documents'))}" data-action="navigate" data-view="documents"><span class="bi">▧</span><span class="bl"> ${esc(t('documents'))}</span></button><button class="btn compact secondary" aria-label="${esc(t('media'))}" data-action="navigate" data-view="media"><span class="bi">▣</span><span class="bl"> ${esc(t('media'))}</span></button>${school?.phone ? `<a class="btn compact secondary" aria-label="${esc(t('call'))}" dir="ltr" href="tel:${esc(school.phone)}"><span class="bi">☎</span><span class="bl"> ${esc(t('call'))}</span></a>` : ''}<button class="btn compact secondary" aria-label="${esc(t('edit'))}" data-action="open-event" data-id="${event.id}"><span class="bi">✎</span><span class="bl"> ${esc(t('edit'))}</span></button><button class="btn compact danger" data-action="confirm-delete" data-kind="event" data-id="${event.id}">×</button></div></div></article>`;
  }

  /* ── הזמנות עבודה / Work Orders page ── */
  function paymentsPage() {
    const ar = data.settings.lang === 'ar';
    const orders = Array.isArray(data.workOrders) ? data.workOrders : [];
    const filter = state.workOrderFilter || { state: '', country: '' };
    const agreed = orders.reduce((sum, o) => sum + Number(o.amount || 0), 0);
    const received = orders.filter((o) => o.paid).reduce((sum, o) => sum + Number(o.amount || 0), 0);
    const countries = [...new Set(orders.map((o) => o.country).filter(Boolean))].sort((a, b) => a.localeCompare(b, locale()));
    const countryOpts = countries.map((c) => option(c, c, filter.country)).join('');
    const results = orders.filter((o) => {
      const matchCountry = !filter.country || o.country === filter.country;
      const matchState = !filter.state || (filter.state === 'paid') === Boolean(o.paid);
      return matchCountry && matchState;
    }).slice().sort((a, b) => state.paymentSort === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
    const { slice: woSlice, pagerHtml: woPager } = paginate(results, state.workOrderPage || 0, 'workOrderPage');
    const title = ar ? 'הזמנות עבודה' : 'Work Orders';
    const addLabel = 'הזמנה חדשה 💸';
    return `<div class="page-head"><div><h1>${esc(title)} 📋</h1><p class="page-subtitle">${ar ? 'إدارة הזמנות העבודה' : 'Manage work orders'}</p></div><div class="head-actions"><button class="btn" data-action="open-work-order">${esc(addLabel)}</button></div></div>
<section class="metrics" style="margin-bottom:18px">${metric(ar ? 'الإجمالي المتفق' : 'Agreed', money(agreed))}${metric(ar ? 'المدفوع' : 'Paid', money(received))}${metric(ar ? 'غير مدفوع' : 'Unpaid', money(agreed - received))}${metric(ar ? 'العدد' : 'Count', String(orders.length))}</section>
<form class="filter-bar card" data-form="work-order-filter">
  <div class="field filter-short"><label>${ar ? 'البلد' : 'Country'}</label><select name="country"><option value="">${ar ? 'الكل' : 'All'}</option>${countryOpts}</select></div>
  <div class="field filter-short"><label>${ar ? 'الحالة' : 'Status'}</label><select name="state"><option value="">${ar ? 'الكل' : 'All'}</option>${option('paid', ar ? 'مدفوع' : 'Paid', filter.state)}${option('unpaid', ar ? 'غير مدفوع' : 'Unpaid', filter.state)}</select></div>
  <button class="btn secondary" type="submit">${ar ? 'تصفية' : 'Filter'}</button>
  <button class="btn secondary" type="button" data-action="toggle-payment-sort">${state.paymentSort === 'newest' ? '↓' : '↑'} ${ar ? 'الأحدث' : 'Date'}</button>
</form>
<section class="card card-pad documents-list">${results.length ? woSlice.map(workOrderRow).join('') : empty('📋', ar ? 'לא קיימות הזמנות עבודה' : 'No work orders yet', `<button class="btn compact" data-action="open-work-order">${esc(addLabel)}</button>`)}</section>${woPager}`;
  }

  function workOrderRow(order) {
    const ar = data.settings.lang === 'ar';
    const folderName = `הזמנות עבודה`;
    const fileName = `${order.country || '—'} - ${order.date}`;
    return `<div class="payment-row work-order-row">
      <div class="wo-info">
        <div class="activity-title">📋 ${esc(order.country || '—')} · ${esc(shortDate(order.date))}</div>
        <div class="activity-meta">${esc(ar ? 'מסמכים' : 'Folder')}: <span class="wo-folder">${esc(folderName)}</span> · ${esc(fileName)}</div>
        <div class="activity-meta"><strong>${esc(money(order.amount))}</strong>${order.provider ? ` · <span class="tag yellow">${esc(providerLabel(order.provider))}</span>` : ''}</div>
      </div>
      <div class="wo-actions">
        <span class="${order.paid ? 'tag green' : 'tag yellow'}">${esc(order.paid ? (ar ? 'مدفوع ✓' : 'Paid ✓') : (ar ? 'غير مدفوع ◷' : 'Unpaid ◷'))}</span>
        <button class="btn compact ${order.paid ? 'secondary' : 'tone-yellow'}" data-action="work-order-toggle" data-id="${esc(order.id)}">${esc(order.paid ? (ar ? 'تسجيل كغير مدفوع' : 'Mark unpaid') : (ar ? 'تسجيل كمدفوع' : 'Mark paid'))}</button>
        ${order.url ? `<a class="btn compact secondary" href="${esc(order.url)}" target="_blank" rel="noopener">${ar ? 'فتح الملف' : 'Open file'}</a>` : ''}
        <button class="btn compact secondary" data-action="open-work-order" data-id="${esc(order.id)}">✎</button>
        <button class="btn compact danger" data-action="confirm-delete" data-kind="workorder" data-id="${esc(order.id)}">×</button>
      </div>
    </div>`;
  }

  function paymentRow(event) {
    return `<div class="payment-row"><div><div class="activity-title">${activityParts(event, false).title}</div><div class="activity-meta">${activityParts(event, false).meta}</div></div><span class="payment-date">${esc(shortDate(event.date))}</span><strong class="event-amount">${esc(money(event.amount))}</strong><span class="${event.paid ? 'tag green' : 'tag yellow'}">${esc(event.paid ? t('paid') : t('unpaid'))}</span><button class="btn compact ${event.paid ? 'secondary' : 'tone-yellow'}" data-action="payment-toggle" data-id="${event.id}">${esc(event.paid ? t('markUnpaid') : t('markPaid'))}</button></div>`;
  }

  function reportRow(event) {
    return `<div class="payment-row"><div><div class="activity-title">${activityParts(event, false).title}</div><div class="activity-meta">${activityParts(event, false).meta}</div></div><span class="payment-date">${esc(shortDate(event.date))}</span></div>`;
  }

  /* ── ملفات التصاميم: every PDF/PNG downloaded from التصاميم is kept here, one folder each for קבלה / חשבון / הצעות ── */
  const DESIGN_KINDS = ['receipt', 'invoice', 'quote'];
  function dfLabel(kind) {
    const ar = data.settings.lang === 'ar';
    return ({ receipt: ar ? 'קבלות (إيصالات)' : 'Receipts', invoice: ar ? 'חשבונות (فواتير)' : 'Invoices', quote: ar ? 'הצעות מחיר (عروض أسعار)' : 'Quotes' })[kind] || kind;
  }
  function dfFolderName(kind) { return ({ receipt: 'קבלות', invoice: 'חשבונות', quote: 'הצעות' })[kind] || kind; }
  function designFoldersHtml() {
    const ar = data.settings.lang === 'ar';
    const designCards = DESIGN_KINDS.map((kind) => {
      const n = data.designFiles.filter((f) => f.kind === kind).length;
      return `<button class="lecture-folder-card" data-action="open-design-folder" data-kind="${kind}"><span class="folder-icon" aria-hidden="true">🧾</span><span class="folder-copy"><span class="folder-title">${esc(dfLabel(kind))}</span><span class="folder-meta">PDF · PNG</span></span><span class="folder-open">${n} ${esc(t('total'))} ←</span></button>`;
    }).join('');
    const woCount = Array.isArray(data.workOrders) ? data.workOrders.length : 0;
    const woCard = `<button class="lecture-folder-card" data-action="open-workorder-folder"><span class="folder-icon" aria-hidden="true">📋</span><span class="folder-copy"><span class="folder-title">הזמנות עבודה</span><span class="folder-meta">${ar ? 'ملفات הזמנות العمل' : 'Work order files'}</span></span><span class="folder-open">${woCount} ${esc(t('total'))} ←</span></button>`;
    return `<h2 class="section-title" style="margin:6px 0 10px">${ar ? 'ملفات التصاميم' : 'Design files'}</h2><section class="lecture-folders" style="margin-bottom:22px">${designCards}</section><h2 class="section-title" style="margin:6px 0 10px">הזמנות עבודה</h2><section class="lecture-folders" style="margin-bottom:22px">${woCard}</section><h2 class="section-title" style="margin:6px 0 10px">${ar ? 'مستندات المدارس' : 'School documents'}</h2>`;
  }
  function designFolderView() {
    const kind = state.docDesignKind;
    const files = data.designFiles.filter((f) => f.kind === kind);
    const rows = files.map((f) => `<div class="document-row"><div><div class="document-name">${esc(f.name)}</div><div class="document-sub">${esc(shortDate(f.date))} · ${esc(String(f.ext || '').toUpperCase())}</div></div><span class="tag">${esc(String(f.ext || '').toUpperCase())}</span><div class="inline-actions">${f.url ? `<a class="btn compact secondary" href="${esc(f.url)}" target="_blank" rel="noopener">${esc(t('openFile'))}</a>` : ''}<button class="btn compact danger" data-action="confirm-delete" data-kind="designfile" data-event-id="" data-id="${esc(f.id)}">×</button></div></div>`).join('');
    return `<div class="page-head media-detail-head"><div><button class="back-link" data-action="close-design-folder">← ${esc(t('documents'))}</button><h1>${esc(dfLabel(kind))}</h1><p class="page-subtitle">${files.length} ${esc(t('total'))}</p></div></div><section class="card card-pad documents-list">${files.length ? rows : empty('▧', t('noItems'), '')}</section>`;
  }

  function workOrderFolderView() {
    const ar = data.settings.lang === 'ar';
    const orders = Array.isArray(data.workOrders) ? data.workOrders : [];
    const rows = orders.slice().sort((a, b) => b.date.localeCompare(a.date)).map((o) => {
      const paidTag = `<span class="${o.paid ? 'tag green' : 'tag yellow'}">${esc(o.paid ? (ar ? 'مدفوع ✓' : 'Paid ✓') : (ar ? 'غير مدفوع' : 'Unpaid'))}</span>`;
      const openBtn = o.url ? `<a class="btn compact secondary" href="${esc(o.url)}" target="_blank" rel="noopener">${ar ? 'فتح الملف' : 'Open file'}</a>` : `<span class="document-status">${ar ? 'لا يوجد ملف' : 'No file'}</span>`;
      return `<div class="document-row"><div><div class="document-name">📋 ${esc(o.country || '—')} · ${esc(shortDate(o.date))}</div><div class="document-sub">${esc(money(o.amount))} · ${o.fileName || (ar ? 'لم يُرفع ملف' : 'No file uploaded')}</div></div>${paidTag}<div class="inline-actions">${openBtn}<button class="btn compact danger" data-action="confirm-delete" data-kind="workorder" data-id="${esc(o.id)}">×</button></div></div>`;
    }).join('');
    return `<div class="page-head media-detail-head"><div><button class="back-link" data-action="close-workorder-folder">← ${esc(t('documents'))}</button><h1>הזמנות עבודה</h1><p class="page-subtitle">${orders.length} ${esc(t('total'))}</p></div><div class="head-actions"><button class="btn" data-action="open-work-order">הזמנה חדשה 💸</button></div></div><section class="metrics" style="margin-bottom:18px">${metric(ar ? 'الإجمالي' : 'Total', String(orders.length))}${metric(ar ? 'مدفوع' : 'Paid', String(orders.filter((o) => o.paid).length))}${metric(ar ? 'غير مدفوع' : 'Unpaid', String(orders.filter((o) => !o.paid).length))}</section><section class="card card-pad documents-list">${rows || empty('📋', ar ? 'לא קיימות הזמנות עבודה' : 'No work orders yet', '')}</section>`;
  }

  function documentsPage() {
    if (state.docDesignKind) return designFolderView();
    if (state.docWorkOrderFolder) return workOrderFolderView();
    const allDocs = data.events.flatMap((event) => docsFor(event).map((doc) => ({ event, doc })));
    const counts = { quote: 0, invoice: 0, receipt: 0, workOrder: 0, other: 0 };
    allDocs.forEach(({ doc }) => { counts[doc.type] = (counts[doc.type] || 0) + 1; });

    /* ── Detail view: a single school's documents ── */
    if (state.docSchoolId) {
      const selectedSchool = data.schools.find((s) => s.id === state.docSchoolId);
      const schoolDocs = allDocs.filter(({ event }) => {
        const s = schoolFor(event);
        return (s?.id || '__none__') === state.docSchoolId;
      });
      const locality = selectedSchool ? (selectedSchool.country || selectedSchool.town || '—') : '—';
      const docCounts = { quote: 0, invoice: 0, receipt: 0, workOrder: 0, other: 0 };
      schoolDocs.forEach(({ doc }) => { docCounts[doc.type] = (docCounts[doc.type] || 0) + 1; });
      return `<div class="page-head media-detail-head"><div><button class="back-link" data-action="close-doc-school">← ${esc(t('documents'))}</button><p class="eyebrow">🏫 ${esc(locality)}</p><h1>${esc(selectedSchool?.name || '—')}</h1><p class="page-subtitle">${schoolDocs.length} ${esc(t('total'))}</p></div><div class="head-actions"><button class="btn" data-action="open-document">＋ ${esc(t('addDocument'))}</button></div></div><section class="metrics" style="margin-bottom:18px">${metric(t('total'), String(schoolDocs.length))}${metric(t('quote'), String(docCounts.quote || 0))}${metric(t('invoice'), String(docCounts.invoice || 0))}${metric(t('workOrder'), String(docCounts.workOrder || 0))}</section><p class="help" style="margin:0 0 12px">${esc(t('uploadNames'))}</p><section class="card card-pad documents-list">${schoolDocs.length ? schoolDocs.map(documentRow).join('') : empty('▧', t('noItems'), `<button class="btn compact" data-action="open-document">＋ ${esc(t('addDocument'))}</button>`)}</section>`;
    }

    /* ── Folder list view: one card per school ── */
    const filter = typeof state.docFilter === 'string' ? { query: '', type: state.docFilter } : state.docFilter;
    /* Build school groups from all docs (unfiltered by type for folder view) */
    const schoolGroups = new Map();
    allDocs.forEach(({ event, doc }) => {
      const school = schoolFor(event);
      const schoolId = school?.id || '__none__';
      if (!schoolGroups.has(schoolId)) schoolGroups.set(schoolId, { school, items: [], counts: { quote: 0, invoice: 0, receipt: 0, workOrder: 0, other: 0 } });
      schoolGroups.get(schoolId).items.push({ event, doc });
      const sc = schoolGroups.get(schoolId).counts;
      sc[doc.type] = (sc[doc.type] || 0) + 1;
    });
    /* Apply search/country filter to school groups */
    const filteredGroups = [...schoolGroups.values()].filter(({ school }) =>
      (!filter.query || (school?.name || '').toLowerCase().includes(filter.query.toLowerCase())) &&
      (!filter.country || (school?.country || school?.town || '') === filter.country)
    );
    const foldersHtml = filteredGroups.map(({ school, items, counts: sc }) => {
      const loc = school ? esc(school.country || school.town || '—') : '—';
      const schoolId = school?.id || '__none__';
      const metaParts = [
        sc.quote ? `${sc.quote} ${esc(t('quote'))}` : '',
        sc.invoice ? `${sc.invoice} ${esc(t('invoice'))}` : '',
        sc.workOrder ? `${sc.workOrder} ${esc(t('workOrder'))}` : '',
        sc.receipt ? `${sc.receipt} ${esc(t('receipt'))}` : '',
        sc.other ? `${sc.other} ${esc(t('otherDocument'))}` : ''
      ].filter(Boolean).join(' · ') || `${items.length} ${esc(t('total'))}`;
      return `<button class="lecture-folder-card" data-action="open-doc-school" data-school-id="${esc(schoolId)}"><span class="folder-icon" aria-hidden="true">▧</span><span class="folder-copy"><span class="folder-title">${esc(school?.name || '—')}</span><span class="folder-sub">📍 ${loc}</span><span class="folder-meta">${metaParts}</span></span><span class="folder-open">${items.length} ${esc(t('total'))} ←</span></button>`;
    }).join('');
    return `<div class="page-head"><div><h1>${esc(t('documents'))} 📁</h1><p class="page-subtitle">${allDocs.length} ${esc(t('total'))}</p></div><div class="head-actions"><button class="btn" data-action="open-document">＋ ${esc(t('addDocument'))}</button></div></div><section class="metrics" style="margin-bottom:18px">${metric(t('total'), String(allDocs.length))}${metric(t('quote'), String(counts.quote || 0))}${metric(t('invoice'), String(counts.invoice || 0))}${metric(t('workOrder'), String(counts.workOrder || 0))}</section>${designFoldersHtml()}<form class="filter-bar card" data-form="document-filter"><div class="field"><label>${esc(t('schoolName'))}</label><input name="query" value="${esc(filter.query)}" placeholder="${esc(t('search'))}"></div><div class="field"><label>${esc(t('country'))}</label><input name="country" value="${esc(filter.country)}" placeholder="${esc(t('country'))}"></div><button class="btn secondary" type="submit">${esc(t('filters'))}</button></form><section class="lecture-folders">${filteredGroups.length ? foldersHtml : empty('▧', t('noItems'), `<button class="btn compact" data-action="open-document">＋ ${esc(t('addDocument'))}</button>`)}</section>`;
  }

  function documentRow({ event, doc }) {
    const filename = doc.fileName || t('noFileAttached');
    return `<div class="document-row"><div><div class="document-name">${esc(doc.name || t(doc.type === 'other' ? 'otherDocument' : doc.type))}</div><div class="document-sub">${esc(schoolFor(event)?.name || '—')} · ${esc(shortDate(event.date))}<br>${esc(filename)}</div></div><span class="tag">${esc(t(doc.type === 'other' ? 'otherDocument' : doc.type))}</span><span class="document-status">${esc(doc.done ? t('checked') : t('missing'))}</span><label class="checkbox-line"><input type="checkbox" data-change="doc-done" data-event-id="${event.id}" data-doc-id="${doc.id}" ${doc.done ? 'checked' : ''}> ${esc(t('checked'))}</label><div class="inline-actions">${doc.driveId ? `<a class="btn compact secondary" href="${esc(doc.url)}" target="_blank" rel="noopener">${esc(t('openFile'))}</a>` : ''}<button class="btn compact secondary" data-action="choose-document-file" data-event-id="${event.id}" data-doc-id="${doc.id}">↑ ${esc(t('uploadFile'))}</button><button class="btn compact danger" data-action="confirm-delete" data-kind="document" data-event-id="${event.id}" data-id="${doc.id}">×</button></div></div>`;
  }

  function mediaPage() {
    const photoCount = data.media.filter((item) => item.kind !== 'video').length;
    const videoCount = data.media.filter((item) => item.kind === 'video').length;
    const selectedEvent = findEvent(state.mediaEventId);
    if (!selectedEvent) {
      const filter = state.mediaFilter;
      const folders = data.events.filter((event) => { const school = schoolFor(event); return !event.simpleEvent && (!filter.query || (school?.name || '').toLowerCase().includes(filter.query.toLowerCase())) && (!filter.country || (school?.country || school?.town || '') === filter.country) && (!filter.stage || filter.stage === (event.stage || 'elementary')) && (!filter.provider || filter.provider === (event.provider || 'national')); }).slice().sort((a, b) => `${b.date || ''}${b.time || ''}`.localeCompare(`${a.date || ''}${a.time || ''}`));
      return `<div class="page-head"><div><h1>${esc(t('media'))} 📸</h1><p class="page-subtitle">${esc(t('mediaFolderHint'))}</p></div></div><section class="metrics" style="margin-bottom:18px">${metric(t('lectureFolders'), String(folders.length))}${metric(t('photos'), String(photoCount))}${metric(t('videos'), String(videoCount))}${metric(t('total'), String(data.media.length))}</section><form class="filter-bar card" data-form="media-filter"><div class="field"><label>${esc(t('schoolName'))}</label><input name="query" value="${esc(filter.query)}" placeholder="${esc(t('search'))}"></div><div class="field"><label>${esc(t('country'))}</label><input name="country" value="${esc(filter.country)}" placeholder="${esc(t('country'))}"></div><div class="field filter-short"><label>${esc(t('stage'))}</label><select name="stage"><option value="">${esc(t('all'))}</option>${option('elementary', t('elementary'), filter.stage)}${option('middle', t('middle'), filter.stage)}${option('high', t('high'), filter.stage)}${option('parents', t('parents'), filter.stage)}${option('women', t('women'), filter.stage)}</select></div><div class="field filter-short"><label>${esc(t('provider'))}</label><select name="provider"><option value="">${esc(t('all'))}</option>${option('national', providerLabel('national'), filter.provider)}${option('gefen', providerLabel('gefen'), filter.provider)}</select></div><button class="btn secondary" type="submit">${esc(t('filters'))}</button></form><section class="lecture-folders">${folders.length ? folders.map(mediaFolderCard).join('') : empty('▣', t('noEvents'))}</section>`;
    }
    const school = schoolFor(selectedEvent);
    const locality = school?.country || school?.town || '—';
    const items = data.media.filter((item) => item.eventId === selectedEvent.id);
    const eventPhotos = items.filter((item) => item.kind !== 'video').length;
    const eventVideos = items.filter((item) => item.kind === 'video').length;
    return `<div class="page-head media-detail-head"><div><button class="back-link" data-action="close-media-folder">← ${esc(t('backToLectures'))}</button><p class="eyebrow">${esc(t('lectureFolder'))}</p><h1>${esc(eventName(selectedEvent))}</h1><p class="page-subtitle">${esc(school?.name || '—')} · ${esc(locality)} · ${esc(shortDate(selectedEvent.date))}</p></div></div><section class="metrics" style="margin-bottom:18px">${metric(t('photos'), String(eventPhotos))}${metric(t('videos'), String(eventVideos))}${metric(t('total'), String(items.length))}</section><section class="card card-pad"><div class="media-upload"><div><div class="section-title"><h2>${esc(t('addMediaFromDevice'))}</h2></div><small class="help">${esc(t('mediaNote'))}</small></div><button class="btn" data-action="choose-event-media">＋ ${esc(t('addMedia'))}</button><input id="media-files" data-event-id="${esc(selectedEvent.id)}" class="sr-only" type="file" accept="image/*,video/*" multiple></div></section><section class="media-grid">${items.length ? items.map(mediaCard).join('') : empty('📷', t('noMediaForLecture'))}</section>`;
  }

  function mediaFolderCard(event) {
    const school = schoolFor(event);
    const locality = school?.country || school?.town || '—';
    const items = data.media.filter((item) => item.eventId === event.id);
    const photos = items.filter((item) => item.kind !== 'video').length;
    const videos = items.filter((item) => item.kind === 'video').length;
    return `<button class="lecture-folder-card" data-action="open-media-folder" data-event-id="${esc(event.id)}"><span class="folder-icon" aria-hidden="true">▰</span><span class="folder-copy"><span class="folder-title">${esc(eventName(event))}</span><span class="folder-sub">${esc(school?.name || '—')} · ${esc(locality)}</span><span class="folder-meta">${esc(shortDate(event.date))} · ${photos} ${esc(t('photos'))} · ${videos} ${esc(t('videos'))}</span></span><span class="folder-open">${esc(t('openFolder'))} ←</span></button>`;
  }

  function mediaCard(item) {
    const event = data.events.find((entry) => entry.id === item.eventId);
    return `<figure class="media-card"><a class="media-thumb" href="${esc(item.url)}" target="_blank" rel="noopener" aria-label="${esc(t('openFile'))}"><span class="media-placeholder">${item.kind === 'video' ? '🎬' : '🖼️'}</span><img data-thumb="${esc(item.driveId)}" alt="${esc(item.name)}" hidden>${item.kind === 'video' ? '<span class="media-play">▶</span>' : ''}</a><figcaption class="media-body"><div class="media-title">${esc(item.name)}</div><div class="media-sub">${esc(event ? `${schoolFor(event)?.name || '—'} · ${shortDate(event.date)}` : '—')}</div><button class="delete-link" data-action="confirm-delete" data-kind="media" data-id="${item.id}">${esc(t('delete'))}</button></figcaption></figure>`;
  }

  /* ══════════════════════════════════════
     DESIGNS — PSD editor via Photopea
     ══════════════════════════════════════ */
  function designsPage() {
    const arabic = data.settings.lang === 'ar';

    /* ── Photopea editor open ── */
    if (state.designEditorId) {
      const design = data.designs.find((d) => d.id === state.designEditorId);
      if (!design) { state.designEditorId = ''; render(); return; }
      return `
        <div class="page-head media-detail-head" style="margin-bottom:10px">
          <div>
            <button class="back-link" data-action="close-design-editor">← ${esc(t('designs'))}</button>
            <h1 style="font-size:1.1rem;margin-top:4px">${esc(design.name)}</h1>
          </div>
          <div class="head-actions" style="gap:6px;flex-wrap:wrap">
            <button class="btn compact secondary" data-action="export-design" data-format="png" data-id="${design.id}">↓ PNG</button>
            <button class="btn compact secondary" data-action="export-design" data-format="jpg" data-id="${design.id}">↓ JPG</button>
            <button class="btn compact secondary" data-action="export-design" data-format="psd" data-id="${design.id}">↓ PSD</button>
          </div>
        </div>
        <div class="design-editor-wrap card">
          <iframe
            id="photopea-frame"
            class="design-iframe"
            src="https://www.photopea.com"
            allow="clipboard-read; clipboard-write"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads allow-modals"
          ></iframe>
        </div>
        <p class="help" style="margin:8px 0 0;text-align:center">${esc(t('designNote'))}</p>
      `;
    }

    /* ── Design list ── */
    const cards = data.designs.map((design) => {
      const date = design.createdAt ? new Date(design.createdAt).toLocaleDateString(arabic ? 'ar-IL' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
      const thumb = design.thumb
        ? `<img class="design-thumb-img" src="${esc(design.thumb)}" alt="${esc(design.name)}">`
        : `<div class="design-thumb-placeholder">✦ PSD</div>`;
      return `
        <div class="design-card card">
          <div class="design-thumb">${thumb}</div>
          <div class="design-card-body">
            <div class="design-card-name">${esc(design.name)}</div>
            <div class="design-card-meta">${date}${design.fileSize ? ` · ${(design.fileSize / 1024 / 1024).toFixed(1)} MB` : ''}</div>
            <div class="design-card-actions">
              <button class="btn compact" data-action="open-design-editor" data-id="${esc(design.id)}">${esc(t('openEditor'))}</button>
              <button class="btn compact secondary" data-action="export-design" data-format="png" data-id="${esc(design.id)}">PNG</button>
              <button class="btn compact danger" data-action="confirm-delete" data-kind="design" data-id="${esc(design.id)}">×</button>
            </div>
          </div>
        </div>`;
    }).join('');

    return `
      <div class="page-head">
        <div>
          <h1>${esc(t('designs'))} ✦</h1>
          <p class="page-subtitle">${esc(t('designsHint'))}</p>
        </div>
        <div class="head-actions">
          <label class="btn" style="cursor:pointer">
            ＋ ${esc(t('uploadPsd'))}
            <input type="file" id="psd-upload-input" accept=".psd,.psb,.png,.jpg,.webp,.svg,.pdf" class="sr-only" data-action="upload-psd">
          </label>
        </div>
      </div>
      <section class="metrics" style="margin-bottom:16px">
        ${metric(t('designs'), String(data.designs.length))}
        ${metric('PSD', String(data.designs.filter((d) => d.ext === 'psd').length))}
        ${metric('PNG/JPG', String(data.designs.filter((d) => d.ext !== 'psd').length))}
      </section>
      ${data.designs.length
        ? `<div class="design-grid">${cards}</div>`
        : `<section class="card card-pad" style="text-align:center;padding:40px 20px">
            <div style="font-size:3rem;margin-bottom:12px">✦</div>
            <p style="font-weight:700;margin-bottom:8px">${esc(t('noDesigns'))}</p>
            <p class="help" style="margin-bottom:16px">${esc(t('designNote'))}</p>
            <label class="btn" style="cursor:pointer;display:inline-flex">
              ＋ ${esc(t('uploadPsd'))}
              <input type="file" accept=".psd,.psb,.png,.jpg,.webp,.svg,.pdf" class="sr-only" data-action="upload-psd">
            </label>
          </section>`
      }`;
  }

  /* Send a file into the Photopea iframe via postMessage */
  function photopeaSendFile(design) {
    const frame = document.getElementById('photopea-frame');
    if (!frame) return;
    /* Wait for Photopea to signal it's ready, then send the file */
    const send = () => {
      if (!design.dataUrl) return;
      const byteStr = atob(design.dataUrl.split(',')[1]);
      const ab = new ArrayBuffer(byteStr.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteStr.length; i++) ia[i] = byteStr.charCodeAt(i);
      /* Photopea API: open file */
      frame.contentWindow.postMessage({ photopea: true, type: 'open', data: ab, name: design.name + (design.ext ? '.' + design.ext : '.psd') }, '*');
    };
    /* Poll until ready */
    let tries = 0;
    const poll = setInterval(() => {
      tries++;
      if (tries > 60) { clearInterval(poll); return; }
      try { frame.contentWindow.postMessage({ photopea: true, type: 'ready' }, '*'); } catch (e) { /* ignore */ }
    }, 500);
    /* Listen for ready reply */
    const onMsg = (e) => {
      if (e.data && e.data.photopea && e.data.type === 'ready') {
        clearInterval(poll);
        window.removeEventListener('message', onMsg);
        setTimeout(send, 300);
      }
      /* Listen for export reply */
      if (e.data instanceof ArrayBuffer || (e.data && e.data.type === 'export')) {
        const blob = e.data instanceof ArrayBuffer ? new Blob([e.data]) : new Blob([e.data.data]);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = design.name + '.psd'; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
      }
    };
    window.addEventListener('message', onMsg);
  }

  /* Read a file into base64 dataUrl (chunked for large files) */
  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = () => reject(new Error('Read failed'));
      reader.readAsDataURL(file);
    });
  }

  /* Upload PSD from device */
  async function handlePsdUpload(file) {
    if (!file) return;
    const ext = file.name.split('.').pop().toLowerCase();
    const name = file.name.replace(/\.[^.]+$/, '');
    const dataUrl = await fileToDataUrl(file);
    const design = {
      id: id('design'),
      name,
      ext,
      fileSize: file.size,
      dataUrl,       /* stored locally in JS memory / data */
      thumb: null,
      createdAt: Date.now(),
    };
    /* Generate thumb if image type */
    if (['png', 'jpg', 'jpeg', 'webp'].includes(ext)) {
      design.thumb = dataUrl;
    }
    if (!Array.isArray(data.designs)) data.designs = [];
    data.designs.unshift(design);
    commit(t('designsHint'));
    state.designEditorId = design.id;
    render();
    /* Auto-open in Photopea after render */
    setTimeout(() => photopeaSendFile(design), 800);
  }

  /* Export from Photopea */
  function exportDesign(designId, format) {
    const frame = document.getElementById('photopea-frame');
    if (!frame) {
      /* Not in editor — open editor first */
      state.designEditorId = designId;
      render();
      return;
    }
    const script = format === 'psd'
      ? `app.activeDocument.saveToOE("psd");`
      : `app.activeDocument.saveToOE("${format}");`;
    frame.contentWindow.postMessage(script, '*');
    /* Listen for exported data */
    const design = data.designs.find((d) => d.id === designId);
    const handler = (e) => {
      if (e.data instanceof ArrayBuffer) {
        window.removeEventListener('message', handler);
        const blob = new Blob([e.data]);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = (design?.name || 'design') + '.' + format;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 3000);
      }
    };
    window.addEventListener('message', handler);
  }

  function reportsPage() {
    const filter = state.reportFilter;
    const events = activeEvents().filter((event) => !event.simpleEvent && (!filter.year || event.date?.startsWith(filter.year)) && (!filter.month || event.date?.startsWith(`${filter.year || new Date().getFullYear()}-${filter.month}`)) && (!filter.date || event.date === filter.date));
    const allOrders = Array.isArray(data.workOrders) ? data.workOrders : [];
    const filteredOrders = allOrders.filter((o) => (!filter.year || o.date?.startsWith(filter.year)) && (!filter.month || o.date?.startsWith(`${filter.year || new Date().getFullYear()}-${pad(Number(filter.month))}`)) && (!filter.date || o.date === filter.date) && (!filter.paid || (filter.paid === 'paid') === Boolean(o.paid)));
    const total = filteredOrders.reduce((sum, o) => sum + Number(o.amount || 0), 0);
    const paid = filteredOrders.filter((o) => o.paid).reduce((sum, o) => sum + Number(o.amount || 0), 0);
    const percent = total ? Math.round((paid / total) * 100) : 0;
    const bySchool = data.schools.map((school) => ({ school, count: eventCount(school.id) })).filter((item) => item.count).sort((a, b) => b.count - a.count).slice(0, 5);
    const max = bySchool[0]?.count || 1;
    const currentYear = new Date().getFullYear();
    const monthly = Array.from({ length: 12 }, (_, index) => events.filter((event) => event.date?.startsWith(`${currentYear}-${pad(index + 1)}`)).length);
    const maxMonth = Math.max(1, ...monthly);
    const sortedEvents = events.slice().sort((a, b) => state.reportSort === 'oldest' ? `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`) : `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));
    const { slice: reportSlice, pagerHtml: reportPager } = paginate(sortedEvents, state.reportPage, 'reportPage');
    return `<div class="page-head"><div><h1>التقارير📊</h1></div></div><form class="filter-bar card" data-form="report-filter"><div class="field"><label>السنة</label><input name="year" type="number" min="2000" max="2100" value="${esc(filter.year)}" placeholder="${currentYear}"></div><div class="field"><label>الشهر</label><input name="month" type="number" min="1" max="12" value="${esc(filter.month)}"></div><div class="field"><label>التاريخ</label><input name="date" type="date" value="${esc(filter.date)}"></div><div class="field filter-short"><label>${esc(t('paymentStatus'))}</label><select name="paid"><option value="">${esc(t('all'))}</option>${option('paid', t('paid'), filter.paid)}${option('unpaid', t('unpaid'), filter.paid)}</select></div><button class="btn secondary" type="submit">${esc(t('filters'))}</button></form><section class="card card-pad"><div class="section-title"><h2>${esc(t('paymentState'))}</h2></div><div class="donut-wrap"><div class="donut" style="--paid-percent:${percent}%" data-value="${percent}%"></div><div class="legend"><span><i style="background:var(--green)"></i>${esc(t('paid'))}: <b dir="ltr">${esc(money(paid))}</b></span><span><i style="background:var(--red)"></i>${esc(t('unpaid'))}: <b dir="ltr">${esc(money(total - paid))}</b></span></div></div></section><section class="card card-pad" style="margin-top:18px"><div class="section-title"><h2>${esc(t('monthlyActivity'))}</h2></div><div class="month-bars">${monthly.map((count, index) => `<div class="month-bar" style="--h:${(count / maxMonth) * 100}"><span>${index + 1}</span></div>`).join('')}</div></section><section class="card card-pad" style="margin-top:18px"><div class="section-title"><h2>${esc(t('latestActivity'))}</h2><button class="btn compact secondary" data-action="toggle-report-sort">${state.reportSort === 'newest' ? '↓ الأحدث أولاً' : '↑ الأقدم أولاً'}</button></div><div class="documents-list">${sortedEvents.length ? reportSlice.map(reportRow).join('') : empty('◔', t('noItems'))}</div>${reportPager}</section>`;
  }

  function settingsPage() {
    const sizes = ['fontNormal', 'fontLarge', 'fontXLarge'];
    return `<div class="page-head"><div><p class="eyebrow">${esc(t('settings'))}</p><h1>${esc(t('settings'))}</h1><p class="page-subtitle">${esc(t('private'))}</p></div></div><section class="settings-grid"><div class="card card-pad"><div class="setting-row"><div><div class="setting-title">${esc(t('languageName'))}</div><div class="setting-copy">${esc(t('language'))}</div></div><button class="btn secondary compact" data-action="toggle-language">${esc(t('language'))}</button></div><div class="setting-row"><div><div class="setting-title">${esc(t('theme'))}</div><div class="setting-copy">${data.settings.theme === 'dark' ? '☾' : '☀'}</div></div><button class="switch ${data.settings.theme === 'dark' ? 'on' : ''}" aria-label="${esc(t('theme'))}" data-action="toggle-theme"></button></div><div class="setting-row"><div><div class="setting-title">${esc(t('textSize'))}</div><div class="setting-copy">${esc(t(sizes[data.settings.textSize] || 'fontNormal'))}</div></div><button class="btn secondary compact" data-action="increase-font">A+</button></div></div><div class="card card-pad"><div class="section-title"><h2>${esc(t('data'))}</h2></div><div class="setting-row"><div><div class="setting-title">${esc(t('export'))}</div><div class="setting-copy">${esc(t('exportHint'))}</div></div><button class="btn secondary compact" data-action="export-data">↓ ${esc(t('export'))}</button></div><div class="setting-row"><div><div class="setting-title">${esc(t('import'))}</div><div class="setting-copy">${esc(t('importHint'))}</div></div><button class="btn secondary compact" data-action="choose-import">↑ ${esc(t('import'))}</button><input id="import-file" class="sr-only" type="file" accept="application/json,.json"></div><div class="setting-row"><div><div class="setting-title">${esc(t('reset'))}</div><div class="setting-copy">${esc(t('resetHint'))}</div></div><button class="btn danger compact" data-action="confirm-reset">${esc(t('reset'))}</button></div></div><div class="card card-pad"><div class="section-title"><h2>${esc(t('drive'))}</h2></div><div class="setting-row"><div><div class="setting-title">${esc(t('lastSaved'))}</div><div class="setting-copy">${esc(sync.savedAt ? new Date(sync.savedAt).toLocaleString(locale()) : '—')}</div></div><button class="btn secondary compact" data-action="reload-data">↻ ${esc(t('reload'))}</button></div>${legacyData() ? `<div class="setting-row"><div class="setting-title">${esc(t('oldCopy'))}</div><div class="inline-actions"><button class="btn secondary compact" data-action="move-old">${esc(t('moveOld'))}</button><button class="btn danger compact" data-action="delete-old">${esc(t('delete'))}</button></div></div>` : ''}<div class="setting-row"><button class="btn secondary compact" data-action="logout">${esc(t('logout'))}</button></div><div class="setting-row"><a class="btn compact" href="${esc(sync.folderUrl)}" target="_blank" rel="noopener">${esc(t('openDrive'))}</a></div></div></section>`;
  }

  function page() {
    return ({ home: homePage, daily: dailyPage, calendar: calendarPage, schools: schoolsPage, events: eventsPage, payments: paymentsPage, documents: documentsPage, media: mediaPage, designs: invoicesPage, reports: reportsPage, settings: settingsPage }[state.view] || homePage)();
  }

  function modalMarkup() {
    if (!state.modal) return '';
    const modal = state.modal;
    let body = '';
    if (modal.type === 'school') body = schoolModal(modal.id);
    if (modal.type === 'event') body = eventModal(modal.id, modal.date);
    if (modal.type === 'simple-event') body = simpleEventModal(modal.id, modal.date);
    if (modal.type === 'task') body = taskModal(modal.date);
    if (modal.type === 'document') body = documentModal(modal.eventId);
    if (modal.type === 'work-order') body = workOrderModal(modal.id);
    if (modal.type === 'confirm') body = confirmModal(modal);
    return `<div class="modal-layer" data-action="modal-layer"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">${body}</div></div>`;
  }

  function modalHeader(title) {
    return `<div class="modal-header"><h2 id="modal-title">${esc(title)}</h2><button class="modal-close" aria-label="${esc(t('close'))}" data-action="close-modal">×</button></div>`;
  }

  function schoolModal(schoolId) {
    const school = data.schools.find((item) => item.id === schoolId) || {};
    return `${modalHeader(school.id ? t('schoolDetails') : t('addSchool'))}<form data-form="school" data-id="${esc(school.id || '')}"><div class="field-grid two"><div class="field"><label>${esc(t('schoolName'))}</label><input required name="name" value="${esc(school.name || '')}"></div><div class="field"><label>${esc(t('country'))}</label><input name="country" value="${esc(school.country || school.town || '')}"></div><div class="field full"><label>${esc(t('address'))}</label><input name="address" value="${esc(school.address || '')}"></div><div class="field"><label>${esc(t('contact'))}</label><input name="contact" value="${esc(school.contact || '')}"></div><div class="field"><label>${esc(t('phone'))}</label><input name="phone" type="tel" inputmode="tel" dir="ltr" value="${esc(school.phone || '')}"></div><div class="field"><label>${esc(t('teacher'))}</label><input name="teacher" value="${esc(school.teacher || '')}"></div><div class="field"><label>${esc(t('teacherPhone'))}</label><input name="teacherPhone" type="tel" inputmode="tel" dir="ltr" value="${esc(school.teacherPhone || '')}"></div><div class="field full"><label>${esc(t('map'))}</label><input name="map" type="url" dir="ltr" placeholder="https:\/\/..." value="${esc(school.map || '')}"></div><div class="field full"><label>${esc(t('notes'))}</label><textarea name="notes">${esc(school.notes || '')}</textarea></div></div><div class="modal-error" aria-live="polite"></div><div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${esc(t('cancel'))}</button><button type="submit" class="btn">${esc(t('save'))}</button></div></form>`;
  }

  function lectureDocumentRow() {
    const docTypes = ['quote', 'invoice', 'receipt', 'workOrder'];
    return `<div class="lecture-document-row" data-lecture-document-row><select name="lectureDocumentType" aria-label="${esc(t('documentType'))}">${docTypes.map((type) => option(type, t(type))).join('')}</select><input name="lectureDocumentFile" type="file" aria-label="${esc(t('chooseFile'))}"><button type="button" class="btn compact danger" data-action="remove-lecture-document" aria-label="${esc(t('removeDocument'))}">×</button></div>`;
  }

  function eventModal(eventId, date) {
    const event = data.events.find((item) => item.id === eventId) || { type: 'lecture', stage: 'elementary', quantity: 1, provider: 'national', date: date || today(), time: '09:00', docs: [] };
    const school = schoolFor(event) || {};
    const mapVal = school.map || '';
    return `${modalHeader(event.id ? t('eventDetails') : t('newEvent'))}<form data-form="event" data-id="${esc(event.id || '')}"><datalist id="school-names">${data.schools.map((item) => `<option value="${esc(item.name)}">`).join('')}</datalist><div class="field-grid two"><div class="field"><label>${esc(t('schoolName'))}</label><input required name="schoolName" list="school-names" value="${esc(school.name || '')}" placeholder="${esc(t('schoolName'))}"></div><div class="field"><label>${esc(t('country'))}</label><input required name="country" value="${esc(school.country || school.town || '')}" placeholder="${esc(t('country'))}"></div><div class="field"><label>${esc(t('stage'))}</label><select name="stage">${['elementary','middle','high','parents','women'].map((item) => option(item, t(item), event.stage)).join('')}</select></div><div class="field"><label>${esc(t('type'))}</label><select name="type">${['lecture','both'].map((item) => option(item, typeLabel(item), event.type)).join('')}</select></div><div class="field"><label>${esc(t('quantity'))}</label><select name="quantity">${[1,2,3,4].map((number) => option(number, number, event.quantity)).join('')}</select></div><div class="field"><label>${esc(t('provider'))}</label><select name="provider">${['national','gefen'].map((item) => option(item, providerLabel(item), event.provider)).join('')}</select></div><div class="field"><label>${esc(t('date'))}</label><input required name="date" type="date" value="${esc(event.date)}"></div><div class="field"><label>${esc(t('time'))}</label><input required name="time" type="time" dir="ltr" value="${esc(event.time)}"></div><div class="field"><label>${esc(t('contact'))}</label><input required name="contact" value="${esc(school.contact || '')}"></div><div class="field"><label>${esc(t('phone'))}</label><input required name="phone" type="tel" inputmode="tel" dir="ltr" value="${esc(school.phone || '')}"></div><div class="field"><label>${esc(t('teacher'))}</label><input required name="teacher" value="${esc(school.teacher || '')}"></div><div class="field"><label>${esc(t('teacherPhone'))}</label><input required name="teacherPhone" type="tel" inputmode="tel" dir="ltr" value="${esc(school.teacherPhone || '')}"></div><div class="field full"><label>${data.settings.lang === 'ar' ? 'رابط الخريطة (اختياري)' : 'Map link (optional)'}</label><input name="map" type="url" dir="ltr" placeholder="https://..." value="${esc(mapVal)}"><small class="help">${data.settings.lang === 'ar' ? 'اتركه فارغًا للفتح بالاسم أو العنوان' : 'Leave empty to open by name or address'}</small></div><div class="field full"><label>${esc(t('documentsFor'))}</label><div class="lecture-document-list" data-lecture-document-list>${lectureDocumentRow()}</div><button class="btn compact secondary" type="button" data-action="add-lecture-document">＋ ${esc(t('addAnotherDocument'))}</button><small class="help">${esc(t('documentRowsHint'))}</small></div></div><div class="modal-error" aria-live="polite"></div><div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${esc(t('cancel'))}</button><button type="submit" class="btn">${esc(t('save'))}</button></div></form>`;
  }

  function simpleEventModal(eventId, date) {
    const event = findEvent(eventId) || { title: '', date: date || today(), time: '09:00' };
    return `${modalHeader(event.id ? t('eventDetails') : t('newSimpleEvent'))}<form data-form="simple-event" data-id="${esc(event.id || '')}"><div class="field-grid two"><div class="field full"><label>${esc(t('simpleEventName'))}</label><input required autofocus name="title" value="${esc(event.title || '')}"></div><div class="field"><label>${esc(t('time'))}</label><input required name="time" type="time" dir="ltr" value="${esc(event.time || '')}"></div><div class="field"><label>${esc(t('date'))}</label><input required name="date" type="date" value="${esc(event.date || '')}"></div></div><div class="modal-error" aria-live="polite"></div><div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${esc(t('cancel'))}</button><button type="submit" class="btn">${esc(t('save'))}</button></div></form>`;
  }

  function workOrderModal(orderId) {
    const ar = data.settings.lang === 'ar';
    const order = (data.workOrders || []).find((o) => o.id === orderId) || { country: '', date: today(), amount: '', paid: false };
    const isEdit = Boolean(order.id);
    const titleText = isEdit ? (ar ? 'تعديل הזמנת עבודה' : 'Edit Work Order') : (ar ? 'הזמנת עבודה חדשה' : 'New Work Order');
    return `${modalHeader(titleText)}<form data-form="work-order" data-id="${esc(order.id || '')}">
      <div class="field-grid two">
        <div class="field"><label>${ar ? 'البلد / المنطقة' : 'Country / Area'}</label><input required name="country" value="${esc(order.country || '')}" placeholder="${ar ? 'اسم البلد' : 'Country name'}"></div>
        <div class="field"><label>${ar ? 'التاريخ' : 'Date'}</label><input required name="date" type="date" value="${esc(order.date || today())}"></div>
        <div class="field"><label>${ar ? 'المبلغ المتفق عليه (₪)' : 'Agreed amount (₪)'}</label><input required name="amount" type="number" min="0" inputmode="decimal" value="${esc(order.amount || '')}"></div>
        <div class="field"><label>${ar ? 'حالة الدفع' : 'Payment status'}</label><select name="paidStatus">${option('unpaid', ar ? 'غير مدفوع' : 'Unpaid', order.paid ? 'paid' : 'unpaid')}${option('paid', ar ? 'مدفوع' : 'Paid', order.paid ? 'paid' : 'unpaid')}</select></div>
        <div class="field"><label>${esc(t('provider'))}</label><select name="provider">${option('national', providerLabel('national'), order.provider || 'national')}${option('gefen', providerLabel('gefen'), order.provider || 'national')}</select></div>
        <div class="field full"><label>${ar ? 'رفع ملف הזמנת עבודה (اختياري)' : 'Upload work order file (optional)'}</label><input name="file" type="file"><small class="help">${ar ? 'يُحفظ تلقائياً داخل مجلد "הזמנות עבודה" باسم: البلد - التاريخ' : 'Saved automatically in folder "הזמנות עבודה" named: Country - Date'}</small></div>
      </div>
      <div class="modal-error" aria-live="polite"></div>
      <div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${ar ? 'إلغاء' : 'Cancel'}</button><button type="submit" class="btn">${ar ? 'حفظ' : 'Save'}</button></div>
    </form>`;
  }

  function taskModal(date) {
    return `${modalHeader(t('addTask'))}<form data-form="task" data-date="${esc(date || state.day)}"><div class="field-grid two"><div class="field"><label>${esc(t('time'))}</label><input name="time" type="time" dir="ltr"></div><div class="field"><label>${esc(t('date'))}</label><input disabled type="date" value="${esc(date || state.day)}"></div><div class="field full"><label>${esc(t('taskText'))}</label><input name="text" required autofocus></div><div class="field full"><label>${esc(t('addNote'))}</label><textarea name="note" placeholder="${esc(t('addNote'))}"></textarea></div></div><div class="modal-error" aria-live="polite"></div><div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${esc(t('cancel'))}</button><button type="submit" class="btn">${esc(t('addTask'))}</button></div></form>`;
  }

  function documentModal(eventId) {
    return `${modalHeader(t('addDocument'))}<form data-form="document"><div class="field-grid two"><div class="field full"><label>${esc(t('selectEvent'))}</label><select required name="eventId"><option value="">${esc(t('choose'))}</option>${eventOptions(eventId)}</select></div><div class="field"><label>${esc(t('documentType'))}</label><select name="type">${['quote','invoice','receipt','workOrder','other'].map((item) => option(item, t(item === 'other' ? 'otherDocument' : item))).join('')}</select></div><div class="field"><label>${esc(t('document'))}</label><input name="name" placeholder="${esc(t('document'))}"></div><div class="field full"><label>${esc(t('chooseFile'))}</label><input name="file" type="file"><small class="help">${esc(t('uploadNames'))}</small></div></div><div class="modal-error" aria-live="polite"></div><div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${esc(t('cancel'))}</button><button type="submit" class="btn">${esc(t('uploadFile'))}</button></div></form>`;
  }

  function confirmModal(modal) {
    const message = modal.kind === 'reset' ? t('confirmReset') : modal.kind === 'event' ? t('confirmDeleteEvent') : modal.kind === 'school' ? t('confirmDeleteSchool') : t('confirmDelete');
    return `${modalHeader(t('confirm'))}<p>${esc(message)}</p><form data-form="confirm" data-kind="${esc(modal.kind)}" data-id="${esc(modal.id || '')}" data-event-id="${esc(modal.eventId || '')}"><div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${esc(t('cancel'))}</button><button type="submit" class="btn danger">${esc(t('confirm'))}</button></div></form>`;
  }

  function mobileMoreMarkup() {
    const extras = navItems.filter(([view]) => !['home', 'calendar', 'payments'].includes(view));
    return `<div class="mobile-more ${state.mobileMore ? 'show' : ''}">${extras.map(([view, icon]) => `<button class="${state.view === view ? 'active' : ''}" data-action="navigate" data-view="${view}">${icon} ${esc(t(view))}</button>`).join('')}<button data-action="toggle-language">◉ ${esc(t('language'))}</button><button data-action="toggle-theme">☾ ${esc(t('theme'))}</button></div>`;
  }

  function render() {
    applyDocumentSettings();
    app.innerHTML = `<div class="shell"><aside class="sidebar"><div class="brand"><img class="brand-mark" src="${ICON}" alt=""><div><div class="brand-name">${esc(t('app'))}</div><div class="brand-subtitle">${esc(t('appSub'))}</div></div></div><nav class="nav-group" aria-label="${esc(t('app'))}">${navItems.map(([view, icon]) => navButton(view, icon)).join('')}</nav><div class="sidebar-spacer"></div><div class="sidebar-foot"><button class="sidebar-utility" data-action="toggle-language">◎ ${esc(t('language'))}</button><button class="sidebar-utility" data-action="toggle-theme">${data.settings.theme === 'dark' ? '☾' : '☀'} ${esc(t('theme'))}</button><button class="sidebar-utility" data-action="increase-font">A+ ${esc(t('textSize'))}</button><p class="privacy-note">${esc(t('private'))}</p></div></aside><div class="workspace"><header class="mobile-topbar"><div class="mobile-brand"><img src="${ICON}" alt=""><span>${esc(t('app'))}</span></div><button class="btn secondary icon" data-action="toggle-mobile-more" aria-label="${esc(t('more'))}">☰</button></header><main class="content view-${state.view}">${page()}</main></div></div>${mobileMoreMarkup()}<nav class="mobile-nav" aria-label="${esc(t('app'))}"><button class="${state.view === 'home' ? 'active' : ''}" data-action="navigate" data-view="home"><span class="nav-mobile-icon">⌂</span>${esc(t('home'))}</button><button class="${state.view === 'calendar' ? 'active' : ''}" data-action="navigate" data-view="calendar"><span class="nav-mobile-icon">▦</span>${esc(t('calendar'))}</button><button class="add-mobile" aria-label="${esc(t('newEvent'))}" data-action="open-event">＋</button><button class="${state.view === 'payments' ? 'active' : ''}" data-action="navigate" data-view="payments"><span class="nav-mobile-icon">₪</span>${esc(t('payments'))}</button><button class="${state.mobileMore ? 'active' : ''}" data-action="toggle-mobile-more"><span class="nav-mobile-icon">☰</span>${esc(t('more'))}</button></nav>${modalMarkup()}`;
    const countryValues = [...new Set(data.schools.map((school) => school.country || school.town).filter(Boolean))].sort((a, b) => a.localeCompare(b, locale()));
    app.querySelectorAll('form[data-form="school-filter"], form[data-form="event-filter"], form[data-form="payment-filter"], form[data-form="document-filter"], form[data-form="media-filter"]').forEach((form) => {
      const input = form.querySelector('[name="country"]');
      if (!input || input.tagName === 'SELECT') return;
      const select = document.createElement('select'); select.name = 'country';
      select.innerHTML = `<option value="">${esc(t('all'))}</option>${countryValues.map((country) => `<option value="${esc(country)}">${esc(country)}</option>`).join('')}`;
      select.value = input.value || ''; input.replaceWith(select);
    });
    if (state.view === 'payments' || state.view === 'reports') { const head = app.querySelector('.page-head'); if (head) { head.querySelector('.eyebrow')?.remove(); const title = head.querySelector('h1'); if (title) title.textContent = state.view === 'payments' ? 'المدفوعات 💵' : 'التقارير📊'; } }
    loadThumbnails();
    if (state.view === 'events') app.querySelectorAll('.event-details').forEach((node) => { const parts = node.textContent.split(' · '); if (parts.length >= 5) node.textContent = `${parts[0]} · ${parts[1]} · ${parts.slice(3).join(' · ')}`; });
  }

  function commit(message) { save(); render(); if (message) notify(message); }
  function closeModal() { state.modal = null; sync.renderLater = false; render(); }
  function navigate(view) { if (view === 'media') state.mediaEventId = ''; if (view === 'documents') { state.docSchoolId = ''; state.docDesignKind = ''; } if (view !== 'designs') state.designEditorId = ''; state.view = view; state.mobileMore = false; render(); window.scrollTo(0, 0); }
  function findEvent(eventId) { return data.events.find((item) => item.id === eventId); }
  function findTask(date, taskId) { return tasksFor(date).find((task) => task.id === taskId); }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    if (!sync.ready) return;
    const action = button.dataset.action;
    if (action === 'modal-layer') { if (event.target === button) closeModal(); return; }
    const idValue = button.dataset.id;
    if (action === 'navigate') return navigate(button.dataset.view);
    if (action === 'close-modal') return closeModal();
    if (action === 'toggle-mobile-more') { state.mobileMore = !state.mobileMore; render(); return; }
    if (action === 'toggle-language') { data.settings.lang = data.settings.lang === 'ar' ? 'en' : 'ar'; commit(); return; }
    if (action === 'toggle-theme') { data.settings.theme = data.settings.theme === 'dark' ? 'light' : 'dark'; commit(); return; }
    if (action === 'increase-font') { data.settings.textSize = (Number(data.settings.textSize || 0) + 1) % 3; commit(); return; }
    if (action === 'open-school') { state.modal = { type: 'school', id: idValue || '' }; render(); return; }
    if (action === 'open-event') { const entry = findEvent(idValue); state.modal = { type: entry?.simpleEvent ? 'simple-event' : 'event', id: idValue || '', date: button.dataset.date || state.selectedDate }; render(); return; }
    if (action === 'open-simple-event') { state.modal = { type: 'simple-event', id: idValue || '', date: button.dataset.date || state.selectedDate }; render(); return; }
    if (action === 'open-task') { state.modal = { type: 'task', date: button.dataset.date || state.day }; render(); return; }
    if (action === 'open-document') { state.modal = { type: 'document', eventId: button.dataset.eventId || '' }; render(); return; }
    if (action === 'confirm-delete') { state.modal = { type: 'confirm', kind: button.dataset.kind, id: idValue, eventId: button.dataset.eventId || '' }; render(); return; }
    if (action === 'confirm-reset') { state.modal = { type: 'confirm', kind: 'reset' }; render(); return; }
    if (action === 'set-eye') { const eyeState = button.dataset.value; data.eyes[today()] = eyeState; commit(eyeState === 'happy' ? t('eyesHappyReaction') : t('eyesTiredReaction')); return; }
    if (action === 'day-shift') { state.day = shiftDate(state.day, Number(button.dataset.step)); render(); return; }
    if (action === 'month-shift') { state.calendarMonth = new Date(state.calendarMonth.getFullYear(), state.calendarMonth.getMonth() + Number(button.dataset.step), 1); render(); return; }
    if (action === 'inv-type') { const t3 = button.dataset.type; state.invType = t3 === 'invoice' ? 'invoice' : isQuoteKey(t3) ? t3 : 'receipt'; render(); return; }
    if (action === 'quote-select-layer') { state.quoteSelectedLayer = button.dataset.layer || 'toName'; render(); return; }
    if (action === 'quote-reset-layout') { invLoad()[invType()].layers = quoteLayerCopy(); invSave(); render(); return; }
    if (action === 'quote-reset-style') {
      /* reset style properties only — x/y/w positions stay as defined in QUOTE_LAYERS */
      const ql = invLoad()[invType()].layers || {};
      Object.keys(QUOTE_LAYERS).forEach((k) => {
        if (ql[k]) { const def = QUOTE_LAYERS[k]; ql[k] = { ...def }; }
      });
      invLoad()[invType()].layers = ql;
      invSave(); render(); return;
    }
    if (action === 'quote-save') { invSave(); notify(data.settings.lang === 'ar' ? 'تم حفظ عرض السعر' : 'Quote saved'); return; }
    if (action === 'inv-add-row') {
      const draft = invDraft();
      draft.rows.push(Object.fromEntries(Object.keys(draft.rows[0] || {}).map((k) => [k, ''])));
      invSave(); render();
      setTimeout(() => { const inputs = document.querySelectorAll('#inv-form .inv-row'); const last = inputs[inputs.length - 1]; const first = last && last.querySelector('input'); if (first) first.focus(); }, 30);
      return;
    }
    if (action === 'inv-del-row') {
      const draft = invDraft();
      draft.rows.splice(Number(button.dataset.i), 1);
      if (!draft.rows.length) draft.rows.push(Object.fromEntries(Object.keys((invType() === 'receipt' ? emptyReceipt() : emptyInvoice()).rows[0]).map((k) => [k, ''])));
      invSave(); render(); return;
    }
    if (action === 'inv-reset') { if (confirm(data.settings.lang === 'ar' ? 'مسح كل الحقول؟' : 'Clear all fields?')) { invLoad()[invType()] = invType() === 'receipt' ? emptyReceipt() : invIsQuote() ? emptyQuoteFor(invType()) : emptyInvoice(); invSave(); render(); } return; }
    if (action === 'inv-png' || action === 'inv-pdf') {
      const canvas = invIsQuote() ? document.createElement('canvas') : document.getElementById('inv-canvas');
      if (!canvas) return;
      if (invIsQuote()) drawQuote(canvas, invDraft());
      else drawDoc(canvas, invType(), invDraft());
      const dfKind = invType() === 'receipt' ? 'receipt' : invType() === 'invoice' ? 'invoice' : 'quote';
      if (action === 'inv-png') canvas.toBlob((blob) => { invDownload(blob, invFileName('png')); saveDesignFile(dfKind, 'png', blob, invFileName('png')); }, 'image/png');
      else { const pdfBlob = invPdf(canvas, invIsQuote()); invDownload(pdfBlob, invFileName('pdf')); saveDesignFile(dfKind, 'pdf', pdfBlob, invFileName('pdf')); }
      return;
    }
    if (action === 'calendar-shift') {
      const step = Number(button.dataset.step);
      if (state.calendarMode === 'week') {
        state.selectedDate = shiftDate(state.selectedDate, step * 7);
        state.calendarMonth = new Date(dateFrom(state.selectedDate).getFullYear(), dateFrom(state.selectedDate).getMonth(), 1);
      } else {
        state.calendarMonth = new Date(state.calendarMonth.getFullYear(), state.calendarMonth.getMonth() + step, 1);
      }
      render(); return;
    }
    if (action === 'calendar-mode') { state.calendarMode = button.dataset.mode; render(); return; }
    if (action === 'select-date') { state.selectedDate = button.dataset.date; state.calendarMonth = new Date(dateFrom(state.selectedDate).getFullYear(), dateFrom(state.selectedDate).getMonth(), 1); render(); return; }
    if (action === 'navigate-day') { state.day = button.dataset.date; return navigate('daily'); }
    if (action === 'task-toggle') { const task = findTask(button.dataset.date, idValue); if (task) { task.done = !task.done; commit(task.done ? t('taskDone') : t('saved')); } return; }
    if (action === 'task-delete') { const date = button.dataset.date; data.tasks[date] = tasksFor(date).filter((task) => task.id !== idValue); commit(t('taskDeleted')); return; }
    if (action === 'toggle-shower') { const date = button.dataset.date; const current = isShowerDay(date); data.showerOverrides[date] = { ...(data.showerOverrides[date] || {}), shower: !current }; commit(t('saved')); return; }
    if (action === 'reset-shower') { delete data.showerOverrides[button.dataset.date]; commit(t('saved')); return; }
    if (action === 'page-prev') { const k = button.dataset.key; if (state[k] > 0) { state[k]--; render(); window.scrollTo(0, 0); } return; }
    if (action === 'page-next') { const k = button.dataset.key; const total = Number(button.dataset.total); if (state[k] < total - 1) { state[k]++; render(); window.scrollTo(0, 0); } return; }
    if (action === 'toggle-school-sort') { state.schoolSort = button.dataset.sort; state.schoolPage = 0; render(); return; }
    if (action === 'toggle-event-sort') { state.eventSort = button.dataset.sort; state.eventPage = 0; render(); return; }
    if (action === 'toggle-payment-sort') { state.paymentSort = state.paymentSort === 'newest' ? 'oldest' : 'newest'; render(); return; }
    if (action === 'open-work-order') { state.modal = { type: 'work-order', id: idValue || '' }; render(); return; }
    if (action === 'work-order-toggle') {
      if (!Array.isArray(data.workOrders)) data.workOrders = [];
      const wo = data.workOrders.find((o) => o.id === idValue);
      if (wo) { wo.paid = !wo.paid; wo.paidAt = wo.paid ? today() : ''; }
      const ar = data.settings.lang === 'ar';
      commit(wo?.paid ? (ar ? 'مدفوع ✓' : 'Paid ✓') : (ar ? 'غير مدفوع' : 'Unpaid'));
      return;
    }
    if (action === 'toggle-report-sort') { state.reportSort = state.reportSort === 'newest' ? 'oldest' : 'newest'; render(); return; }
    /* payment-toggle on events removed — payments tracked in workOrders only */
    if (action === 'add-lecture-document') {
      const list = button.closest('.field')?.querySelector('[data-lecture-document-list]');
      if (list) list.insertAdjacentHTML('beforeend', lectureDocumentRow());
      return;
    }
    if (action === 'remove-lecture-document') { button.closest('[data-lecture-document-row]')?.remove(); return; }
    if (action === 'choose-document-file') {
      const picker = document.createElement('input');
      picker.type = 'file'; picker.style.display = 'none';
      picker.dataset.change = 'document-file'; picker.dataset.eventId = button.dataset.eventId; picker.dataset.docId = button.dataset.docId;
      document.body.appendChild(picker); picker.click(); return;
    }
    if (action === 'open-media-folder') { state.mediaEventId = button.dataset.eventId || ''; render(); return; }
    if (action === 'close-media-folder') { state.mediaEventId = ''; render(); return; }
    if (action === 'open-design-folder') { state.docDesignKind = button.dataset.kind || ''; render(); window.scrollTo(0, 0); return; }
    if (action === 'close-design-folder') { state.docDesignKind = ''; render(); window.scrollTo(0, 0); return; }
    if (action === 'open-workorder-folder') { state.docWorkOrderFolder = true; state.view = 'documents'; render(); window.scrollTo(0, 0); return; }
    if (action === 'close-workorder-folder') { state.docWorkOrderFolder = false; render(); window.scrollTo(0, 0); return; }
    if (action === 'open-doc-school') { state.docSchoolId = button.dataset.schoolId || ''; render(); window.scrollTo(0, 0); return; }
    if (action === 'close-doc-school') { state.docSchoolId = ''; render(); window.scrollTo(0, 0); return; }
    if (action === 'open-design-editor') {
      const designId = button.dataset.id;
      state.designEditorId = designId;
      state.view = 'designs';
      render();
      window.scrollTo(0, 0);
      const design = data.designs.find((d) => d.id === designId);
      if (design) setTimeout(() => photopeaSendFile(design), 900);
      return;
    }
    if (action === 'close-design-editor') { state.designEditorId = ''; render(); window.scrollTo(0, 0); return; }
    if (action === 'export-design') { exportDesign(button.dataset.id, button.dataset.format || 'png'); return; }
    if (action === 'choose-event-media') { $('#media-files')?.click(); return; }
    if (action === 'choose-import') { $('#import-file')?.click(); return; }
    if (action === 'export-data') { exportData(); return; }
    if (action === 'reload-data') { refresh(true); return; }
    if (action === 'move-old') { if (window.confirm(t('replaceQuestion'))) applyImport(legacyData()); return; }
    if (action === 'delete-old') { if (!busy() && window.confirm(t('deleteOldQuestion'))) { localStorage.removeItem(LEGACY_KEY); render(); } return; }
    if (action === 'logout') { if (!busy()) { try { localStorage.removeItem(PASS_KEY); } catch {} location.reload(); } return; }
  });

  document.addEventListener('submit', (event) => {
    const login = event.target.closest('form[data-login]');
    if (login) { event.preventDefault(); password = login.elements.password.value; boot(); return; }
    const form = event.target.closest('form[data-form]');
    if (!form) return;
    event.preventDefault();
    if (!sync.ready) return;
    const formData = new FormData(form);
    const type = form.dataset.form;
    const value = (name) => String(formData.get(name) || '').trim();
    const modalError = $('.modal-error', form);
    const error = (message) => { if (modalError) modalError.textContent = message; else notify(message); };

    if (type === 'school') {
      const name = value('name'); if (!name) return error(t('formRequired'));
      const existing = data.schools.find((school) => school.id === form.dataset.id);
      const payload = { id: existing?.id || id('school'), name, country: value('country'), town: value('country'), address: value('address'), contact: value('contact'), phone: value('phone'), teacher: value('teacher'), teacherPhone: value('teacherPhone'), map: value('map'), notes: value('notes') };
      if (existing) Object.assign(existing, payload); else data.schools.push(payload);
      state.modal = null; commit(existing ? t('schoolUpdated') : t('schoolAdded')); return;
    }
    if (type === 'event') {
      const schoolNameInput = value('schoolName'); const date = value('date'); const time = value('time');
      if (!schoolNameInput || !date || !time) return error(t('formRequired'));
      const uploads = [...form.querySelectorAll('[data-lecture-document-row]')].map((row) => ({
        type: $('select[name="lectureDocumentType"]', row)?.value || 'quote',
        file: $('input[name="lectureDocumentFile"]', row)?.files?.[0],
      })).filter((entry) => entry.file);

      const saveLecture = () => {
        const existing = findEvent(form.dataset.id);
        const norm = (v) => String(v || '').trim().replace(/\s+/g, ' ').toLowerCase();
        let school = data.schools.find((entry) => norm(entry.name) === norm(schoolNameInput));
        /* editing a lecture: if the name has no match, update the lecture's own school instead of creating a new one */
        if (!school && existing) school = schoolFor(existing);
        const schoolValues = { name: schoolNameInput, country: value('country'), town: value('country'), contact: value('contact'), phone: value('phone'), teacher: value('teacher'), teacherPhone: value('teacherPhone'), map: value('map') };
        if (!school) { school = { id: id('school'), address: '', map: '', notes: '', ...schoolValues }; data.schools.push(school); } else Object.assign(school, schoolValues);
        const payload = { id: existing?.id || id('event'), schoolId: school.id, title: existing?.title || '', stage: value('stage') || 'elementary', type: value('type') || 'lecture', quantity: Number(value('quantity') || 1), provider: value('provider') || 'national', date, time, status: existing?.status || 'scheduled', docs: [...(existing?.docs || [])] };
        if (existing) Object.assign(existing, payload); else data.events.push(payload);
        const savedEvent = existing || payload;
        const added = uploads.map((entry) => ({ file: entry.file, doc: { id: id('doc'), type: entry.type, name: '', done: false } }));
        savedEvent.docs.push(...added.map((entry) => entry.doc));
        state.modal = null;
        commit(existing ? t('eventUpdated') : t('eventAdded'));
        added.forEach((entry) => queueUpload({ bucket: 'document', file: entry.file, eventId: savedEvent.id, docId: entry.doc.id }));
      };
      if (uploads.some((entry) => fileProblem(entry.file))) return error(fileProblem(uploads.map((entry) => entry.file).find(fileProblem)));
      saveLecture();
      return;
    }
    if (type === 'simple-event') {
      const title = value('title'); const date = value('date'); const time = value('time');
      if (!title || !date || !time) return error(t('simpleEventRequired'));
      const existing = findEvent(form.dataset.id);
      const payload = { id: existing?.id || id('event'), title, date, time, schoolId: '', type: 'event', stage: '', quantity: 1, provider: '', status: existing?.status || 'scheduled', docs: [], simpleEvent: true };
      if (existing) Object.assign(existing, payload); else data.events.push(payload);
      state.modal = null; commit(existing ? t('simpleEventUpdated') : t('simpleEventAdded')); return;
    }
    if (type === 'task') {
      const text = value('text'); const date = form.dataset.date;
      if (!text) return error(t('taskText'));
      data.tasks[date] = [...tasksFor(date), { id: id('task'), text, time: value('time'), note: value('note'), done: false }];
      state.modal = null; commit(t('taskAdded')); return;
    }
    if (type === 'document') {
      const eventId = value('eventId'); const entry = findEvent(eventId);
      if (!entry) return error(t('selectEvent'));
      const file = $('input[name="file"]', form)?.files?.[0];
      const doc = { id: id('doc'), type: value('type') || 'other', name: value('name'), done: false };
      if (file && fileProblem(file)) return error(fileProblem(file));
      entry.docs.push(doc); state.modal = null; commit(t('documentAdded'));
      if (file) queueUpload({ bucket: 'document', file, eventId, docId: doc.id });
      return;
    }
    if (type === 'notes') { data.notes[form.dataset.date] = value('notes'); commit(t('saved')); return; }
    if (type === 'routine') { const date = form.dataset.date; data.showerOverrides[date] = { ...(data.showerOverrides[date] || {}), time: value('time') }; commit(t('saved')); return; }
    if (type === 'first-shower') { if (value('firstShower')) { data.profile.firstShower = value('firstShower'); commit(t('saved')); } return; }
    if (type === 'event-filter') { state.eventFilter = { query: value('query'), country: value('country'), stage: value('stage'), paid: '', provider: value('provider') }; state.eventPage = 0; render(); return; }
    if (type === 'school-filter') { state.schoolFilter = { query: value('query'), stage: value('stage'), provider: value('provider'), country: value('country') }; state.schoolPage = 0; render(); return; }
    if (type === 'payment-filter') { state.paymentFilter = { query: value('query'), country: value('country'), state: value('state') }; state.paymentPage = 0; render(); return; }
    if (type === 'work-order-filter') { state.workOrderFilter = { country: value('country'), state: value('state') }; state.workOrderPage = 0; render(); return; }
    if (type === 'work-order') {
      const ar = data.settings.lang === 'ar';
      const country = value('country'); const date = value('date');
      if (!country || !date) { const err = form.querySelector('.modal-error'); if (err) err.textContent = ar ? 'يرجى إدخال البلد والتاريخ' : 'Please enter country and date.'; return; }
      if (!Array.isArray(data.workOrders)) data.workOrders = [];
      const existing = data.workOrders.find((o) => o.id === form.dataset.id);
      const isPaid = value('paidStatus') === 'paid';
      const payload = { id: existing?.id || id('wo'), country, date, amount: Number(value('amount') || 0), paid: isPaid, paidAt: isPaid ? (existing?.paidAt || today()) : '', provider: value('provider') || 'national', driveId: existing?.driveId || '', url: existing?.url || '', fileName: existing?.fileName || '' };
      if (existing) Object.assign(existing, payload); else data.workOrders.push(payload);
      const savedOrder = existing || payload;
      const file = $('input[name="file"]', form)?.files?.[0];
      state.modal = null;
      commit(existing ? (ar ? 'تم التحديث' : 'Updated') : (ar ? 'تمت الإضافة' : 'Added'));
      if (file) {
        if (fileProblem(file)) { notify(fileProblem(file)); return; }
        queueWorkOrderUpload({ file, orderId: savedOrder.id, country: savedOrder.country, date: savedOrder.date });
      }
      return;
    }
    if (type === 'document-filter') { state.docFilter = { query: value('query'), country: value('country'), type: '' }; state.docPage = 0; render(); return; }
    if (type === 'media-filter') { state.mediaFilter = { query: value('query'), country: value('country'), stage: value('stage'), provider: value('provider') }; render(); return; }
    if (type === 'report-filter') { state.reportFilter = { year: value('year'), month: value('month').padStart(2, '0'), date: value('date'), paid: value('paid') }; state.reportPage = 0; render(); return; }
    if (type === 'confirm') { processConfirmation(form.dataset.kind, form.dataset.id, form.dataset.eventId); return; }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (target.dataset.change === 'calendar-jump') { jumpCalendar(target.dataset.part, Number(target.value)); return; }
    if (target.dataset.change === 'doc-done') {
      const entry = findEvent(target.dataset.eventId); const doc = entry?.docs.find((item) => item.id === target.dataset.docId);
      if (doc) { doc.done = target.checked; commit(t('saved')); } return;
    }
    if (target.dataset.change === 'document-file') {
      attachDocumentFile(target.dataset.eventId, target.dataset.docId, target.files?.[0]);
      target.remove(); return;
    }
    if (target.id === 'media-files') { addMedia(target.files, target.dataset.eventId || state.mediaEventId); return; }
    if (target.dataset.action === 'upload-psd' || target.id === 'psd-upload-input') { handlePsdUpload(target.files?.[0]); target.value = ''; return; }
    if (target.id === 'import-file') { importData(target.files?.[0]); }
  });

  /* Removes a lecture/event with its documents, photos and videos (files go to the Drive trash). */
  function removeEventCascade(eventId) {
    const doomed = findEvent(eventId);
    if (doomed) (doomed.docs || []).forEach((doc) => trashLater(doc.driveId));
    data.media.filter((item) => item.eventId === eventId).forEach((item) => trashLater(item.driveId));
    data.media = data.media.filter((item) => item.eventId !== eventId);
    data.events = data.events.filter((event) => event.id !== eventId);
  }

  function processConfirmation(kind, value, eventId) {
    if (kind === 'reset') { resetData(); return; }
    if (kind === 'event') removeEventCascade(value);
    if (kind === 'school') {
      data.events.filter((event) => event.schoolId === value).map((event) => event.id).forEach(removeEventCascade);
      data.schools = data.schools.filter((school) => school.id !== value);
    }
    if (kind === 'media') { trashLater(data.media.find((item) => item.id === value)?.driveId); data.media = data.media.filter((item) => item.id !== value); }
    if (kind === 'document') { const event = findEvent(eventId); if (event) { trashLater(event.docs.find((doc) => doc.id === value)?.driveId); event.docs = event.docs.filter((doc) => doc.id !== value); } }
    if (kind === 'designfile') { trashLater(data.designFiles.find((f) => f.id === value)?.driveId); data.designFiles = data.designFiles.filter((f) => f.id !== value); }
    if (kind === 'design') { data.designs = data.designs.filter((d) => d.id !== value); if (state.designEditorId === value) state.designEditorId = ''; }
    if (kind === 'workorder') { const wo = (data.workOrders || []).find((o) => o.id === value); if (wo?.driveId) trashLater(wo.driveId); data.workOrders = (data.workOrders || []).filter((o) => o.id !== value); }
    state.modal = null; commit(kind === 'school' ? t('schoolDeleted') : t('deleted'));
    save(0); /* deletions are saved to Drive right away */
  }

  async function resetData() {
    state.modal = null; render();
    try { await server('backupNow'); } catch { notify(t('saveFailed')); return; }
    const settings = data.settings;
    data = { ...makeInitialData(), settings }; state.view = 'home'; commit(t('deleted'));
  }

  function attachDocumentFile(eventId, docId, file) {
    if (!file) return;
    if (fileProblem(file)) { notify(fileProblem(file)); return; }
    queueUpload({ bucket: 'document', file, eventId, docId });
  }

  function addMedia(files, eventId) {
    if (!files?.length || !eventId) return;
    [...files].forEach((file) => {
      if (fileProblem(file)) { notify(`${file.name}: ${fileProblem(file)}`); return; }
      queueUpload({ bucket: 'media', file, eventId, mediaId: id('media') });
    });
  }

  /* ---------- Google Drive: server calls, saving, uploads ---------- */

  async function server(fn, ...args) {
    /* A plain-text body keeps this a simple cross-origin request, which Apps Script accepts. */
    const response = await fetch(API_URL, { method: 'POST', body: JSON.stringify({ password, fn, args }), cache: 'no-store' });
    const result = await response.json();
    if (result.error) throw new Error(result.error);
    return result.value;
  }

  function legacyData() {
    try { const raw = localStorage.getItem(LEGACY_KEY); return raw ? JSON.parse(raw) : null; } catch { return null; }
  }

  function loginScreen(message = '') {
    password = ''; applyDocumentSettings();
    app.innerHTML = `<div class="boot"><img class="boot-logo" src="logo.webp" alt="${esc(t('app'))}" width="320" height="320"><form class="login" data-login><label for="password">${esc(t('password'))}</label><input id="password" name="password" type="password" required autocomplete="current-password" dir="ltr"><button class="btn" type="submit">${esc(t('enter'))}</button></form><p class="modal-error" dir="auto">${esc(message)}</p></div>`;
  }

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function same(a, b) {
    if (a === b) return true;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((key) => key in b && same(a[key], b[key]));
  }
  function isRecord(value) { return Boolean(value) && typeof value === 'object' && !Array.isArray(value); }
  function isList(value) { return Array.isArray(value) && value.every((item) => item && item.id); }

  /* Three-way merge, so edits made on two devices are both kept.
     If both changed the very same field, this device wins. */
  function merge(base, mine, theirs) {
    if (same(mine, base)) return theirs;
    if (same(theirs, base)) return mine;
    if (isList(mine) && isList(theirs)) {
      const index = (list) => new Map((isList(list) ? list : []).map((item) => [item.id, item]));
      const b = index(base); const m = index(mine); const r = index(theirs);
      const ids = [...new Set([...r.keys(), ...m.keys()])];
      return ids.map((key) => merge(b.get(key), m.get(key), r.get(key))).filter((item) => item !== undefined);
    }
    if (isRecord(mine) && isRecord(theirs)) {
      const output = {};
      new Set([...Object.keys(theirs), ...Object.keys(mine)]).forEach((key) => {
        const merged = merge(isRecord(base) || Array.isArray(base) ? base[key] : undefined, mine[key], theirs[key]);
        if (merged !== undefined) output[key] = merged;
      });
      return output;
    }
    return mine;
  }

  function busy() { return sync.dirty || sync.saving || uploads.pending > 0; }

  function updateStatus() {
    const box = $('#sync-status');
    if (!box) return;
    let text = '';
    if (uploads.pending) text = `${t('uploading')} ${uploads.name} ${uploads.percent}%${uploads.pending > 1 ? ` (+${uploads.pending - 1})` : ''}`;
    else if (sync.failed) text = t('saveFailed');
    else if (sync.dirty || sync.saving) text = t('saving');
    else if (sync.ready) text = t('allSaved');
    box.textContent = text;
    box.hidden = !text;
    box.classList.toggle('error', sync.failed);
    box.classList.toggle('quiet', !busy() && !sync.failed);
  }

  /* Redraw after background changes without wiping a form the user is filling in. */
  function softRender() {
    const typing = document.activeElement?.matches?.('input, textarea, select');
    const unsavedNotes = [...app.querySelectorAll('form[data-form="notes"] textarea')].some((box) => box.value !== box.defaultValue);
    if (state.modal || typing || unsavedNotes) { sync.renderLater = true; return; }
    sync.renderLater = false; render();
  }

  function save(delay = 600) {
    if (!sync.ready) return;
    sync.dirty = true;
    clearTimeout(sync.timer);
    sync.timer = setTimeout(push, delay);
    updateStatus();
  }

  /* ---------- Send only what changed ---------- */

  /* Lists the differences between two versions. Each step of a path is a key, or { id } for a list item. */
  function diff(before, after, path = [], ops = []) {
    if (same(before, after)) return ops;
    if (isList(before) && isList(after)) {
      const old = new Map(before.map((item) => [item.id, item]));
      const ids = new Set(after.map((item) => item.id));
      const kept = (list, other) => JSON.stringify(list.filter((item) => other.has(item.id)).map((item) => item.id));
      /* If existing items changed order (or ids repeat), send the whole list. */
      if (old.size !== before.length || ids.size !== after.length || kept(before, ids) !== kept(after, old)) { ops.push({ op: 'set', path, value: after }); return ops; }
      before.forEach((item) => { if (!ids.has(item.id)) ops.push({ op: 'remove', path, id: item.id }); });
      after.forEach((item, index) => {
        if (!old.has(item.id)) ops.push({ op: 'insert', path, index, value: item });
        else diff(old.get(item.id), item, [...path, { id: item.id }], ops);
      });
    } else if (isRecord(before) && isRecord(after)) {
      Object.keys(before).forEach((key) => { if (!(key in after)) ops.push({ op: 'delete', path: [...path, key] }); });
      Object.keys(after).forEach((key) => diff(before[key], after[key], [...path, key], ops));
    } else ops.push({ op: 'set', path, value: after });
    return ops;
  }

  async function sendChanges(snapshot) {
    if (!sync.noPatch && sync.base) {
      const ops = diff(sync.base, snapshot);
      try {
        const result = await server('savePatch', JSON.stringify(ops), sync.revision);
        if (result && typeof result.ok === 'boolean') return result;
      } catch (failure) { console.warn('savePatch failed, sending everything', failure); }
      /* The script does not support it (yet): use the full save until the page is reloaded. */
      const full = await server('saveData', JSON.stringify(snapshot), sync.revision);
      sync.noPatch = true;
      return full;
    }
    return server('saveData', JSON.stringify(snapshot), sync.revision);
  }

  async function push() {
    if (sync.saving || !sync.dirty) return;
    sync.saving = true; sync.dirty = false; updateStatus();
    const snapshot = clone(data);
    const trash = sync.trash.splice(0);
    let next = 100;
    try {
      const result = await sendChanges(snapshot);
      sync.failed = false; sync.revision = result.revision;
      if (result.ok) {
        sync.base = snapshot; sync.savedAt = result.savedAt;
        /* Files are trashed only after the data no longer pointing at them is safely saved. */
        const stillUsed = JSON.stringify(snapshot);
        trash.filter((fileId) => !stillUsed.includes(fileId)).forEach((fileId) => server('trashFile', fileId).catch(() => {}));
      } else {
        const theirs = hydrate(JSON.parse(result.json));
        data = hydrate(merge(sync.base, clone(data), theirs));
        sync.base = clone(theirs); sync.dirty = true; sync.trash.push(...trash); softRender();
      }
    } catch (failure) {
      console.error(failure);
      sync.failed = true; sync.dirty = true; sync.trash.push(...trash); next = 5000;
    }
    sync.saving = false;
    if (sync.dirty) { clearTimeout(sync.timer); sync.timer = setTimeout(push, next); }
    updateStatus();
  }

  function trashLater(fileId) { if (fileId) sync.trash.push(fileId); }

  async function fetchRemote() {
    const result = await server('loadData');
    sync.folderUrl = result.folderUrl;
    return { revision: result.revision, savedAt: result.savedAt, data: result.json ? hydrate(JSON.parse(result.json)) : null };
  }

  async function boot() {
    app.innerHTML = `<div class="boot"><img class="boot-logo" src="logo.webp" alt="${esc(t('app'))}" width="320" height="320"><p>${esc(t('loading'))}</p></div>`;
    try {
      const remote = await fetchRemote();
      data = remote.data || makeInitialData();
      Object.assign(sync, { revision: remote.revision, savedAt: remote.savedAt, base: clone(data), ready: true });
      try { localStorage.setItem(PASS_KEY, password); } catch {}
      render(); updateStatus();
      const old = legacyData();
      const driveEmpty = !data.schools.length && !data.events.length && !Object.keys(data.tasks).length;
      if (old && driveEmpty && window.confirm(t('moveOldQuestion'))) applyImport(old);
    } catch (failure) {
      console.error(failure);
      if (failure.message === 'BAD_PASSWORD') { try { localStorage.removeItem(PASS_KEY); } catch {} }
      const known = { BAD_PASSWORD: t('badPassword'), NO_PASSWORD: t('noPassword') };
      loginScreen(known[failure.message] || `${t('loadFailed')} ${failure.message}`);
    }
  }

  /* Pick up changes made on another device. */
  async function refresh(force) {
    if (!sync.ready || sync.dirty || sync.saving || sync.checking) return;
    sync.checking = true;
    try {
      if (force || await server('getRevision') !== sync.revision) {
        const remote = await fetchRemote();
        if (!sync.dirty && !sync.saving && remote.data) {
          data = remote.data;
          Object.assign(sync, { revision: remote.revision, savedAt: remote.savedAt, base: clone(data) });
          if (force) { render(); notify(t('allSaved')); } else softRender();
        }
      }
    } catch (failure) { console.error(failure); if (force) notify(t('loadFailed')); }
    sync.checking = false;
  }

  function fileProblem(file) {
    if (!file.size) return t('emptyFile');
    return file.size > 500 * 1024 * 1024 ? t('fileTooBig') : '';
  }

  function queueUpload(job) {
    uploads.pending += 1; updateStatus();
    uploads.chain = uploads.chain.then(() => (job.bucket === 'design' ? runDesignUpload(job) : runUpload(job))).catch((failure) => {
      console.error(failure); notify(`${job.file.name}: ${t('errorStorage')}`);
    }).finally(() => { uploads.pending -= 1; updateStatus(); });
  }

  function queueWorkOrderUpload(job) {
    uploads.pending += 1; updateStatus();
    uploads.chain = uploads.chain.then(() => runWorkOrderUpload(job)).catch((failure) => {
      console.error(failure); notify(`${job.file.name}: ${t('errorStorage')}`);
    }).finally(() => { uploads.pending -= 1; updateStatus(); });
  }

  async function runWorkOrderUpload(job) {
    const { file, orderId, country, date } = job;
    const ar = data.settings.lang === 'ar';
    const ext = file.name.includes('.') ? '.' + file.name.split('.').pop() : '';
    const fileName = `${country} - ${date}${ext}`;
    const folderLabel = 'הזמנות עבודה';
    const mimeType = file.type || 'application/octet-stream';
    uploads.name = fileName; uploads.percent = 0; updateStatus();
    const uploadId = await server('startUpload', { eventId: `work-order-${orderId}`, country: folderLabel, school: folderLabel, lectureName: folderLabel, date, bucket: 'document', label: folderLabel, fileName, mimeType, size: file.size });
    let offset = 0; let failures = 0; let result;
    while (!result?.done) {
      const chunk = await readChunk(file.slice(offset, offset + CHUNK_SIZE));
      try {
        result = await server('uploadChunk', uploadId, chunk, offset);
        failures = 0;
        if (!result.done) offset = result.next;
        uploads.percent = result.done ? 100 : Math.floor((offset / file.size) * 100); updateStatus();
      } catch (failure) {
        failures += 1;
        if (failures >= 4) throw failure;
        await new Promise((resolve) => setTimeout(resolve, failures * 2000));
      }
    }
    if (!Array.isArray(data.workOrders)) data.workOrders = [];
    const wo = data.workOrders.find((o) => o.id === orderId);
    if (wo) { if (wo.driveId) trashLater(wo.driveId); Object.assign(wo, { driveId: result.file.id, url: result.file.url, fileName, mimeType }); }
    save(0); softRender(); notify(ar ? 'تم رفع الملف ✓' : 'File uploaded ✓');
  }

  function readChunk(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1]);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  async function runUpload(job) {
    const { file, bucket } = job;
    const event = findEvent(job.eventId);
    const doc = event?.docs.find((item) => item.id === job.docId);
    if (!event || (bucket === 'document' && !doc)) return;
    const school = schoolFor(event);
    const isVideo = file.type.startsWith('video/');
    const label = bucket === 'media' ? (isVideo ? 'فيديو' : 'صورة') : (copy.ar[doc.type === 'other' ? 'otherDocument' : doc.type] || copy.ar.document);
    const mimeType = file.type || 'application/octet-stream';
    /* Build a structured file name: type - country - school.ext */
    const ext = file.name.includes('.') ? '.' + file.name.split('.').pop() : '';
    const countryPart = (school?.country || school?.town || '').trim();
    const schoolPart = (school?.name || '').trim();
    const structuredName = bucket === 'document'
      ? [label, countryPart, schoolPart].filter(Boolean).join(' - ') + ext
      : file.name;
    const displayName = structuredName || file.name;
    uploads.name = displayName; uploads.percent = 0; updateStatus();
    const uploadId = await server('startUpload', { eventId: event.id, country: school?.country || school?.town || '', school: school?.name || '', lectureName: eventName(event), date: event.date, bucket, label, fileName: structuredName || file.name, mimeType, size: file.size });
    let offset = 0; let failures = 0; let result;
    while (!result?.done) {
      const chunk = await readChunk(file.slice(offset, offset + CHUNK_SIZE));
      try {
        result = await server('uploadChunk', uploadId, chunk, offset);
        failures = 0;
        if (!result.done) offset = result.next;
        uploads.percent = result.done ? 100 : Math.floor((offset / file.size) * 100); updateStatus();
      } catch (failure) {
        failures += 1;
        if (failures >= 4) throw failure;
        await new Promise((resolve) => setTimeout(resolve, failures * 2000));
      }
    }
    /* Look the records up again: the data may have been refreshed during the upload. */
    const saved = { driveId: result.file.id, url: result.file.url, mimeType };
    const target = findEvent(job.eventId);
    if (bucket === 'media') {
      if (!target) return;
      data.media.push({ id: job.mediaId, eventId: job.eventId, name: file.name, kind: isVideo ? 'video' : 'image', ...saved });
    } else {
      const targetDoc = target?.docs.find((item) => item.id === job.docId);
      if (!targetDoc) return;
      trashLater(targetDoc.driveId);
      Object.assign(targetDoc, { fileName: structuredName || file.name, ...saved });
    }
    save(0); softRender(); notify(t('fileAttached'));
  }

  /* Keeps a copy of every downloaded receipt / invoice / quote file in Drive and lists it under المستندات. */
  function saveDesignFile(kind, ext, blob, name) {
    if (!blob || !blob.size) return;
    const file = new File([blob], name, { type: ext === 'pdf' ? 'application/pdf' : 'image/png' });
    queueUpload({ bucket: 'design', file, kind, ext, fileId: id('dfile') });
  }

  async function runDesignUpload(job) {
    const { file, kind, ext, fileId } = job;
    uploads.name = file.name; uploads.percent = 0; updateStatus();
    const folder = dfFolderName(kind);
    const uploadId = await server('startUpload', { eventId: 'design-files', country: 'מסמכים', school: folder, lectureName: folder, date: today(), bucket: 'document', label: folder, fileName: file.name, mimeType: file.type, size: file.size });
    let offset = 0; let failures = 0; let result;
    while (!result?.done) {
      const chunk = await readChunk(file.slice(offset, offset + CHUNK_SIZE));
      try {
        result = await server('uploadChunk', uploadId, chunk, offset);
        failures = 0;
        if (!result.done) offset = result.next;
        uploads.percent = result.done ? 100 : Math.floor((offset / file.size) * 100); updateStatus();
      } catch (failure) {
        failures += 1;
        if (failures >= 4) throw failure;
        await new Promise((resolve) => setTimeout(resolve, failures * 2000));
      }
    }
    if (!Array.isArray(data.designFiles)) data.designFiles = [];
    data.designFiles.unshift({ id: fileId, kind, name: file.name, ext, date: today(), driveId: result.file.id, url: result.file.url, mimeType: file.type, size: file.size });
    save(0); softRender(); notify(data.settings.lang === 'ar' ? 'تم حفظ الملف في المستندات' : 'File saved to Documents');
  }

  function loadThumbnails() {
    app.querySelectorAll('img[data-thumb]').forEach((image) => {
      const fileId = image.dataset.thumb;
      if (!fileId) return;
      if (!thumbnails.has(fileId)) {
        thumbnails.set(fileId, server('getThumbnail', fileId).catch(() => ''));
      }
      thumbnails.get(fileId).then((source) => {
        /* Drive may need a moment to build a preview; ask again on a later visit. */
        if (!source) { thumbnails.delete(fileId); return; }
        image.src = source; image.hidden = false;
      });
    });
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const anchor = document.createElement('a');
    anchor.href = url; anchor.download = `rami-world-${today()}.json`; anchor.target = '_self';
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }

  function importData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try { applyImport(JSON.parse(reader.result)); } catch { notify(t('invalidImport')); }
    };
    reader.readAsText(file);
  }

  async function applyImport(input) {
      if (!input || typeof input !== 'object' || !('schools' in input || 'events' in input)) { notify(t('invalidImport')); return; }
      const parsed = hydrate(input);
      notify(t('importing'));
      try { await server('backupNow'); } catch { notify(t('saveFailed')); return; }
      /* Backups from the old version carry files inside them: move those into Drive. */
      const jobs = [];
      parsed.events.forEach((event) => event.docs.forEach((doc) => {
        if (doc.fileData) jobs.push({ bucket: 'document', file: dataUrlFile(doc.fileData, doc.fileName || 'document'), eventId: event.id, docId: doc.id });
        delete doc.fileData;
      }));
      parsed.media = parsed.media.filter((item) => {
        if (item.driveId) return true;
        if (String(item.url).startsWith('data:')) jobs.push({ bucket: 'media', file: dataUrlFile(item.url, item.name || 'media'), eventId: item.eventId, mediaId: item.id });
        return false;
      });
      data = parsed; state.view = 'home'; state.mobileMore = false; commit(t('importSuccess'));
      jobs.filter((job) => job.file && !fileProblem(job.file)).forEach(queueUpload);
  }

  function dataUrlFile(dataUrl, name) {
    const match = /^data:([^;,]*)[^,]*;base64,(.*)$/.exec(dataUrl);
    if (!match) return null;
    const bytes = Uint8Array.from(atob(match[2]), (char) => char.charCodeAt(0));
    return new File([bytes], name, { type: match[1] });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refresh();
    else if (sync.dirty) { clearTimeout(sync.timer); push(); }
  });
  document.addEventListener('focusout', () => setTimeout(() => { if (sync.renderLater) softRender(); }, 200));
  window.addEventListener('online', () => { if (sync.dirty) push(); else refresh(); });
  window.addEventListener('beforeunload', (event) => { if (busy()) { event.preventDefault(); event.returnValue = ''; } });
  setInterval(() => { if (document.visibilityState === 'visible') refresh(); }, 60000);

  if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then((list) => list.forEach((item) => item.unregister())).catch(() => {});
    /* ══════════════════════════════════════════════
     التصاميم — fillable receipts, invoices & quotes
     ══════════════════════════════════════════════ */
  const INV_KEY = 'rami-invoice-drafts-v1';
  const INV_FIXED = { name: 'גדבאן ראמי', address: 'אבו סנאן 2490500 ת.ד. 965', mobile: 'נייד: 052-4244577', vat: "ע.פ. מס' 037435450", original: 'מקור' };
  const emptyReceipt = () => ({ number: '', date: today(), from: '', address: '', forWhat: '', cash: '', rows: [{ check: '', bank: '', due: '', amount: '' }], total: '', words: '' });
  const emptyInvoice = () => ({ number: '', date: today(), to: '', vatId: '', address: '', idNo: '', rows: [{ qty: '', details: '', price: '', amount: '' }], total: '' });

  /* ── הצעת מחיר default data ── */
  const QUOTE_TYPES = ['lecture', 'lecture_activity_secondary', 'lecture_activity_elementary'];
  const QUOTE_TEMPLATES = {
    lecture: {
      nameHe: 'הצעת מחיר — הרצאה בלבד',
      nameAr: 'عرض سعر — محاضرة فقط',
      intro: 'בזה אני מתכבד לשלוח לך הצעת מחיר ל"הרצאות ופעילויות היסח הדעת"\nעבור בתי ספר חט"ב בירוני בנושא זהירות בדרכים..',
      durationLabel: 'משך ההרצאה 45 דקות',
      activityLabel: '',
      prices: [
        { label: 'מחיר הרצאה אחת אחרי הנחה', suffix: 'הינו 1750 ש״ח כולל מע״מ.' },
        { label: 'מחיר שתי הרצאות אחרי הנחה', suffix: 'הינו 2750 ש״ח כולל מע״מ.' },
      ],
      activityPrices: [],
      goal: 'מטרת ההרצאה: לטפח את החשיבה וההבנה (בקרב ילדים משתמשי אופניים ונהגים ,צעירים בעיקר) לסכנות הדרך ולעורר בהם הבנה לחשיבות הנהיגה האחראית בהתאם לכללי וחוקי התעבורה שיבטיחו לכולנו (משתמשי הדרך) חיים מהנים ובטוחים !!',
    },
    lecture_activity_secondary: {
      nameHe: 'הצעת מחיר — הרצאה + פעילות (תיכון/על יסודי)',
      nameAr: 'عرض سعر — محاضرة وفعالية (ثانوي/إعدادي)',
      intro: 'בזה אני מתכבד לשלוח לך הצעת מחיר ל"הרצאות ופעילויות היסח הדעת"\nעבור בתי ספר חט"ב בירוני בנושא זהירות בדרכים..',
      durationLabel: 'משך ההרצאה 45 דקות',
      activityLabel: 'משך ההרצאה + פעילות 90 דקות',
      prices: [
        { label: 'מחיר הרצאה אחת אחרי הנחה', suffix: 'הינו 1750 ש״ח כולל מע״מ.' },
        { label: 'מחיר שתי הרצאות אחרי הנחה', suffix: 'הינו 2750 ש״ח כולל מע״מ.' },
      ],
      activityPrices: [
        { label: 'מחיר הרצאה אחת + פעילות משקפי היסח הדעת', suffix: '2500 ש״ח כולל מע״מ.' },
        { label: 'מחיר שתי הרצאות + 2 פעילויות משקפי היסח הדעת', suffix: '4250 ש״ח כולל מע״מ.' },
        { label: 'מחיר שלוש הרצאות + 3 פעילויות משקפי היסח הדעת', suffix: '5000 ש״ח כולל מע״מ.' },
      ],
      goal: 'מטרת ההרצאה: לטפח את החשיבה וההבנה (בקרב ילדים משתמשי אופניים ונהגים ,צעירים בעיקר) לסכנות הדרך ולעורר בהם הבנה לחשיבות הנהיגה האחראית בהתאם לכללי וחוקי התעבורה שיבטיחו לכולנו (משתמשי הדרך) חיים מהנים ובטוחים !!',
    },
    parents_women: {
      nameHe: 'הצעת מחיר — כנס',
      nameAr: 'عرض سعر — أهالي / مؤتمر نساء',
      intro: 'בזה אני מתכבד לשלוח לך הצעת מחיר ל\"הרצאה\" עבור כנס בנושא זהירות בדרכים..',
      durationLabel: 'משך ההרצאה 45 דקות',
      activityLabel: '',
      prices: [
        { label: 'מחיר הרצאה אחת אחרי הנחה', suffix: 'הינו ____ ש״ח כולל מע״מ.' },
      ],
      activityPrices: [],
      goal: 'מטרת ההרצאה: לטפח את החשיבה וההבנה (בקרב ילדים משתמשי אופניים ונהגים ,צעירים בעיקר) לסכנות הדרך ולעורר בהם הבנה לחשיבות הנהיגה האחראית בהתאם לכללי וחוקי התעבורה שיבטיחו לכולנו (משתמשי הדרך) חיים מהנים ובטוחים !!',
    },
    lecture_activity_elementary: {
      nameHe: 'הצעת מחיר — הרצאה + פעילות (יסודי)',
      nameAr: 'عرض سعر — محاضرة وفعالية (ابتدائي)',
      intro: 'בזה אני מתכבד לשלוח לך הצעת מחיר ל"הרצאות ופעילויות היסח הדעת"\nעבור בתי ספר יסודי בנושא זהירות בדרכים..',
      durationLabel: 'משך ההרצאה שעת לימוד',
      activityLabel: '',
      prices: [
        { label: 'מחיר 4 הרצאות אחרי הנחה', suffix: 'הינו 8000 ש״ח כולל מע״מ.' },
      ],
      activityPrices: [],
      goal: 'מטרת ההרצאה: לטפח את החשיבה וההבנה (בקרב ילדים משתמשי אופניים ונהגים ,צעירים בעיקר) לסכנות הדרך ולעורר בהם הבנה לחשיבות הנהיגה האחראית בהתאם לכללי וחוקי התעבורה שיבטיחו לכולנו (משתמשי הדרך) חיים מהנים ובטוחים !!',
    },
  };

  const QUOTE_CANVAS = { width: 794, height: 1123 };
  /*
   * DYNAMIC LAYOUT — y positions are computed at render time based on actual
   * text height + fixed pixel gaps. x, w are % of canvas width.
   *
   * Gaps (px) between fields:
   *  date → toName        : 10.1px
   *  toName → salutation  : 20.0px
   *  salutation → intro   : 10.1px
   *  intro → durationLabel: 14.0px
   *  durationLabel → prices.0: 15.0px
   *  prices.0 → activity  : 18.0px  (ללא פעילות: prices.0 → closing = 50px)
   *  activity → activityDetail: 12.0px
   *  activityDetail → closing: 13.2px
   *
   * date anchors at y=24.3% (fixed to template header).
   */
  /* gaps in px between consecutive fields */
  const QUOTE_GAPS = {
    date_toName:              10.1,
    toName_salutation:        20.0,
    salutation_intro:         10.1,
    intro_durationLabel:      14.0,
    durationLabel_prices0:    15.0,
    prices0_activity:         18.0,
    activity_activityDetail:  12.0,
    activityDetail_closing:   13.2,
    prices0_closing:          50.0,
  };
  /* per-tab overrides (matched by draft.variant) */
  const QUOTE_VARIANTS = {
    quoteElementary: {
      hideActivityDetail: true,
      hideClosing: true,
      gaps: { date_toName: 2, toName_salutation: 1, salutation_intro: 2, durationLabel_prices0: 4, prices0_activity: 4, activity_activityDetail: 0.5, activityDetail_closing: 2 },
      layers: { toName: { x: 8, w: 88 } },   /* wide box so the name stays on one line */
    },
    /* חט״ב עם פעילות — hide activityDetail and closing, rename activity→פירוט on canvas */
    quoteSecondaryActivity: {
      hideActivityDetail: true,
      hideClosing: true,
      gaps: { date_toName: 4, toName_salutation: 1, salutation_intro: 2, intro_durationLabel: 2, durationLabel_prices0: 4, prices0_activity: 5, activity_activityDetail: 1, activityDetail_closing: 2 },
    },
    /* תיכון עם פעילות — same gap overrides */
    quoteHighSchoolActivity: {
      hideActivityDetail: true,
      hideClosing: true,
      gaps: { date_toName: 4, toName_salutation: 1, salutation_intro: 2, intro_durationLabel: 2, durationLabel_prices0: 4, prices0_activity: 5, activityDetail_closing: 2 },
    },
    /* כנס — no activity fields needed */
    quoteParents: {
      hideActivity: true,
    },
    /* חט״ב ללא פעילות — hide activity & activityDetail, jump straight to closing */
    quoteSecondary: {
      hideActivity: true,
    },
    /* תיכון ללא פעילות — same treatment */
    quoteHighSchool: {
      hideActivity: true,
    },
  };
  const QUOTE_LAYERS = {
    date:              { label: 'תאריך',        x: 68,  y: 24.3, w: 28,  size: 17, color: '#123463', weight: '700', align: 'right', family: 'Noto Sans Hebrew, Arial, sans-serif' },
    toName:            { label: 'לכבוד — שם',   x: 10,  y: 0,    w: 86,  size: 18, color: '#123463', weight: '700', align: 'right', family: 'Noto Sans Hebrew, Arial, sans-serif' },
    salutation:        { label: 'פתיחה',        x: 55,  y: 0,    w: 41,  size: 16, color: '#123463', weight: '400', align: 'right', family: 'Noto Sans Hebrew, Arial, sans-serif' },
    intro:             { label: 'פסקת הקדמה',   x:  8,  y: 0,    w: 88,  size: 15, color: '#123463', weight: '400', align: 'right', family: 'Noto Sans Hebrew, Arial, sans-serif' },
    durationLabel:     { label: 'משך הרצאה',    x: 55,  y: 0,    w: 41,  size: 16, color: '#123463', weight: '400', align: 'right', family: 'Noto Sans Hebrew, Arial, sans-serif' },
    'prices.0':        { label: 'מחיר 1',       x:  8,  y: 0,    w: 88,  size: 16, color: '#123463', weight: '700', align: 'right', family: 'Noto Sans Hebrew, Arial, sans-serif' },
    activity:          { label: 'פירוט',        x:  8,  y: 0,    w: 88,  size: 16, color: '#123463', weight: '700', align: 'right', family: 'Noto Sans Hebrew, Arial, sans-serif' },
    activityDetail:    { label: 'פירוט פעילות', x:  8,  y: 0,    w: 88,  size: 15, color: '#123463', weight: '400', align: 'right', family: 'Noto Sans Hebrew, Arial, sans-serif' },
    closing:           { label: 'שורת סיום',    x:  8,  y: 0,    w: 88,  size: 14, color: '#123463', weight: '700', align: 'right', family: 'Noto Sans Hebrew, Arial, sans-serif' },
  };
  /*
   * computeQuotePositions — returns a map {key → yPx} for every active layer.
   * ctx may be null (for the HTML preview); in that case we estimate line height
   * from font size without measuring text width.
   */
  function computeQuotePositions(d, ctx, pageW, pageH) {
    const style = (key) => quoteStyle(d, key);
    const content = (key) => quoteText(d, key);
    /* measure rendered height of a field in px */
    function fieldHeightPx(key) {
      const st = style(key);
      const size = Number(st.size) || 16;
      const lh = size * 1.24;
      const text = content(key);
      if (!text) return 0;
      let totalLines = 0;
      const fieldW = pageW * Number(st.w) / 100;
      String(text).split('\n').forEach((sourceLine) => {
        if (ctx) {
          ctx.font = String(st.weight || '400') + ' ' + size + 'px ' + (st.family || 'Arial, sans-serif');
          const words = sourceLine.split(/\s+/).filter(Boolean);
          if (!words.length) { totalLines++; return; }
          let line = '';
          let wrapped = 0;
          words.forEach((word) => {
            const next = line ? line + ' ' + word : word;
            if (ctx.measureText(next).width > fieldW && line) { wrapped++; line = word; } else line = next;
          });
          totalLines += wrapped + 1;
        } else {
          /* rough estimate: ~12px per char at size 16, proportional */
          const charsPerLine = Math.max(1, Math.floor(fieldW / (size * 0.6)));
          totalLines += Math.max(1, Math.ceil(sourceLine.length / charsPerLine));
        }
      });
      return totalLines * lh;
    }
    const G = { ...QUOTE_GAPS, ...(QUOTE_VARIANTS[d.variant]?.gaps || {}) };
    const pos = {};
    /* date is fixed to template */
    pos['date'] = pageH * 24.3 / 100;
    pos['toName']        = pos['date']         + fieldHeightPx('date')         + G.date_toName;
    pos['salutation']    = pos['toName']        + fieldHeightPx('toName')       + G.toName_salutation;
    pos['intro']         = pos['salutation']    + fieldHeightPx('salutation')   + G.salutation_intro;
    pos['durationLabel'] = pos['intro']         + fieldHeightPx('intro')        + G.intro_durationLabel;
    pos['prices.0']      = pos['durationLabel'] + fieldHeightPx('durationLabel')+ G.durationLabel_prices0;
    const hideClosingPos = QUOTE_VARIANTS[d.variant]?.hideClosing;
    if (QUOTE_VARIANTS[d.variant]?.hideActivity) {
      if (!hideClosingPos) pos['closing'] = pos['prices.0'] + fieldHeightPx('prices.0') + G.prices0_closing;
    } else if (QUOTE_VARIANTS[d.variant]?.hideActivityDetail) {
      pos['activity'] = pos['prices.0'] + fieldHeightPx('prices.0') + G.prices0_activity;
      if (!hideClosingPos) pos['closing'] = pos['activity'] + fieldHeightPx('activity') + G.activityDetail_closing;
    } else {
      pos['activity']       = pos['prices.0']      + fieldHeightPx('prices.0')      + G.prices0_activity;
      pos['activityDetail'] = pos['activity']       + fieldHeightPx('activity')      + G.activity_activityDetail;
      if (!hideClosingPos) pos['closing'] = pos['activityDetail'] + fieldHeightPx('activityDetail') + G.activityDetail_closing;
    }
    return pos;
  }
  const quoteLayerCopy = () => Object.fromEntries(Object.entries(QUOTE_LAYERS).map(([key, value]) => [key, { ...value }]));
  const quoteTemplateImage = new Image();
  quoteTemplateImage.src = 'quotation-template.png';
  /* הצעת מחיר יסודי uses its own letterhead (different "מטרת ההרצאה" box) */
  const quoteTemplateYesodi = new Image();
  quoteTemplateYesodi.src = 'quotation-template-yesodi.png';
  const quoteTemplateChativa = new Image();
  quoteTemplateChativa.src = 'quotation-template-chativa.png';
  const quoteTemplateTichon = new Image();
  quoteTemplateTichon.src = 'quotation-template-tichon.png';
  const quoteTemplateTichonAct = new Image();
  quoteTemplateTichonAct.src = 'quotation-template-tichon-activity.png';
  const quoteTemplateChativaAct = new Image();
  quoteTemplateChativaAct.src = 'quotation-template-chativa-activity.png';
  const quoteTemplateKenes = new Image();
  quoteTemplateKenes.src = 'quotation-template-kenes.png';
  const quoteTemplateFile = (type) => type === 'quoteSecondaryActivity' ? 'quotation-template-chativa-activity.png' : type === 'quoteHighSchoolActivity' ? 'quotation-template-tichon-activity.png' : type === 'quoteElementary' ? 'quotation-template-yesodi.png' : type === 'quoteSecondary' ? 'quotation-template-chativa.png' : type === 'quoteParents' ? 'quotation-template-kenes.png' : type === 'quoteHighSchool' ? 'quotation-template-tichon.png' : 'quotation-template.png';
  const quoteTemplateImgFor = (type) => type === 'quoteSecondaryActivity' ? quoteTemplateChativaAct : type === 'quoteHighSchoolActivity' ? quoteTemplateTichonAct : type === 'quoteElementary' ? quoteTemplateYesodi : type === 'quoteSecondary' ? quoteTemplateChativa : type === 'quoteParents' ? quoteTemplateKenes : type === 'quoteHighSchool' ? quoteTemplateTichon : quoteTemplateImage;

  const emptyQuote = (tplKey = 'lecture_activity_secondary') => ({
    quoteType: tplKey,
    date: today(),
    toName: '',           /* לכבוד — recipient name */
    salutation: 'א.ג.ל.\nשלום רב',
    intro: QUOTE_TEMPLATES[tplKey].intro,
    durationLabel: QUOTE_TEMPLATES[tplKey].durationLabel,
    prices: QUOTE_TEMPLATES[tplKey].prices.map(p => ({ ...p })),
    activity: '',
    activityDetail: '',
    goal: QUOTE_TEMPLATES[tplKey].goal,
    closing: 'תוכנית והסבר מפורט על ההרצאה מצורף בדף אחר עם ההצעה..',
    layers: quoteLayerCopy(),
  });
  /* הצעת מחיר יסודי / על יסודי — separate saved drafts, same layers & settings as הצעת מחיר */
  const QUOTE_DRAFT_KEYS = ['quote', 'quoteElementary', 'quoteSecondary', 'quoteSecondaryActivity', 'quoteHighSchool', 'quoteHighSchoolActivity', 'quoteParents'];
  const isQuoteKey = (k) => QUOTE_DRAFT_KEYS.includes(k);
  const emptyQuoteElementary = () => emptyQuote('lecture_activity_elementary');
  /* חט״ב ללא פעילות — lecture only, no activity lines */
  const emptyQuoteSecondary = () => {
    const tpl = QUOTE_TEMPLATES.lecture;
    const d = emptyQuote('lecture');
    d.prices = [{ ...tpl.prices[0], text: tpl.prices.map((p) => [p.label, p.suffix].filter(Boolean).join(' ')).join('\n') }];
    return d;
  };
  const emptyQuoteWithActivity = () => {
    const tpl = QUOTE_TEMPLATES.lecture_activity_secondary;
    const d = emptyQuote('lecture_activity_secondary');
    /* show every price line of the template on the page (price layer shows one block) */
    d.prices = [{ ...tpl.prices[0], text: tpl.prices.map((p) => [p.label, p.suffix].filter(Boolean).join(' ')).join('\n') }];
    d.activity = tpl.activityLabel;
    d.activityDetail = tpl.activityPrices.map((p) => [p.label, p.suffix].filter(Boolean).join(' ')).join('\n');
    return d;
  };
  const emptyQuoteHighSchool = () => {
    const d = emptyQuoteSecondary(); /* תיכון ללא פעילות — lecture only */
    d.intro = d.intro.replace('חט"ב', 'תיכון');
    return d;
  };
  const emptyQuoteHighSchoolActivity = () => {
    const d = emptyQuoteWithActivity();
    d.intro = d.intro.replace('חט"ב', 'תיכון');
    return d;
  };
  const emptyQuoteFor = (k) => k === 'quoteSecondaryActivity' ? emptyQuoteWithActivity() : k === 'quoteHighSchoolActivity' ? emptyQuoteHighSchoolActivity() : k === 'quoteHighSchool' ? emptyQuoteHighSchool() : k === 'quoteParents' ? emptyQuote('parents_women') : k === 'quoteElementary' ? emptyQuoteElementary() : k === 'quoteSecondary' ? emptyQuoteSecondary() : emptyQuote();

  let invDrafts = null;
  const stampImg = new Image();
  stampImg.onload = () => drawInv();
  stampImg.src = 'sign.png';

  function invLoad() {
    if (invDrafts) return invDrafts;
    let saved = null;
    try { saved = data.quoteDrafts || JSON.parse(localStorage.getItem(INV_KEY) || 'null'); } catch {}
    const buildQuote = (k) => {
      const savedQuote = saved && saved[k] ? saved[k] : {};
      const baseQuote = emptyQuoteFor(k);
      return { ...baseQuote, ...savedQuote, variant: k,
        prices: (savedQuote.prices || baseQuote.prices).map(p => ({ ...p })),
        layers: Object.fromEntries(Object.entries(QUOTE_LAYERS).map(([key, value]) => [key, { ...value, ...(savedQuote.layers?.[key] || {}) }])),
      };
    };
    invDrafts = {
      receipt: Object.assign(emptyReceipt(), saved && saved.receipt),
      invoice: Object.assign(emptyInvoice(), saved && saved.invoice),
      quote: buildQuote('quote'),
      quoteElementary: buildQuote('quoteElementary'),
      quoteSecondary: buildQuote('quoteSecondary'),
      quoteHighSchool: buildQuote('quoteHighSchool'),
      quoteSecondaryActivity: buildQuote('quoteSecondaryActivity'),
      quoteHighSchoolActivity: buildQuote('quoteHighSchoolActivity'),
      quoteParents: buildQuote('quoteParents'),
    };
    /* keep only filled rows (at least one) so old drafts do not show many blank rows */
    ['receipt', 'invoice'].forEach((key) => {
      const draft = invDrafts[key];
      if (!Array.isArray(draft.rows)) draft.rows = [];
      while (draft.rows.length > 1 && Object.values(draft.rows[draft.rows.length - 1]).every((v) => v === '')) draft.rows.pop();
      if (!draft.rows.length) draft.rows.push(Object.fromEntries(Object.keys((key === 'receipt' ? emptyReceipt() : emptyInvoice()).rows[0]).map((k) => [k, ''])));
    });
    return invDrafts;
  }
  function invSave() {
    const drafts = invLoad();
    try { localStorage.setItem(INV_KEY, JSON.stringify(drafts)); } catch {}
    data.quoteDrafts = drafts;
    save();
  }
  function invType() { return state.invType === 'receipt' ? 'receipt' : isQuoteKey(state.invType) && state.invType !== 'quote' ? state.invType : 'invoice'; }
  const invIsQuote = () => isQuoteKey(invType());
  function invDraft() { return invLoad()[invType()]; }
  function setPath(obj, path, value) {
    const keys = path.split('.');
    let node = obj;
    keys.slice(0, -1).forEach((k) => { node = node[k]; });
    node[keys[keys.length - 1]] = value;
  }
  const invNum = (v) => { const n = parseFloat(String(v ?? '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
  function invDate(v) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
    return m ? `${String(m[3]).padStart(2,'0')}/${String(m[2]).padStart(2,'0')}/${m[1]}` : (v || '');
  }
  function invRowAmount(row) { return row.amount !== '' ? invNum(row.amount) : (row.qty !== '' && row.price !== '' ? invNum(row.qty) * invNum(row.price) : 0); }
  function invTotal(type, d) {
    if (d.total !== '') return invNum(d.total);
    return type === 'receipt'
      ? invNum(d.cash) + d.rows.reduce((sum, r) => sum + invNum(r.amount), 0)
      : d.rows.reduce((sum, r) => sum + invRowAmount(r), 0);
  }

  function invField(label, path, value, opts = {}) {
    const ltr = opts.type === 'date' || opts.num;
    return `<div class="field ${opts.cls || ''}"><label>${esc(label)}</label><input dir="${ltr ? 'ltr' : 'rtl'}" ${opts.type ? `type="${opts.type}"` : ''} ${opts.num ? 'inputmode="decimal"' : ''} data-f="${path}" value="${esc(value ?? '')}" placeholder="${esc(opts.ph || '')}"></div>`;
  }

  function quoteTypeSelect(d) {
    return `<div class="field"><label>סוג ההצעה</label><select data-f="quoteType" dir="rtl">
      <option value="lecture" ${d.quoteType === 'lecture' ? 'selected' : ''}>הרצאה בלבד</option>
      <option value="lecture_activity_secondary" ${d.quoteType === 'lecture_activity_secondary' ? 'selected' : ''}>הרצאה + פעילות — חטיבה / תיכון</option>
      <option value="lecture_activity_elementary" ${d.quoteType === 'lecture_activity_elementary' ? 'selected' : ''}>הרצאה + פעילות — יסודי</option>
    </select></div>`;
  }

  function quotePriceRows(d) {
    const rows = d.prices.map((p, i) => `
      <div class="inv-row" style="border:1px solid #ccc;padding:8px;margin-bottom:6px;border-radius:6px">
        <b style="display:block;margin-bottom:4px;font-size:13px;color:#555">שורת מחיר ${i + 1}</b>
        <div class="inv-grid">
          <div class="field"><label>תיאור</label><textarea dir="rtl" rows="2" data-qf="prices.${i}.label" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px">${esc(p.label || '')}</textarea></div>
          <div class="field"><label>סיומת / מחיר</label><textarea dir="rtl" rows="2" data-qf="prices.${i}.suffix" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px">${esc(p.suffix || '')}</textarea></div>
        </div>
      </div>`).join('');
    return rows;
  }

  function quoteActivityPriceRows(d) {
    if (!d.activityPrices || !d.activityPrices.length) return '';
    const rows = d.activityPrices.map((p, i) => `
      <div class="inv-row" style="border:1px solid #ccc;padding:8px;margin-bottom:6px;border-radius:6px">
        <b style="display:block;margin-bottom:4px;font-size:13px;color:#555">פעילות + מחיר ${i + 1}</b>
        <div class="inv-grid">
          <div class="field"><label>תיאור</label><textarea dir="rtl" rows="2" data-qf="activityPrices.${i}.label" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px">${esc(p.label || '')}</textarea></div>
          <div class="field"><label>סיומת / מחיר</label><textarea dir="rtl" rows="2" data-qf="activityPrices.${i}.suffix" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px">${esc(p.suffix || '')}</textarea></div>
        </div>
      </div>`).join('');
    return `<div style="margin-top:10px"><b style="font-size:14px">מחירי פעילות:</b>${rows}</div>`;
  }

  function quoteFields(d) {
    const type = invType();
    const cfg = QUOTE_TEMPLATES[type] || {};
    const hideAct = cfg.hideActivity;
    return `
      <div class="inv-grid">
        <div class="field"><label>תאריך</label><input dir="ltr" type="date" data-qf="date" value="${esc(d.date)}"></div>
        <div class="field"><label>לכבוד (שם)</label><textarea dir="rtl" rows="2" data-qf="toName" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px">${esc(d.toName || '')}</textarea></div>
      </div>
      <div class="field"><label>פתיחה</label><textarea dir="rtl" rows="2" data-qf="salutation" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px">${esc(d.salutation || '')}</textarea></div>
      <div class="field"><label>פסקת הקדמה</label><textarea dir="rtl" rows="4" data-qf="intro" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px">${esc(d.intro || '')}</textarea></div>
      <div class="field"><label>משך הרצאה</label><input dir="rtl" data-qf="durationLabel" value="${esc(d.durationLabel || '')}"></div>
      <div style="margin-top:10px"><b style="font-size:14px">שורות מחיר:</b>${quotePriceRows(d)}</div>
      ${(() => {
        const isChativaAct = type === 'quoteSecondaryActivity' || type === 'quoteHighSchoolActivity' || type === 'quoteElementary';
        if (hideAct) {
          return isChativaAct ? '' : `<div class="field" style="margin-top:10px"><label>סגירה / הצעה מצורפת</label><textarea dir="rtl" rows="2" data-qf="closing" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px">${esc(d.closing || '')}</textarea></div>`;
        }
        const actLabel = isChativaAct ? 'פירוט' : 'פעילות';
        const actDetailField = isChativaAct ? '' : `<div class="field"><label>פירוט פעילות</label><textarea dir="rtl" rows="3" data-qf="activityDetail" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px">${esc(d.activityDetail || '')}</textarea></div>`;
        const closingField = isChativaAct ? '' : `<div class="field" style="margin-top:10px"><label>סגירה / הצעה מצורפת</label><textarea dir="rtl" rows="2" data-qf="closing" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px">${esc(d.closing || '')}</textarea></div>`;
        return `<div class="field" style="margin-top:10px"><label>${actLabel}</label><textarea dir="rtl" rows="2" data-qf="activity" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px">${esc(d.activity || '')}</textarea></div>${actDetailField}${closingField}`;
      })()}
      <div class="field"><label>מטרת ההרצאה (קבוע)</label><textarea dir="rtl" rows="4" data-qf="goal" style="width:100%;font-size:14px;border:1px solid #ccc;padding:4px;border-radius:4px;background:#f7f7f7" readonly>${esc(d.goal || '')}</textarea></div>
    `;
  }


  const quotePricePath = /^(prices|activityPrices)\.(\d+)$/;
  function quoteText(d, key) {
    if (key === 'date') return invDate(d.date);
    const price = quotePricePath.exec(key);
    if (price) {
      const item = d[price[1]]?.[Number(price[2])];
      return item?.text ?? [item?.label, item?.suffix].filter(Boolean).join(' ');
    }
    return String(d[key] || '');
  }
  function setQuoteText(d, key, value) {
    if (key === 'date') { d.date = value; return; }
    const price = quotePricePath.exec(key);
    if (price) {
      const item = d[price[1]]?.[Number(price[2])];
      if (item) item.text = value;
      return;
    }
    d[key] = value;
  }
  function quoteLayerKeys(d) {
    const hideActivity = QUOTE_VARIANTS[d.variant]?.hideActivity;
    const hideActivityDetail = QUOTE_VARIANTS[d.variant]?.hideActivityDetail;
    const hideClosing = QUOTE_VARIANTS[d.variant]?.hideClosing;
    return Object.keys(QUOTE_LAYERS).filter((key) => {
      if (hideActivity && (key === 'activity' || key === 'activityDetail')) return false;
      if (hideActivityDetail && key === 'activityDetail') return false;
      if (hideClosing && key === 'closing') return false;
      const match = quotePricePath.exec(key);
      return !match || Boolean(d[match[1]]?.[Number(match[2])]);
    });
  }
  function quoteStyle(d, key) {
    d.layers = d.layers || quoteLayerCopy();
    const def = { ...QUOTE_LAYERS[key], ...(QUOTE_VARIANTS[d.variant]?.layers?.[key] || {}) };
    const saved = d.layers[key] || {};
    /* x, y, w are always locked to the template defaults — never user-overridable */
    d.layers[key] = {
      ...def,
      /* allow only style overrides */
      size:   saved.size   || def.size,
      color:  saved.color  || def.color,
      weight: saved.weight || def.weight,
      align:  saved.align  || def.align,
      family: saved.family || def.family,
      /* locked */
      x: def.x, y: def.y, w: def.w,
    };
    return d.layers[key];
  }
  function quoteEditorFields(d) {
    const keys = quoteLayerKeys(d);
    if (!keys.includes(state.quoteSelectedLayer)) state.quoteSelectedLayer = 'toName';
    const key = state.quoteSelectedLayer;
    const style = quoteStyle(d, key);
    const selector = keys.map((item) => '<button class="quote-layer-choice ' + (item === key ? 'active' : '') + '" type="button" data-action="quote-select-layer" data-layer="' + esc(item) + '">' + esc(QUOTE_LAYERS[item].label) + '</button>').join('');
    const textField = '<div class="field"><label>טקסט — ניתן לערוך גם ישירות בתבנית</label><textarea dir="rtl" rows="4" data-quote-content>' + esc(quoteText(d, key)) + '</textarea></div>';
    /* Style controls only — position/size are LOCKED to match the printed template */
    const positioning = '<div class="quote-control-grid">' +
      '<div class="field"><label>גודל גופן</label><input dir="ltr" type="number" min="8" max="42" step="1" data-quote-style="size" value="' + esc(style.size) + '"></div>' +
      '<div class="field"><label>צבע</label><input type="color" data-quote-style="color" value="' + esc(style.color) + '"></div>' +
      '<div class="field"><label>יישור</label><select data-quote-style="align"><option value="right" ' + (style.align === 'right' ? 'selected' : '') + '>ימין</option><option value="center" ' + (style.align === 'center' ? 'selected' : '') + '>מרכז</option><option value="left" ' + (style.align === 'left' ? 'selected' : '') + '>שמאל</option></select></div>' +
      '<div class="field"><label>משקל</label><select data-quote-style="weight"><option value="400" ' + (String(style.weight) === '400' ? 'selected' : '') + '>רגיל</option><option value="700" ' + (String(style.weight) === '700' ? 'selected' : '') + '>מודגש</option></select></div>' +
      '<div class="field" style="grid-column:1/-1"><label>גופן</label><select data-quote-style="family">' +
        '<option value="Noto Sans Hebrew, Arial, sans-serif" ' + (style.family === 'Noto Sans Hebrew, Arial, sans-serif' ? 'selected' : '') + '>Noto Sans Hebrew</option>' +
        '<option value="Arial, sans-serif" ' + (style.family === 'Arial, sans-serif' ? 'selected' : '') + '>Arial</option>' +
        '<option value="Noto Sans Arabic, Arial, sans-serif" ' + (style.family === 'Noto Sans Arabic, Arial, sans-serif' ? 'selected' : '') + '>Noto Sans Arabic</option>' +
        '<option value="Plus Jakarta Sans, Arial, sans-serif" ' + (style.family === 'Plus Jakarta Sans, Arial, sans-serif' ? 'selected' : '') + '>Plus Jakarta Sans</option>' +
        '<option value="Georgia, serif" ' + (style.family === 'Georgia, serif' ? 'selected' : '') + '>Georgia (serif)</option>' +
        '<option value="\'Times New Roman\', Times, serif" ' + (style.family === "'Times New Roman', Times, serif" ? 'selected' : '') + '>Times New Roman</option>' +
        '<option value="Courier New, Courier, monospace" ' + (style.family === 'Courier New, Courier, monospace' ? 'selected' : '') + '>Courier New</option>' +
        '<option value="Trebuchet MS, sans-serif" ' + (style.family === 'Trebuchet MS, sans-serif' ? 'selected' : '') + '>Trebuchet MS</option>' +
        '<option value="Verdana, sans-serif" ' + (style.family === 'Verdana, sans-serif' ? 'selected' : '') + '>Verdana</option>' +
        '<option value="Tahoma, sans-serif" ' + (style.family === 'Tahoma, sans-serif' ? 'selected' : '') + '>Tahoma</option>' +
      '</select></div>' +
      '</div>';
    return '<p class="quote-save-note">השינויים נשמרים אוטומטית ונפתחים מחדש גם במכשירים המחוברים לאותו חשבון.</p>' +
      '<div class="quote-layer-list" aria-label="שדות להצעת מחיר">' + selector + '</div>' + textField + positioning +
      '<div class="quote-editor-actions"><button class="btn secondary" type="button" data-action="quote-reset-style">איפוס עיצוב</button><button class="btn" type="button" data-action="quote-save">שמירה</button></div>';
  }
  function quoteStage(d) {
    /* positions are computed without a canvas ctx — estimated from text length */
    const positions = computeQuotePositions(d, null, QUOTE_CANVAS.width, QUOTE_CANVAS.height);
    const pageH = QUOTE_CANVAS.height;
    /* no white masks — layers render directly over the template */
    const maskHtml = '';
    const layers = quoteLayerKeys(d).map((key) => {
      const style = quoteStyle(d, key);
      const selected = key === state.quoteSelectedLayer ? ' selected' : '';
      /* use dynamic y (as %) for positioning */
      const yPct = positions[key] !== undefined
        ? (positions[key] / pageH * 100).toFixed(3)
        : style.y;
      return '<div class="quote-layer' + selected + '" data-quote-layer="' + esc(key) + '" style="left:' + esc(style.x) + '%;top:' + yPct + '%;width:' + esc(style.w) + '%;--quote-size:' + esc(style.size) + ';--quote-color:' + esc(style.color) + ';--quote-weight:' + esc(style.weight) + ';--quote-family:' + esc(style.family) + ';text-align:' + esc(style.align) + '">' +
        '<div class="quote-layer-text" contenteditable="true" role="textbox" aria-multiline="true" dir="rtl" data-quote-text="' + esc(key) + '">' + esc(quoteText(d, key)) + '</div></div>';
    }).join('');
    return '<div class="quote-stage-wrap"><div class="quote-stage" id="quote-stage" style="background-image:url(' + quoteTemplateFile(invType()) + ')" aria-label="הצעת מחיר ניתנת לעריכה">' + maskHtml + layers + '</div></div>';
  }
  function invoicesPage() {
    const arabic = data.settings.lang === 'ar';
    const type = invType();
    const d = invDraft();
    let fields;
    if (type === 'receipt') {
      fields = `<div class="inv-grid">${invField("קבלה מס'", 'number', d.number, { num: true })}${invField('תאריך', 'date', d.date, { type: 'date' })}</div>
        <div class="inv-grid">${invField('נתקבל מ', 'from', d.from)}${invField('כתובת', 'address', d.address)}</div>
        <div class="inv-grid">${invField('עבור', 'forWhat', d.forWhat)}${invField('במזומן', 'cash', d.cash, { num: true })}</div>
        ${d.rows.map((r, i) => `<div class="inv-row"><b class="inv-row-title">${i + 1}</b><button class="inv-del" type="button" data-action="inv-del-row" data-i="${i}" aria-label="×">×</button><div class="inv-grid">${invField("מס' שיק", `rows.${i}.check`, r.check, { num: true })}${invField('בנק', `rows.${i}.bank`, r.bank)}${invField('ז"פ', `rows.${i}.due`, r.due, { type: 'date' })}${invField('סכום', `rows.${i}.amount`, r.amount, { num: true })}</div></div>`).join('')}
        <button class="btn secondary" type="button" data-action="inv-add-row">＋ ${arabic ? 'إضافة سطر' : 'Add row'}</button>
        <div class="inv-grid">${invField('סה"כ', 'total', d.total, { num: true, ph: arabic ? 'تلقائي' : 'Auto' })}${invField('במילים', 'words', d.words)}</div>`;
    } else if (type === 'invoice') {
      fields = `<div class="inv-grid">${invField("חשבון מס'", 'number', d.number, { num: true })}${invField('תאריך', 'date', d.date, { type: 'date' })}</div>
        <div class="inv-grid">${invField('לכבוד', 'to', d.to)}${invField('ת.ז./ח.פ', 'vatId', d.vatId, { num: true })}</div>
        <div class="inv-grid">${invField('כתובת', 'address', d.address)}${invField('ת.ז.', 'idNo', d.idNo, { num: true })}</div>
        ${d.rows.map((r, i) => `<div class="inv-row"><b class="inv-row-title">${i + 1}</b><button class="inv-del" type="button" data-action="inv-del-row" data-i="${i}" aria-label="×">×</button><div class="inv-grid three">${invField('פרטים', `rows.${i}.details`, r.details, { cls: 'inv-wide' })}${invField('כמות', `rows.${i}.qty`, r.qty, { num: true })}${invField("מחיר יחי'", `rows.${i}.price`, r.price, { num: true })}${invField('סכום', `rows.${i}.amount`, r.amount, { num: true, ph: arabic ? 'تلقائي' : 'Auto' })}</div></div>`).join('')}
        <button class="btn secondary" type="button" data-action="inv-add-row">＋ ${arabic ? 'إضافة سطر' : 'Add row'}</button>
        <div class="inv-grid">${invField('סה"כ', 'total', d.total, { num: true, ph: arabic ? 'تلقائي' : 'Auto' })}</div>`;
    } else {
      fields = quoteEditorFields(d);
    }
    setTimeout(initInvoice, 0);
    return `<div class="page-head"><div><h1>التصاميم 🧾</h1><p class="page-subtitle">${arabic ? 'وصل / فاتورة / عرض سعر' : 'Receipt / Invoice / Quote'}</p></div></div>
      <div class="segment inv-tabs">
        <button class="${type === 'receipt' ? 'active' : ''}" data-action="inv-type" data-type="receipt">קבלה</button>
        <button class="${type === 'invoice' ? 'active' : ''}" data-action="inv-type" data-type="invoice">חשבון</button>
        <button class="${type === 'quoteElementary' ? 'active' : ''}" data-action="inv-type" data-type="quoteElementary">הצעת מחיר יסודי</button>
        <button class="${type === 'quoteSecondary' ? 'active' : ''}" data-action="inv-type" data-type="quoteSecondary">הצעת מחיר חט״ב ללא פעילות</button>
        <button class="${type === 'quoteSecondaryActivity' ? 'active' : ''}" data-action="inv-type" data-type="quoteSecondaryActivity">הצעת מחיר חט״ב עם פעילות</button>
        <button class="${type === 'quoteHighSchool' ? 'active' : ''}" data-action="inv-type" data-type="quoteHighSchool">הצעת מחיר תיכון ללא פעילות</button>
        <button class="${type === 'quoteHighSchoolActivity' ? 'active' : ''}" data-action="inv-type" data-type="quoteHighSchoolActivity">הצעת מחיר תיכון עם פעילות</button>
        <button class="${type === 'quoteParents' ? 'active' : ''}" data-action="inv-type" data-type="quoteParents">הצעת מחיר כנס</button>
      </div>
      <div class="inv-layout ${isQuoteKey(type) ? 'quote-layout' : ''}">
        <div class="card card-pad inv-form" id="inv-form">${fields}${isQuoteKey(type) ? '' : `<button class="btn secondary" data-action="inv-reset" style="margin-top:12px">${arabic ? 'مسح الحقول' : 'Clear fields'}</button>`}
          <div class="inv-download-bar">
            <button class="inv-dl-btn inv-dl-pdf" type="button" data-action="inv-pdf">
              <svg style="pointer-events:none" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
              ${arabic ? 'تنزيل PDF' : 'Download PDF'}
            </button>
            <button class="inv-dl-btn inv-dl-png" type="button" data-action="inv-png">
              <svg style="pointer-events:none" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              ${arabic ? 'تنزيل PNG' : 'Download PNG'}
            </button>
          </div>
        </div>
        <div class="card card-pad inv-preview ${isQuoteKey(type) ? 'quote-preview' : ''}">${isQuoteKey(type) ? quoteStage(d) : '<canvas id="inv-canvas" aria-label="preview"></canvas>'}
        </div>
      </div>`;
  }

  function setNestedPath(obj, path, value) {
    /* supports paths like "prices.0.label" */
    const keys = path.split('.');
    let node = obj;
    for (let i = 0; i < keys.length - 1; i++) {
      const k = keys[i];
      if (node[k] === undefined) node[k] = isNaN(Number(keys[i+1])) ? {} : [];
      node = node[k];
    }
    node[keys[keys.length - 1]] = value;
  }

  function initInvoice() {
    const form = document.getElementById('inv-form');
    if (!form) return;
    if (invIsQuote()) {
      const updateQuote = (event) => {
        const target = event.target;
        const qpath = target.dataset && target.dataset.qf;
        const styleKey = target.dataset && target.dataset.quoteStyle;
        if (qpath === 'quoteType') {
          const tpl = QUOTE_TEMPLATES[target.value] || QUOTE_TEMPLATES.lecture_activity_secondary;
          const qd = invLoad()[invType()];
          qd.quoteType = target.value;
          qd.intro = tpl.intro;
          qd.durationLabel = tpl.durationLabel;
          qd.prices = tpl.prices.map((p) => ({ ...p }));
          invSave(); render();
          return;
        }
        if (target.hasAttribute('data-quote-content')) {
          setQuoteText(invLoad()[invType()], state.quoteSelectedLayer, target.value);
          invSave(); syncQuoteStage();
          return;
        }
        if (styleKey) {
          const qd = invLoad()[invType()];
          const style = quoteStyle(qd, state.quoteSelectedLayer);
          style[styleKey] = ['x', 'y', 'w', 'size'].includes(styleKey) ? Number(target.value) : target.value;
          invSave(); syncQuoteStage();
        }
      };
      form.addEventListener('input', updateQuote);
      form.addEventListener('change', updateQuote);
      initQuoteStage();
      return;
    }
    form.addEventListener('input', (event) => {
      const path = event.target.dataset && event.target.dataset.f;
      const qpath = event.target.dataset && event.target.dataset.qf;
      if (path) {
        setPath(invDraft(), path, event.target.value);
        invSave();
        drawInv();
      } else if (qpath) {
        const qd = invLoad().quote;
        if (qpath === 'quoteType') {
          /* switch template */
          const tpl = QUOTE_TEMPLATES[event.target.value] || QUOTE_TEMPLATES['lecture_activity_secondary'];
          qd.quoteType = event.target.value;
          qd.intro = tpl.intro;
          qd.durationLabel = tpl.durationLabel;
          qd.prices = tpl.prices.map(p => ({ ...p }));
          invSave();
          render();
        } else {
          setNestedPath(qd, qpath, event.target.value);
          invSave();
          drawInv();
        }
      }
    });
    drawInv();
  }
  function syncQuoteStage() {
    const d = invLoad()[invType()];
    const positions = computeQuotePositions(d, null, QUOTE_CANVAS.width, QUOTE_CANVAS.height);
    const pageH = QUOTE_CANVAS.height;
    document.querySelectorAll('[data-quote-layer]').forEach((element) => {
      const key = element.dataset.quoteLayer;
      const style = quoteStyle(d, key);
      const yPct = positions[key] !== undefined
        ? (positions[key] / pageH * 100).toFixed(3)
        : style.y;
      element.style.left = `${style.x}%`; element.style.top = `${yPct}%`; element.style.width = `${style.w}%`;
      element.style.setProperty('--quote-size', style.size); element.style.setProperty('--quote-color', style.color);
      element.style.setProperty('--quote-weight', style.weight); element.style.setProperty('--quote-family', style.family);
      element.style.textAlign = style.align;
      const content = element.querySelector('[data-quote-text]');
      if (content && document.activeElement !== content) content.textContent = quoteText(d, key);
    });
    relayoutQuoteStage();
  }
  function syncQuoteControls() {
    const d = invLoad()[invType()];
    const style = quoteStyle(d, state.quoteSelectedLayer);
    document.querySelectorAll('[data-action="quote-select-layer"]').forEach((button) => button.classList.toggle('active', button.dataset.layer === state.quoteSelectedLayer));
    const content = document.querySelector('[data-quote-content]');
    if (content) content.value = quoteText(d, state.quoteSelectedLayer);
    document.querySelectorAll('[data-quote-style]').forEach((control) => { control.value = style[control.dataset.quoteStyle]; });
  }
  /* DOM-based relayout — uses actual rendered heights, not estimates.
   * Runs after any text change so no field ever overlaps the next one,
   * regardless of how long the text grows. Gaps stay exactly as defined. */
  function relayoutQuoteStage() {
    const stage = document.getElementById('quote-stage');
    if (!stage || stage.offsetHeight === 0) return;
    const d = invLoad()[invType()];
    const G = { ...QUOTE_GAPS, ...(QUOTE_VARIANTS[d.variant]?.gaps || {}) };
    const hideActivity = QUOTE_VARIANTS[d.variant]?.hideActivity;
    const hideActivityDetail = QUOTE_VARIANTS[d.variant]?.hideActivityDetail;
    const hideClosingLayout = QUOTE_VARIANTS[d.variant]?.hideClosing;
    const gapBefore = {
      toName:          G.date_toName,
      salutation:      G.toName_salutation,
      intro:           G.salutation_intro,
      durationLabel:   G.intro_durationLabel,
      'prices.0':      G.durationLabel_prices0,
      activity:        G.prices0_activity,
      activityDetail:  G.activity_activityDetail,
      closing:         hideActivity ? G.prices0_closing : (hideActivityDetail ? G.activityDetail_closing : G.activityDetail_closing),
    };
    const pageH = QUOTE_CANVAS.height;
    const scale = pageH / stage.offsetHeight; /* canvas-px per screen-px */
    let prevBottomCanvas = 0;
    quoteLayerKeys(d).forEach((key) => {
      const el = stage.querySelector('[data-quote-layer="' + key + '"]');
      if (!el) return;
      if (key === 'date') {
        const topCanvas = parseFloat(el.style.top) / 100 * pageH;
        prevBottomCanvas = topCanvas + el.offsetHeight * scale;
        return;
      }
      const gap = gapBefore[key] || 0;
      const newTopCanvas = prevBottomCanvas + gap;
      el.style.top = (newTopCanvas / pageH * 100).toFixed(3) + '%';
      prevBottomCanvas = newTopCanvas + el.offsetHeight * scale;
    });
  }

  function initQuoteStage() {
    const stage = document.getElementById('quote-stage');
    if (!stage) return;
    stage.addEventListener('input', (event) => {
      const text = event.target.closest('[data-quote-text]');
      if (!text) return;
      setQuoteText(invLoad()[invType()], text.dataset.quoteText, text.innerText.replace(/\n+$/, ''));
      invSave();
      relayoutQuoteStage();
    });
    stage.addEventListener('click', (event) => {
      const layer = event.target.closest('[data-quote-layer]');
      if (!layer) return;
      state.quoteSelectedLayer = layer.dataset.quoteLayer;
      stage.querySelectorAll('[data-quote-layer]').forEach((item) => item.classList.toggle('selected', item === layer));
      syncQuoteControls();
    });
    /* drag-to-reposition removed — layout is locked to match the printed template */
    setTimeout(relayoutQuoteStage, 0);
  }
  function drawInv() {
    const canvas = document.getElementById('inv-canvas');
    if (!canvas || state.view !== 'designs') return;
    if (invIsQuote()) drawQuote(canvas, invDraft());
    else drawDoc(canvas, invType(), invDraft());
  }

  function drawDoc(canvas, type, d) {
    const S = 2; const W = 700;
    const minRows = type === 'receipt' ? 10 : 12; const rowsN = Math.max(minRows, d.rows.length);
    const H = type === 'receipt' ? 980 + (rowsN - minRows) * 40 : 940 + (rowsN - minRows) * 36;
    canvas.width = W * S; canvas.height = H * S;
    const c = canvas.getContext('2d');
    c.setTransform(S, 0, 0, S, 0, 0);
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    c.direction = 'rtl';
    const INK = '#1d1d1d'; const PEN = '#1f3a93';
    const FONT = '"Heebo","Arial Hebrew",Arial,sans-serif';
    const HAND = '"Segoe Script","Bradley Hand","Noteworthy","Comic Sans MS","Arial Hebrew",cursive';
    const fit = (str, size, bold, font, maxW) => {
      let sz = size;
      c.font = `${bold ? '700 ' : ''}${sz}px ${font}`;
      while (maxW && c.measureText(str).width > maxW && sz > 9) { sz -= 1; c.font = `${bold ? '700 ' : ''}${sz}px ${font}`; }
    };
    const text = (str, x, y, o = {}) => {
      if (!str) return;
      fit(str, o.size || 20, o.bold, o.font || FONT, o.maxW);
      c.fillStyle = o.color || INK; c.textAlign = o.align || 'right'; c.textBaseline = 'alphabetic';
      c.fillText(str, x, y);
    };
    const hand = (str, x, y, maxW, align = 'right', size = 22) => text(str, x, y, { size, font: HAND, color: PEN, maxW, align });
    const line = (x1, y1, x2, y2, w = 1.4) => { c.strokeStyle = INK; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
    const box = (x, y, w, h, lw = 1.6) => { c.strokeStyle = INK; c.lineWidth = lw; c.strokeRect(x, y, w, h); };
    const runs = (parts, xRight, y) => {
      let x = xRight;
      parts.forEach((p) => {
        c.font = `${p.bold ? '700 ' : ''}${p.size}px ${FONT}`;
        const w = c.measureText(p.t).width;
        c.fillStyle = INK; c.textAlign = 'right'; c.textBaseline = 'alphabetic';
        c.fillText(p.t, x, y); x -= w + 8;
      });
    };
    const amountCell = (value, xL, xR, yBase, split = 38, size = 22) => {
      if (value === '' || value === null || value === undefined || !Number.isFinite(value) || value === 0) return;
      const whole = Math.floor(Math.round(value * 100) / 100);
      const cents = Math.round((value - whole) * 100);
      const display = cents ? `${whole}.${String(cents).padStart(2, '0')}` : String(whole);
      hand(display, (xL + xR) / 2, yBase, xR - xL - 10, 'center', size);
    };

    /* fixed header — matches printed form style */
    text(INV_FIXED.name, 690, 54, { size: 44, bold: true });
    text(INV_FIXED.address, 690, 88, { size: 19 });
    text(INV_FIXED.mobile, 10, 88, { size: 19, align: 'left' });
    line(10, 106, 690, 106, 2.5);
    text(INV_FIXED.vat, 10, 146, { size: 19, bold: true, align: 'left' });
    text(INV_FIXED.original, 10, 172, { size: 15, align: 'left' });
    /* קבלה / חשבון מס' + number on same line */
    runs([
      { t: type === 'receipt' ? "קבלה מס'" : "חשבון מס'", size: 28, bold: true },
      { t: d.number || '', size: 26, bold: true }
    ], 690, 152);

    let sigY;
    if (type === 'receipt') {
      /* row 1: נתקבל מ + כתובת */
      text('נתקבל מ', 690, 208, { size: 19, bold: true }); line(602, 214, 365, 214, 1); hand(d.from, 598, 208, 228);
      text('כתובת', 352, 208, { size: 19, bold: true }); line(292, 214, 10, 214, 1); hand(d.address, 288, 208, 276);
      /* row 2: cash box + עבור */
      box(10, 224, 175, 44); text('במזומן', 258, 252, { size: 17 });
      amountCell(invNum(d.cash), 10, 185, 252, 38);
      text('עבור', 690, 250, { size: 19, bold: true }); line(640, 256, 300, 256, 1); hand(d.forWhat, 636, 250, 330);
      /* table */
      const top = 278; const head = 40; const rowH = 40; const rows = rowsN;
      const xs = [690, 540, 345, 180, 10];
      box(10, top, 680, head + rows * rowH, 2);
      for (let i = 0; i < rows + 1; i += 1) line(10, top + head + i * rowH, 690, top + head + i * rowH, i === 0 ? 2 : 1);
      xs.slice(1, 4).forEach((x) => line(x, top, x, top + head + rows * rowH, 2));
      [["מס' שיק", 615], ['בנק', 442], ['ז"פ', 262], ['סכום', 95]].forEach(([label, x]) => text(label, x, top + 27, { size: 19, bold: true, align: 'center' }));
      d.rows.forEach((r, i) => {
        const y = top + head + i * rowH + 27;
        hand(r.check, 615, y, 130, 'center'); hand(r.bank, 442, y, 185, 'center'); text(invDate(r.due), 262, y, { size: 20, align: 'center', maxW: 155 });
        amountCell(invNum(r.amount), 10, 180, y, 38);
      });
      const by = top + head + rows * rowH + 20;
      box(10, by, 170, 40);
      text('סה"כ', 252, by + 27, { size: 20, bold: true });
      amountCell(invTotal(type, d), 10, 180, by + 27, 38);
      text('במילים', 690, by + 78, { size: 20, bold: true }); box(10, by + 50, 600, 44, 1.6);
      hand(d.words, 600, by + 80, 580);
      sigY = by + 160;
    } else {
      text('לכבוד', 690, 208, { size: 19, bold: true }); line(630, 214, 330, 214, 1); hand(d.to, 626, 208, 292);
      text('ת.ז./ח.פ', 322, 208, { size: 19, bold: true }); line(235, 214, 10, 214, 1); hand(d.vatId, 230, 208, 215);
      text('כתובת', 690, 244, { size: 19, bold: true }); line(630, 250, 330, 250, 1); hand(d.address, 626, 244, 292);
      text('ת.ז.', 322, 244, { size: 19, bold: true }); line(265, 250, 10, 250, 1); hand(d.idNo, 260, 244, 245);
      const top = 264; const head = 38; const rowH = 36; const rows = rowsN;
      const xs = [690, 625, 270, 150, 10];
      box(10, top, 680, head + rows * rowH, 2);
      for (let i = 0; i < rows + 1; i += 1) line(10, top + head + i * rowH, 690, top + head + i * rowH, i === 0 ? 2 : 1);
      xs.slice(1, 4).forEach((x) => line(x, top, x, top + head + rows * rowH, 2));
      [['כמות', 657], ['פרטים', 447], ["מחיר יחי'", 210], ['סכום', 80]].forEach(([label, x]) => text(label, x, top + 26, { size: 18, bold: true, align: 'center' }));
      d.rows.forEach((r, i) => {
        const y = top + head + i * rowH + 26;
        hand(r.qty, 657, y, 55, 'center', 20); hand(r.details, 616, y, 340, 'right', 20); hand(r.price, 210, y, 105, 'center', 20);
        amountCell(invRowAmount(r), 10, 150, y, 38, 20);
      });
      const by = top + head + rows * rowH + 22;
      box(10, by, 170, 40);
      text('סה"כ', 252, by + 28, { size: 20, bold: true });
      amountCell(invTotal(type, d), 10, 180, by + 28, 38);
      sigY = by + 130;
    }
    /* date + signature (fixed stamp) */
    text('תאריך', 690, sigY, { size: 19, bold: true }); line(626, sigY + 5, 505, sigY + 5, 1); text(invDate(d.date), 622, sigY, { size: 24, align: 'right', maxW: 115 });
    text('חתימה', 488, sigY, { size: 17, bold: true }); line(422, sigY + 5, 10, sigY + 5, 1);
    if (stampImg.complete && stampImg.naturalWidth) {
      const sw = 220; const sh = sw * stampImg.naturalHeight / stampImg.naturalWidth;
      c.drawImage(stampImg, 216 - sw / 2, sigY - sh / 2, sw, sh);
    }
  }

  /* ── drawQuote — renders הצעת מחיר matching the printed template ── */
  function drawQuote(canvas, d) {
    const scale = 2;
    const pageW = QUOTE_CANVAS.width;
    const pageH = QUOTE_CANVAS.height;
    canvas.width = pageW * scale; canvas.height = pageH * scale;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, pageW, pageH);
    const tplImg = quoteTemplateImgFor(invType());
    if (tplImg.complete && tplImg.naturalWidth) ctx.drawImage(tplImg, 0, 0, pageW, pageH);
    /* compute dynamic y positions based on actual text heights + fixed px gaps */
    const positions = computeQuotePositions(d, ctx, pageW, pageH);
    /* no white masks — text renders directly over the template */
    const drawLines = (key) => {
      const content = quoteText(d, key);
      if (!content) return;
      const style = quoteStyle(d, key);
      const left = pageW * Number(style.x) / 100;
      const width = pageW * Number(style.w) / 100;
      const right = left + width;
      const startY = positions[key] !== undefined ? positions[key] : pageH * Number(style.y) / 100;
      const size = Number(style.size) || 16;
      ctx.save();
      ctx.direction = 'rtl';
      ctx.font = String(style.weight || '400') + ' ' + size + 'px ' + (style.family || 'Arial, sans-serif');
      ctx.fillStyle = style.color || '#123463';
      ctx.textBaseline = 'top';
      ctx.textAlign = style.align || 'right';
      const anchor = style.align === 'left' ? left : style.align === 'center' ? left + width / 2 : right;
      let y = startY;
      String(content).split('\n').forEach((sourceLine) => {
        const words = sourceLine.split(/\s+/).filter(Boolean);
        let line = '';
        const output = [];
        words.forEach((word) => {
          const next = line ? line + ' ' + word : word;
          if (ctx.measureText(next).width > width && line) { output.push(line); line = word; } else line = next;
        });
        if (line || !words.length) output.push(line);
        output.forEach((lineText) => { ctx.fillText(lineText, anchor, y, width); y += size * 1.24; });
      });
      ctx.restore();
    };
    quoteLayerKeys(d).forEach(drawLines);
    return;

    const S = 2;
    const W = 794; /* A4 width at 96dpi */

    /* ── measure content height first ── */
    const lineH = 30;
    const priceLines = (d.prices || []).length;
    const actLines = (d.activityPrices || []).length;
    const introLines = (d.intro || '').split('\n').length;
    const goalLines = Math.ceil(((d.goal || '').length) / 72) + 1;
    const H = 180 + 60 + introLines * 24 + 32 + (d.durationLabel ? 28 : 0) + (d.activityLabel ? 28 : 0)
              + 10 + priceLines * lineH + (actLines > 0 ? 10 + actLines * lineH : 0)
              + 24 + goalLines * 24 + 100 + 100;

    canvas.width = W * S;
    canvas.height = Math.max(H, 980) * S;
    const c = canvas.getContext('2d');
    c.setTransform(S, 0, 0, S, 0, 0);

    /* background */
    c.fillStyle = '#fff';
    c.fillRect(0, 0, W, canvas.height / S);

    const INK = '#1d1d1d';
    const DARK = '#3a0a0a';   /* dark maroon for headers */
    const BODY = '#2b1a0a';   /* body text — slightly warm dark */
    const FONT = '"Heebo","Arial Hebrew",Arial,sans-serif';
    const ARABIC = '"Amiri","Traditional Arabic","Arial Hebrew",Arial,sans-serif';

    /* ── helper primitives ── */
    const txt = (str, x, y, opts = {}) => {
      if (!str) return;
      const sz = opts.size || 18;
      const bold = opts.bold || false;
      const font = opts.font || FONT;
      c.font = `${bold ? '700 ' : ''}${sz}px ${font}`;
      if (opts.maxW) {
        let s = sz;
        while (c.measureText(str).width > opts.maxW && s > 9) { s -= 1; c.font = `${bold ? '700 ' : ''}${s}px ${font}`; }
      }
      c.fillStyle = opts.color || INK;
      c.textAlign = opts.align || 'right';
      c.textBaseline = 'alphabetic';
      c.fillText(str, x, y);
    };

    const hline = (y, x1 = 20, x2 = W - 20, w = 1.5) => {
      c.strokeStyle = DARK; c.lineWidth = w;
      c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke();
    };

    /* multi-line RTL text — returns next Y */
    const multiLine = (str, x, y, opts = {}) => {
      const lh = opts.lh || 26;
      (str || '').split('\n').forEach((line) => {
        txt(line, x, y, opts);
        y += lh;
      });
      return y;
    };

    /* wrap long single line into multiple lines */
    const wrapLine = (str, x, y, maxW, opts = {}) => {
      const lh = opts.lh || 24;
      const sz = opts.size || 16;
      const bold = opts.bold || false;
      const font = opts.font || FONT;
      c.font = `${bold ? '700 ' : ''}${sz}px ${font}`;
      const words = str.split(' ');
      let line = '';
      let cy = y;
      words.forEach((word) => {
        const test = line ? line + ' ' + word : word;
        if (c.measureText(test).width > maxW && line) {
          txt(line, x, cy, { ...opts, size: sz, font });
          line = word;
          cy += lh;
        } else {
          line = test;
        }
      });
      if (line) { txt(line, x, cy, { ...opts, size: sz, font }); cy += lh; }
      return cy;
    };

    /* ── HEADER BAND ── */
    /* Arabic top line */
    txt('طريق نجاة – سف بحفن، لأننا جميعا نستحق الحياة', W - 20, 38, {
      size: 20, bold: true, color: DARK, align: 'right', font: ARABIC,
    });

    /* Hebrew title */
    txt('חגורת הצלה', 20, 38, { size: 24, bold: true, color: DARK, align: 'left' });

    /* Hebrew subtitle */
    txt('– נהג בזהירות, כי מגיע לכולנו לחיות!', 115, 38, { size: 17, color: DARK, align: 'left' });

    hline(50, 20, W - 20, 2.5);

    /* second Arabic line */
    txt('رامي غضبان – محاضر بموضوع الإحتراس على الطريف', W - 20, 74, {
      size: 16, color: DARK, align: 'right', font: ARABIC,
    });

    /* date — right aligned */
    const dateStr = (() => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d.date || '');
      return m ? `${m[3]}/${m[2]}/${m[1]}` : (d.date || '');
    })();
    txt(`תאריך: ${dateStr}`, W - 20, 100, { size: 17, color: INK, align: 'right' });

    hline(108, 20, W - 20, 1);

    /* ── RECIPIENT block ── */
    let y = 136;
    txt('לכבוד', W - 20, y, { size: 20, bold: true, color: DARK, align: 'right' });
    y += 28;
    if (d.toName) { txt(d.toName, W - 20, y, { size: 20, bold: false, color: INK, align: 'right' }); y += 28; }
    if (d.toSub)  { txt(d.toSub,  W - 20, y, { size: 18, color: INK, align: 'right' }); y += 28; }
    y += 10;

    /* salutation */
    (d.salutation || '').split('\n').forEach((line) => {
      txt(line, W - 20, y, { size: 18, color: INK, align: 'right' });
      y += 26;
    });
    y += 6;

    /* subject line */
    txt('הנדון: הצעת מחיר', W - 20, y, { size: 18, bold: true, color: INK, align: 'right' });
    y += 32;

    /* intro paragraph */
    (d.intro || '').split('\n').forEach((line) => {
      txt(line, W - 20, y, { size: 17, color: BODY, align: 'right' });
      y += 26;
    });
    y += 16;

    /* duration lines */
    if (d.durationLabel) {
      txt(d.durationLabel, W - 20, y, { size: 17, color: INK, align: 'right' });
      y += 28;
    }
    if (d.activityLabel) {
      txt(d.activityLabel, W - 20, y, { size: 17, color: INK, align: 'right' });
      y += 28;
    }
    y += 10;

    /* price rows */
    (d.prices || []).forEach((p) => {
      const label = p.label || '';
      const suffix = p.suffix || '';
      /* bold label, then normal suffix on same line */
      c.font = `700 17px ${FONT}`;
      const labelW = c.measureText(label).width;
      txt(label, W - 20, y, { size: 17, bold: true, color: INK, align: 'right' });
      txt(` ${suffix}`, W - 20 - labelW - 6, y, { size: 17, color: INK, align: 'right' });
      y += lineH;
    });

    /* activity price rows */
    if (d.activityPrices && d.activityPrices.length) {
      y += 10;
      (d.activityPrices || []).forEach((p) => {
        const label = p.label || '';
        const suffix = p.suffix || '';
        c.font = `700 17px ${FONT}`;
        const labelW = c.measureText(label).width;
        txt(label, W - 20, y, { size: 17, bold: true, color: INK, align: 'right' });
        txt(` ${suffix}`, W - 20 - labelW - 6, y, { size: 17, color: INK, align: 'right' });
        y += lineH;
      });
    }

    y += 14;

    /* closing line */
    if (d.closing) {
      txt(d.closing, W - 20, y, { size: 17, color: INK, align: 'right' });
      y += 30;
    }

    y += 10;

    /* goal paragraph — wrapped */
    const goalText = d.goal || '';
    y = wrapLine(goalText, W - 20, y, W - 40, { size: 15, color: '#444', lh: 24 });
    y += 20;

    /* ── SIGNATURE BLOCK ── */
    txt('בכבוד רב:', W - 20, y, { size: 18, bold: true, color: INK, align: 'right' });
    y += 28;
    txt('ראמי גדבאן', W - 20, y, { size: 20, bold: true, color: INK, align: 'right' });
    y += 28;
    txt('מרצה בנושא המלחמה', W - 20, y, { size: 18, color: INK, align: 'right' });
    y += 26;
    txt('בתאונות הדרכים', W - 20, y, { size: 18, color: INK, align: 'right' });
    y += 32;

    /* stamp */
    if (stampImg.complete && stampImg.naturalWidth) {
      const sw = 180;
      const sh = sw * stampImg.naturalHeight / stampImg.naturalWidth;
      /* left side of signature */
      c.drawImage(stampImg, 80, y - 20, sw, sh);
    }

    y += 60;
    hline(y, 20, W - 20, 1.5);
    y += 20;

    /* ── FOOTER ── */
    txt('גדבאן ראמי – מרצה בנושא המלחמה בתאונות הדרכים', W / 2, y, { size: 15, bold: true, color: DARK, align: 'center' });
    y += 22;
    txt('www.RamiGr.Com  GadRami@Gmail.Com  0524244577', W / 2, y, { size: 14, color: '#555', align: 'center' });
    y += 22;
    txt('رامي غضبان – محاضر بموضوع الإحتراس على الطريف', W / 2, y, { size: 14, color: DARK, align: 'center', font: ARABIC });

    /* resize canvas to actual content */
    const finalH = y + 30;
    if (finalH < canvas.height / S) {
      const imgData = c.getImageData(0, 0, canvas.width, Math.ceil(finalH * S));
      canvas.height = Math.ceil(finalH * S);
      c.setTransform(S, 0, 0, S, 0, 0);
      c.putImageData(imgData, 0, 0);
    }
  }

  function invDownload(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  function invFileName(ext) {
    const d = invDraft();
    if (invIsQuote()) {
      const dateStr = (d.date || 'new').replace(/[^\w-]/g, '');
      const suffix = ({ quoteParents: '-kenes', quoteElementary: '-yesodi', quoteSecondary: '-chativa-no-activity', quoteHighSchool: '-tichon-no-activity', quoteSecondaryActivity: '-chativa-with-activity', quoteHighSchoolActivity: '-tichon-with-activity' })[invType()] || '-klali';
      return `hatzaat-mchir${suffix}-${dateStr}.${ext}`;
    }
    return `${invType() === 'receipt' ? 'receipt' : 'invoice'}-${(d.number || 'new').replace(/[^\w-]/g, '')}.${ext}`;
  }
  function invPdf(canvas, a4 = false) {
    const b64 = canvas.toDataURL('image/jpeg', 0.95).split(',')[1];
    const bin = atob(b64); const jpeg = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) jpeg[i] = bin.charCodeAt(i);
    const pw = 595.28; const ph = a4 ? 841.89 : pw * canvas.height / canvas.width;
    const enc = new TextEncoder(); const chunks = []; const offsets = []; let len = 0;
    const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; };
    const obj = (n, body) => { offsets[n] = len; push(`${n} 0 obj\n${body}\nendobj\n`); };
    push('%PDF-1.4\n');
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw.toFixed(2)} ${ph.toFixed(2)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
    offsets[4] = len;
    push(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);
    push(jpeg); push('\nendstream\nendobj\n');
    const content = `q ${pw.toFixed(2)} 0 0 ${ph.toFixed(2)} 0 0 cm /Im0 Do Q`;
    obj(5, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
    const xref = len;
    push(`xref\n0 6\n0000000000 65535 f \n${[1, 2, 3, 4, 5].map((n) => `${String(offsets[n]).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(chunks, { type: 'application/pdf' });
  }

  let saved = '';
  try { saved = localStorage.getItem(PASS_KEY) || ''; } catch {}
  if (saved) { password = saved; boot(); } else loginScreen();
})();
