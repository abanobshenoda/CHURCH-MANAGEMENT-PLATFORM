# Synaxarion Advanced Search - البحث المتقدم في السينكسار

> **الميزة**: Advanced Search
> **التطبيق**: Synaxarion Website
> **الأولوية**: 🟠 High
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة

---

## 1. Overview
نظام بحث متقدم متعدد المعايير في محتوى السينكسار: بالقديس (اسم، عيد، فئة)، بالتاريخ (قبطي/ميلادي)، بالمناسبة (عيد، صوم، نياحة)، بالنص الكامل (كلمات في السيرة، الصلوات، المراجع). مع Fuzzy Search، Highlighting، Pagination، Filters.

---

## 2. Business Purpose
- تمكين المستخدمين من إيجاد المعلومات بسرعة في آلاف الصفحات
- بحث مرن: لا يحتاج إملاء دقيق (Fuzzy)، يدعم العربية والقبطية
- فلاتر قوية لتضييق النتائج
- نتائج غنية: Snippet مع Highlighting، روابط مباشرة

---

## 3. Users and Permissions

| المستخدم | الصلاحيات |
|----------|-----------|
| **Public User** | `synaxarion:search` (جميع أنواع البحث) |
| **Content Editor** | `synaxarion:search:admin` (إدارة Index، Synonyms) |

---

## 4. User Journey

### 4.1 البحث الأساسي
```
1. المستخدم في أي صفحة → Search Bar في Header (دائم ظاهر)
2. يكتب: "القديس مرقس" → Enter
3. نتائج فورية (Debounced 300ms):
   - Saint Profile: "القديس مرقس الرسول" → Link
   - Feast: "عيد القديس مرقس" → Link
   - Scripture References: آيات تذكر "مرقس"
   - Coptic Words: كلمات قبطية تحتوي "مرقس"
3. كل نتيجة: Title، Type Badge، Snippet مع Highlighting، Date/Feast
4. Pagination: 20 نتيجة/صفحة
```

### 4.2 البحث المتقدم (Advanced Search Modal)
```
1. يضغط أيقونة "فلتر" بجانب Search Bar → يفتح Modal
2. Criteria Sections:
   
   A. بالقديس (Saint)
   - Name: Text Field (Fuzzy، يدعم AR/COPTIC)
   - Feast Date: Date Picker (Coptic/Gregorian)
   - Category: Dropdown (Apostles، Martyrs، Monks، Fathers، Modern، إلخ)
   - Rank: Dropdown (Pope، Bishop، Priest، Monk، Lay، إلخ)
   
   B. بالتاريخ (Date)
   - Coptic Date: Month/Day/Year Selectors
   - Gregorian Date: Date Picker
   - Range: From/To (كلا التقويمين)
   
   C. بالمناسبة (Occasion)
   - Type: Multi-select (Lordly، Marian، Saint، Fast، Other)
   - Specific Feast: Searchable Dropdown
   - Fast Period: Select (Great Lent، Nativity، Apostles، Mary، Jonah، إلخ)
   
   D. بالنص الكامل (Full Text)
   - Query: Text Area
   - Fields: سيرة، صلوات، مراجع، أيقونات، كلمات قبطية
   - Language: AR / COPTIC / BOTH
   - Fuzzy Tolerance: Slider (0-2 chars)
   
3. Sort: Relevance / Date / Name / Feast Date
4. Results Per Page: 10 / 20 / 50
5. "Search" Button → Results Page مع Applied Filters Chips
```

### 4.3 صفحة النتائج (Results Page)
```
1. Header: "نتائج البحث عن: 'مرقس' (47 نتيجة)"
2. Filter Chips فوق النتائج: [Saint: مرقس] [Type: Lordly] [× Clear All]
3. نتائج ك Cards:
   - Type Badge (Saint، Feast، Scripture، Coptic Word)
   - Title (AR + Coptic)
   - Snippet: "القديس مرقس الرسول، مؤسس الكرازة المرقسية، استشهد في..." مع Highlighting
   - Meta: Feast Date، Category، Language
   - Action: "View Details" Button
4. Sidebar: Faceted Filters مع Counts
   - Types: Saint (23)، Feast (12)، Scripture (8)، Coptic Word (4)
   - Categories: Apostles (5)، Martyrs (8)، Monks (5)، Fathers (3)
   - Languages: AR (30)، COPTIC (17)
   - Date Range: Slider
5. Pagination أسفل
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **SearchBar** | `components/synaxarion/SearchBar.tsx` | Header Component، Debounced، Suggestions، Clear Button |
| **AdvancedSearchModal** | `components/synaxarion/AdvancedSearchModal.tsx` | 4 Sections، Multi-select، Date Pickers، Fuzzy Slider |
| **SearchResultsPage** | `pages/synaxarion/SearchResultsPage.tsx` | Header مع Query، Filter Chips، Results Grid، Sidebar Filters، Pagination |
| **SearchResultCard** | `components/synaxarion/SearchResultCard.tsx` | Type Badge، Title، Snippet مع Highlighting، Meta، View Button |
| **FacetedFilters** | `components/synaxarion/FacetedFilters.tsx` | Sidebar: Types، Categories، Languages، Date Range مع Counts |
| **SearchHighlighter** | `components/synaxarion/SearchHighlighter.tsx` | Highlights Query Terms في Snippet (Case-insensitive، Multi-language) |
| **SearchSuggestions** | `components/synaxarion/SearchSuggestions.tsx` | Dropdown تحت Search Bar: Recent، Popular، Saints، Feasts |
| **FilterChips** | `components/synaxarion/FilterChips.tsx` | Removable Chips للـ Active Filters فوق النتائج |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/search                        → SearchResultsPage (مع Query Param: ?q=...)
/search/advanced               → AdvancedSearchModal (أو صفحة مخصصة)
/search/suggestions            → API Endpoint للـ Autocomplete
```

### 6.2 State Management
```typescript
// stores/searchStore.ts
interface SearchState {
  query: string;
  filters: SearchFilters;
  results: SearchResult[];
  totalCount: number;
  currentPage: number;
  loading: boolean;
  suggestions: SearchSuggestion[];
  
  setQuery: (q: string) => void;
  setFilters: (f: SearchFilters) => void;
  search: () => Promise<void>;
  fetchSuggestions: (q: string) => Promise<void>;
  clearFilters: () => void;
}
```

### 6.3 Search Highlighting (Multi-language)
```typescript
// utils/searchHighlight.ts
export function highlightTerms(text: string, query: string, languages: ('ar' | 'coptic')[]): string {
  if (!query.trim()) return text;
  
  const terms = query.split(/\s+/).filter(t => t.length > 1);
  if (terms.length === 0) return text;
  
  // Escape regex special chars
  const escaped = terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${escaped.join('|')})`, 'gi');
  
  return text.replace(pattern, '<mark class="search-highlight">$1</mark>');
}

// للاستخدام في Result Card:
function SearchResultSnippet({ content, query }) {
  const highlighted = highlightTerms(content, query, ['ar', 'coptic']);
  return <div dangerouslySetInnerHTML={{ __html: highlighted }} />;
}
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
synaxarion/
├── search/
│   ├── search.module.ts
│   ├── controllers/
│   │   └── search.controller.ts
│   ├── services/
│   │   ├── search.service.ts
│   │   ├── full-text-search.service.ts
│   │   ├── search-index.service.ts
│   │   └── search-suggestions.service.ts
│   ├── dto/
│   │   ├── search-query.dto.ts
│   │   ├── advanced-search.dto.ts
│   │   └── suggestions.dto.ts
│   └── search.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/synaxarion/search` | Basic Search (Query، Page، Limit، Sort) |
| POST | `/api/synaxarion/search/advanced` | Advanced Search (جميع الفلاتر) |
| GET | `/api/synaxarion/search/suggestions` | Autocomplete Suggestions (Query، Limit) |
| GET | `/api/synaxarion/search/facets` | Faceted Counts للـ Sidebar Filters |

### 7.3 Search Service (PostgreSQL Full Text Search)
```typescript
// services/full-text-search.service.ts
export class FullTextSearchService {
  async search(query: SearchQueryDto): Promise<SearchResultPage> {
    const { q, filters, page, limit, sort } = query;
    
    // Build PostgreSQL Full Text Search Query
    const tsQuery = this.buildTsQuery(q, filters.language);
    const whereConditions = this.buildWhere(filters);
    
    const sql = `
      SELECT 
        id, type, title_ar, title_coptic, slug,
        ts_rank_cd(to_tsvector('arabic', coalesce(content_ar, '')), ${tsQuery}) as rank_ar,
        ts_rank_cd(to_tsvector('simple', coalesce(content_coptic, '')), ${tsQuery}) as rank_coptic,
        ts_headline('arabic', coalesce(content_ar, ''), ${tsQuery}, 'MaxWords=30,MinWords=5') as snippet_ar,
        ts_headline('simple', coalesce(content_coptic, ''), ${tsQuery}, 'MaxWords=30,MinWords=5') as snippet_coptic,
        feast_date, category, language
      FROM liturgy_content
      WHERE ${whereConditions}
      AND (to_tsvector('arabic', coalesce(content_ar, '')) @@ ${tsQuery}
           OR to_tsvector('simple', coalesce(content_coptic, '')) @@ ${tsQuery})
      ORDER BY ${this.buildOrderBy(sort)}
      LIMIT ${limit} OFFSET ${(page - 1) * limit}
    `;
    
    const [results, total] = await Promise.all([
      this.prisma.$queryRawUnsafe(sql),
      this.getTotalCount(whereConditions, tsQuery),
    ]);
    
    return { results: this.formatResults(results), total, page, limit };
  }
  
  private buildTsQuery(query: string, language: string): string {
    const terms = query.split(/\s+/).filter(t => t.length > 1);
    if (terms.length === 0) return "''";
    
    // Fuzzy: Add :* for prefix matching
    const fuzzyTerms = terms.map(t => `${t}:*`);
    
    if (language === 'both') {
      return `(${fuzzyTerms.join(' | ')})`;
    }
    return fuzzyTerms.join(' | ');
  }
  
  async getSuggestions(query: string, limit: number = 10): Promise<SearchSuggestion[]> {
    // البحث في: Saint Names، Feast Names، Scripture References، Coptic Words
    const sql = `
      (SELECT 'saint' as type, name_ar as title, slug, feast_date as date
       FROM liturgy_content 
       WHERE type = 'SYNAXARION' AND saint_name ILIKE $1
       LIMIT $2)
      UNION
      (SELECT 'feast' as type, name_ar as title, slug, feast_date as date
       FROM feasts
       WHERE name_ar ILIKE $1
       LIMIT $2)
      UNION
      (SELECT 'scripture' as type, reference as title, slug, null as date
       FROM liturgy_content
       WHERE type IN ('READINGS', 'KATAMAROS') AND scripture_ref ILIKE $1
       LIMIT $2)
    `;
    return this.prisma.$queryRawUnsafe(sql, `%${query}%`, limit);
  }
}
```

---

## 8. Database Requirements

```prisma
// إضافة فهارس للبحث الكامل
model LiturgyContent {
  // ... existing fields
  
  // Full Text Search Vectors (Generated)
  searchVectorAr  String? @db.Text // tsvector للـ Arabic
  searchVectorCop String? @db.Text // tsvector للـ Coptic
  
  // للـ Suggestions
  saintName       String? // للـ Saint Search
  scriptureRef    String? // للـ Scripture Search
  copticWords     String[] // كلمات قبطية مستخرجة
  
  @@index([searchVectorAr]) // GIN Index في Migration
  @@index([searchVectorCop])
  @@index([saintName])
  @@index([scriptureRef])
}

// Migration للـ GIN Indexes
// CREATE INDEX idx_liturgy_content_search_ar ON liturgy_content USING GIN (to_tsvector('arabic', coalesce(content_ar, '')));
// CREATE INDEX idx_liturgy_content_search_cop ON liturgy_content USING GIN (to_tsvector('simple', coalesce(content_coptic, '')));
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-SEA-01 | **Multi-language**: يدعم العربية والقبطية، Fuzzy Tolerance قابل للتكوين |
| BR-SEA-02 | **Search Scope**: يشمل السير، الصلوات، المراجع، الأيقونات، الكلمات القبطية، المراجع الكتابية |
| BR-SEA-03 | **Fuzzy Search**: Prefix Matching (term:*)، Typo Tolerance (Levenshtein ≤ 2) |
| BR-SEA-04 | **Highlighting**: يبرز مصطلحات البحث في Snippet (Case-insensitive، Multi-lang) |
| BR-SEA-05 | **Facets**: Types (Saint/Feast/Scripture/Coptic Word)، Categories، Languages، Date Range |
| BR-SEA-06 | **Suggestions**: Autocomplete لـ Saint Names، Feasts، Scriptures، Coptic Words |
| BR-SEA-07 | **Performance**: Results < 500ms، Suggestions < 100ms، Pagination |
| BR-SEA-08 | **Sort**: Relevance (ts_rank)، Date، Name، Feast Date |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/search.ts
export const searchQuerySchema = z.object({
  q: z.string().min(1).max(500),
  type: z.enum(['SAINT', 'FEAST', 'SCRIPTURE', 'COPTIC_WORD', 'ALL']).default('ALL'),
  category: z.string().optional(),
  language: z.enum(['AR', 'COPTIC', 'BOTH']).default('BOTH'),
  dateFrom: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  dateTo: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  feastId: z.string().cuid().optional(),
  fastId: z.string().cuid().optional(),
  fuzzy: z.boolean().default(true),
  page: z.number().int().positive().default(1),
  limit: z.number().int().min(1).max(100).default(20),
  sort: z.enum(['RELEVANCE', 'DATE', 'NAME', 'FEAST_DATE']).default('RELEVANCE'),
});

export const advancedSearchSchema = z.object({
  saint: z.object({
    name: z.string().optional(),
    feastDate: z.string().optional(),
    category: z.enum(['APOSTLE', 'MARTYR', 'MONK', 'FATHER', 'POPE', 'BISHOP', 'LAY', 'OTHER']).optional(),
    rank: z.string().optional(),
  }).optional(),
  date: z.object({
    coptic: z.object({ year: z.number(), month: z.number(), day: z.number() }).optional(),
    gregorian: z.object({ from: z.string(), to: z.string() }).optional(),
  }).optional(),
  occasion: z.object({
    types: z.array(z.enum(['LORDLY', 'MARIAN', 'SAINT', 'FAST', 'OTHER'])).optional(),
    feastId: z.string().optional(),
    fastId: z.string().optional(),
  }).optional(),
  fullText: z.object({
    query: z.string().optional(),
    fields: z.array(z.enum(['BIOGRAPHY', 'PRAYERS', 'REFERENCES', 'COPTIC_WORDS', 'ICONS'])).optional(),
    language: z.enum(['AR', 'COPTIC', 'BOTH']).default('BOTH'),
    fuzzyTolerance: z.number().int().min(0).max(2).default(1),
  }).optional(),
  sort: z.enum(['RELEVANCE', 'DATE', 'NAME', 'FEAST_DATE']).default('RELEVANCE'),
  page: z.number().int().positive().default(1),
  limit: z.number().int().min(1).max(100).default(20),
});

export type SearchQueryInput = z.infer<typeof searchQuerySchema>;
export type AdvancedSearchInput = z.infer<typeof advancedSearchSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **استعلام فارغ** | Shows Popular/Recent بدلاً من نتائج |
| **لا نتائج** | Empty State مع اقتراحات: "جرب: كلمات أقل، مصطلحات عامة، تحقق من الإملاء" |
| **استعلام طويل جداً** | يقطع عند 500 حرف، يحذر المستخدم |
| **لغة غير مدعومة** | Falls back للغة الافتراضية |
| **Fuzzy ينتج نتائج غير ذات صلة** | User يمكن يغلق Fuzzy، أو يزيد Tolerance |
| **Highlighting في نص قبطي** | يستخدم `simple` dictionary للـ PostgreSQL |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | SearchBar، AdvancedSearchModal، ResultCard، FacetedFilters، Highlighter |
| `zod` | Validation |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **pgAdmin / DBeaver** | اختبار Full Text Search Queries |
| **PostgreSQL EXPLAIN ANALYZE** | تحسين أداء الاستعلامات |
| **Elasticsearch (Future)** | إذا احتاج توسع كبير |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Database: GIN Indexes، Search Vectors، Triggers للـ Auto-update | 1.5 يوم |
| 2 | Full Text Search Service (PostgreSQL tsquery/tsvector، Ranking، Headlines) | 2.5 يوم |
| 3 | Search Suggestions Service (Union Queries، Caching) | 1.5 يوم |
| 4 | Faceted Search Service (Aggregations، Counts) | 1.5 يوم |
| 4 | Search Controller (Endpoints، DTOs، Validation، Rate Limiting) | 1 يوم |
| 5 | Frontend: Search Bar (Debounced، Suggestions، Clear) | 1 يوم |
| 6 | Frontend: Advanced Search Modal (4 Sections، Date Pickers، Fuzzy Slider) | 2 يوم |
| 7 | Frontend: Results Page (Grid، Filter Chips، Sidebar Facets، Pagination) | 2.5 يوم |
| 8 | Frontend: Search Highlighter (Multi-lang، Case-insensitive) | 1 يوم |
| 9 | Frontend: Filter Chips، Sort، Results Per Page | 1 يوم |
| 10 | Integration Testing (Accuracy، Performance، Multi-lang) | 2 يوم |
| 11 | E2E: Basic Search، Advanced، Suggestions، Facets | 1.5 يوم |
| **المجموع** | | **~18 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Search Query Building: tsquery، Filters، Sort، Pagination |
| **Unit Tests** | Highlighting: Multi-lang، Case-insensitive، Partial Matches |
| **Unit Tests** | Suggestions: Ranking، Deduplication، Limit |
| **Integration Tests** | Search API: Basic، Advanced، Suggestions، Facets |
| **E2E Tests** | User Journey: Query → Results → Filter → Sort → Paginate |
| **Performance Tests** | 10k Documents: Query Time < 500ms، Suggestions < 100ms |
| **Accuracy Tests** | Known Queries → Expected Top Results |
| **Fuzzy Tests** | Typo Tolerance: 1-2 char errors |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Advanced Search** | Daily Readings، Coptic Calendar، Saint Profiles (Data Sources)، Full Text Indexes |
| **Search Suggestions** | Search Indexes |
| **Faceted Filters** | Categorized Data |

---

## 17. Completion Criteria

- [ ] Basic Search: Query، Debounced، Results مع Snippet + Highlighting، Pagination
- [ ] Advanced Search Modal: 4 Sections (Saint، Date، Occasion، Full Text)، جميع الفلاتر
- [ ] Results Page: Filter Chips، Sidebar Facets مع Counts، Sort، Results Per Page
- [ ] Search Suggestions: Autocomplete لـ Saints، Feasts، Scriptures، Coptic Words
- [ ] Faceted Filters: Types، Categories، Languages، Date Range مع Counts
- [ ] Highlighting: يبرز مصطلحات البحث في Snippet (AR + COPTIC)
- [ ] Fuzzy Search: قابل للإيقاف، Tolerance Slider
- [ ] Performance: Results < 500ms، Suggestions < 100ms
- [ ] Unit Tests ≥ 90% Search Logic، 85% Highlighting
- [ ] E2E: Full Search Journey

---

## 18. Future Improvements

- [ ] **Semantic Search** (Vector Embeddings، Similarity Search)
- [ ] **Voice Search** (Web Speech API)
- [ ] **Search Analytics** (Popular Queries، Zero Results، Click-through)
- [ ] **Personalized Ranking** (بناءً على تاريخ المستخدم)
- [ ] **Saved Searches** (Alerts للنتائج الجديدة)
- [ ] **Elasticsearch Migration** إذا تجاوز 100k Documents

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Synaxarion > Advanced Search*
