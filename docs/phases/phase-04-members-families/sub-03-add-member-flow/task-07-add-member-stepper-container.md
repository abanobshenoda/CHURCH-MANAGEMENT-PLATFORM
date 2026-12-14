# Task 07: Stepper container + 14 step components
Depends on: [../sub-02-families/task-05-headship-transfer.md](../sub-02-families/task-05-headship-transfer.md)
Goal: حاوية الـModal بتاعة الـ14 خطوة مع Navigation، Progress، Validation Gate — المحرك بتاع كل خطوة.

## الحقيقة المثبّتة الآن
`MEMBER_ADD_TIMELINE.md` موثّق فيه الـ14 خطوة تفصيليًا مع UI/Validation لكل واحدة. `docs/05-design-system/STITCH_PROMPTS/01-CONTROLLER/19-ADD_MEMBER_MODAL.md` و`20-MEMBER_BULK_ACTIONS.md` موجودين، والتصميم في `Stitch Designs/Controller/`. **مفيش كود منفّذ**.

## المكونات المطلوبة (كل واحد ملف منفصل)
| المكون | الملف | الخطوة |
|---|---|---|
| `AddMemberModal` | `components/members/AddMemberModal.tsx` | Container |
| `Stepper` | `components/members/steps/Stepper.tsx` | 14 Steps |
| `Step1_Avatar` | `components/members/steps/Step1_Avatar.tsx` | 1 |
| `Step2_Names` | `components/members/steps/Step2_Names.tsx` | 2 |
| `Step3_NationalID` | `components/members/steps/Step3_NationalID.tsx` | 3 |
| `Step4_Address` | `components/members/steps/Step4_Address.tsx` | 4 |
| `Step5_Contact` | `components/members/steps/Step5_Contact.tsx` | 5 |
| `Step6_Classes` | `components/members/steps/Step6_Classes.tsx` | 6 |
| `Step7_Education` | `components/members/steps/Step7_Education.tsx` | 7 |
| `Step8_Work` | `components/members/steps/Step8_Work.tsx` | 8 |
| `Step9_FatherDeacon` | `components/members/steps/Step9_FatherDeacon.tsx` | 9 |
| `Step10_Marital` | `components/members/steps/Step10_Marital.tsx` | 10 |
| `Step11_Behavior` | `components/members/steps/Step11_Behavior.tsx` | 11 |
| `Step12_FamilyRole` | `components/members/steps/Step12_FamilyRole.tsx` | 12 |
| `Step13_AutoChildren` | `components/members/steps/Step13_AutoChildren.tsx` | 13 |
| `Step14_Review` | `components/members/steps/Step14_Review.tsx` | 14 |

## الـState Management (موصى به)
```typescript
// stores/addMemberStore.ts — Zustand
interface AddMemberState {
  currentStep: number;              // 1..14
  formData: Partial<MemberCreateDto>;
  stepValidation: Record<number, boolean>;
  draftSaved: boolean;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  validateStep: (step: number) => boolean;
  validateAll: () => boolean;
  saveDraft: () => void;
  loadDraft: () => void;
  clearDraft: () => void;
  submit: () => Promise<void>;
}
```

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-03/task-07-add-member-stepper-container` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: نسخة Next.js في `apps/controller` (task-01 phase-01/sub-02/task-05) هل اتسقفت؟ الكود ده محتاج App Router موجود.
- [ ] 3. ابدأ بـ`AddMemberModal` + `Stepper` (Navigation، Progress Bar، Validation Gate: `nextStep` مش يشتغل لو `validateStep(current)` false).
- [ ] 4. ابنِ كل `StepX` component كملف مستقل، وابتدأ بالـvalidation logic في hooks (`useStepValidation` كما في `MEMBER_ADD_TIMELINE.md` §6.2).
- [ ] 5. **اسأله عن لغة الـUI**: كل الـsteps بالعربي؟ إنجليزي كمان؟ (مبدل اللغة في Login موجود — DEC-022).
- [ ] 6. **متكتبش** منطق National ID، Father auto-children، Draft هنا — دول `task-08`، `task-09`، `task-10`. دي بس الحاوية.
- [ ] 7. اختبر Navigation: Next/Prev/GoToStep مع Validation Gate، والـProgress Bar يتحدّث.
- [ ] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 10. Tick this task in docs/PROGRESS.md.
