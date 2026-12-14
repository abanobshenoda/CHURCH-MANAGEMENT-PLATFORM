# Task 05: شاشة الدخول في الـController
Depends on: [./task-04-auth-endpoints.md](./task-04-auth-endpoints.md)
Goal: شاشة دخول فعلية في `apps/controller` بتكلّم نقاط نهاية المصادقة — من غير أي زر بلا وظيفة.

## المرجع الموجود
- `docs/05-design-system/STITCH_PROMPTS/01-CONTROLLER/02-LOGIN_PAGE.md`
- `Stitch Designs/Controller/` فيه شاشة Login مصمّمة فعلًا (`code.html` + `screen.png` + `DESIGN.md`)
- من `.docx` الأصلي: Login فيه مبدّل لغة ومبدّل ثيم، و«Remember me = شهر / يوم»، و«forget password يرسل إيميل للـadmin»

## نقطة لازم تتحسم قبل الكود
**«نسيت كلمة السر» عند Abanob بتبعت إيميل للـadmin مش للمستخدم.** ده يعني: (1) مستخدم ما يقدرش يسترجع بنفسه، (2) محتاج قناة إشعار — والإشعارات في `phase-05`. **اسأله**: نعمل الطلب دلوقتي ويتنفّذ يدويًا من الـadmin لحد `phase-05`؟ ولا نسيّب الزر لحد ما الإشعارات تبقى شغالة؟ متاخدهوش قرارًا من نفسك.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-01/task-05-login-screen` from the up-to-date main.
- [ ] 2. ابنِ `/login` في `apps/controller` مطابقة للتصميم الموجود (راجع `Stitch Designs/Controller/`) — RTL، والخطوط من `docs/05-design-system/DESIGN_SYSTEM.md`.
- [ ] 3. اربط النموذج بنقاط نهاية [task-04](./task-04-auth-endpoints.md): بيانات غلط، حساب مقفل («حاول بعد كذا» من `lockedUntil`)، حساب غير نشط — كل واحد برسالة مختلفة.
- [ ] 4. اربط «تذكرني» بمدتي `BR-AUTH-02` (30 يوم / يوم واحد) — والمدد من إعدادات الخادم، **مش مكتوبة حرفيًا في الكود**.
- [ ] 5. مبدّل اللغة ومبدّل الثيم: **اسأل Abanob** عن اللغات المطلوبة دلوقتي (عربي + إنجليزي؟ قبطي في الـController؟) — ومتضفّش اختيار لغة من غير ما يكون في ترجمة فعلية، وإلا بقى زر بلا وظيفة.
- [ ] 6. **متنفّزش** «نسيت كلمة السر» قبل حسم الفقرة فوقه.
- [ ] 7. اختبر في المتصفح على الموبايل (375px) وعلى سطح المكتب: دخول صحيح، دخول غلط، حساب مقفل، والـRTL سليم.
- [ ] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 10. Tick this task in docs/PROGRESS.md.
