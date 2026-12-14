# Task 08: Test Send + Multi-language (AR/EN)
Depends on: [./task-07-template-crud-mjml-editor.md](./task-07-template-crud-mjml-editor.md)
Goal: زر «Test Send» في المحرر + دعم AR/EN لكل قالب — كما في `NOTIFICATION_TEMPLATES.md` §3/§4.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-02/task-08-test-send-multilang` from the up-to-date main.
- [ ] 2. في المحرر: زر «Test Send» يفتح Modal يدخل Test Email / Phone / User ID → يستدعي الخدمة المناسبة (Email/WhatsApp) بالقالب الحالي + متغيرات تجريبية.
- [ ] 3. **Multi-language**: القالب الواحد ممكن يبقى AR وEN — في DB: صفين بـ`language` مختلف، نفس `name` و`channel`. المحرر يعرض تبويب «AR» و«EN» للتبديل.
- [ ] 4. المتغيرات التجريبية للـTest Send: values ثابتة (`userName: "أحمد"`، `eventName: "القداس"`، `date: "15 توت"`، `link: "https://..."`، `grade: "85%"`) — **اسأل Abanob** لو عايز قيم تانية.
- [ ] 4. اختبار: قالب AR → Test Send Email → يصل بالعربي؛ قالب EN → Test Send WhatsApp → يصل بالإنجليزي.
- [ ] 5. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 6. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 7. Tick this task in docs/PROGRESS.md.
