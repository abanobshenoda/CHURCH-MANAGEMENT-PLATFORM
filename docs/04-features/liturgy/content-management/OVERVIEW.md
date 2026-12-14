# Liturgy Content Management - إدارة محتوى الليتورجيا

> **الميزة**: Liturgy Content Management
> **التطبيق**: Liturgy Presentation
> **الأولوية**: 🟠 High
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة

---

## 1. Overview
لوحة إدارة محتوى مستقلة لـ Liturgy: رفع ملفات (PDF، صور، فيديو، صوت، نصوص)، تنظيم بـ 8 أنواع محتوى ليتورجي، ربط بالتقويم القبطي، دعم ثنائي اللغة (عربي/قبطي)، تحكم في الإصدارات، استيراد جماعي.

---

## 2. Business Purpose
- مصدر موحد لجميع المحتوى الليتورجي المستخدم في Presentation Mode
- تنظيم ذكي: يربط المحتوى بالتقويم القبطي (يظهر تلقائياً في اليوم المناسب)
- دعم ثنائي اللغة الأصلي: نصوص عربية وقبطية موازية
- إعداد للمحتوى: Sync to Offline للـ Presentation Mode

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Liturgy Operator** | `liturgy:manage:content` (CRUD كامل) |
| **Church Admin** | `liturgy:manage:content` |
| **Content Editor** | `liturgy:upload:media`، `liturgy:organize:content` |
| **System** | `liturgy:sync:offline` (Background) |

---

## 4. User Journey

### 4.1 رفع محتوى جديد
```
1. Liturgy Dashboard → Content Management → "Add New"
2. يختار Content Type (8 أنواع):
   - Liturgies (قداسات: باسيلي، غريغوري، كيرلس)
   - Tasbeha (تسبحة: كيهك، سنوية، أوشية، قطع)
   - Readings (قراءات: يومية، سنوية، صوميات، أعياد)
   - Agpeya (أجبية: ساعات، صلوات)
   - Synaxarion (سنكسار: سير قديسين - **مشترك مع Synaxarion Website**)
   - Katamaros (قطمارس: يومي، سنوي، صوميات، أعياد)
   - Feasts (أعياد ومناسبات: محتوى خاص لكل عيد)
   - Gospel (إنجيل: نصوص كاملة، بحث بآية)
3. يملأ البيانات:
   - Title (AR + Coptic)
   - Coptic Date Binding: Month/Day، أو Feast، أو Recurring
   - Files Upload: PDF (Main)، Images، Audio، Video
   - Sections/Bookmarks: للأقسام المهمة (إنجيل، بولس، كاثوليكون، إلخ)
   - Language: AR + COPTIC (مطلوب للاثنين)
4. Save → يظهر في List مع Status: Draft / Published / Archived
5. "Sync to Offline" → يضيف للـ Service Worker Manifest
```

### 4.2 التنظيم بالتقويم القبطي
```
1. Content List يظهر مع Coptic Date Badge
2. Filter by: Type، Month، Feast، Status
3. Calendar View: يظهر المحتوى المرتبط بكل يوم
4. Drag-Drop على التقويم لتغيير تاريخ المحتوى
```

### 4.3 المزامنة للـ Offline
```
1. Operator يضغط "Sync to Offline"
2. النظام: يقرأ Manifest، يحمل الملفات الجديدة، يحسب Hashes
3. Progress Bar: "Downloading 2.3 GB / 5.1 GB"
4. Complete: "Ready for Sunday - 5.1 GB cached، 147 items"
5. Offline Indicator في Presentation Mode: ✅ Online / ⚠️ Offline / ✅ Cached
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **ContentDashboard** | `pages/liturgy/ContentDashboard.tsx` | Stats، Quick Actions، Sync Button، Storage Usage |
| **ContentList** | `components/liturgy/ContentList.tsx` | Table/View، Filters (Type، Month، Feast، Status)، Calendar View Toggle |
| **ContentForm** | `components/liturgy/ContentForm.tsx` | Modal: Type Select، Title AR/COPTIC، Coptic Date، File Upload، Sections |
| **FileUploader** | `components/liturgy/FileUploader.tsx` | Multi-file، Drag-Drop، Progress، Type Validation، Auto-Optimize |
| **CopticDateBinder** | `components/liturgy/CopticDateBinder.tsx` | Month/Day Select، Feast Selector، Recurring Checkbox |
| **SectionManager** | `components/liturgy/SectionManager.tsx` | Sections مع Bookmarks، Order، Page Numbers |
| **BilingualEditor** | `components/liturgy/BilingualEditor.tsx` | Side-by-Side AR/COPTIC مع Sync Scroll |
| **OfflineSyncPanel** | `components/liturgy/OfflineSyncPanel.tsx` | Sync Button، Progress، Cache Status، Manifest Version |
| **ContentCalendarView** | `components/liturgy/ContentCalendarView.tsx` | Monthly Calendar مع Content Dots، Drag-Drop |
| **VersionHistory** | `components/liturgy/VersionHistory.tsx` | Timeline، Diff، Restore |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/liturgy/content                    → ContentDashboard
/liturgy/content/add                → ContentForm
/liturgy/content/:id/edit           → ContentForm
/liturgy/content/:id                → Content Detail
/liturgy/content/calendar           → ContentCalendarView
/liturgy/content/sync               → OfflineSyncPanel
```

### 6.2 State Management
```typescript
// stores/liturgyContentStore.ts
interface LiturgyContentState {
  contents: LiturgyContent[];
  filters: { type: ContentType[]; month: number; feastId: string; status: string };
  viewMode: 'table' | 'calendar';
  
  syncStatus: { progress: number; total: number; downloaded: number; status: 'idle'|'syncing'|'complete'|'error' };
  
  fetchContents: () => Promise<void>;
  createContent: (data: ContentCreateDto) => Promise<void>;
  updateContent: (id: string, data: ContentUpdateDto) => Promise<void>;
  deleteContent: (id: string) => Promise<void>;
  syncToOffline: () => Promise<void>;
  getSyncManifest: () => Promise<SyncManifest>;
}
```

### 6.3 Bilingual Editor
```typescript
// components/liturgy/BilingualEditor.tsx
export function BilingualEditor({ content, onChange }) {
  const [arContent, setArContent] = useState(content.ar);
  const [copticContent, setCopticContent] = useState(content.coptic);
  const [syncScroll, setSyncScroll] = useState(true);
  
  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium mb-1">العربية (RTL)</label>
        <RichTextEditor
          value={arContent}
          onChange={setArContent}
          dir="rtl"
          lang="ar"
          extensions={[VerseExtension, PrayerExtension]}
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">القبطية (LTR)</label>
        <RichTextEditor
          value={copticContent}
          onChange={setCopticContent}
          dir="ltr"
          lang="cop"
          extensions={[CopticTextExtension]}
          fontFamily="'New Athanasius', serif"
        />
      </div>
      <Switch checked={syncScroll} onChange={setSyncScroll}>
        مزامنة التمرير
      </Switch>
    </div>
  );
}
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
liturgy/
├── content-management/
│   ├── content-management.module.ts
│   ├── controllers/
│   │   ├── content.controller.ts
│   │   ├── sync-manifest.controller.ts
│   │   └── calendar.controller.ts
│   ├── services/
│   │   ├── content.service.ts
│   │   ├── sync-manifest.service.ts
│   │   ├── coptic-calendar-binding.service.ts
│   │   └── version-control.service.ts
│   ├── dto/
│   │   ├── create-content.dto.ts
│   │   ├── update-content.dto.ts
│   │   ├── file-upload.dto.ts
│   │   └── sync-manifest.dto.ts
│   └── content-management.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/liturgy/content` | List مع Filters، Pagination، Calendar View |
| POST | `/api/liturgy/content` | Create Content |
| GET | `/api/liturgy/content/:id` | Content Details مع Files، Sections |
| PATCH | `/api/liturgy/content/:id` | Update |
| DELETE | `/api/liturgy/content/:id` | Delete (Soft) |
| POST | `/api/liturgy/content/upload` | Multi-file Upload مع Optimization |
| GET | `/api/liturgy/content/manifest` | **Sync Manifest** للـ Service Worker |
| POST | `/api/liturgy/content/sync` | Receives Offline Queue (Future) |
| GET | `/api/liturgy/content/calendar` | Calendar View Data |
| GET | `/api/liturgy/content/:id/versions` | Version History |
| POST | `/api/liturgy/content/:id/restore/:versionId` | Restore Version |

### 7.3 Sync Manifest Generation
```typescript
// services/sync-manifest.service.ts
export class SyncManifestService {
  async generateManifest(churchId: string): Promise<SyncManifest> {
    const contents = await this.contentRepo.findPublished(churchId);
    const themes = await this.liturgicalThemeRepo.findAll(churchId);
    const fonts = await this.getCopticFonts();
    
    return {
      version: `v${Date.now()}`,
      generatedAt: new Date().toISOString(),
      content: contents.map(c => ({
        id: c.id,
        title: { ar: c.titleAr, coptic: c.titleCoptic },
        type: c.type,
        copticDate: c.copticMonth && c.copticDay ? { month: c.copticMonth, day: c.copticDay } : null,
        files: c.files.map(f => ({
          url: f.url,
          type: f.type,
          hash: f.hash,
          size: f.size,
        })),
        sections: c.sections,
        hash: c.hash,
        size: c.totalSize,
      })),
      themes: themes.map(t => ({ id: t.seasonId, colors: t.colors, highContrast: t.colors.highContrast })),
      fonts: fonts.map(f => ({ name: f.name, url: f.url, hash: f.hash })),
    };
  }
}
```

---

## 8. Database Requirements (Prisma - مشترك مع Synaxarion)

```prisma
model LiturgyContent {
  id            String   @id @default(cuid())
  churchId      String
  church        Church   @relation(fields: [churchId], references: [id])
  
  titleAr       String
  titleCoptic   String
  titleEn       String?
  
  type          ContentType // LITURGY، TASBEHA، READINGS، AGPEYA، SYNAXARION، KATAMAROS، FEASTS، GOSPEL
  
  // Coptic Calendar Binding
  copticMonth   Int?     // 1-13
  copticDay     Int?     // 1-30
  feastId       String?  // للربط بـ Feast
  isRecurring   Boolean  @default(false) // يظهر كل سنة
  
  // Content Files
  pdfUrl        String?  // Main PDF
  htmlContentAr String?  @db.Text // Rendered HTML AR
  htmlContentCoptic String? @db.Text // Rendered HTML Coptic
  thumbnailUrl  String?
  
  // Structure
  sections      Json?    // [{ id, title, order, pages: [{number, content, bookmarks}] }]
  bookmarks     Json?    // [{ sectionId, page, label }]
  
  // Media
  mediaFiles    MediaFile[] // Images، Audio، Video
  
  // Metadata
  language      Language[] @default([AR, COPTIC])
  isActive      Boolean  @default(true)
  status        PublishStatus @default(DRAFT) // DRAFT، PUBLISHED، ARCHIVED
  version       Int      @default(1)
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  createdBy     String
  updatedBy     String?
  
  @@index([churchId, type, isActive])
  @@index([copticMonth, copticDay, type])
  @@index([feastId])
  @@index([status])
}

enum ContentType {
  LITURGY
  TASBEHA
  READINGS
  AGPEYA
  SYNAXARION
  KATAMAROS
  FEASTS
  GOSPEL
}

enum Language {
  AR
  COPTIC
  EN
}

enum PublishStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

model MediaFile {
  id          String   @id @default(cuid())
  churchId    String
  contentId   String?
  content     LiturgyContent? @relation(fields: [contentId], references: [id])
  
  fileName    String
  originalName String
  mimeType    String
  size        Int
  type        MediaType // PDF، IMAGE، AUDIO، VIDEO
  
  url         String
  hash        String   // SHA256 for Cache Validation
  width       Int?
  height      Int?
  duration    Int?     // للـ Audio/Video
  
  createdAt   DateTime @default(now())
  
  @@index([contentId])
  @@index([mimeType])
}

enum MediaType {
  PDF
  IMAGE
  AUDIO
  VIDEO
  FONT
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-LCM-01 | Content Types ثابتة: 8 أنواع، كل نوع له هيكل Sections خاص |
| BR-LCM-02 | Coptic Calendar Binding: كل محتوى مرتبط بتقويم قبطي (شهر/يوم أو عيد) |
| BR-LCM-03 | Bilingual Required: AR + COPTIC مطلوبان للنشر |
| BR-LCM-04 | Sync Manifest: يولد تلقائياً عند النشر، يشمل Hashes للـ Cache Validation |
| BR-LCM-05 | Offline-First: جميع المحتوى المنشور يجب أن يكون متاحاً Offline |
| BR-LCM-06 | Version Control: كل Save = Version جديدة، Rollback متاح |
| BR-LCM-07 | File Optimization: Images → WebP/AVIF/Responsive، PDF Compression |
| BR-LCM-08 | Synaxarion Shared: Type = SYNAXARION يقرأه Synaxarion Website |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/liturgy-content.ts
export const contentFileSchema = z.object({
  url: z.string().url(),
  type: z.enum(['pdf', 'image', 'audio', 'video', 'font']),
  hash: z.string().length(64), // SHA256
  size: z.number().positive(),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  duration: z.number().int().positive().optional(),
});

export const sectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  order: z.number().int(),
  pages: z.array(z.object({
    number: z.number().int(),
    content: z.string(), // HTML or Reference
    bookmarks: z.array(z.object({ label: z.string(), position: z.number() })).optional(),
  })),
});

export const createContentSchema = z.object({
  titleAr: z.string().min(1).max(200),
  titleCoptic: z.string().min(1).max(200),
  titleEn: z.string().max(200).optional(),
  type: z.enum(['LITURGY', 'TASBEHA', 'READINGS', 'AGPEYA', 'SYNAXARION', 'KATAMAROS', 'FEASTS', 'GOSPEL']),
  copticMonth: z.number().int().min(1).max(13).optional(),
  copticDay: z.number().int().min(1).max(30).optional(),
  feastId: z.string().cuid().optional(),
  isRecurring: z.boolean().default(false),
  files: z.array(contentFileSchema).min(1, 'ملف واحد على الأقل مطلوب'),
  sections: z.array(sectionSchema).optional(),
  language: z.array(z.enum(['AR', 'COPTIC', 'EN'])).default(['AR', 'COPTIC']),
});

export type CreateContentInput = z.infer<typeof createContentSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **PDF كبير جداً (> 200MB)** | Chunked Upload، Streaming في Presentation |
| **محتوى لعيد متحرك** | يرتبط بـ Feast ID، Feast يحسب التاريخ سنوياً |
| **تحديث محتوى بعد Sync** | Manifest Version يتغير، Service Worker يحدث تلقائياً |
| **خط قبطي في HTML** | Font-face في CSS، Fallback: Noto Sans Coptic |
| **Media File مفقود** | Placeholder، Log Error، لا يكسر العرض |
| **Storage Full** | Warning، Cleanup Old Versions Option |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | ContentForm، FileUploader، BilingualEditor، CalendarView |
| `sharp` | Image Optimization |
| `pdf-lib` | PDF Metadata، Compression |
| `zod` | Validation |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **PDF.js** | Preview PDF في Editor |
| **WaveSurfer.js** | Audio Preview |
| **Video.js** | Video Preview |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Prisma Models (LiturgyContent، MediaFile) + Migration | 0.5 يوم |
| 2 | Content Service (CRUD، Filters، Versioning، Coptic Binding) | 2 يوم |
| 3 | File Upload Service (Multi، Optimization، Variants، Hash) | 2 يوم |
| 4 | Sync Manifest Service (Generation، Hash Validation، Versioning) | 1.5 يوم |
| 5 | Content Controller (Endpoints، DTOs، Guards، File Upload) | 1.5 يوم |
| 6 | Frontend: Content Dashboard (List، Filters، Calendar View، Stats) | 2 يوم |
| 7 | Frontend: Content Form (Type Select، Bilingual، Coptic Date، Files) | 3 يوم |
| 8 | Frontend: Bilingual Editor (Side-by-side AR/COPTIC، Sync Scroll) | 2 يوم |
| 9 | Frontend: Section Manager (Sections، Bookmarks، Pages) | 1.5 يوم |
| 10 | Frontend: Offline Sync Panel (Progress، Cache Status، Manifest) | 1.5 يوم |
| 11 | Frontend: Calendar View (Drag-Drop، Content Dots) | 1.5 يوم |
| 12 | Integration Testing (Upload، Sync، Versioning، Offline) | 2 يوم |
| 13 | E2E: Full Flow: Create → Publish → Sync → Present Offline | 1.5 يوم |
| **المجموع** | | **~22 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Content Validation: Bilingual Required، Coptic Date Valid، File Types |
| **Unit Tests** | Sync Manifest: Hash Generation، Version Increment، Content Filtering |
| **Integration Tests** | Content CRUD، File Upload، Versioning، Manifest Generation |
| **E2E Tests** | Create Content → Publish → Sync Offline → Present → Verify |
| **Offline Tests** | Disconnect → Present All Content → Connect → Auto-Sync |
| **Performance** | Large PDF (500MB) Upload → Optimize → Cache → Render Speed |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Content Management** | Authentication، UI Components (FileUploader، BilingualEditor)، Coptic Calendar، Liturgical Theming |
| **Presentation Mode** | Content Management (Data Source) |
| **Synaxarion Website** | Liturgy Content (SYNAXARION Type) |
| **Offline Sync** | Content Management (Manifest Source) |

---

## 17. Completion Criteria

- [ ] Content Types: 8 أنواع معرفة مع Sections Structures
- [ ] Coptic Calendar Binding: Month/Day، Feast، Recurring يعمل
- [ ] Bilingual Editor: Side-by-side AR/COPTIC، Sync Scroll، Coptic Font
- [ ] File Upload: Multi-file، Optimization (WebP/AVIF/Responsive)، Hash، Progress
- [ ] Sections/Bookmarks: إدارة أقسام، صفحات، إشارات مرجعية
- [ ] Sync Manifest: Auto-generate على النشر، Hashes، Versions، Themes، Fonts
- [ ] Offline Sync Panel: Progress Bar، Cache Size، Last Sync، Version
- [ ] Calendar View: Monthly، Content Dots، Drag-Drop لتغيير التاريخ
- [ ] Version Control: Auto-version، Diff، Rollback
- [ ] Unit Tests ≥ 90% Validation، 85% Sync Logic
- [ ] E2E: Create → Publish → Sync → Offline Present

---

## 18. Future Improvements

- [ ] **AI Content Tagging** (Auto-extract Sections، Generate Bookmarks)
- [ ] **Content Translation Assistant** (AR ↔ COPTIC مساعد)
- [ ] **Collaborative Editing** (Multi-user Real-time)
- [ ] **Audio/Video Transcription** للكلمات القبطية
- [ ] **Advanced Search** داخل المحتوى (Full-text مع Coptic Support)
- [ ] **Content Analytics** (Most Viewed، Reading Time، Popular Sections)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Liturgy > Content Management*
