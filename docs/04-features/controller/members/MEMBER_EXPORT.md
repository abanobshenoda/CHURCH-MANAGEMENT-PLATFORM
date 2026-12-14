# Member Export - تصدير الأعضاء (8 صيغ)

> **الميزة الفرعية**: Member Export
> **الميزة الرئيسية**: Members Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
نظام تصدير مرن للأعضاء بـ **8 صيغ مختلفة** مع خيارات تخصيص الأعمدة، تنسيق الأسماء، وتضمين بيانات العائلة.

---

## 2. Business Purpose
- تلبية احتياجات متنوعة: تقارير إدارية، بطاقات تعريف، قوائم أسماء، رموز QR
- مرونة في اختيار البيانات المصدرة
- دعم العمليات الإدارية والليتورجية

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `members:export` (جميع الصيغ) |
| **Church Admin** | جميع الصيغ |
| **Teacher** | `members:export` (فصله فقط، صيغ محدودة) |

---

## 4. User Journey

### 4.1 تصدير محدد (Selected Members)
```
1. Member Table → Select Checkboxes (3 أعضاء)
2. Export Button → Export Modal
3. يختار:
   - Format: Excel
   - Columns: All / Specific (Checkboxes لكل عمود)
   - Name Format: Separate Columns (First, Second, Third, Fourth)
   - Include Family: Yes
4. Generate → Download: members_export_2026-11-27.xlsx
```

### 4.2 تصدير الجميع (All Members)
```
1. لا Selection → Export Button
2. Modal يظهر: "تصدير جميع الأعضاء (1,247 عضو)"
3. نفس الخيارات + Warning: "قد يستغرق بضع دقائق"
4. Generate → Progress Modal → Download
```

### 4.3 صيغ التصدير الـ 8
| الصيغة | الاستخدام | التفاصيل |
|--------|-----------|----------|
| **Excel** | تقارير، تحليل | Full Data، Formatted، Multiple Sheets |
| **Titles** | عناوين فقط | Name، Title، Class، Role |
| **Names** | قائمة أسماء | Full Name فقط (عمود واحد) |
| **Names Directory** | دليل أسماء | Name + Phone + Class (مطبوع) |
| **QRs** | رموز QR | QR Code لكل عضو (Image Files في ZIP) |
| **QR Card** | بطاقات QR | بطاقة تعريف: QR + Name + Class (PDF، 4×6 in) |
| **Images** | صور الأعضاء | جميع الصور في ZIP (Original + Thumbnails) |
| **Files** | ملفات مرفقة | جميع الملفات (PDF، Docs) في ZIP |

---

## 5. UI Components

| المكون | الملف | المسؤولية |
|----------|-------|------------|
| **ExportModal** | `components/members/ExportModal.tsx` | Format Select، Columns، Name Format، Family Option |
| **ExportProgressModal** | `components/members/ExportProgressModal.tsx` | Progress Bar، Cancel، Download Link |
| **ColumnSelector** | `components/members/ColumnSelector.tsx` | Checkbox Tree لكل الأعمدة المتاحة |
| **NameFormatSelector** | `components/members/NameFormatSelector.tsx` | Radio: Single Column / Separate Columns |

---

## 6. Frontend Implementation

### 6.1 Export Modal State
```typescript
// stores/exportStore.ts
interface ExportState {
  selectedFormat: ExportFormat;
  columnSelection: 'ALL' | 'SPECIFIC';
  selectedColumns: string[]; // Column Keys
  nameFormat: 'SINGLE_COLUMN' | 'SEPARATE_COLUMNS';
  includeFamily: boolean;
  scope: 'SELECTED' | 'ALL';
  
  // Progress
  progress: { total: number; completed: number; status: 'generating' | 'zipping' | 'downloading' } | null;
}
```

### 6.2 Export Hook
```typescript
// hooks/useMemberExport.ts
export function useMemberExport() {
  const { selectedIds, selectAll, deselectedIds } = useBulkActionsStore();
  
  const exportMutation = useMutation({
    mutationFn: (options: ExportOptions) => api.members.export({
      ids: options.scope === 'SELECTED' ? selectedIds : 'ALL',
      excludeIds: deselectedIds,
      format: options.format,
      columns: options.columns,
      nameFormat: options.nameFormat,
      includeFamily: options.includeFamily,
    }),
    onMutate: () => {
      setExportProgress({ total: 0, completed: 0, status: 'generating' });
    },
    onSuccess: (blob) => {
      // Create Download Link
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `members_export_${formatDate(new Date())}.${getExtension(format)}`;
      a.click();
      URL.revokeObjectURL(url);
    },
  });
  
  return { export: exportMutation.mutate, progress: exportMutation.state };
}
```

---

## 7. Backend Implementation

### 7.1 Export Service
```typescript
// services/members-export.service.ts
@Injectable()
export class MembersExportService {
  async exportMembers(
    churchId: string,
    options: ExportOptions,
    userId: string
  ): Promise<Buffer> {
    // 1. Resolve Target Members
    const members = await this.resolveMembers(churchId, options);
    
    // 2. Build Data Rows
    const rows = await this.buildRows(members, options);
    
    // 3. Generate by Format
    switch (options.format) {
      case 'EXCEL':
        return this.generateExcel(rows, options);
      case 'TITLES':
        return this.generateTitles(rows, options);
      case 'NAMES':
        return this.generateNames(rows, options);
      case 'NAMES_DIRECTORY':
        return this.generateNamesDirectory(rows, options);
      case 'QRS':
        return this.generateQRsZip(members, options);
      case 'QR_CARD':
        return this.generateQRCardsPdf(members, options);
      case 'IMAGES':
        return this.generateImagesZip(members, options);
      case 'FILES':
        return this.generateFilesZip(members, options);
    }
  }
  
  private async generateExcel(rows: any[], options: ExportOptions): Promise<Buffer> {
    const workbook = XLSX.utils.book_new();
    
    // Main Sheet
    const worksheet = XLSX.utils.json_to_sheet(rows);
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Members');
    
    // Family Sheet (إذا Include Family)
    if (options.includeFamily) {
      const familyRows = this.buildFamilyRows(rows);
      const familySheet = XLSX.utils.json_to_sheet(familyRows);
      XLSX.utils.book_append_sheet(workbook, familySheet, 'Families');
    }
    
    // Styling: Header Bold، Column Widths، Filters
    this.styleWorksheet(worksheet, rows[0] ? Object.keys(rows[0]).length : 0);
    
    return XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
  }
  
  private async generateQRsZip(members: Member[], options: ExportOptions): Promise<Buffer> {
    const zip = new JSZip();
    const qrFolder = zip.folder('qr_codes');
    
    for (const member of members) {
      const qrData = `MEMBER|${member.id}|${member.churchId}`;
      const qrBuffer = await QRCode.toBuffer(qrData, { width: 300, margin: 2 });
      qrFolder.file(`${member.fullName}_${member.id}.png`, qrBuffer);
    }
    
    return zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  }
  
  private async generateQRCardsPdf(members: Member[], options: ExportOptions): Promise<Buffer> {
    // Using pdfmake أو @react-pdf/renderer
    // 4 cards per page (2x2)، كل كارت: QR + Name + Class + Church Logo
    const docDefinition = {
      pageSize: 'A4',
      pageMargins: [20, 20, 20, 20],
      content: this.buildQRCardsContent(members),
    };
    return pdfMake.createPdf(docDefinition).getBuffer();
  }
}
```

---

## 8. Database Requirements

```prisma
// Export يستخدم نفس نماذج Member، Family، MediaFile
// Streaming للبيانات الكبيرة لتجنب Memory Issues
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-EXP-01 | **8 Formats**: Excel، Titles، Names، Names Directory، QRs، QR Card، Images، Files |
| BR-EXP-02 | **Column Selection**: All أو Specific (Checkbox Tree) |
| BR-EXP-03 | **Name Format**: Single Column (Full Name) أو Separate (First/Second/Third/Fourth) |
| BR-EXP-04 | **Include Family**: Yes/No (يضيف Sheet منفصل في Excel) |
| BR-EXP-05 | **Scope**: Selected Members أو All Members |
| BR-EXP-06 | **Streaming**: للبيانات الكبيرة (> 5000 عضو) يستخدم Streaming Response |
| BR-EXP-07 | **QR Cards**: PDF، 4 كروت/صفحة (2×2)، كل كارت: QR + Name + Class + Logo |
| BR-EXP-08 | **Images/Files**: ZIP مع Preserve Folder Structure |

---

## 10. Validation

Zod Schema للـ Export Options.

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **10,000+ عضو** | Streaming Response، Background Job (BullMQ) مع Notification عند الجاهزية |
| **صور/ملفات كبيرة** | ZIP مع Compression، Chunked Download |
| **Memory Limit** | Chunked Processing، لا يحمل جميع البيانات في الذاكرة |
| **Network Interrupt** | Resume Capability للـ Large Downloads |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `xlsx` (SheetJS) | Excel Generation |
| `jszip` | ZIP Generation |
| `qrcode` | QR Generation |
| `pdfmake` أو `@react-pdf/renderer` | PDF Generation |
| `sharp` | Image Processing (إذا Resize مطلوب) |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **Excel Template** | للتحقق من Format |
| **QR Code Scanner** | للتحقق من QR Cards |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Export Service: Excel، Titles، Names، Names Directory | 2 يوم |
| 2 | Export Service: QR Codes (ZIP)، QR Cards (PDF) | 2 يوم |
| 3 | Export Service: Images ZIP، Files ZIP | 1.5 يوم |
| 4 | Export Controller (Streaming، Background Jobs) | 1.5 يوم |
| 4 | Frontend: Export Modal (Format، Columns، Name Format، Family) | 2 يوم |
| 5 | Frontend: Progress Modal (Generating → Zipping → Downloading) | 1 يوم |
| 6 | Integration Testing (All Formats، Large Datasets) | 2 يوم |
| **المجموع** | | **~12 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Excel Generation: Columns، Formulas، Styles، Multi-sheet |
| **Unit Tests** | QR Generation: Data Encoding، Size، Error Correction |
| **Unit Tests** | PDF Generation: Layout، Fonts، Page Breaks |
| **Integration Tests** | All Formats API، Streaming، Large Datasets |
| **E2E Tests** | Select 5000 Members → Export All Formats → Verify Files |
| **Performance Tests** | 10k Members Export Time، Memory Usage |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Member Export** | Member CRUD، Member Filters (للـ Selection)، Bulk Actions (للـ Scope) |

---

## 17. Completion Criteria

- [ ] 8 Export Formats تعمل بشكل صحيح
- [ ] Column Selection: All/Specific مع Checkbox Tree
- [ ] Name Format: Single/Separate Columns يعمل
- [ ] Include Family: Adds Family Sheet/Data
- [ ] Scope: Selected/All مع Progress صحيح
- [ ] Streaming: > 5000 Members يعمل بدون Memory Issues
- [ ] QR Cards PDF: 4/Page، QR + Name + Class + Logo
- [ ] Unit Tests ≥ 90% Export Logic
- [ ] E2E: Export All Formats → Verify File Integrity

---

## 18. Future Improvements

- [ ] **Scheduled Exports** (Daily/Weekly Reports)
- [ ] **Custom Templates** (User-defined Layouts)
- [ ] **Email Delivery** (إرسال التصدير بالإيميل)
- [ ] **API Webhook** (إرسال للأنظمة الخارجية)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Members > Member Export*
