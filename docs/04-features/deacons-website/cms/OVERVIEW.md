# Deacons Website CMS - نظام إدارة المحتوى للموقع العام

> **الميزة**: CMS (Content Management System)
> **التطبيق**: Deacons Website
> **الأولوية**: 🟠 High
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة
> **المرجع**: مشابه لـ https://stgeorgesaman.com/

---

## 1. Overview
نظام إدارة محتوى كامل للموقع العام لمدرسة الشمامسة: صفحات ثابتة، أخبار، فعاليات، معرض وسائط، قوائم تنقل، مع دعم **Multi-language (AR/EN)** و **RTL/LTR** و **SEO** كامل.

---

## 2. Business Purpose
- واجهة عامة احترافية لمدرسة الشمامسة (مثل stgeorgesaman.com)
- تمكين غير التقنيين من إدارة المحتوى بسهولة
- دعم اللغتين العربية والإنجليزية مع اتجاهات صحيحة
- SEO محسن للظهور في محركات البحث
- جدولة النشر، مسودات، معاينة قبل النشر

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Church Admin** | `dw:manage:*` (كل شيء) |
| **Content Editor** | `dw:manage:pages`، `dw:manage:news`، `dw:manage:events`، `dw:manage:media`، `dw:manage:menu` |
| **Public User** | `dw:read:public` (قراءة فقط) |

---

## 4. User Journey

### 4.1 إنشاء خبر جديد (News)
```
1. Editor يفتح Deacons Dashboard → News → "Add New"
2. Tiptap Rich Editor يفتح:
   - Title (AR + EN): "افتتاح التسجيل للعام الدراسي الجديد" / "Registration Opens for New Academic Year"
   - Slug: Auto-generate من Title، قابل للتعديل
   - Category: Select (إعلانات إدارية، أخبار روحية، أنشطة، إلخ)
   - Tags: Multi-select (تسجيل، مدارس، شمامسة، 2026)
   - Featured Image: Upload (Auto-optimize إلى WebP، Responsive sizes)
   - Body: Tiptap مع جميع الأدوات:
     * Headings (H1-H3)، Bold، Italic، Lists، Blockquote، Code
     * Tables، Images (مع Caption)، Videos (Embed)، HR
     * RTL/LTR Toggle لكل Block
     * Custom: Verse Component، Prayer Component، Coptic Text Component
   - SEO: Meta Title، Meta Description، Open Graph (Title، Description، Image)، Twitter Card
   - Scheduled Publishing: "Publish Now" أو "Schedule for Tomorrow 8:00 AM"
3. Preview → يفتح في Tab جديد مع نفس Layout الموقع
4. Publish → يظهر فوراً على Home Page في "Latest News" و News Archive
5. Notification يرسل للمشتركين في Newsletter (اختياري)
```

### 4.2 إدارة الصفحات الثابتة (Pages)
```
1. Pages → List مع Tree View (Parent/Child)
2. Add Page → نفس Tiptap Editor
3. Page Types: 
   - Standard Page (محتوى حر)
   - Landing Page (Hero + Sections + CTA)
   - Contact Form Page
   - Gallery Page
4. Menu Assignment: يظهر في أي قائمة (Main، Footer، Sidebar)
5. Version History: يرى التغييرات، يعيد نسخة سابقة (Rollback)
```

### 4.3 إدارة الفعاليات العامة (Events)
```
1. Events → Calendar View + List View
2. Add Event:
   - Title (AR/EN)
   - Date/Time (Start، End، All-day، Multi-day)
   - Location: Name + Google Maps Embed
   - Description (Tiptap)
   - Image
   - Registration: Open/Closed، Max Capacity، Form Fields
   - Public/Private: يظهر للجميع أو للمسجلين فقط
3. يظهر في Public Calendar مع Filter by Category
```

### 4.4 إدارة الوسائط (Media Library)
```
1. Media Library → Grid View مع Folders
2. Upload: Drag & Drop، Multiple، Auto-organize بـ Date/Type
3. Image Optimization: Auto WebP/AVIF، Responsive Sizes (400w، 800w، 1200w، 1920w)
4. Folders: تنظيم بالمجلدات، Move، Rename، Delete
5. Usage Tracker: يظهر أين تستخدم الصورة (Pages، News، Events)
6. Alt Text: مطلوب للـ Accessibility و SEO
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **CMSDashboard** | `pages/cms/CMSDashboard.tsx` | Overview: Stats، Recent، Quick Actions |
| **PageManager** | `components/cms/PageManager.tsx` | Tree View، CRUD، Drag-Drop Reorder، Menu Assignment |
| **NewsManager** | `components/cms/NewsManager.tsx` | List، Filters، Status Badges، Schedule Column |
| **EventManager** | `components/cms/EventManager.tsx` | Calendar View + List، Registration Management |
| **MediaLibrary** | `components/cms/MediaLibrary.tsx` | Grid، Folders، Upload، Optimization Preview، Usage |
| **MenuManager** | `components/cms/MenuManager.tsx` | Drag-Drop Tree، Multi-level، Link Types (Page، URL، Anchor) |
| **RichTextEditor** | `components/cms/RichTextEditor.tsx` | **Tiptap** مع Extensions مخصصة (Verse، Prayer، Coptic Text) |
| **SEOPanel** | `components/cms/SEOPanel.tsx` | Meta، OG، Twitter، Schema.org، Preview |
| **SchedulePublish** | `components/cms/SchedulePublish.tsx` | Date/Time Picker، Timezone، Recurring Option |
| **PreviewButton** | `components/cms/PreviewButton.tsx` | يفتح Preview في Tab جديد مع Query Param |
| **VersionHistory** | `components/cms/VersionHistory.tsx` | Timeline، Diff View، Restore Button |
| **TranslationPanel** | `components/cms/TranslationPanel.tsx` | Side-by-Side AR/EN Editing، Sync Scroll |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes (Admin)
```
/cms                          → Dashboard
/cms/pages                    → Page Manager (Tree)
/cms/pages/:id/edit           → Page Editor
/cms/news                     → News Manager
/cms/news/add                 → News Editor
/cms/news/:id/edit            → News Editor
/cms/events                   → Event Manager
/cms/events/add               → Event Editor
/cms/media                    → Media Library
/cms/menus                    → Menu Manager
/cms/settings                 → CMS Settings (Languages، SEO Defaults، etc.)
```

### 6.2 Tiptap Extensions مخصصة
```typescript
// extensions/church-extensions.ts
import { Extension } from '@tiptap/core';

// Verse Component: آية قرآنية/كتابية مع Style خاص
export const VerseExtension = Extension.create({
  name: 'verse',
  addOptions() { return { HTMLAttributes: {} } },
  addAttributes() {
    return {
      reference: { default: '' }, // "متى 5:1-12"
      language: { default: 'ar' }, // 'ar' | 'coptic' | 'both'
    }
  },
  addNodeView() {
    return ({ node, HTMLAttributes }) => {
      const { reference, language } = node.attrs;
      return {
        dom: document.createElement('blockquote'),
        attrs: {
          class: `verse-block verse-${language}`,
          'data-reference': reference,
        },
        contentDOM: document.createElement('div'),
      };
    };
  },
});

// Coptic Text Component: نص قبطي مع Font خاص
export const CopticTextExtension = Extension.create({
  name: 'copticText',
  addOptions() { return { HTMLAttributes: {} } },
  addNodeView() {
    return ({ node }) => ({
      dom: document.createElement('span'),
      attrs: { class: 'coptic-text', lang: 'cop' },
      contentDOM: document.createElement('span'),
    });
  },
});

// Prayer Component: صلاة مع Style ليتورجي
export const PrayerExtension = Extension.create({
  name: 'prayer',
  addNodeView() {
    return ({ node }) => ({
      dom: document.createElement('div'),
      attrs: { class: 'prayer-block' },
      contentDOM: document.createElement('div'),
    });
  },
});
```

### 6.3 Multi-language Editing
```typescript
// hooks/useTranslationEditor.ts
export function useTranslationEditor() {
  const [activeLocale, setActiveLocale] = useState<'ar' | 'en'>('ar');
  const [content, setContent] = useState({ ar: '', en: '' });
  const [syncScroll, setSyncScroll] = useState(true);
  
  // Side-by-side editing
  const editorRefs = { ar: useRef<Editor>(), en: useRef<Editor>() };
  
  const syncContent = (locale: 'ar' | 'en', html: string) => {
    setContent(prev => ({ ...prev, [locale]: html }));
    // Auto-translate placeholder (Future: AI Translation)
  };
  
  return { activeLocale, setActiveLocale, content, syncContent, editorRefs, syncScroll };
}
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
deacons-website/
├── cms/
│   ├── cms.module.ts
│   ├── controllers/
│   │   ├── pages.controller.ts
│   │   ├── news.controller.ts
│   │   ├── events.controller.ts
│   │   ├── media.controller.ts
│   │   ├── menus.controller.ts
│   │   └── translations.controller.ts
│   ├── services/
│   │   ├── page.service.ts
│   │   ├── news.service.ts
│   │   ├── event.service.ts
│   │   ├── media.service.ts
│   │   ├── menu.service.ts
│   │   ├── seo.service.ts
│   │   └── translation.service.ts
│   ├── dto/
│   │   ├── create-page.dto.ts
│   │   ├── create-news.dto.ts
│   │   ├── create-event.dto.ts
│   │   ├── media-upload.dto.ts
│   │   └── menu-item.dto.ts
│   └── cms.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/cms/pages` | List مع Tree Structure، Filters |
| POST | `/api/cms/pages` | Create Page |
| GET | `/api/cms/pages/:id` | Page Details مع Translations |
| PATCH | `/api/cms/pages/:id` | Update |
| DELETE | `/api/cms/pages/:id` | Delete (Soft) |
| POST | `/api/cms/pages/:id/publish` | Publish/Unpublish |
| POST | `/api/cms/pages/:id/schedule` | Schedule Publish |
| GET | `/api/cms/pages/:id/versions` | Version History |
| POST | `/api/cms/pages/:id/restore/:versionId` | Restore Version |
| GET | `/api/cms/news` | News List مع Pagination، Filters |
| POST | `/api/cms/news` | Create News |
| POST | `/api/cms/media/upload` | Upload Files (Multi، Optimization) |
| GET | `/api/cms/media` | Media Library مع Folders |
| POST | `/api/cms/menus` | Menu Management (Tree، Drag-Drop) |
| POST | `/api/cms/translations` | Bulk Translation Update |

### 7.3 Media Optimization Service
```typescript
// services/media.service.ts
export class MediaService {
  async upload(file: Express.Multer.File, folder: string): Promise<MediaFile> {
    // 1. Validate: Type، Size، Dimensions
    // 2. Generate: WebP، AVIF، Original
    // 3. Resize: 400w، 800w، 1200w، 1920w (Responsive)
    // 4. Upload to S3/MinIO مع CDN Headers
    // 5. Save Metadata in DB
    
    const variants = await this.generateVariants(file.buffer);
    const urls = await Promise.all(
      variants.map(v => this.storage.upload(v.buffer, `${folder}/${v.name}`))
    );
    
    return this.mediaRepo.create({
      originalName: file.name,
      mimeType: file.mimetype,
      size: file.size,
      folder,
      variants: urls.map((url, i) => ({ ...variants[i], url })),
      altText: '', // Required field
    });
  }
  
  private async generateVariants(buffer: Buffer): Promise<ImageVariant[]> {
    const sharp = require('sharp');
    const metadata = await sharp(buffer).metadata();
    
    return [
      { width: 400, format: 'webp', quality: 80 },
      { width: 800, format: 'webp', quality: 85 },
      { width: 1200, format: 'webp', quality: 85 },
      { width: 1920, format: 'webp', quality: 90 },
      { format: 'avif', quality: 70 }, // Modern browsers
      { width: metadata.width, format: 'original' }, // Original
    ].map(async spec => ({
      ...spec,
      buffer: await sharp(buffer).resize(spec.width).toFormat(spec.format, { quality: spec.quality }).toBuffer(),
    }));
  }
}
```

---

## 8. Database Requirements (Prisma)

```prisma
model CMSPage {
  id          String   @id @default(cuid())
  churchId    String
  church      Church   @relation(fields: [churchId], references: [id])
  
  slug        String   // Unique per church + locale
  locale      Locale   @default(AR) // AR، EN
  
  title       String
  excerpt     String?
  content     Json     // Tiptap JSON
  contentHtml String?  @db.Text // Rendered HTML for SEO
  
  pageType    PageType @default(STANDARD) // STANDARD، LANDING، CONTACT، GALLERY
  status      PublishStatus @default(DRAFT) // DRAFT، PUBLISHED، SCHEDULED، ARCHIVED
  
  featuredImageId String?
  featuredImage   MediaFile? @relation(fields: [featuredImageId], references: [id])
  
  // SEO
  metaTitle       String?
  metaDescription String?
  ogTitle         String?
  ogDescription   String?
  ogImageId       String?
  ogImage         MediaFile? @relation(fields: [ogImageId], references: [id])
  twitterCard     String?
  schemaOrg       Json?
  
  // Scheduling
  publishedAt     DateTime?
  scheduledAt     DateTime?
  expiredAt       DateTime?
  
  // Hierarchy
  parentId        String?
  parent          CMSPage?   @relation("PageHierarchy", fields: [parentId], references: [id])
  children        CMSPage[]  @relation("PageHierarchy")
  sortOrder       Int        @default(0)
  
  // Menu
  menuItems       MenuItem[]
  
  // Translations
  translationOfId String?
  translationOf   CMSPage?   @relation("PageTranslations", fields: [translationOfId], references: [id])
  translations    CMSPage[]  @relation("PageTranslations")
  
  // Versioning
  version         Int        @default(1)
  versions        PageVersion[]
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  createdBy       String
  updatedBy       String?
  
  @@unique([churchId, slug, locale])
  @@index([churchId, status, locale])
  @@index([parentId])
}

model PageVersion {
  id        String   @id @default(cuid())
  pageId    String
  page      CMSPage  @relation(fields: [pageId], references: [id], onDelete: Cascade)
  content   Json     // Tiptap JSON Snapshot
  title     String
  createdAt DateTime @default(now())
  createdBy String
  message   String?  // Commit message
  
  @@index([pageId, createdAt])
}

model NewsArticle {
  id            String   @id @default(cuid())
  churchId      String
  church        Church   @relation(fields: [churchId], references: [id])
  
  slug          String
  locale        Locale   @default(AR)
  
  title         String
  excerpt       String?
  content       Json
  contentHtml   String?  @db.Text
  
  categoryId    String?
  category      NewsCategory? @relation(fields: [categoryId], references: [id])
  tags          String[]
  
  featuredImageId String?
  featuredImage   MediaFile? @relation(fields: [featuredImageId], references: [id])
  
  status        PublishStatus @default(DRAFT)
  publishedAt   DateTime?
  scheduledAt   DateTime?
  
  // SEO
  metaTitle       String?
  metaDescription String?
  ogImageId       String?
  ogImage         MediaFile? @relation(fields: [ogImageId], references: [id])
  
  // Translation
  translationOfId String?
  translationOf   NewsArticle? @relation("NewsTranslations", fields: [translationOfId], references: [id])
  translations    NewsArticle[] @relation("NewsTranslations")
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  createdBy       String
  updatedBy       String?
  
  @@unique([churchId, slug, locale])
  @@index([churchId, status, publishedAt])
  @@index([categoryId])
}

model MediaFile {
  id          String   @id @default(cuid())
  churchId    String
  church      Church   @relation(fields: [churchId], references: [id])
  
  fileName    String
  originalName String
  mimeType    String
  size        Int
  folder      String?
  
  // Variants URLs
  variants    Json     // [{width, format, quality, url, size}]
  
  // SEO/Accessibility
  altText     String   // Required
  caption     String?
  
  // Usage Tracking
  usedIn      Json     // [{model: 'CMSPage', id: '...', field: 'featuredImage'}]
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  uploadedBy  String
  
  @@index([churchId, folder])
  @@index([mimeType])
}

enum Locale {
  AR
  EN
  COPTIC
}

enum PublishStatus {
  DRAFT
  PUBLISHED
  SCHEDULED
  ARCHIVED
}

enum PageType {
  STANDARD
  LANDING
  CONTACT
  GALLERY
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-CMS-01 | **Multi-language**: كل محتوى له نسخة AR/EN، Slug فريد لكل Locale |
| BR-CMS-02 | **Translation Sync**: عند إنشاء AR → ينشئ EN placeholder تلقائياً |
| BR-CMS-03 | **SEO Required**: Published Pages يجب أن يكون لها Meta Title + Description |
| BR-CMS-04 | **Image Optimization**: Auto WebP/AVIF، Responsive Sizes، Alt Text مطلوب |
| BR-CMS-05 | **Scheduled Publishing**: يدعم جدولة مستقبلية، Timezone: Africa/Cairo |
| BR-CMS-06 | **Version History**: كل Save ينشئ Version، Rollback متاح |
| BR-CMS-07 | **Menu Assignment**: Page يمكن أن تكون في عدة قوائم |
| BR-CMS-08 | **Soft Delete**: لا حذف فعلي، Status = ARCHIVED |
| BR-CMS-09 | **Preview Mode**: `?preview=true` مع Secret Token للـ Draft Pages |
| BR-CMS-10 | **Coptic Content Support**: Tiptap يدعم Coptic Text Component |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/cms.ts
export const createPageSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  locale: z.enum(['AR', 'EN']).default('AR'),
  title: z.string().min(1).max(200),
  excerpt: z.string().max(500).optional(),
  content: z.any(), // Tiptap JSON
  pageType: z.enum(['STANDARD', 'LANDING', 'CONTACT', 'GALLERY']).default('STANDARD'),
  status: z.enum(['DRAFT', 'PUBLISHED', 'SCHEDULED']).default('DRAFT'),
  parentId: z.string().cuid().optional(),
  sortOrder: z.number().int().default(0),
  featuredImageId: z.string().cuid().optional(),
  metaTitle: z.string().max(60).optional(),
  metaDescription: z.string().max(160).optional(),
  ogTitle: z.string().max(60).optional(),
  ogDescription: z.string().max(160).optional(),
  ogImageId: z.string().cuid().optional(),
  scheduledAt: z.string().datetime().optional(),
});

export const mediaUploadSchema = z.object({
  folder: z.string().optional(),
  altText: z.string().min(1, 'Alt Text مطلوب للـ Accessibility'),
  caption: z.string().optional(),
});

export type CreatePageInput = z.infer<typeof createPageSchema>;
export type MediaUploadInput = z.infer<typeof mediaUploadSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **Slug مكرر في نفس Locale** | Auto-append: `-2`، `-3`، أو يرفض مع رسالة |
| **حذف صفحة لها أبناء** | يمنع الحذف إلا إذا نقل الأبناء أو أرشفهم |
| **صورة مستخدمة في محتوى محذوف** | Soft Delete، Usage Tracker يظهر "Unused" بعد فترة |
| **Scheduled Publish في الماضي** | ينشر فوراً مع تحذير |
| **Translation خارج التزامن** | Warning Banner: "النسخة الإنجليزية غير محدثة" |
| **ملف كبير جداً (> 50MB)** | Chunked Upload، Resumable |
| **RTL Content في EN Locale** | Tiptap يدعم RTL per Block، لا Locale level |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@tiptap/react` + Extensions | Rich Text Editor |
| `@tiptap/extension-table` | Tables |
| `@tiptap/extension-image` | Images مع Caption |
| `@tiptap/extension-link` | Links |
| `@tiptap/extension-code-block` | Code Blocks |
| `@tiptap/extension-placeholder` | Placeholders |
| `sharp` | Image Optimization (WebP، AVIF، Resize) |
| `slugify` | Slug Generation |
| `date-fns` | Date Formatting |
| `zod` | Validation |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **Tiptap DevTools** | Debug Editor State |
| **Lighthouse SEO Audit** | التحقق من Meta Tags، OG، Schema.org |
| **ImageOptim / Squoosh** | اختبار Image Optimization |
| **Google Rich Results Test** | التحقق من Structured Data |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Prisma Models (CMSPage، PageVersion، NewsArticle، MediaFile، MenuItem) + Migration | 1 يوم |
| 2 | Media Service (Upload، Optimization، Variants، S3/MinIO) | 2 يوم |
| 3 | Page Service (CRUD، Tree، Versions، Translations، Scheduling) | 2.5 يوم |
| 4 | News Service (CRUD، Categories، Tags، Scheduling) | 1.5 يوم |
| 5 | Event Service (Calendar، Registration، Public/Private) | 1.5 يوم |
| 6 | Menu Service (Tree، Drag-Drop، Multi-level، Link Types) | 1.5 يوم |
| 7 | Translation Service (Side-by-side، Sync، Placeholders) | 1.5 يوم |
| 8 | SEO Service (Meta، OG، Twitter، Schema.org، Sitemap) | 1 يوم |
| 9 | CMS Controller (Endpoints، DTOs، Validation، Guards) | 1.5 يوم |
| 10 | Frontend: CMS Dashboard (Stats، Quick Actions) | 1 يوم |
| 11 | Frontend: Page Manager (Tree View، Drag-Drop، Editor) | 3 يوم |
| 12 | Frontend: Rich Text Editor (Tiptap + Church Extensions) | 2.5 يوم |
| 13 | Frontend: News Manager (List، Editor، Schedule) | 1.5 يوم |
| 14 | Frontend: Media Library (Grid، Folders، Upload، Optimization Preview) | 2 يوم |
| 15 | Frontend: Menu Manager (Drag-Drop Tree) | 1.5 يوم |
| 16 | Frontend: Translation Panel (Side-by-side AR/EN) | 1.5 يوم |
| 17 | Frontend: Version History (Timeline، Diff، Restore) | 1 يوم |
| 18 | Integration Testing (All Flows، Multi-lang، SEO) | 2 يوم |
| 19 | E2E: Publish Flow، Schedule، Translation، Media | 1.5 يوم |
| **المجموع** | | **~30 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Media Optimization: Variants، Formats، Sizes، Alt Text Required |
| **Unit Tests** | Slug Generation: Unique، Auto-append، Multi-lang |
| **Unit Tests** | Version History: Create، Diff، Restore |
| **Integration Tests** | Page CRUD، Tree Operations، Translations، Scheduling |
| **Integration Tests** | News، Events، Media، Menus APIs |
| **E2E Tests** | Full Publish Flow: Draft → Edit → Preview → Schedule → Publish |
| **E2E Tests** | Multi-lang: Create AR → Auto EN Placeholder → Translate → Publish Both |
| **SEO Tests** | Meta Tags، OG، Twitter، Schema.org، Sitemap.xml Generation |
| **Accessibility** | Tiptap: Keyboard Nav، ARIA، Color Contrast، Alt Text Enforcement |
| **Performance** | Large Page (10k words): Editor Performance، Save Speed |
| **Image Tests** | Upload → Variants Generated → CDN URLs Valid → Responsive Images Work |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **CMS** | Authentication، UI Components (RichTextEditor، FileUpload، DataTable)، Liturgical Theming |
| **Public Pages** | CMS (Data Source) |
| **Multi-lang** | CMS (Translation System) |
| **Media Library** | Media Service، S3/MinIO Setup |

---

## 17. Completion Criteria

- [ ] Page Management: Tree View، CRUD، Versions، Translations، Scheduling، SEO
- [ ] Rich Text Editor: Tiptap مع Church Extensions (Verse، Prayer، Coptic Text)، RTL/LTR
- [ ] News Management: Categories، Tags، Featured Image، Schedule، SEO
- [ ] Event Management: Calendar View، Registration، Public/Private
- [ ] Media Library: Upload (Multi، Chunked)، Optimization (WebP/AVIF/Responsive)، Folders، Usage Tracking
- [ ] Menu Management: Drag-Drop Tree، Multi-level، Internal/External Links
- [ ] Translation Panel: Side-by-side AR/EN، Sync Scroll، Placeholder Auto-create
- [ ] Version History: Timeline، Diff View، One-click Restore
- [ ] SEO: Meta Tags، OG، Twitter، Schema.org، Sitemap.xml Auto-generate
- [ ] Multi-language Public Pages: AR/EN، RTL/LTR، hreflang، Shared Slugs
- [ ] Unit Tests ≥ 90% Services
- [ ] E2E Tests: Critical Flows
- [ ] Accessibility: WCAG 2.1 AA للـ Admin و Public

---

## 18. Future Improvements

- [ ] **AI Content Assistant** (اقتراح عناوين، تحسين SEO، ترجمة آلية)
- [ ] **Visual Page Builder** (Drag-Drop Sections، Layouts)
- [ ] **Content Personalization** (حسب الزائر، الموقع، الوقت)
- [ ] **A/B Testing** للعناوين، الصور، CTAs
- [ ] **Headless CMS Mode** (API-only للـ Mobile Apps)
- [ ] **Webhooks** للتكامل مع أنظمة خارجية
- [ ] **Advanced Analytics** (صفحات الأكثر زيارة، وقت القراءة، Bounce Rate)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Deacons Website > CMS*
