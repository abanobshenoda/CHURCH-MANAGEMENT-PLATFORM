# Task 07: Template CRUD + MJML Editor + Live Preview + Variables Panel
Depends on: [./task-06-notification-template-model.md](./task-06-notification-template-model.md)
Goal: إدارة القوالب من الواجهة: إنشاء، تعديل، معاينة، متغيرات، اختبار الإرسال — كما في `NOTIFICATION_TEMPLATES.md` §3/§4.

## الحقيقة المثبّتة الآن
- `NOTIFICATION_TEMPLATES.md` §3: Variables Panel (Drag & Drop)، MJML Editor مع Live Preview، Test Send.
- `NOTIFICATION_TEMPLATES.md` §4: Templates List مع Actions (Edit، Preview، Test Send، Delete).
- **مفيش MJML dependency** في `package.json`، ومفيش UI components للقوالب.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-02/task-07-template-crud-mjml-editor` from the up-to-date main.
- [ ] 2. ثبّت `mjml` و`mjml-react` في `apps/controller` (Frontend) و`mjml` في `backend/nestjs-api` (Backend rendering).
- [ ] 3. ابنِ Backend endpoints: `POST/GET/PUT/DELETE /notification-templates` محميّة بـ`@Permissions('notification_templates:*')`.
- [ ] 4. ابنِ Frontend في `apps/controller`:
   - **Templates List**: Table مع Name، Channel، Language، Last Used، Actions.
   - **Editor Modal**: MJML Editor (CodeMirror/Monaco) + Live Preview (iframe) + Variables Panel (Drag & Drop).
   - **Variables Panel**: قائمة المتغيرات (`userName`, `eventName`, `date`, `link`, `grade`...) قابلة للسحب للإيديتور.
   - **Test Send**: زر «إرسال تجريبي» → Modal يدخل Test Email/Phone → يرسل عبر الخدمة.
- [ ] 5. **Multi-language**: كل قالب ليه `language` (AR/EN/BOTH) — المحرر يعرض التبويب المناسب.
- [ ] 6. **اسأل Abanob**: هل `subject` للإيميل يبقى حقل منفصل في القالب، ولا جزء من الـMJML؟ (التوصية: منفصل، عشان الـMJML ما بيعملش subject).
- [ ] 6. اختبر: إنشاء قالب → Preview → Test Send → يصل للإيميل/الواتساب → List يحدث.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
