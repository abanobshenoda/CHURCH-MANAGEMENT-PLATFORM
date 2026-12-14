# Task 11: Step 4 Address Map tab
Depends on: [./task-10-step14-review-draft.md](./task-10-step14-review-draft.md)
Goal: تبويب Map في Step 4 — Google Maps → Click يضع Pin → يعكس على الحقول (Street، City، Area، Property No، Floor، Apartment).

## الحقيقة المثبّتة الآن
- `MEMBER_ADD_TIMELINE.md` Step 4: Tabs: Form / Map.
- Form: Street، Distinctive Features، City (Auto من National ID أو Default: **أسيوط**)، Area (Select من Areas موجودة)، Property No، Floor، Apartment.
- Map: Google Maps → Click يضع Pin → يعكس على الحقول.
- `docs/08-devops/ENVIRONMENT_VARIABLES.md` فيه متغيرات Google Maps — **اسأله عن الـAPI Key**.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-03/task-11-step4-address-map` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: Google Maps API Key متوفر؟ ولا نستخدم Leaflet/OpenStreetMap مجانًا؟ (التكلفة والحصص بتتغير، ومحتاج قراره).
- [ ] 3. ابنِ `Step4_Address` مع Tabين: Form / Map، وحالة مشتركة للـaddress fields.
- [ ] 3. الـForm: City Default = **أسيوط** (كما في `.docx` و`BR-MEM-03`)، Area Select من القيم الموجودة في الأعضاء، الحقول التانية Text.
- [ ] 4. الـMap: Click → `reverseGeocode` → يملأ City/Area/Street/Property No — **اسأله**: هل نملأ Property No/Floor/Apartment من الـgeocoding؟ (غالبًا لأ، دي يدوية).
- [ ] 5. Validation: City Required، Area Required إذا المدينة ليها Areas — الـSelect يتغيّر حسب City.
- [ ] 6. اختبر على الموبايل (375px): Tabين، Pin يوضع، الحقول تتملأ.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
