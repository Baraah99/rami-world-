/* عالم رامي — personal organiser, stored in Google Drive */
(() => {
  'use strict';

  const CHUNK_SIZE = 4 * 1024 * 1024; /* must be a multiple of 256 KB */
  const ICON = 'icon.svg';
  const API_URL = 'https://script.google.com/macros/s/AKfycbyuGiuXRp0dpocLglhwqnkRCozyKrH1Xbe35OTlhJeMm8ne4Bxo0DjA-W1k-qTOQ-4/exec';
  const LEGACY_KEY = 'rami-world-data-v2'; /* data saved by the old version in this browser */
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const app = $('#app');

  const copy = {
    ar: {
      loading: 'جارٍ تحميل بياناتك من Google Drive…', loadFailed: 'تعذر تحميل البيانات من Google Drive.', retry: 'إعادة المحاولة', saving: 'جارٍ الحفظ…', allSaved: 'محفوظ في Drive ✓', saveFailed: 'لم يتم الحفظ بعد. تحقق من الإنترنت — ستُعاد المحاولة.', uploading: 'جارٍ الرفع', fileTooBig: 'الملف أكبر من 500 MB. ارفعه مباشرة إلى Drive.', emptyFile: 'الملف فارغ.', openDrive: 'فتح مجلد التطبيق في Drive', reload: 'تحديث من Drive', lastSaved: 'آخر حفظ', importing: 'جارٍ الاستيراد…',
      download: 'تنزيل', opening: 'جارٍ فتح الملف…', noPreview: 'لا يمكن عرض هذا النوع هنا. اضغط «تنزيل» لفتحه.', openFailed: 'تعذر فتح الملف. تحقق من الإنترنت وحاول مرة أخرى.',
      password: 'كلمة المرور', enter: 'دخول', logout: 'خروج', badPassword: 'كلمة المرور غير صحيحة.', noPassword: 'أضف APP_PASSWORD (12 حرفًا على الأقل) في Apps Script.', oldCopy: 'بيانات قديمة على هذا الجهاز', moveOld: 'نقلها إلى Drive', moveOldQuestion: 'وجدنا بيانات قديمة على هذا الجهاز. هل تريد نقلها إلى Google Drive؟', replaceQuestion: 'سيتم استبدال بيانات التطبيق في Drive بالبيانات القديمة. متابعة؟', deleteOldQuestion: 'حذف النسخة القديمة من هذا الجهاز نهائيًا؟ تأكد أولًا أن كل شيء موجود في Drive.',
      app: 'عالم رامي', appSub: 'My World', private: 'بياناتك وملفاتك محفوظة في Google Drive الخاص بك.',
      home: 'الرئيسية', daily: 'يومي', calendar: 'التقويم', schools: 'المدارس والمؤسسات', events: 'المحاضرات والفعاليات',
      payments: 'المدفوعات', documents: 'المستندات', media: 'الصور والفيديوهات', reports: 'التقارير', settings: 'الإعدادات',
      greeting: 'يومك موفق ومثمر وسعيد، مستر رامي 😇', today: 'اليوم', add: 'إضافة', newEvent: 'إضافة محاضرة', newSimpleEvent: 'إضافة حدث', simpleEventName: 'اسم الحدث', simpleEventAdded: 'تمت إضافة الحدث', simpleEventUpdated: 'تم تحديث الحدث', simpleEventRequired: 'يرجى إدخال اسم الحدث والتاريخ والساعة.', addSchool: 'إضافة مدرسة', addTask: 'إضافة مهمة',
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
      dailyNotes: 'ملاحظات اليوم', saveNotes: 'حفظ الملاحظات', quickActions: 'إجراءات سريعة ⚡️', quickAddLecture: 'إضافة محاضرة + 📚', quickAddEvent: 'إضافة حدث + ➕',
      noItems: 'لا يوجد شيء هنا بعد.', noEvents: 'لا توجد محاضرات مطابقة.', noSchools: 'أضف أول مدرسة، ثم أضف المحاضرات والفعاليات لها.',
      eventAdded: 'تمت إضافة المحاضرة', eventUpdated: 'تم تحديث المحاضرة', schoolAdded: 'تمت إضافة المدرسة', schoolUpdated: 'تم تحديث بيانات المدرسة', deleted: 'تم الحذف', saved: 'تم الحفظ',
      documentsFor: 'مستندات المحاضرة', document: 'المستند', documentType: 'نوع المستند', quote: 'הצעת מחיר', invoice: 'חשבונית', receipt: 'קבלה', workOrder: 'הזמנת עבודה', otherDocument: 'مستند آخر', checked: 'مكتمل', missing: 'ناقص', addDocument: 'إضافة مستند', addAnotherDocument: 'إضافة مستند آخر', removeDocument: 'إزالة', documentRowsHint: 'اختر نوع المستند ثم ارفع الملف بجانبه. يمكنك إضافة أي عدد من الملفات.',
      documentAdded: 'تمت إضافة المستند', uploadNames: 'الملفات تُحفظ في Google Drive داخل مجلد المحاضرة.', uploadFile: 'رفع ملف', chooseFile: 'اختر ملفًا من جهازك', openFile: 'فتح الملف', fileAttached: 'تم إرفاق الملف', noFileAttached: 'لم يُرفق ملف بعد', 
      selectEvent: 'اختر المحاضرة', addMedia: 'إضافة وسائط', selectFiles: 'اختر صورًا أو فيديوهات', mediaNote: 'الصور والفيديوهات تُحفظ في Google Drive داخل مجلد المحاضرة نفسها.', mediaAdded: 'تمت إضافة الوسائط', lectureFolders: 'ملفات المحاضرات', openFolder: 'فتح الملف', backToLectures: 'كل المحاضرات', mediaFolderHint: 'اختر ملف محاضرة لعرض وإضافة صورها وفيديوهاتها.', noMediaForLecture: 'لا توجد صور أو فيديوهات لهذه المحاضرة بعد.', addMediaFromDevice: 'رفع صور أو فيديوهات من الجهاز', lectureFolder: 'ملف المحاضرة',
      total: 'الإجمالي', photos: 'صور', videos: 'فيديوهات', topSchools: 'أكثر المدارس نشاطًا', paymentState: 'حالة المدفوعات', monthlyActivity: 'عدد المحاضرات والفعاليات شهريًا', latestActivity: 'آخر الأنشطة',
      language: 'English', theme: 'الوضع الداكن', textSize: 'حجم النص', data: 'البيانات', export: 'تصدير نسخة', import: 'استيراد نسخة', reset: 'حذف كل البيانات', drive: 'Google Drive', 
      exportHint: 'نزّل نسخة احتياطية من بياناتك.', importHint: 'استورد ملف نسخة من عالم رامي.', resetHint: 'يمحو بيانات التطبيق من كل الأجهزة. الملفات تبقى في Drive.',
      confirm: 'تأكيد', confirmDelete: 'هل تريد الحذف؟ ملفات المستندات والوسائط المحذوفة تنتقل إلى سلة مهملات Drive.', confirmReset: 'هل تريد حذف كل بيانات عالم رامي من كل الأجهزة؟ تُحفظ نسخة احتياطية في Google Drive أولًا.',
      choose: 'اختيار', openMap: 'فتح الخريطة', call: 'اتصال', eventCount: 'محاضرة', schoolDeleted: 'تم حذف المدرسة', languageName: 'العربية',
      current: 'الحالي', fontNormal: 'عادي', fontLarge: 'كبير', fontXLarge: 'أكبر', invalidImport: 'ملف النسخة غير صالح.', importSuccess: 'تم استيراد بياناتك.',
      eventDetails: 'تفاصيل المحاضرة', schoolDetails: 'بيانات المدرسة', unnamedEvent: 'محاضرة بدون اسم', more: 'المزيد',
      formRequired: 'يرجى إدخال اسم المدرسة والتاريخ والوقت.', noMap: 'لم تضف رابط خريطة لهذه المدرسة بعد.', errorStorage: 'تعذر رفع الملف. تحقق من الإنترنت وحاول مرة أخرى.',
    },
    en: {
      loading: 'Loading your data from Google Drive…', loadFailed: 'Your data could not be loaded from Google Drive.', retry: 'Try again', saving: 'Saving…', allSaved: 'Saved to Drive ✓', saveFailed: 'Not saved yet. Check your connection — retrying.', uploading: 'Uploading', fileTooBig: 'The file is over 500 MB. Upload it to Drive directly.', emptyFile: 'The file is empty.', openDrive: 'Open the app folder in Drive', reload: 'Refresh from Drive', lastSaved: 'Last saved', importing: 'Importing…',
      download: 'Download', opening: 'Opening the file…', noPreview: 'This file type can’t be shown here. Press Download to open it.', openFailed: 'The file could not be opened. Check your connection and try again.',
      password: 'Password', enter: 'Enter', logout: 'Log out', badPassword: 'Wrong password.', noPassword: 'Add APP_PASSWORD (at least 12 characters) in Apps Script.', oldCopy: 'Old data on this device', moveOld: 'Move to Drive', moveOldQuestion: 'Old data was found on this device. Move it to Google Drive?', replaceQuestion: 'This replaces the app data in Drive with the old data. Continue?', deleteOldQuestion: 'Permanently delete the old copy on this device? Check first that everything is in Drive.',
      app: 'My World', appSub: 'RAMI’S ORGANISER', private: 'Your data and files are saved in your Google Drive.',
      home: 'Home', daily: 'Daily', calendar: 'Calendar', schools: 'Schools & institutions', events: 'Lectures & Activities',
      payments: 'Payments', documents: 'Documents', media: 'Photos & Videos', reports: 'Reports', settings: 'Settings',
      greeting: 'Have a productive and happy day, Mr. Rami 😇', today: 'Today', add: 'Add', newEvent: 'Add lecture', newSimpleEvent: 'Add event', simpleEventName: 'Event name', simpleEventAdded: 'Event added', simpleEventUpdated: 'Event updated', simpleEventRequired: 'Please enter an event name, date, and time.', addSchool: 'Add school', addTask: 'Add task',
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
      dailyNotes: 'Daily notes', saveNotes: 'Save notes', quickActions: 'Quick actions ⚡️', quickAddLecture: 'Add lecture + 📚', quickAddEvent: 'Add event + ➕',
      noItems: 'Nothing here yet.', noEvents: 'No matching events.', noSchools: 'Add your first school, then add its lectures and activities.',
      eventAdded: 'Event added', eventUpdated: 'Event updated', schoolAdded: 'School added', schoolUpdated: 'School details updated', deleted: 'Deleted', saved: 'Saved',
      documentsFor: 'Lecture documents', document: 'Document', documentType: 'Document type', quote: 'Quote', invoice: 'Invoice', receipt: 'Receipt', workOrder: 'Work order', otherDocument: 'Other document', checked: 'Complete', missing: 'Missing', addDocument: 'Add document', addAnotherDocument: 'Add another document', removeDocument: 'Remove', documentRowsHint: 'Choose a document type, then upload its file. You can add as many files as needed.',
      documentAdded: 'Document added', uploadNames: 'Files are saved in your Google Drive, inside the lecture folder.', uploadFile: 'Upload file', chooseFile: 'Choose a file from your device', openFile: 'Open file', fileAttached: 'File attached', noFileAttached: 'No file attached yet', 
      selectEvent: 'Select event', addMedia: 'Add media', selectFiles: 'Choose photos or videos', mediaNote: 'Photos and videos are saved in Google Drive inside their lecture folder.', mediaAdded: 'Media added', lectureFolders: 'Lecture folders', openFolder: 'Open folder', backToLectures: 'All lectures', mediaFolderHint: 'Choose a lecture folder to view and add its photos and videos.', noMediaForLecture: 'There are no photos or videos for this lecture yet.', addMediaFromDevice: 'Upload photos or videos from your device', lectureFolder: 'Lecture folder',
      total: 'Total', photos: 'Photos', videos: 'Videos', topSchools: 'Most active schools', paymentState: 'Payment state', monthlyActivity: 'Lectures & activities by month', latestActivity: 'Latest activity',
      language: 'العربية', theme: 'Dark theme', textSize: 'Text size', data: 'Data', export: 'Export backup', import: 'Import backup', reset: 'Delete all data', drive: 'Google Drive', 
      exportHint: 'Download a backup copy of your data.', importHint: 'Import a My World backup file.', resetHint: 'Clears the app data on all devices. Files stay in Drive.',
      confirm: 'Confirm', confirmDelete: 'Do you want to delete this? Deleted documents and media files move to the Drive trash.', confirmReset: 'Delete all My World data on every device? A backup copy is saved to Google Drive first.',
      choose: 'Choose', openMap: 'Open map', call: 'Call', eventCount: 'event', schoolDeleted: 'School deleted', languageName: 'English',
      current: 'Current', fontNormal: 'Normal', fontLarge: 'Large', fontXLarge: 'Largest', invalidImport: 'This backup file is not valid.', importSuccess: 'Your data was imported.',
      eventDetails: 'Event details', schoolDetails: 'School details', unnamedEvent: 'Untitled event', more: 'More',
      formRequired: 'Please enter a school name, date, and time.', noMap: 'No map link has been added for this school yet.', errorStorage: 'The file could not be uploaded. Check your connection and try again.',
    },
  };

  const navItems = [
    ['home', '⌂'], ['daily', '◷'], ['calendar', '▦'], ['schools', '⌂'], ['events', '▤'],
    ['payments', '₪'], ['documents', '▧'], ['media', '▣'], ['reports', '◔'], ['settings', '⚙'],
  ];

  const makeInitialData = () => ({
    version: 2,
    settings: { lang: 'ar', theme: 'light', textSize: 0 },
    profile: { firstShower: '2026-11-30' },
    schools: [], events: [], tasks: {}, notes: {}, eyes: {}, showerOverrides: {}, media: [],
  });

  function hydrate(input) {
    const base = makeInitialData();
    const safe = input && typeof input === 'object' ? input : {};
    const output = { ...base, ...safe };
    output.settings = { ...base.settings, ...(safe.settings || {}) };
    delete output.settings.driveUrl;
    output.profile = { ...base.profile, ...(safe.profile || {}) };
    output.profile.firstShower = '2026-11-30';
    ['schools', 'events', 'media'].forEach((key) => { output[key] = Array.isArray(safe[key]) ? safe[key] : []; });
    ['tasks', 'notes', 'eyes', 'showerOverrides'].forEach((key) => { output[key] = safe[key] && typeof safe[key] === 'object' ? safe[key] : {}; });
    output.schools = output.schools.map((school) => ({ country: school.country || school.town || '', contact: '', phone: '', teacher: '', teacherPhone: '', ...school }));
    output.events = output.events.map((event) => ({
      docs: [], paid: false, status: 'scheduled', quantity: 1, provider: 'national', type: 'lecture', stage: 'elementary', ...event,
      type: event.simpleEvent ? 'event' : (event.type === 'activity' ? 'both' : (event.type || 'lecture')),
      docs: (event.docs || []).map((doc) => ({ ...doc, type: doc.type === 'eligibility' ? 'quote' : doc.type })),
    }));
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
    calendarMode: 'month', eventFilter: { query: '', stage: '', paid: '', provider: '', country: '' }, paymentFilter: { query: '', state: '', country: '' }, docFilter: { query: '', type: '', country: '' }, reportFilter: { year: '', month: '', date: '', paid: '' }, mediaEventId: '', mediaFilter: { query: '', stage: '', country: '', provider: '' },
    modal: null, mobileMore: false, schoolFilter: { query: '', stage: '', paid: '' },
  };

  function t(key) { return copy[data.settings.lang]?.[key] || copy.ar[key] || key; }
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
    const unpaid = activeEvents().filter((event) => !event.simpleEvent && !event.paid);
    const paid = activeEvents().filter((event) => !event.simpleEvent && event.paid);
    const monthly = activeEvents().filter((event) => !event.simpleEvent && event.date?.slice(0, 7) === now.slice(0, 7));
    const upcoming = future.sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)).slice(0, 4);
    const feeling = data.eyes[now];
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
        ${metric(t('unpaid'), money(unpaid.reduce((sum, event) => sum + Number(event.amount || 0), 0)), `${unpaid.length} ${t('eventCount')}`)}
        ${metric(t('paid'), money(paid.reduce((sum, event) => sum + Number(event.amount || 0), 0)), `${paid.length} ${t('eventCount')}`)}
      </section>
      <section class="grid-2">
        <div class="card card-pad">
          <div class="section-title"><h2>${esc(t('routine'))}</h2><button class="btn compact secondary" data-action="navigate" data-view="daily">${esc(t('viewAll'))}</button></div>
          <div class="routine-card">
            <div class="routine-top"><div class="routine-display"><div class="routine-time">${esc(routineTime(now))}</div><span class="tag ${isShowerDay(now) ? '' : 'yellow'}">${isShowerDay(now) ? esc(t('shower')) : esc(t('noShower'))}</span></div><button class="btn secondary compact" data-action="navigate" data-view="calendar">${esc(t('viewCalendar'))}</button></div>
          </div>
        </div>
        <div class="card card-pad">
          <div class="section-title"><h2>${esc(t('upcoming'))}</h2><button class="btn compact secondary" data-action="navigate" data-view="events">${esc(t('viewAll'))}</button></div>
          <div class="timeline">${upcoming.length ? upcoming.map(timelineMarkup).join('') : empty('📅', t('noEvents'), `<button class="btn compact" data-action="open-event">${esc(t('newEvent'))}</button>`)}</div>
        </div>
      </section>
      <section class="grid-2">
        <div class="card card-pad"><div class="section-title"><h2>${esc(t('dayTasks'))}</h2><button class="btn compact" data-action="open-task" data-date="${now}">＋ ${esc(t('add'))}</button></div>${taskList(now)}</div>
        <div class="card card-pad"><div class="section-title"><h2>${esc(t('quickActions'))}</h2></div><div class="action-row"><button class="btn" data-action="open-event">${esc(t('quickAddLecture'))}</button><button class="btn secondary" data-action="open-simple-event">${esc(t('quickAddEvent'))}</button></div><div class="eyes-inline"><div><h3>${esc(t('eyeQuestion'))}</h3><p class="page-subtitle">${feeling === 'happy' ? esc(t('eyesHappyReaction')) : feeling === 'tired' ? esc(t('eyesTiredReaction')) : ''}</p></div><div class="eye-reaction-actions"><button class="eye-reaction ${feeling === 'happy' ? 'active' : ''}" data-action="set-eye" data-value="happy" aria-label="${esc(t('eyesHappyReaction'))}">😍</button><button class="eye-reaction ${feeling === 'tired' ? 'active' : ''}" data-action="set-eye" data-value="tired" aria-label="${esc(t('eyesTiredReaction'))}">🥲</button></div></div></div>
      </section>
      `;
  }

  function timelineMarkup(event) {
    return `<div class="timeline-item"><div class="timeline-time">${esc(event.time || '—')}</div><div class="timeline-body"><div class="timeline-title">${esc(eventName(event))}</div><div class="timeline-meta">${esc(schoolFor(event)?.name || '—')} · ${esc(shortDate(event.date))}</div></div>${paymentTag(event)}</div>`;
  }

  function taskList(date) {
    const tasks = tasksFor(date);
    if (!tasks.length) return empty('✓', t('noItems'), `<button class="btn compact" data-action="open-task" data-date="${date}">＋ ${esc(t('addTask'))}</button>`);
    return `<div>${tasks.map((task) => `<div class="task ${task.done ? 'done' : ''}"><button class="task-check" aria-label="${esc(t('taskDone'))}" data-action="task-toggle" data-date="${date}" data-id="${task.id}">${task.done ? '✓' : ''}</button><div class="task-time">${esc(task.time || '—')}</div><div class="task-label">${esc(task.text)}</div><button class="delete-link" aria-label="${esc(t('delete'))}" data-action="task-delete" data-date="${date}" data-id="${task.id}">×</button></div>`).join('')}</div>`;
  }

  function dailyPage() {
    const date = state.day;
    const dayEvents = showEventsFor(date);
    const showerToday = isShowerDay(date);
    return `
      <div class="page-head"><div><h1>${esc(t('routine'))} 📆</h1></div><div class="head-actions"><button class="btn" data-action="open-simple-event" data-date="${date}">＋ ${esc(t('newSimpleEvent'))} ➕</button></div></div>
      <div class="date-pager daily-date-pager"><button class="day-arrow" data-action="day-shift" data-step="-1" aria-label="${esc(t('prev'))}">→</button><div><h2>⏱️ ${esc(t('today'))}</h2><p class="page-subtitle">${esc(dateLong(date))}</p></div><button class="day-arrow" data-action="day-shift" data-step="1" aria-label="${esc(t('next'))}">←</button></div>
      <section class="daily-three">
        <div class="card card-pad"><div class="section-title"><h2>${esc(t('routine'))}</h2><span class="tag">⏱️</span></div><div class="daily-schedule">${dayEvents.length ? dayEvents.map((event) => `<div class="daily-schedule-item"><span class="daily-dot">•</span><span class="daily-time">${esc(event.time || '—')}</span><span>${esc(eventName(event))}</span></div>`).join('') : `<p class="page-subtitle">${esc(t('noEvents'))}</p>`}</div></div>
        <div class="card card-pad"><div class="section-title"><h2>${esc(t('quickActions'))}</h2></div><div class="action-row"><button class="btn" data-action="open-event" data-date="${date}">＋ ${esc(t('quickAddLecture'))} 📚</button><button class="btn secondary" data-action="open-simple-event" data-date="${date}">＋ ${esc(t('newSimpleEvent'))} ➕</button><button class="btn secondary" data-action="toggle-shower" data-date="${date}">${esc(showerToday ? t('postponeShower') : t('markShower'))} 💦</button></div></div>
        <div class="card card-pad"><div class="section-title"><h2>${esc(t('dailyNotes'))}</h2></div><form data-form="notes" data-date="${date}"><textarea name="notes" placeholder="${esc(t('notes'))}">${esc(data.notes[date] || '')}</textarea><div class="form-actions"><button class="btn" type="submit">${esc(t('saveNotes'))}</button></div></form></div>
      </section>`;
  }

  function calendarPage() {
    const selected = state.selectedDate;
    const selectedEvents = showEventsFor(selected);
    return `
      <div class="page-head"><div><h1>${esc(t('calendar'))} 🗓️</h1></div></div>
      <div class="calendar-toolbar"><div class="action-row"><button class="day-arrow" data-action="month-shift" data-step="-1" aria-label="${esc(t('prev'))}">→</button>${monthYearPicker()}<button class="day-arrow" data-action="month-shift" data-step="1" aria-label="${esc(t('next'))}">←</button></div><div class="segment"><button class="${state.calendarMode === 'month' ? 'active' : ''}" data-action="calendar-mode" data-mode="month">${esc(t('month'))}</button><button class="${state.calendarMode === 'week' ? 'active' : ''}" data-action="calendar-mode" data-mode="week">${esc(t('week'))}</button></div></div>
      ${state.calendarMode === 'month' ? monthGrid() : weekGrid()}
      <section class="card card-pad calendar-detail"><div class="section-title"><div><h2>${esc(t('selectedDay'))}</h2><p class="page-subtitle">${esc(dateLong(selected))}</p></div></div><div class="inline-actions" style="margin-bottom:12px"><button class="btn compact secondary" data-action="toggle-shower" data-date="${selected}">${esc(isShowerDay(selected) ? 'تأجيل الحمام 💦' : 'اجعل الحمام اليوم 💦')}</button><button class="btn compact" data-action="open-event" data-date="${selected}">＋ ${esc(t('quickAddLecture'))} 📚</button><button class="btn compact secondary" data-action="open-simple-event" data-date="${selected}">＋ ${esc(t('newSimpleEvent'))} ➕</button></div><div class="timeline">${selectedEvents.length ? selectedEvents.map((event) => `<div class="timeline-item"><div class="timeline-time">${esc(event.time || '—')}</div><div class="timeline-body"><div class="timeline-title">${esc(eventName(event))}</div></div><button class="btn compact secondary" data-action="open-event" data-id="${event.id}" data-date="${event.date}">✎ ${esc(t('edit'))}</button></div>`).join('') : `<p class="page-subtitle">${esc(t('noEvents'))}</p>`}</div></section>`;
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
    const leading = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    const names = weekDayNames().map((name) => `<div class="calendar-day-name">${esc(name)}</div>`).join('');
    let cells = Array.from({ length: leading }, () => '<div class="calendar-cell muted"></div>').join('');
    for (let day = 1; day <= days; day += 1) {
      const date = `${year}-${pad(month + 1)}-${pad(day)}`;
      const events = showEventsFor(date);
      const entries = events.slice(0, 2).map((event) => `<span class="calendar-event ${event.simpleEvent || event.type === 'activity' ? 'activity' : ''}">${esc(event.time || '')} ${esc(event.simpleEvent ? event.title : (schoolFor(event)?.name || t(event.type)))}</span>`).join('');
      const showerMarker = isShowerDay(date) ? '<span class="calendar-shower" title="حمام كامل 💦">💦</span>' : '';
      cells += `<button class="calendar-cell ${state.selectedDate === date ? 'selected' : ''} ${today() === date ? 'today' : ''} ${isShowerDay(date) ? 'has-shower' : ''}" data-action="select-date" data-date="${date}"><span class="calendar-number">${day}</span>${showerMarker}${entries}${events.length > 2 ? `<span class="calendar-event more">+${events.length - 2}</span>` : ''}</button>`;
    }
    return `<section class="calendar card"><div class="calendar-grid">${names}${cells}</div></section>`;
  }

  function weekGrid() {
    const start = weekStart(state.selectedDate);
    const days = Array.from({ length: 7 }, (_, index) => shiftDate(start, index));
    return `<section class="week-view">${days.map((date) => `<button class="week-day ${state.selectedDate === date ? 'selected' : ''}" data-action="select-date" data-date="${date}"><div class="week-day-header"><span>${esc(dateFrom(date).toLocaleDateString(locale(), { weekday: 'short' }))}</span><span>${esc(dateFrom(date).getDate())}</span></div>${showEventsFor(date).map((event) => `<div class="week-event">${esc(event.time)} · ${esc(eventName(event))}</div>`).join('')}</button>`).join('')}</section>`;
  }

  function schoolsPage() {
    const filter = state.schoolFilter;
    const schools = data.schools.filter((school) => {
      const events = data.events.filter((event) => event.schoolId === school.id && !event.simpleEvent && event.status !== 'canceled');
      const stages = events.map((event) => event.stage || 'elementary');
      const isPaid = events.length > 0 && events.every((event) => event.paid);
      return (!filter.query || `${school.name} ${school.country || school.town || ''}`.toLowerCase().includes(filter.query.toLowerCase())) && (!filter.country || (school.country || school.town || '') === filter.country) && (!filter.stage || stages.includes(filter.stage)) && (!filter.paid || (filter.paid === 'paid' ? isPaid : !isPaid));
    }).sort((a, b) => a.name.localeCompare(b.name, locale()));
    return `<div class="page-head"><div><h1>${esc(t('schools'))} 🏫</h1><p class="page-subtitle">${data.schools.length} ${esc(t('total'))}</p></div></div><form class="filter-bar card" data-form="school-filter"><div class="field"><label>${esc(t('schoolName'))}</label><input name="query" value="${esc(filter.query)}" placeholder="${esc(t('search'))}"></div><div class="field"><label>${esc(t('country'))}</label><input name="country" value="${esc(filter.country || '')}" placeholder="${esc(t('country'))}"></div><div class="field filter-short"><label>${esc(t('stage'))}</label><select name="stage"><option value="">${esc(t('all'))}</option>${option('elementary', t('elementary'), filter.stage)}${option('middle', t('middle'), filter.stage)}${option('high', t('high'), filter.stage)}${option('parents', t('parents'), filter.stage)}${option('women', t('women'), filter.stage)}</select></div><div class="field filter-short"><label>${esc(t('paymentStatus'))}</label><select name="paid"><option value="">${esc(t('all'))}</option>${option('paid', t('paid'), filter.paid)}${option('unpaid', t('unpaid'), filter.paid)}</select></div><button class="btn secondary" type="submit">${esc(t('filters'))}</button></form><section class="list">${schools.length ? schools.map(schoolCard).join('') : empty('🏫', t('noSchools'))}</section>`;
  }

  function schoolCard(school) {
    const count = eventCount(school.id);
    const events = data.events.filter((event) => event.schoolId === school.id && !event.simpleEvent && event.status !== 'canceled').sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));
    const latest = events[0];
    const paid = events.length > 0 && events.every((event) => event.paid);
    const mapUrl = school.map || (school.address ? `https:\/\/www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.address)}` : '');
    return `<article class="school-card card"><div class="event-head"><div><h2>${esc(school.name)}</h2></div><div class="school-topline"><span>${esc(t(latest?.stage || 'elementary'))}</span><span>${esc(school.country || school.town || school.address || '—')}</span><span>${count} ${esc(t('eventCount'))}</span><span class="tag ${paid ? 'green' : 'yellow'}">${paid ? esc(t('paid')) : esc(t('unpaid'))}</span></div></div><div class="school-info"><div><b>גורם מספק</b><span>${esc(providerLabel(latest?.provider || 'national'))}</span></div><div><b>${esc(t('contact'))}</b><span>${esc(school.contact || '—')}</span></div><div><b>${esc(t('teacher'))}</b><span>${esc(school.teacher || '—')}</span></div><div><b>${esc(t('teacherPhone'))}</b><span dir="ltr">${esc(school.teacherPhone || '—')}</span></div></div><div class="school-actions"><button class="btn compact secondary" data-action="navigate" data-view="documents">▧ ${esc(t('documents'))}</button><button class="btn compact secondary" data-action="navigate" data-view="media">▣ ${esc(t('media'))}</button><button class="btn compact secondary" data-action="open-school" data-id="${school.id}">✎ ${esc(t('edit'))}</button>${school.teacherPhone ? `<a class="btn compact secondary" dir="ltr" href="tel:${esc(school.teacherPhone)}">☎ ${esc(t('call'))}</a>` : ''}${mapUrl ? `<a class="btn compact secondary" href="${esc(mapUrl)}" target="_blank" rel="noopener">⌖ ${esc(t('openMap'))}</a>` : ''}<button class="btn compact danger" data-action="confirm-delete" data-kind="school" data-id="${school.id}">× ${esc(t('delete'))}</button></div></article>`;
  }

  function eventsPage() {
    const filter = state.eventFilter;
    const entries = data.events.filter((event) => {
      if (event.simpleEvent) return false;
      const haystack = `${schoolFor(event)?.name || ''} ${event.title || ''}`.toLowerCase();
      return (!filter.query || haystack.includes(filter.query.toLowerCase())) && (!filter.country || (schoolFor(event)?.country || schoolFor(event)?.town || '') === filter.country) && (!filter.stage || filter.stage === (event.stage || 'elementary')) && (!filter.provider || filter.provider === (event.provider || 'national')) && (!filter.paid || (filter.paid === 'paid') === Boolean(event.paid));
    }).sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));
    const active = activeEvents().filter((event) => !event.simpleEvent);
    const now = today();
    return `<div class="page-head"><div><h1>${esc(t('events'))} 🎯</h1><p class="page-subtitle">${active.length} ${esc(t('total'))}</p></div><div class="head-actions"><button class="btn" data-action="open-event">＋ ${esc(t('newEvent'))}</button></div></div><section class="metrics" style="margin-bottom:18px">${metric(t('upcomingMetric'), String(active.filter((event) => event.date >= now).length))}${metric(t('thisMonth'), String(active.filter((event) => event.date.slice(0, 7) === now.slice(0, 7)).length))}${metric(t('lecturesMetric'), String(active.filter((event) => event.type !== 'activity').length))}${metric(t('activitiesMetric'), String(active.filter((event) => event.type !== 'lecture').length))}</section><form class="filter-bar card" data-form="event-filter"><div class="field"><label>${esc(t('search'))}</label><input name="query" value="${esc(filter.query)}" placeholder="${esc(t('schoolName'))}"></div><div class="field"><label>${esc(t('country'))}</label><input name="country" value="${esc(filter.country)}" placeholder="${esc(t('country'))}"></div><div class="field filter-short"><label>${esc(t('stage'))}</label><select name="stage"><option value="">${esc(t('all'))}</option>${option('elementary', t('elementary'), filter.stage)}${option('middle', t('middle'), filter.stage)}${option('high', t('high'), filter.stage)}${option('parents', t('parents'), filter.stage)}${option('women', t('women'), filter.stage)}</select></div><div class="field filter-short"><label>${esc(t('paymentStatus'))}</label><select name="paidState"><option value="">${esc(t('all'))}</option>${option('paid', t('paid'), filter.paid)}${option('unpaid', t('unpaid'), filter.paid)}</select></div><div class="field filter-short"><label>${esc(t('provider'))}</label><select name="provider"><option value="">${esc(t('all'))}</option>${option('national', providerLabel('national'), filter.provider)}${option('gefen', providerLabel('gefen'), filter.provider)}</select></div><button class="btn secondary" type="submit">${esc(t('filters'))}</button></form><section class="list">${entries.length ? entries.map(eventCard).join('') : empty('🗓️', t('noEvents'), `<button class="btn" data-action="open-event">＋ ${esc(t('newEvent'))}</button>`)}</section>`;
  }

  function eventCard(event) {
    const school = schoolFor(event);
    const schoolCount = data.events.filter((item) => item.schoolId === event.schoolId && !item.simpleEvent && item.status !== 'canceled').length;
    return `<article class="event-card card"><div class="event-head"><div><div class="event-title">${esc(eventName(event))}</div><div class="event-details">${esc(school?.name || '—')} · ${esc(school?.country || school?.town || '—')} · ${schoolCount} ${esc(t('eventCount'))} · ${esc(shortDate(event.date))} · <span dir="ltr">${esc(event.time || '—')}</span></div></div>${paymentTag(event)}</div><div class="event-summary"><span class="tag">${esc(typeLabel(event.type))} ×${esc(event.quantity || 1)}</span><span class="tag">${esc(t(event.stage || 'elementary'))}</span><span class="tag yellow">${esc(providerLabel(event.provider))}</span></div><div class="event-footer"><strong class="event-amount">${esc(money(event.amount))}</strong><div class="inline-actions"><button class="btn compact secondary" data-action="navigate" data-view="documents">▧ ${esc(t('documents'))}</button><button class="btn compact secondary" data-action="navigate" data-view="media">▣ ${esc(t('media'))}</button>${school?.phone ? `<a class="btn compact secondary" dir="ltr" href="tel:${esc(school.phone)}">☎ ${esc(t('call'))}</a>` : ''}<button class="btn compact secondary" data-action="open-event" data-id="${event.id}">✎ ${esc(t('edit'))}</button><button class="btn compact ${event.paid ? 'secondary' : 'tone-yellow'}" data-action="payment-toggle" data-id="${event.id}">${esc(event.paid ? t('markUnpaid') : t('markPaid'))}</button><button class="btn compact danger" data-action="confirm-delete" data-kind="event" data-id="${event.id}">×</button></div></div></article>`;
  }

  function paymentsPage() {
    const entries = activeEvents().filter((event) => !event.simpleEvent);
    const agreed = entries.reduce((sum, event) => sum + Number(event.amount || 0), 0);
    const received = entries.filter((event) => event.paid).reduce((sum, event) => sum + Number(event.amount || 0), 0);
    const filter = state.paymentFilter;
    const results = entries.filter((event) => {
      const found = `${schoolFor(event)?.name || ''} ${event.title || ''}`.toLowerCase().includes(filter.query.toLowerCase());
      return found && (!filter.country || (schoolFor(event)?.country || schoolFor(event)?.town || '') === filter.country) && (!filter.state || (filter.state === 'paid') === Boolean(event.paid));
    }).sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));
    return `<div class="page-head"><div><p class="eyebrow">${esc(t('payments'))}</p><h1>${esc(t('payments'))}</h1><p class="page-subtitle">${esc(t('paymentState'))}</p></div></div><section class="metrics" style="margin-bottom:18px">${metric(t('agreed'), money(agreed))}${metric(t('received'), money(received))}${metric(t('unpaid'), money(agreed - received))}${metric(t('events'), String(entries.length))}</section><form class="filter-bar card" data-form="payment-filter"><div class="field"><label>${esc(t('search'))}</label><input name="query" value="${esc(filter.query)}" placeholder="${esc(t('schoolName'))}"></div><div class="field"><label>${esc(t('country'))}</label><input name="country" value="${esc(filter.country)}" placeholder="${esc(t('country'))}"></div><div class="field filter-short"><label>${esc(t('status'))}</label><select name="state"><option value="">${esc(t('all'))}</option>${option('paid', t('paid'), filter.state)}${option('unpaid', t('unpaid'), filter.state)}</select></div><button class="btn secondary" type="submit">${esc(t('filters'))}</button></form><section class="card card-pad documents-list">${results.length ? results.map(paymentRow).join('') : empty('₪', t('noEvents'))}</section>`;
  }

  function paymentRow(event) {
    const school = schoolFor(event);
    return `<div class="payment-row"><div><div class="document-name">${esc(school?.name || '—')}</div><div class="document-sub">${esc(eventName(event))} · ${esc(shortDate(event.date))}</div></div><strong class="event-amount">${esc(money(event.amount))}</strong><span class="${event.paid ? 'tag green' : 'tag yellow'}">${esc(event.paid ? t('paid') : t('unpaid'))}</span><span class="document-status">${esc(event.paidAt ? shortDate(event.paidAt) : '—')}</span><button class="btn compact ${event.paid ? 'secondary' : 'tone-yellow'}" data-action="payment-toggle" data-id="${event.id}">${esc(event.paid ? t('markUnpaid') : t('markPaid'))}</button></div>`;
  }

  function documentsPage() {
    const allDocs = data.events.flatMap((event) => docsFor(event).map((doc) => ({ event, doc })));
    const filter = typeof state.docFilter === 'string' ? { query: '', type: state.docFilter } : state.docFilter;
    const docs = allDocs.filter(({ event, doc }) => (!filter.type || doc.type === filter.type) && (!filter.country || (schoolFor(event)?.country || schoolFor(event)?.town || '') === filter.country) && (!filter.query || (schoolFor(event)?.name || '').toLowerCase().includes(filter.query.toLowerCase())));
    const counts = { quote: 0, invoice: 0, receipt: 0, workOrder: 0, other: 0 };
    allDocs.forEach(({ doc }) => { counts[doc.type] = (counts[doc.type] || 0) + 1; });
    return `<div class="page-head"><div><h1>${esc(t('documents'))} 📁</h1><p class="page-subtitle">${allDocs.length} ${esc(t('total'))}</p></div><div class="head-actions"><button class="btn" data-action="open-document">＋ ${esc(t('addDocument'))}</button></div></div><section class="metrics" style="margin-bottom:18px">${metric(t('total'), String(allDocs.length))}${metric(t('quote'), String(counts.quote || 0))}${metric(t('invoice'), String(counts.invoice || 0))}${metric(t('workOrder'), String(counts.workOrder || 0))}</section><form class="filter-bar card" data-form="document-filter"><div class="field"><label>${esc(t('schoolName'))}</label><input name="query" value="${esc(filter.query)}" placeholder="${esc(t('search'))}"></div><div class="field"><label>${esc(t('country'))}</label><input name="country" value="${esc(filter.country)}" placeholder="${esc(t('country'))}"></div><div class="field filter-short"><label>${esc(t('documentType'))}</label><select name="type"><option value="">${esc(t('all'))}</option>${['quote','invoice','receipt','workOrder','other'].map((type) => option(type, t(type === 'other' ? 'otherDocument' : type), filter.type)).join('')}</select></div><button class="btn secondary" type="submit">${esc(t('filters'))}</button></form><p class="help" style="margin:0 0 12px">${esc(t('uploadNames'))}</p><section class="card card-pad documents-list">${docs.length ? docs.map(documentRow).join('') : empty('▧', t('noItems'), `<button class="btn compact" data-action="open-document">＋ ${esc(t('addDocument'))}</button>`)}</section>`;
  }

  function documentRow({ event, doc }) {
    const filename = doc.fileName || t('noFileAttached');
    return `<div class="document-row"><div><div class="document-name">${esc(doc.name || t(doc.type === 'other' ? 'otherDocument' : doc.type))}</div><div class="document-sub">${esc(schoolFor(event)?.name || '—')} · ${esc(shortDate(event.date))}<br>${esc(filename)}</div></div><span class="tag">${esc(t(doc.type === 'other' ? 'otherDocument' : doc.type))}</span><span class="document-status">${esc(doc.done ? t('checked') : t('missing'))}</span><label class="checkbox-line"><input type="checkbox" data-change="doc-done" data-event-id="${event.id}" data-doc-id="${doc.id}" ${doc.done ? 'checked' : ''}> ${esc(t('checked'))}</label><div class="inline-actions">${doc.driveId ? `<button class="btn compact secondary" data-action="view-file" data-file="${esc(doc.driveId)}" data-name="${esc(doc.fileName || 'document')}" data-mime="${esc(doc.mimeType || '')}">${esc(t('openFile'))}</button>` : ''}<button class="btn compact secondary" data-action="choose-document-file" data-event-id="${event.id}" data-doc-id="${doc.id}">↑ ${esc(t('uploadFile'))}</button><button class="btn compact danger" data-action="confirm-delete" data-kind="document" data-event-id="${event.id}" data-id="${doc.id}">×</button></div></div>`;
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
    return `<figure class="media-card"><button type="button" class="media-thumb" data-action="view-file" data-file="${esc(item.driveId)}" data-name="${esc(item.name)}" data-mime="${esc(item.mimeType || '')}" aria-label="${esc(t('openFile'))}"><span class="media-placeholder">${item.kind === 'video' ? '🎬' : '🖼️'}</span><img data-thumb="${esc(item.driveId)}" alt="${esc(item.name)}" hidden>${item.kind === 'video' ? '<span class="media-play">▶</span>' : ''}</button><figcaption class="media-body"><div class="media-title">${esc(item.name)}</div><div class="media-sub">${esc(event ? `${schoolFor(event)?.name || '—'} · ${shortDate(event.date)}` : '—')}</div><button class="delete-link" data-action="confirm-delete" data-kind="media" data-id="${item.id}">${esc(t('delete'))}</button></figcaption></figure>`;
  }

  function reportsPage() {
    const filter = state.reportFilter;
    const events = activeEvents().filter((event) => !event.simpleEvent && (!filter.year || event.date?.startsWith(filter.year)) && (!filter.month || event.date?.startsWith(`${filter.year || new Date().getFullYear()}-${filter.month}`)) && (!filter.date || event.date === filter.date) && (!filter.paid || (filter.paid === 'paid') === Boolean(event.paid)));
    const total = events.reduce((sum, event) => sum + Number(event.amount || 0), 0);
    const paid = events.filter((event) => event.paid).reduce((sum, event) => sum + Number(event.amount || 0), 0);
    const percent = total ? Math.round((paid / total) * 100) : 0;
    const bySchool = data.schools.map((school) => ({ school, count: eventCount(school.id) })).filter((item) => item.count).sort((a, b) => b.count - a.count).slice(0, 5);
    const max = bySchool[0]?.count || 1;
    const currentYear = new Date().getFullYear();
    const monthly = Array.from({ length: 12 }, (_, index) => events.filter((event) => event.date?.startsWith(`${currentYear}-${pad(index + 1)}`)).length);
    const maxMonth = Math.max(1, ...monthly);
    const latest = events.slice().sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`)).slice(0, 5);
    return `<div class="page-head"><div><h1>التقارير📊</h1></div></div><form class="filter-bar card" data-form="report-filter"><div class="field"><label>السنة</label><input name="year" type="number" min="2000" max="2100" value="${esc(filter.year)}" placeholder="${currentYear}"></div><div class="field"><label>الشهر</label><input name="month" type="number" min="1" max="12" value="${esc(filter.month)}"></div><div class="field"><label>التاريخ</label><input name="date" type="date" value="${esc(filter.date)}"></div><div class="field filter-short"><label>${esc(t('paymentStatus'))}</label><select name="paid"><option value="">${esc(t('all'))}</option>${option('paid', t('paid'), filter.paid)}${option('unpaid', t('unpaid'), filter.paid)}</select></div><button class="btn secondary" type="submit">${esc(t('filters'))}</button></form><section class="card card-pad"><div class="section-title"><h2>${esc(t('paymentState'))}</h2></div><div class="donut-wrap"><div class="donut" style="--paid-percent:${percent}%" data-value="${percent}%"></div><div class="legend"><span><i style="background:var(--green)"></i>${esc(t('paid'))}: <b dir="ltr">${esc(money(paid))}</b></span><span><i style="background:var(--red)"></i>${esc(t('unpaid'))}: <b dir="ltr">${esc(money(total - paid))}</b></span></div></div></section><section class="card card-pad" style="margin-top:18px"><div class="section-title"><h2>${esc(t('monthlyActivity'))}</h2></div><div class="month-bars">${monthly.map((count, index) => `<div class="month-bar" style="--h:${(count / maxMonth) * 100}"><span>${index + 1}</span></div>`).join('')}</div></section><section class="card card-pad" style="margin-top:18px"><div class="section-title"><h2>${esc(t('latestActivity'))}</h2></div><div class="timeline">${latest.length ? latest.map(timelineMarkup).join('') : empty('◔', t('noItems'))}</div></section>`;
  }

  function settingsPage() {
    const sizes = ['fontNormal', 'fontLarge', 'fontXLarge'];
    return `<div class="page-head"><div><p class="eyebrow">${esc(t('settings'))}</p><h1>${esc(t('settings'))}</h1><p class="page-subtitle">${esc(t('private'))}</p></div></div><section class="settings-grid"><div class="card card-pad"><div class="setting-row"><div><div class="setting-title">${esc(t('languageName'))}</div><div class="setting-copy">${esc(t('language'))}</div></div><button class="btn secondary compact" data-action="toggle-language">${esc(t('language'))}</button></div><div class="setting-row"><div><div class="setting-title">${esc(t('theme'))}</div><div class="setting-copy">${data.settings.theme === 'dark' ? '☾' : '☀'}</div></div><button class="switch ${data.settings.theme === 'dark' ? 'on' : ''}" aria-label="${esc(t('theme'))}" data-action="toggle-theme"></button></div><div class="setting-row"><div><div class="setting-title">${esc(t('textSize'))}</div><div class="setting-copy">${esc(t(sizes[data.settings.textSize] || 'fontNormal'))}</div></div><button class="btn secondary compact" data-action="increase-font">A+</button></div></div><div class="card card-pad"><div class="section-title"><h2>${esc(t('data'))}</h2></div><div class="setting-row"><div><div class="setting-title">${esc(t('export'))}</div><div class="setting-copy">${esc(t('exportHint'))}</div></div><button class="btn secondary compact" data-action="export-data">↓ ${esc(t('export'))}</button></div><div class="setting-row"><div><div class="setting-title">${esc(t('import'))}</div><div class="setting-copy">${esc(t('importHint'))}</div></div><button class="btn secondary compact" data-action="choose-import">↑ ${esc(t('import'))}</button><input id="import-file" class="sr-only" type="file" accept="application/json,.json"></div><div class="setting-row"><div><div class="setting-title">${esc(t('reset'))}</div><div class="setting-copy">${esc(t('resetHint'))}</div></div><button class="btn danger compact" data-action="confirm-reset">${esc(t('reset'))}</button></div></div><div class="card card-pad"><div class="section-title"><h2>${esc(t('drive'))}</h2></div><div class="setting-row"><div><div class="setting-title">${esc(t('lastSaved'))}</div><div class="setting-copy">${esc(sync.savedAt ? new Date(sync.savedAt).toLocaleString(locale()) : '—')}</div></div><button class="btn secondary compact" data-action="reload-data">↻ ${esc(t('reload'))}</button></div>${legacyData() ? `<div class="setting-row"><div class="setting-title">${esc(t('oldCopy'))}</div><div class="inline-actions"><button class="btn secondary compact" data-action="move-old">${esc(t('moveOld'))}</button><button class="btn danger compact" data-action="delete-old">${esc(t('delete'))}</button></div></div>` : ''}<div class="setting-row"><button class="btn secondary compact" data-action="logout">${esc(t('logout'))}</button></div><div class="setting-row"><a class="btn compact" href="${esc(sync.folderUrl)}" target="_blank" rel="noopener">${esc(t('openDrive'))}</a></div></div></section>`;
  }

  function page() {
    return ({ home: homePage, daily: dailyPage, calendar: calendarPage, schools: schoolsPage, events: eventsPage, payments: paymentsPage, documents: documentsPage, media: mediaPage, reports: reportsPage, settings: settingsPage }[state.view] || homePage)();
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
    const event = data.events.find((item) => item.id === eventId) || { type: 'lecture', stage: 'elementary', quantity: 1, provider: 'national', date: date || today(), time: '09:00', amount: '', paid: false, docs: [] };
    const school = schoolFor(event) || {};
    return `${modalHeader(event.id ? t('eventDetails') : t('newEvent'))}<form data-form="event" data-id="${esc(event.id || '')}"><datalist id="school-names">${data.schools.map((item) => `<option value="${esc(item.name)}">`).join('')}</datalist><div class="field-grid two"><div class="field"><label>${esc(t('schoolName'))}</label><input required name="schoolName" list="school-names" value="${esc(school.name || '')}" placeholder="${esc(t('schoolName'))}"></div><div class="field"><label>${esc(t('country'))}</label><input required name="country" value="${esc(school.country || school.town || '')}" placeholder="${esc(t('country'))}"></div><div class="field"><label>${esc(t('stage'))}</label><select name="stage">${['elementary','middle','high','parents','women'].map((item) => option(item, t(item), event.stage)).join('')}</select></div><div class="field"><label>${esc(t('type'))}</label><select name="type">${['lecture','both'].map((item) => option(item, typeLabel(item), event.type)).join('')}</select></div><div class="field"><label>${esc(t('quantity'))}</label><select name="quantity">${[1,2,3,4].map((number) => option(number, number, event.quantity)).join('')}</select></div><div class="field"><label>${esc(t('provider'))}</label><select name="provider">${['national','gefen'].map((item) => option(item, providerLabel(item), event.provider)).join('')}</select></div><div class="field"><label>${esc(t('date'))}</label><input required name="date" type="date" value="${esc(event.date)}"></div><div class="field"><label>${esc(t('time'))}</label><input required name="time" type="time" value="${esc(event.time)}"></div><div class="field"><label>${esc(t('contact'))}</label><input required name="contact" value="${esc(school.contact || '')}"></div><div class="field"><label>${esc(t('phone'))}</label><input required name="phone" type="tel" inputmode="tel" dir="ltr" value="${esc(school.phone || '')}"></div><div class="field"><label>${esc(t('teacher'))}</label><input required name="teacher" value="${esc(school.teacher || '')}"></div><div class="field"><label>${esc(t('teacherPhone'))}</label><input required name="teacherPhone" type="tel" inputmode="tel" dir="ltr" value="${esc(school.teacherPhone || '')}"></div><div class="field"><label>${esc(t('amount'))}</label><input required name="amount" min="0" inputmode="decimal" type="number" value="${esc(event.amount)}"></div><div class="field"><label>${esc(t('paymentStatus'))}</label><select name="paidStatus">${option('paid', t('paid'), event.paid ? 'paid' : 'unpaid')}${option('unpaid', t('unpaid'), event.paid ? 'paid' : 'unpaid')}</select></div><div class="field full"><label>${esc(t('documentsFor'))}</label><div class="lecture-document-list" data-lecture-document-list>${lectureDocumentRow()}</div><button class="btn compact secondary" type="button" data-action="add-lecture-document">＋ ${esc(t('addAnotherDocument'))}</button><small class="help">${esc(t('documentRowsHint'))}</small></div></div><div class="modal-error" aria-live="polite"></div><div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${esc(t('cancel'))}</button><button type="submit" class="btn">${esc(t('save'))}</button></div></form>`;
  }

  function simpleEventModal(eventId, date) {
    const event = findEvent(eventId) || { title: '', date: date || today(), time: '09:00' };
    return `${modalHeader(event.id ? t('eventDetails') : t('newSimpleEvent'))}<form data-form="simple-event" data-id="${esc(event.id || '')}"><div class="field-grid two"><div class="field full"><label>${esc(t('simpleEventName'))}</label><input required autofocus name="title" value="${esc(event.title || '')}"></div><div class="field"><label>${esc(t('time'))}</label><input required name="time" type="time" value="${esc(event.time || '')}"></div><div class="field"><label>${esc(t('date'))}</label><input required name="date" type="date" value="${esc(event.date || '')}"></div></div><div class="modal-error" aria-live="polite"></div><div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${esc(t('cancel'))}</button><button type="submit" class="btn">${esc(t('save'))}</button></div></form>`;
  }

  function taskModal(date) {
    return `${modalHeader(t('addTask'))}<form data-form="task" data-date="${esc(date || state.day)}"><div class="field-grid two"><div class="field"><label>${esc(t('time'))}</label><input name="time" type="time"></div><div class="field"><label>${esc(t('date'))}</label><input disabled type="date" value="${esc(date || state.day)}"></div><div class="field full"><label>${esc(t('taskText'))}</label><input name="text" required autofocus></div></div><div class="modal-error" aria-live="polite"></div><div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${esc(t('cancel'))}</button><button type="submit" class="btn">${esc(t('addTask'))}</button></div></form>`;
  }

  function documentModal(eventId) {
    return `${modalHeader(t('addDocument'))}<form data-form="document"><div class="field-grid two"><div class="field full"><label>${esc(t('selectEvent'))}</label><select required name="eventId"><option value="">${esc(t('choose'))}</option>${eventOptions(eventId)}</select></div><div class="field"><label>${esc(t('documentType'))}</label><select name="type">${['quote','invoice','receipt','workOrder','other'].map((item) => option(item, t(item === 'other' ? 'otherDocument' : item))).join('')}</select></div><div class="field"><label>${esc(t('document'))}</label><input name="name" placeholder="${esc(t('document'))}"></div><div class="field full"><label>${esc(t('chooseFile'))}</label><input name="file" type="file"><small class="help">${esc(t('uploadNames'))}</small></div></div><div class="modal-error" aria-live="polite"></div><div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${esc(t('cancel'))}</button><button type="submit" class="btn">${esc(t('uploadFile'))}</button></div></form>`;
  }

  function confirmModal(modal) {
    const message = modal.kind === 'reset' ? t('confirmReset') : t('confirmDelete');
    return `${modalHeader(t('confirm'))}<p>${esc(message)}</p><form data-form="confirm" data-kind="${esc(modal.kind)}" data-id="${esc(modal.id || '')}" data-event-id="${esc(modal.eventId || '')}"><div class="form-actions"><button type="button" class="btn secondary" data-action="close-modal">${esc(t('cancel'))}</button><button type="submit" class="btn danger">${esc(t('confirm'))}</button></div></form>`;
  }

  function mobileMoreMarkup() {
    const extras = navItems.filter(([view]) => !['home', 'calendar', 'payments'].includes(view));
    return `<div class="mobile-more ${state.mobileMore ? 'show' : ''}">${extras.map(([view, icon]) => `<button class="${state.view === view ? 'active' : ''}" data-action="navigate" data-view="${view}">${icon} ${esc(t(view))}</button>`).join('')}<button data-action="toggle-language">◉ ${esc(t('language'))}</button><button data-action="toggle-theme">☾ ${esc(t('theme'))}</button></div>`;
  }

  function render() {
    applyDocumentSettings();
    app.innerHTML = `<div class="shell"><aside class="sidebar"><div class="brand"><img class="brand-mark" src="${ICON}" alt=""><div><div class="brand-name">${esc(t('app'))}</div><div class="brand-subtitle">${esc(t('appSub'))}</div></div></div><nav class="nav-group" aria-label="${esc(t('app'))}">${navItems.map(([view, icon]) => navButton(view, icon)).join('')}</nav><div class="sidebar-spacer"></div><div class="sidebar-foot"><button class="sidebar-utility" data-action="toggle-language">◎ ${esc(t('language'))}</button><button class="sidebar-utility" data-action="toggle-theme">${data.settings.theme === 'dark' ? '☾' : '☀'} ${esc(t('theme'))}</button><button class="sidebar-utility" data-action="increase-font">A+ ${esc(t('textSize'))}</button><p class="privacy-note">${esc(t('private'))}</p></div></aside><div class="workspace"><header class="mobile-topbar"><div class="mobile-brand"><img src="${ICON}" alt=""><span>${esc(t('app'))}</span></div><button class="btn secondary icon" data-action="toggle-mobile-more" aria-label="${esc(t('more'))}">☰</button></header><main class="content">${page()}</main></div></div>${mobileMoreMarkup()}<nav class="mobile-nav" aria-label="${esc(t('app'))}"><button class="${state.view === 'home' ? 'active' : ''}" data-action="navigate" data-view="home"><span class="nav-mobile-icon">⌂</span>${esc(t('home'))}</button><button class="${state.view === 'calendar' ? 'active' : ''}" data-action="navigate" data-view="calendar"><span class="nav-mobile-icon">▦</span>${esc(t('calendar'))}</button><button class="add-mobile" aria-label="${esc(t('newEvent'))}" data-action="open-event">＋</button><button class="${state.view === 'payments' ? 'active' : ''}" data-action="navigate" data-view="payments"><span class="nav-mobile-icon">₪</span>${esc(t('payments'))}</button><button class="${state.mobileMore ? 'active' : ''}" data-action="toggle-mobile-more"><span class="nav-mobile-icon">☰</span>${esc(t('more'))}</button></nav>${modalMarkup()}`;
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
  function navigate(view) { if (view === 'media') state.mediaEventId = ''; state.view = view; state.mobileMore = false; render(); window.scrollTo(0, 0); }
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
    if (action === 'calendar-mode') { state.calendarMode = button.dataset.mode; render(); return; }
    if (action === 'select-date') { state.selectedDate = button.dataset.date; state.calendarMonth = new Date(dateFrom(state.selectedDate).getFullYear(), dateFrom(state.selectedDate).getMonth(), 1); render(); return; }
    if (action === 'navigate-day') { state.day = button.dataset.date; return navigate('daily'); }
    if (action === 'task-toggle') { const task = findTask(button.dataset.date, idValue); if (task) { task.done = !task.done; commit(task.done ? t('taskDone') : t('saved')); } return; }
    if (action === 'task-delete') { const date = button.dataset.date; data.tasks[date] = tasksFor(date).filter((task) => task.id !== idValue); commit(t('taskDeleted')); return; }
    if (action === 'toggle-shower') { const date = button.dataset.date; const current = isShowerDay(date); data.showerOverrides[date] = { ...(data.showerOverrides[date] || {}), shower: !current }; commit(t('saved')); return; }
    if (action === 'reset-shower') { delete data.showerOverrides[button.dataset.date]; commit(t('saved')); return; }
    if (action === 'payment-toggle') { const entry = findEvent(idValue); if (entry) { entry.paid = !entry.paid; entry.paidAt = entry.paid ? today() : ''; commit(entry.paid ? t('paid') : t('unpaid')); } return; }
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
    if (action === 'choose-event-media') { $('#media-files')?.click(); return; }
    if (action === 'choose-import') { $('#import-file')?.click(); return; }
    if (action === 'export-data') { exportData(); return; }
    if (action === 'view-file') { openViewer(button.dataset.file, button.dataset.name, button.dataset.mime); return; }
    if (action === 'close-viewer') { closeViewer(); return; }
    if (action === 'reload-data') { refresh(true); return; }
    if (action === 'move-old') { if (window.confirm(t('replaceQuestion'))) applyImport(legacyData()); return; }
    if (action === 'delete-old') { if (!busy() && window.confirm(t('deleteOldQuestion'))) { localStorage.removeItem(LEGACY_KEY); render(); } return; }
    if (action === 'logout') { if (!busy()) location.reload(); return; }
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
        let school = data.schools.find((entry) => entry.name.trim().toLowerCase() === schoolNameInput.toLowerCase());
        const schoolValues = { name: schoolNameInput, country: value('country'), town: value('country'), contact: value('contact'), phone: value('phone'), teacher: value('teacher'), teacherPhone: value('teacherPhone') };
        if (!school) { school = { id: id('school'), address: '', map: '', notes: '', ...schoolValues }; data.schools.push(school); } else Object.assign(school, schoolValues);
        const existing = findEvent(form.dataset.id);
        const isPaid = value('paidStatus') === 'paid';
        const payload = { id: existing?.id || id('event'), schoolId: school.id, title: existing?.title || '', stage: value('stage') || 'elementary', type: value('type') || 'lecture', quantity: Number(value('quantity') || 1), provider: value('provider') || 'national', date, time, amount: Number(value('amount') || 0), status: existing?.status || 'scheduled', paid: isPaid, paidAt: isPaid ? (existing?.paidAt || today()) : '', docs: [...(existing?.docs || [])] };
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
      const payload = { id: existing?.id || id('event'), title, date, time, schoolId: '', type: 'event', stage: '', quantity: 1, provider: '', amount: 0, status: existing?.status || 'scheduled', paid: false, paidAt: '', docs: [], simpleEvent: true };
      if (existing) Object.assign(existing, payload); else data.events.push(payload);
      state.modal = null; commit(existing ? t('simpleEventUpdated') : t('simpleEventAdded')); return;
    }
    if (type === 'task') {
      const text = value('text'); const date = form.dataset.date;
      if (!text) return error(t('taskText'));
      data.tasks[date] = [...tasksFor(date), { id: id('task'), text, time: value('time'), done: false }];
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
    if (type === 'event-filter') { state.eventFilter = { query: value('query'), country: value('country'), stage: value('stage'), paid: value('paidState'), provider: value('provider') }; render(); return; }
    if (type === 'school-filter') { state.schoolFilter = { query: value('query'), stage: value('stage'), paid: value('paid'), country: value('country') }; render(); return; }
    if (type === 'payment-filter') { state.paymentFilter = { query: value('query'), country: value('country'), state: value('state') }; render(); return; }
    if (type === 'document-filter') { state.docFilter = { query: value('query'), country: value('country'), type: value('type') }; render(); return; }
    if (type === 'media-filter') { state.mediaFilter = { query: value('query'), country: value('country'), stage: value('stage'), provider: value('provider') }; render(); return; }
    if (type === 'report-filter') { state.reportFilter = { year: value('year'), month: value('month').padStart(2, '0'), date: value('date'), paid: value('paid') }; render(); return; }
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
    if (target.id === 'import-file') { importData(target.files?.[0]); }
  });

  function processConfirmation(kind, value, eventId) {
    if (kind === 'reset') { resetData(); return; }
    if (kind === 'event') data.events = data.events.filter((event) => event.id !== value);
    if (kind === 'school') data.schools = data.schools.filter((school) => school.id !== value);
    if (kind === 'media') { trashLater(data.media.find((item) => item.id === value)?.driveId); data.media = data.media.filter((item) => item.id !== value); }
    if (kind === 'document') { const event = findEvent(eventId); if (event) { trashLater(event.docs.find((doc) => doc.id === value)?.driveId); event.docs = event.docs.filter((doc) => doc.id !== value); } }
    state.modal = null; commit(kind === 'school' ? t('schoolDeleted') : t('deleted'));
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

  async function push() {
    if (sync.saving || !sync.dirty) return;
    sync.saving = true; sync.dirty = false; updateStatus();
    const snapshot = clone(data);
    const trash = sync.trash.splice(0);
    let next = 100;
    try {
      const result = await server('saveData', JSON.stringify(snapshot), sync.revision);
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
      render(); updateStatus();
      const old = legacyData();
      const driveEmpty = !data.schools.length && !data.events.length && !Object.keys(data.tasks).length;
      if (old && driveEmpty && window.confirm(t('moveOldQuestion'))) applyImport(old);
    } catch (failure) {
      console.error(failure);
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
    uploads.chain = uploads.chain.then(() => runUpload(job)).catch((failure) => {
      console.error(failure); notify(`${job.file.name}: ${t('errorStorage')}`);
    }).finally(() => { uploads.pending -= 1; updateStatus(); });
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
    uploads.name = file.name; uploads.percent = 0; updateStatus();
    const uploadId = await server('startUpload', { eventId: event.id, country: school?.country || school?.town || '', school: school?.name || '', lectureName: eventName(event), date: event.date, bucket, label, fileName: file.name, mimeType, size: file.size });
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
      Object.assign(targetDoc, { fileName: file.name, ...saved });
    }
    save(0); softRender(); notify(t('fileAttached'));
  }

  /* ---------- Viewing and downloading files inside the app ---------- */

  let viewer = null;

  function closeViewer() {
    if (!viewer) return;
    if (viewer.url) URL.revokeObjectURL(viewer.url);
    viewer.box.remove(); viewer = null;
  }

  async function openViewer(fileId, name, mime) {
    closeViewer();
    const box = document.createElement('div');
    box.className = 'viewer';
    box.setAttribute('role', 'dialog');
    box.innerHTML = `<div class="viewer-bar"><span class="viewer-name" dir="auto">${esc(name)}</span><a class="btn compact" data-download hidden>↓ ${esc(t('download'))}</a><button class="btn compact secondary" data-action="close-viewer">× ${esc(t('close'))}</button></div><div class="viewer-body"><p class="viewer-note">${esc(t('opening'))}</p></div>`;
    document.body.appendChild(box);
    const current = viewer = { box, url: '' };
    const body = $('.viewer-body', box);
    const note = (message) => { body.innerHTML = `<p class="viewer-note">${esc(message)}</p>`; };
    try {
      const parts = []; let offset = 0; let size = 1; let type = mime;
      while (offset < size) {
        const piece = await server('getChunk', fileId, offset);
        if (viewer !== current) return; /* closed while loading */
        parts.push(Uint8Array.from(atob(piece.data), (char) => char.charCodeAt(0)));
        offset = piece.next; size = piece.size; type = type || piece.mimeType;
        note(`${t('opening')} ${Math.min(100, Math.floor((offset / size) * 100))}%`);
      }
      current.url = URL.createObjectURL(new Blob(parts, { type: type || 'application/octet-stream' }));
      const link = $('[data-download]', box);
      link.href = current.url; link.download = name; link.hidden = false;
      let element;
      if (/^image\//.test(type)) element = document.createElement('img');
      else if (/^video\//.test(type)) element = document.createElement('video');
      else if (/^audio\//.test(type)) element = document.createElement('audio');
      else if (type === 'application/pdf' && navigator.pdfViewerEnabled) element = document.createElement('iframe');
      if (!element) { note(t('noPreview')); return; }
      element.onerror = () => note(t('noPreview'));
      element.controls = true; element.playsInline = true; element.title = name; element.alt = name; element.src = current.url;
      body.replaceChildren(element);
    } catch (failure) {
      console.error(failure);
      if (viewer === current) note(t('openFailed'));
    }
  }

  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeViewer(); });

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
  loginScreen();
})();
