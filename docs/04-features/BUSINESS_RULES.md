# Business Rules - القواعد التجارية المجمعة

> **المرحلة**: Phase 03 - Feature Catalog
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **الغرض**: تجميع جميع القواعد التجارية في مكان واحد للمراجعة والتنفيذ

---

## قواعد المصادقة والصلاحيات (Auth & RBAC Rules)

| Rule ID | القاعدة | الوصف | التطبيقات |
|---------|---------|-------|-----------|
| BR-AUTH-01 | **Access Token Lifetime** | Access Token ينتهي في 15 دقيقة، يتم تجديده تلقائياً عبر Refresh Token | All |
| BR-AUTH-02 | **Refresh Token Lifetime** | Remember Me = 30 يوم، بدون = يوم واحد، HttpOnly Cookie فقط | All |
| BR-AUTH-03 | **Token Rotation** | كل استخدام لـ Refresh Token يولد زوج جديد (Access + Refresh)، القديم يُبطل | All |
| BR-AUTH-04 | **Single Session Per User** | اختياري: تسجيل دخول جديد يبطل الجلسات القديمة | All |
| BR-AUTH-05 | **Password Policy** | حد أدنى 12 حرف، تشفير Argon2id، فحص HaveIBeenPwned | All |
| BR-AUTH-06 | **Role Hierarchy** | Super Admin > Church Admin > Controller > Teacher > Deacon > Student/Parent | Controller |
| BR-AUTH-07 | **Permission Deny by Default** | لا صلاحية إلا بمنح صريحة، لا توريث تلقائي إلا عبر Role hierarchy | All |
| BR-AUTH-08 | **Resource-Level Permissions (Future)** | مستقبلاً: معلم يرى فصله فقط، Church Admin يرى كنيسته فقط | All |

---

## قواعد الأعضاء والعائلات (Members & Families Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-MEM-01 | **National ID Auto-Extract** | رقم قومي مصري صحيح → يستخرج تلقائياً: تاريخ الميلاد، الجنس، المحافظة، يعطل الحقول المقابلة |
| BR-MEM-02 | **National ID Validation** | خوارزمية التحقق المصرية (check digit، تاريخ صحيح، محافظة صحيحة) |
| BR-MEM-03 | **Four Names Required** | الاسم الأول، الثاني، الثالث، الرابع - 모두 مطلوبة للأقباط |
| BR-MEM-04 | **Family Auto-Add** | عند اختيار "Father" كدور في العائلة → يُقترح إضافة الأبناء تلقائياً بأسماء الوالد (الثاني، الثالث، الرابع) + نفس العنوان والتليفون |
| BR-MEM-05 | **Family Role Constraints** | أب واحد، أم واحدة، أبناء متعددون، لا دور مكرر لنفس الشخص في نفس العائلة |
| BR-MEM-06 | **Member Merge Criteria** | دمج مسموح فقط إذا: نفس National ID، أو نفس Email، أو نفس Phone Number |
| BR-MEM-07 | **Deacon Fields** | إذا "Deacon = Yes" → حقول إلزامية: Rank، Ordination Date، Donating Bishop |
| BR-MEM-08 | **Behavior Degree Default** | درجة السلوك افتراضياً 10، نطاق 0-100 |
| BR-MEM-09 | **Education Year Options** | من Pre-Kindergarten إلى سنوات الجامعة/الدراسات العليا، قابل للإضافة |
| BR-MEM-10 | **Incomplete Data Flag** | عضو يُعتبر بيانات ناقصة إذا: لا صورة، لا موبايل، لا إيميل، لا عنوان، لا فصل |

---

## قواعد الفصول (Classes Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-CLS-01 | **Class Roles** | كل فصل: Owner واحد (مسؤول)، Controllers متعددون، Teachers متعددون |
| BR-CLS-02 | **Student in One Class** | طالب لا يمكن أن يكون في فصلين بنفس السنة الدراسية (إلا إذا Transfer) |
| BR-CLS-03 | **Transfer Logic** | Transfer من فصل لآخر: يزيل من المصدر، يضيف للهدف، يسجل في Activity Log |
| BR-CLS-04 | **Teacher Assignment** | معلم يمكن أن يدرّس في عدة فصول، فصل واحد له معلمون متعددون |
| BR-CLS-05 | **Class Deletion** | حذف فصل به طلاب → ممنوع إلا بعد Transfer جميع الطلاب أو أرشفة الفصل |

---

## قواعد الفعاليات والحضور (Events & Attendance Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-EVT-01 | **Attendance Modes Mutual Exclusion** | حدث واحد = وضع حضور واحد فقط: All، Classes، أو No One |
| BR-EVT-02 | **Show Logic by Attendance Mode** | <br>• All → Show: Users with accounts / Members / Public<br>• Classes → Show: نفس اختيار Classes للـ Attendance<br>• No One → Show: نفس All |
| BR-EVT-03 | **Calendar Type Colors** | كل نوع تقويم له لون مميز، يستخدم في Cards، Calendar، Reports |
| BR-EVT-04 | **Repeat Patterns** | Daily، Weekly (أيام محددة)، Monthly (يوم ثابت أو نمط)، Yearly، Custom |
| BR-EVT-05 | **Kiosk Mode Requirements** | كشك الحضور: Full screen، Camera access، QR scan، Touch-friendly، Offline queue |
| BR-EVT-06 | **QR Code Content** | QR يحتوي: Member ID + Event ID + Timestamp + Signature (HMAC) |
| BR-EVT-07 | **Attendance Uniqueness** | عضو واحد = حضور واحد لكل جلسة، محاولة ثانية → "Already attended" |
| BR-EVT-08 | **Attendance by Proxy** | مسموح: مسؤول يسجل حضور عن عضو (مع تسجيل "Attended by") |
| BR-EVT-09 | **Event Residents Edit** | إذا Residents مفعل → المستخدمين المختارين يمكنهم تعديل الحدث، وإلا Admin فقط |
| BR-EVT-10 | **Location Optional** | موقع الفعالية اختياري: اسم مكان أو Google Maps coordinates |

---

## قواعد السنوات والفترات الدراسية (Academic Years & Periods Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-ACA-01 | **One Active Year** | سنة دراسية واحدة نشطة في الوقت نفسه، الباقي Archived |
| BR-ACA-02 | **Period Sequence** | الفترات بالتسلسل: Study → Review → Exams → Break (قابلة للتخصيص) |
| BR-ACA-03 | **No Overlap** | فترات نفس السنة لا تتداخل في التواريخ |
| BR-ACA-04 | **Historical Preservation** | لا حذف للسنوات السابقة، جميع البيانات محفوظة للاستعلام التاريخي |
| BR-ACA-05 | **Current Year Context** | جميع الصفحات تعرض بيانات السنة الحالية افتراضياً، مع Switcher |
| BR-ACA-06 | **Period Types Fixed** | أنواع الفترات: Study، Review، Exams، Break، Custom - كل نوع له لون/أيقونة |

---

## قواعد الامتحانات والدرجات (Exams & Grades Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-EXM-01 | **Exam Belongs to Subject** | كل امتحان لمادة واحدة، لفصل واحد، في فترة امتحانات واحدة |
| BR-EXM-02 | **Max Grade Validation** | الدرجة المدخلة ≤ الدرجة القصوى للامتحان، ≥ 0 |
| BR-EXM-03 | **One Grade Per Student Per Exam** | طالب واحد = درجة واحدة لكل امتحان، تحديث يحل محل القديم |
| BR-EXM-04 | **Grade Entry Authorization** | فقط: Controller، Teacher الفصل، Admin يمكنهم إدخال/تعديل الدرجات |
| BR-EXM-05 | **Bulk Entry Validation** | إدخال جماعي: يتحقق من جميع الصفوف قبل الحفظ، يعرض أخطاء سطر بسطر |
| BR-EXM-06 | **Exam Types** | Written، Oral، Practical، Project - كل نوع قد له وزن مختلف |

---

## قواعد النتائج والتصحيح (Results & Correction Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-RES-01 | **Term Selection** | النتائج تعرض لفصل دراسي واحد (Term 1/2/3) أو All (السنة كاملة) |
| BR-RES-02 | **Qualified Calculation** | طالب Qualified إذا: مجموع الدرجات ≥ 50%، ولا مادة < 30%، سلوك ≥ 5/10 |
| BR-RES-03 | **Percentage Calculation** | النسبة = (مجموع درجات الطالب / مجموع الدرجات القصوى) × 100 |
| BR-RES-04 | **Behavior Impact** | درجة السلوك تؤثر على الترتيب، لا على النجاح/الرسوب |
| BR-RES-05 | **Correction Workflow** | طلب تصحيح → مراجعة (Controller) → موافقة/رفض → تحديث الدرجة → Audit log |
| BR-RES-06 | **Correction Deadline** | طلبات التصحيح مقبولة خلال 14 يوم من نشر النتائج (قابلة للتكوين) |

---

## قواعد الطلاب المتغيبين (Missing Students Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-MIS-01 | **Multi-User Assignment** | مهمة غياب واحدة يمكن تعيينها لعدة مستخدمين (Owner + معلم الفصل + أب الاعتراف) |
| BR-MIS-02 | **All Must Complete** | المهمة لا تكتمل إلا إذا جميع المعينين ضغطوا "Mark Done" |
| BR-MIS-03 | **Status Workflow** | Waiting → In Progress (عند أول Start) → Done (عند اكتمال الكل) |
| BR-MIS-04 | **Repeat Patterns** | Weekly (أيام الأسبوع)، Bi-weekly، Monthly (يوم ثابت)، Yearly، Custom |
| BR-MIS-05 | **Final Repeat Date** | خيار: تاريخ انتهاء للتكرار، بعد ذلك لا تتولد مهام جديدة |
| BR-MIS-06 | **Missing Methods** | Visit، Phone، Message، Custom - كل طريقة لها أيقونة/لون |
| BR-MIS-07 | **Owner Default** | المنشئ افتراضياً Owner، يمكن تغييره لـ Admin/Teacher آخر |
| BR-MIS-08 | **Saved Reasons** | أسباب غياب محفوظة قابلة لإعادة الاستخدام، مع خيار إضافة سبب مخصص |

---

## قواعد الليتورجيا (Liturgy Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-LIT-01 | **Content Types Fixed** | 8 أنواع: Liturgies، Tasbeha، Readings، Agpeya، Synaxarion، Katamaros، Feasts، Gospel |
| BR-LIT-02 | **Coptic Calendar Binding** | كل محتوى مرتبط بتقويم قبطي: شهر، يوم، عيد/صوم، مناسبة |
| BR-LIT-03 | **Bilingual Required** | كل محتوى: عربي + قبطي (نص موازي)، خط قبطي مدعوم |
| BR-LIT-04 | **Offline-First** | جميع المحتوى متاح 100% offline، Sync عند الاتصال |
| BR-LIT-05 | **Multi-Screen Sync** | شاشة رئيسية تتحكم، شاشات فرعية تتابع عبر BroadcastChannel |
| BR-LIT-06 | **Remote Control Local Only** | التحكم من الموبايل عبر شبكة محلية فقط (لا إنترنت مطلوب) |
| BR-LIT-07 | **High Contrast Mandatory** | كل ثيم موسمي له نسخة High Contrast للبروجكتور |
| BR-LIT-08 | **Font Scaling Persisted** | حجم الخط محفوظ لكل شاشة/ثيم، يطبق تلقائياً |

---

## قواعد السينكسار (Synaxarion Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-SYN-01 | **Daily Content Auto** | قراءة اليوم تظهر تلقائياً بناءً على التاريخ (قبطي + ميلادي) |
| BR-SYN-02 | **Data Source Shared** | البيانات من نفس جداول Liturgy (Synaxarion content) |
| BR-SYN-03 | **Coptic-Gregorian Parallel** | التقويم يعرض التاريخين معاً دائماً |
| BR-SYN-04 | **Feasts/Fasts Calculated** | الأعياد والصوميات تحسب خوارزمياً، لا تخزن كتواريخ ثابتة |
| BR-SYN-05 | **Saint Profile Completeness** | قديس مكتمل: سيرة، عيد، أيقونة، صلوات، مراجع |
| BR-SYN-06 | **Search Scope** | البحث يشمل: السير، الصلوات، الأيقونات، المراجع، التواريخ |

---

## قواعد الثيمات الليتورجية (Liturgical Theming Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-THEME-01 | **Auto-Switch at Midnight** | التبديل في منتصف الليل (Africa/Cairo) بناءً على التقويم القبطي |
| BR-THEME-02 | **Feast Day Override** | عيد سيدية/سيديه يطبق ثيم خاص ليوم واحد، ثم يعود للموسم |
| BR-THEME-03 | **User Preference Priority** | تفضيل المستخدم (Auto/Fixed) يسود على Auto-switch |
| BR-THEME-04 | **High Contrast for Liturgy** | Liturgy Presentation يستخدم حصراً نسخة High Contrast |
| BR-THEME-05 | **Offline Themes** | جميع الثيمات مخزنة في IndexedDB، تعمل بدون إنترنت |
| BR-THEME-06 | **Transition Smooth** | انتقال 300ms، احترام prefers-reduced-motion |
| BR-THEME-07 | **Admin Override Audit** | تجاوز Admin للثيم يسجل في Activity Log مع السبب |

---

## قواعد الإشعارات (Notifications Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-NOT-01 | **In-App Real-time** | Socket.IO للإشعارات الفورية، تجميع في Notification Center |
| BR-NOT-02 | **Email Template Required** | كل نوع إشعار له template احترافي (MJML/HTML) |
| BR-NOT-03 | **WhatsApp Opt-in** | إرسال واتساب يتطلب موافقة مسبقة، Fallback للإيميل |
| BR-NOT-04 | **Notification Grouping** | إشعارات متشابهة في فترة قصيرة → مجمعة في واحدة |

---

## قواعد الاستيراد/التصدير (Import/Export Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-IMP-01 | **Template Required** | استيراد Excel يتطلب template محدد مع أعمدة إلزامية |
| BR-IMP-02 | **Validation Before Commit** | التحقق من جميع الصفوف، تقرير أخطاء، لا حفظ جزئي |
| BR-IMP-03 | **Rollback on Error** | إذا فشل أي صف → تراجع كامل، لا بيانات فاسدة |
| BR-EXP-01 | **Export Formats Fixed** | 8 صيغ: Excel، Titles، Names، Names Directory، QRs، QR Card، Images، Files |
| BR-EXP-02 | **QR Code Standard** | QR للأعضاء: vCard، QR للفعاليات: Event info، QR Card: بطاقة تعريف |

---

## قواعد سجلات النشاط (Activity Logs Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-LOG-01 | **Immutable Logs** | سجلات النشاط لا تُعدل ولا تُحذف، append-only |
| BR-LOG-02 | **Required Fields** | كل سجل: User ID، Action، Resource Type، Resource ID، Timestamp، IP، Metadata |
| BR-LOG-03 | **Retention** | افتراضي: سنة واحدة، قابل للتكوين، Archive بعد ذلك |
| BR-LOG-04 | **Sensitive Data Masking** | كلمات مرور، توكنات، بيانات شخصية حساسة → masked في اللوجز |

---

## قواعد الموقع العام (Deacons Website Rules)

| Rule ID | القاعدة | الوصف |
|---------|---------|-------|
| BR-DW-01 | **Public Read Only** | الزوار غير المسجلين: قراءة فقط، لا تعديل |
| BR-DW-02 | **Content Scheduling** | أخبار/صفحات: جدولة نشر، مسودات، Preview قبل النشر |
| BR-DW-03 | **SEO Per Language** | كل لغة لها meta tags، sitemap، hreflang خاص بها |
| BR-DW-04 | **Image Optimization** | صور تلقائياً → WebP/AVIF، Responsive sizes، Lazy loading |

---

## مصفوفة أولويات القواعد (Priority Matrix)

| الفئة | Critical | High | Medium | Low | المجموع |
|--------|----------|------|--------|-----|--------|
| Auth & RBAC | 5 | 3 | 0 | 0 | 8 |
| Members & Families | 6 | 4 | 0 | 0 | 10 |
| Classes | 3 | 2 | 0 | 0 | 5 |
| Events & Attendance | 6 | 4 | 0 | 0 | 10 |
| Academic Years | 4 | 2 | 0 | 0 | 6 |
| Exams & Grades | 4 | 2 | 0 | 0 | 6 |
| Results & Correction | 4 | 2 | 0 | 0 | 6 |
| Missing Students | 5 | 3 | 0 | 0 | 8 |
| Liturgy | 5 | 3 | 0 | 0 | 8 |
| Synaxarion | 4 | 2 | 0 | 0 | 6 |
| Liturgical Theming | 4 | 3 | 0 | 0 | 7 |
| Notifications | 2 | 2 | 1 | 0 | 5 |
| Import/Export | 3 | 1 | 0 | 0 | 4 |
| Activity Logs | 2 | 2 | 0 | 0 | 4 |
| Deacons Website | 2 | 2 | 0 | 0 | 4 |
| **المجموع** | **59** | **37** | **1** | **0** | **97** |

---

## Next Steps (الخطوات التالية)

1. **مراجعة مع المستخدم** - تأكيد القواعد، إضافة مفقودة
2. **ربط كل قاعدة بملف الميزة المقابل** في Phase 03
3. **تحويل القواعد لـ Unit Tests** في Phase 11

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog*
