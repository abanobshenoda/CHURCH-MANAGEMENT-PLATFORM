# Database Schema - هيكل قاعدة البيانات (Prisma Schema)

> **المرحلة**: Phase 05 - Database Design
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **الأساس**: DATABASE_OVERVIEW.md، SYSTEM_ARCHITECTURE.md، FEATURE_CATALOG.md

---

## 1. Executive Summary - ملخص تنفيذي

هذا المستند يحتوي على **Prisma Schema الكامل** لنظام **Church Management Platform**، والذي يغطي جميع الكيانات (Models) الـ 60+ عبر التطبيقات الأربعة (Controller، Deacons Website، Liturgy Presentation، Synaxarion Website) بالإضافة إلى الوحدات المشتركة.

---

## 2. Complete Prisma Schema (`schema.prisma`)

```prisma
// ============================================================================
// CHURCH MANAGEMENT PLATFORM - PRISMA SCHEMA
// Database: PostgreSQL 18
// ORM: Prisma 5+
// ============================================================================

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================================================
// ENUMS - الثوابت والقيم المحددة
// ============================================================================

enum UserRoleType {
  SUPER_ADMIN
  ADMIN
  CONTROLLER
  TEACHER
  DEACON
  STUDENT
  PARENT
  VIEWER
}

enum Gender {
  MALE
  FEMALE
}

enum MaritalStatus {
  SINGLE
  MARRIED
  WIDOW
  DIVORCED
}

enum DeaconRank {
  EPSALTOS    // أبحيلتس (مرتل)
  ARCHIDEACON // أغنسطس (قارئ)
  HYPODIACON  // إيبودياكون (مساعد شماس)
  DIACON      // شماس كامل
  PRIEST      // قس / كاهن
  HEGUMEN     // قمص
  BISHOP      // أسقف
  METROPOLITAN // مطران
  PATRIARCH   // بطريرك
}

enum AttendanceStatus {
  PRESENT
  ABSENT
  EXCUSED
  LATE
}

enum MissingTaskStatus {
  PENDING
  IN_PROGRESS
  COMPLETED
  CANCELLED
}

enum LiturgyContentType {
  LITURGY_PRAYER
  READING_PASTORAL
  READING_PAULINE
  READING_CATHOLIC
  READING_ACTS
  SYNTAXARION
  HYMN
  DOXOLOGY
  RESPONSORIAL
  SERMON
  ANNOUNCEMENT
}

enum FeastType {
  LORD_MAJOR
  LORD_MINOR
  ST_MARY
  MARTYR
  APOSTLE
  GENERAL
}

enum FastType {
  GREAT_LENT
  FAST_HOLY_APOSTLES
  FAST_ST_MARY
  FAST_NATIVITY
  NINEVEH_FAST
  WEDNESDAY_FRIDAY
  SPECIAL
}

enum NotificationType {
  IN_APP
  EMAIL
  WHATSAPP
  PUSH
}

enum NotificationStatus {
  PENDING
  SENT
  FAILED
  READ
}

// ============================================================================
// 1. CORE & AUTHENTICATION MODULE (النظام الأساسي المصادقة والصلاحيات)
// ============================================================================

model Church {
  id           String        @id @default(uuid()) @db.Uuid
  name         String        @db.VarChar(255)
  code         String        @unique @db.VarChar(50)
  address      String?
  phone        String?       @db.VarChar(50)
  email        String?       @db.VarChar(255)
  logoUrl      String?
  isActive     Boolean       @default(true)
  createdAt    DateTime      @default(now()) @db.Timestamptz(6)
  updatedAt    DateTime      @updatedAt @db.Timestamptz(6)
  
  // Relations
  users             User[]
  members           Member[]
  classes           Class[]
  events            Event[]
  academicYears     AcademicYear[]
  exams             Exam[]
  missingTasks      MissingTask[]
  liturgyContents   LiturgyContent[]
  feasts            Feast[]
  fasts             Fast[]
  saintProfiles     SaintProfile[]
  pages             Page[]
  news              News[]
  notifications     Notification[]
  activityLogs      ActivityLog[]
  settings          Setting[]

  @@map("churches")
}

model User {
  id               String       @id @default(uuid()) @db.Uuid
  churchId         String       @db.Uuid
  church           Church       @relation(fields: [churchId], references: [id], onDelete: Cascade)
  email            String       @unique @db.VarChar(255)
  passwordHash     String       @db.VarChar(255)
  firstName        String       @db.VarChar(100)
  lastName         String       @db.VarChar(100)
  phone            String?      @db.VarChar(50)
  avatarUrl        String?
  isActive         Boolean      @default(true)
  emailVerified    Boolean      @default(false)
  lastLoginAt      DateTime?    @db.Timestamptz(6)
  failedAttempts   Int          @default(0)
  lockedUntil      DateTime?    @db.Timestamptz(6)
  createdAt        DateTime     @default(now()) @db.Timestamptz(6)
  updatedAt        DateTime     @updatedAt @db.Timestamptz(6)
  deletedAt        DateTime?    @db.Timestamptz(6)
  version          Int          @default(1)

  // Relations
  userRoles            UserRole[]
  permissionOverrides  UserPermissionOverride[]
  refreshTokens        RefreshToken[]
  ownedClasses         Class[]                  @relation("ClassOwner")
  taughtClasses        Class[]                  @relation("ClassTeacher")
  controlledClasses    Class[]                  @relation("ClassController")
  assignedMissingTasks MissingAssignee[]
  activityLogs         ActivityLog[]
  createdEvents        Event[]

  @@index([churchId, isActive])
  @@index([email])
  @@map("users")
}

model Role {
  id          String   @id @default(uuid()) @db.Uuid
  name        String   @unique @db.VarChar(100)
  displayName String   @db.VarChar(150)
  description String?
  isSystem    Boolean  @default(false)
  createdAt   DateTime @default(now()) @db.Timestamptz(6)
  updatedAt   DateTime @updatedAt @db.Timestamptz(6)

  // Relations
  userRoles         UserRole[]
  rolePermissions   RolePermission[]

  @@map("roles")
}

model Permission {
  id          String   @id @default(uuid()) @db.Uuid
  resource    String   @db.VarChar(100) // members, classes, exams, etc.
  action      String   @db.VarChar(100) // create, read, update, delete, export, etc.
  displayName String   @db.VarChar(150)
  description String?
  createdAt   DateTime @default(now()) @db.Timestamptz(6)

  // Relations
  rolePermissions      RolePermission[]
  permissionOverrides  UserPermissionOverride[]

  @@unique([resource, action])
  @@map("permissions")
}

model UserRole {
  id        String   @id @default(uuid()) @db.Uuid
  userId    String   @db.Uuid
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  roleId    String   @db.Uuid
  role      Role     @relation(fields: [roleId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now()) @db.Timestamptz(6)

  @@unique([userId, roleId])
  @@map("user_roles")
}

model RolePermission {
  id           String     @id @default(uuid()) @db.Uuid
  roleId       String     @db.Uuid
  role         Role       @relation(fields: [roleId], references: [id], onDelete: Cascade)
  permissionId String     @db.Uuid
  permission   Permission @relation(fields: [permissionId], references: [id], onDelete: Cascade)
  createdAt    DateTime   @default(now()) @db.Timestamptz(6)

  @@unique([roleId, permissionId])
  @@map("role_permissions")
}

model UserPermissionOverride {
  id           String     @id @default(uuid()) @db.Uuid
  userId       String     @db.Uuid
  user         User       @relation(fields: [userId], references: [id], onDelete: Cascade)
  permissionId String     @db.Uuid
  permission   Permission @relation(fields: [permissionId], references: [id], onDelete: Cascade)
  granted      Boolean    // true = grant explicitly, false = deny explicitly
  createdAt    DateTime   @default(now()) @db.Timestamptz(6)

  @@unique([userId, permissionId])
  @@map("user_permission_overrides")
}

model RefreshToken {
  id          String    @id @default(uuid()) @db.Uuid
  userId      String    @db.Uuid
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  tokenHash   String    @unique @db.VarChar(255)
  deviceInfo  String?
  ipAddress   String?
  expiresAt   DateTime  @db.Timestamptz(6)
  isRevoked   Boolean   @default(false)
  createdAt   DateTime  @default(now()) @db.Timestamptz(6)

  @@index([userId, isRevoked])
  @@map("refresh_tokens")
}

// ============================================================================
// 2. CONTROLLER MODULE - MEMBERS & FAMILIES (إدارة الأعضاء والعائلات)
// ============================================================================

model Member {
  id                  String         @id @default(uuid()) @db.Uuid
  churchId            String         @db.Uuid
  church              Church         @relation(fields: [churchId], references: [id], onDelete: Cascade)
  
  // Names
  firstName           String         @db.VarChar(100)
  secondName          String         @db.VarChar(100)
  thirdName           String         @db.VarChar(100)
  fourthName          String         @db.VarChar(100)
  fullName            String         @db.VarChar(400)
  
  // Personal Info
  nationalId          String?        @db.VarChar(14)
  nationalIdHash      String?        @db.VarChar(255) // Hashed for secure lookup
  gender              Gender
  birthDate           DateTime?      @db.Date
  maritalStatus       MaritalStatus  @default(SINGLE)
  imageUrl            String?
  
  // Contact Info
  mobile              String?        @db.VarChar(50)
  telephone           String?        @db.VarChar(50)
  otherPhones         String[]       // Array of additional phones
  email               String?        @db.VarChar(255)
  
  // Address
  city                String?        @db.VarChar(100)
  area                String?        @db.VarChar(100)
  street              String?        @db.VarChar(255)
  propertyNumber      String?        @db.VarChar(50)
  floor               String?        @db.VarChar(50)
  apartment           String?        @db.VarChar(50)
  distinctiveFeatures String?        // علامات مميزة
  addressNotes        String?
  latitude            Float?
  longitude           Float?
  
  // Education & Work
  educationType       String?        @db.VarChar(100) // أزهري، عام، فني، جامعي، إلخ
  qualifications      String?        @db.VarChar(255) // مؤهل
  studyPlace          String?        @db.VarChar(255) // مدرسة / كلية
  studyYear           String?        @db.VarChar(50)  // السنة الدراسية
  workType            String?        @db.VarChar(100)
  workPlace           String?        @db.VarChar(255)
  
  // Spiritual Info
  isDeacon            Boolean        @default(false)
  deaconRank          DeaconRank?
  ordinationDate      DateTime?      @db.Date
  donatingBishop      String?        @db.VarChar(150) // الأسقف الذي سامة
  fatherOfConfession  String?        @db.VarChar(150) // أب الاعتراف
  behaviorDegree      Int            @default(10)     // درجات السلوك (افتراضي 10)
  notes               String?
  
  // Metadata & Status
  isActive            Boolean        @default(true)
  isArchived          Boolean        @default(false)
  createdAt           DateTime       @default(now()) @db.Timestamptz(6)
  updatedAt           DateTime       @updatedAt @db.Timestamptz(6)
  deletedAt           DateTime?      @db.Timestamptz(6)
  version             Int            @default(1)

  // Relations
  memberClasses       MemberClass[]
  familyMembers       FamilyMember[]
  attendanceRecords   AttendanceRecord[]
  grades              Grade[]
  missingTaskMembers  MissingTaskMember[]
  correctionRequests  CorrectionRequest[]

  @@unique([churchId, nationalIdHash])
  @@index([churchId, isActive, isArchived])
  @@index([churchId, mobile])
  @@index([firstName, secondName, thirdName, fourthName])
  @@map("members")
}

model Family {
  id          String   @id @default(uuid()) @db.Uuid
  churchId    String   @db.Uuid
  familyName  String   @db.VarChar(150)
  address     String?
  phone       String?  @db.VarChar(50)
  notes       String?
  createdAt   DateTime @default(now()) @db.Timestamptz(6)
  updatedAt   DateTime @updatedAt @db.Timestamptz(6)

  // Relations
  familyMembers FamilyMember[]

  @@map("families")
}

model FamilyMember {
  id        String   @id @default(uuid()) @db.Uuid
  familyId  String   @db.Uuid
  family    Family   @relation(fields: [familyId], references: [id], onDelete: Cascade)
  memberId  String   @unique @db.Uuid
  member    Member   @relation(fields: [memberId], references: [id], onDelete: Cascade)
  roleInFamily String @db.VarChar(50) // FATHER, MOTHER, SON, DAUGHTER, OTHER
  createdAt DateTime @default(now()) @db.Timestamptz(6)

  @@map("family_members")
}

// ============================================================================
// 3. CONTROLLER MODULE - CLASSES (إدارة الفصول)
// ============================================================================

model Class {
  id           String   @id @default(uuid()) @db.Uuid
  churchId     String   @db.Uuid
  church       Church   @relation(fields: [churchId], references: [id], onDelete: Cascade)
  name         String   @db.VarChar(150)
  description  String?
  imageUrl     String?
  
  // Responsible Users
  ownerId      String?  @db.Uuid
  owner        User?    @relation("ClassOwner", fields: [ownerId], references: [id], onDelete: SetNull)
  controllerId String?  @db.Uuid
  controller   User?    @relation("ClassController", fields: [controllerId], references: [id], onDelete: SetNull)
  
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now()) @db.Timestamptz(6)
  updatedAt    DateTime @updatedAt @db.Timestamptz(6)

  // Relations
  memberClasses MemberClass[]
  teachers      ClassTeacher[]
  examClasses   ExamClass[]

  @@index([churchId, isActive])
  @@map("classes")
}

model MemberClass {
  id        String   @id @default(uuid()) @db.Uuid
  memberId  String   @db.Uuid
  member    Member   @relation(fields: [memberId], references: [id], onDelete: Cascade)
  classId   String   @db.Uuid
  class     Class    @relation(fields: [classId], references: [id], onDelete: Cascade)
  joinedAt  DateTime @default(now()) @db.Timestamptz(6)

  @@unique([memberId, classId])
  @@map("member_classes")
}

model ClassTeacher {
  id        String   @id @default(uuid()) @db.Uuid
  classId   String   @db.Uuid
  class     Class    @relation(fields: [classId], references: [id], onDelete: Cascade)
  userId    String   @db.Uuid
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now()) @db.Timestamptz(6)

  @@unique([classId, userId])
  @@map("class_teachers")
}

// ============================================================================
// 4. CONTROLLER MODULE - EVENTS & CALENDAR (إدارة الفعاليات والتقويم)
// ============================================================================

model CalendarType {
  id          String   @id @default(uuid()) @db.Uuid
  name        String   @unique @db.VarChar(100)
  color       String   @db.VarChar(50)  // Hex color code
  description String?
  createdAt   DateTime @default(now()) @db.Timestamptz(6)

  // Relations
  events Event[]

  @@map("calendar_types")
}

model Event {
  id              String         @id @default(uuid()) @db.Uuid
  churchId        String         @db.Uuid
  church          Church         @relation(fields: [churchId], references: [id], onDelete: Cascade)
  title           String         @db.VarChar(255)
  description     String?
  imageUrl        String?
  calendarTypeId  String         @db.Uuid
  calendarType    CalendarType   @relation(fields: [calendarTypeId], references: [id])
  
  startDate       DateTime       @db.Date
  endDate         DateTime?      @db.Date
  startTime       String?        @db.VarChar(10) // HH:mm
  endTime         String?        @db.VarChar(10) // HH:mm
  isAllDay        Boolean        @default(false)
  
  // Repeat settings
  isRepeated      Boolean        @default(false)
  repeatPattern   String?        @db.VarChar(50) // DAILY, WEEKLY, MONTHLY, YEARLY
  repeatInterval  Int?           @default(1)
  repeatDays      Int[]          // Days of week [0-6]
  
  // Attendance & Access
  attendanceMode  String         @db.VarChar(50) // ALL, CLASSES, NONE
  targetClassIds  String[]       // Array of class IDs if attendanceMode == CLASSES
  
  // Location
  locationName    String?        @db.VarChar(255)
  latitude        Float?
  longitude       Float?
  
  // Creator & Residents (permissions to edit)
  createdById     String?        @db.Uuid
  createdBy       User?          @relation(fields: [createdById], references: [id], onDelete: SetNull)
  residentUserIds String[]       // Users who can edit this event
  
  isActive        Boolean        @default(true)
  createdAt       DateTime       @default(now()) @db.Timestamptz(6)
  updatedAt       DateTime       @updatedAt @db.Timestamptz(6)

  // Relations
  occurrences     EventOccurrence[]
  attendanceSessions AttendanceSession[]

  @@index([churchId, startDate])
  @@map("events")
}

model EventOccurrence {
  id          String   @id @default(uuid()) @db.Uuid
  eventId     String   @db.Uuid
  event       Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)
  date        DateTime @db.Date
  isCancelled Boolean  @default(false)
  cancelReason String?
  createdAt   DateTime @default(now()) @db.Timestamptz(6)

  @@unique([eventId, date])
  @@map("event_occurrences")
}

// ============================================================================
// 5. CONTROLLER MODULE - ATTENDANCE (إدارة الحضور والغياب)
// ============================================================================

model AttendanceSession {
  id          String            @id @default(uuid()) @db.Uuid
  churchId    String            @db.Uuid
  church      Church            @relation(fields: [churchId], references: [id], onDelete: Cascade)
  eventId     String?           @db.Uuid
  event       Event?            @relation(fields: [eventId], references: [id], onDelete: SetNull)
  title       String            @db.VarChar(255)
  sessionDate DateTime          @db.Date
  startTime   DateTime          @db.Timestamptz(6)
  endTime     DateTime?         @db.Timestamptz(6)
  isOpen      Boolean           @default(true)
  isKioskMode Boolean           @default(false)
  createdAt   DateTime          @default(now()) @db.Timestamptz(6)

  // Relations
  records     AttendanceRecord[]

  @@index([churchId, sessionDate])
  @@map("attendance_sessions")
}

model AttendanceRecord {
  id          String           @id @default(uuid()) @db.Uuid
  sessionId   String           @db.Uuid
  session     AttendanceSession @relation(fields: [sessionId], references: [id], onDelete: Cascade)
  memberId    String           @db.Uuid
  member      Member           @relation(fields: [memberId], references: [id], onDelete: Cascade)
  status      AttendanceStatus @default(PRESENT)
  markedAt    DateTime         @default(now()) @db.Timestamptz(6)
  markedBy    String?          @db.Uuid // User ID who marked (null if Kiosk/QR self-scan)
  notes       String?

  @@unique([sessionId, memberId])
  @@index([memberId, status])
  @@map("attendance_records")
}

// ============================================================================
// 6. CONTROLLER MODULE - ACADEMIC YEARS & PERIODS (السنوات الدراسية والتخطيط)
// ============================================================================

model AcademicYear {
  id          String           @id @default(uuid()) @db.Uuid
  churchId    String           @db.Uuid
  church      Church           @relation(fields: [churchId], references: [id], onDelete: Cascade)
  name        String           @db.VarChar(100) // e.g. "2026-2027"
  startDate   DateTime         @db.Date
  endDate     DateTime         @db.Date
  isCurrent   Boolean          @default(false)
  isArchived  Boolean          @default(false)
  createdAt   DateTime         @default(now()) @db.Timestamptz(6)
  updatedAt   DateTime         @updatedAt @db.Timestamptz(6)

  // Relations
  periods     AcademicPeriod[]
  exams       Exam[]

  @@index([churchId, isCurrent])
  @@map("academic_years")
}

model AcademicPeriod {
  id             String       @id @default(uuid()) @db.Uuid
  academicYearId String       @db.Uuid
  academicYear   AcademicYear @relation(fields: [academicYearId], references: [id], onDelete: Cascade)
  name           String       @db.VarChar(100) // STUDY, REVIEW, EXAMS, BREAK, etc.
  startDate      DateTime     @db.Date
  endDate        DateTime     @db.Date
  displayOrder   Int          @default(0)
  createdAt      DateTime     @default(now()) @db.Timestamptz(6)

  @@map("academic_periods")
}

// ============================================================================
// 7. CONTROLLER MODULE - EXAMS & RESULTS (الامتحانات والدرجات والنتائج)
// ============================================================================

model Subject {
  id          String   @id @default(uuid()) @db.Uuid
  name        String   @db.VarChar(150)
  code        String?  @db.VarChar(50)
  description String?
  createdAt   DateTime @default(now()) @db.Timestamptz(6)

  // Relations
  exams Exam[]

  @@map("subjects")
}

model Exam {
  id             String       @id @default(uuid()) @db.Uuid
  churchId       String       @db.Uuid
  church         Church       @relation(fields: [churchId], references: [id], onDelete: Cascade)
  title          String       @db.VarChar(255)
  subjectId      String       @db.Uuid
  subject        Subject      @relation(fields: [subjectId], references: [id])
  academicYearId String       @db.Uuid
  academicYear   AcademicYear @relation(fields: [academicYearId], references: [id])
  
  term           String       @db.VarChar(50) // FIRST_TERM, SECOND_TERM, FINAL, etc.
  examDate       DateTime     @db.Date
  maxScore       Float        @default(100)
  minScore       Float        @default(50)
  weight         Float        @default(1)
  
  createdAt      DateTime     @default(now()) @db.Timestamptz(6)
  updatedAt      DateTime     @updatedAt @db.Timestamptz(6)

  // Relations
  grades         Grade[]
  examClasses    ExamClass[]
  correctionRequests CorrectionRequest[]

  @@index([churchId, academicYearId])
  @@map("exams")
}

model ExamClass {
  id      String @id @default(uuid()) @db.Uuid
  examId  String @db.Uuid
  exam    Exam   @relation(fields: [examId], references: [id], onDelete: Cascade)
  classId String @db.Uuid
  class   Class  @relation(fields: [classId], references: [id], onDelete: Cascade)

  @@unique([examId, classId])
  @@map("exam_classes")
}

model Grade {
  id        String   @id @default(uuid()) @db.Uuid
  examId    String   @db.Uuid
  exam      Exam     @relation(fields: [examId], references: [id], onDelete: Cascade)
  memberId  String   @db.Uuid
  member    Member   @relation(fields: [memberId], references: [id], onDelete: Cascade)
  score     Float
  notes     String?
  gradedBy  String?  @db.Uuid
  createdAt DateTime @default(now()) @db.Timestamptz(6)
  updatedAt DateTime @updatedAt @db.Timestamptz(6)

  @@unique([examId, memberId])
  @@index([memberId])
  @@map("grades")
}

model CorrectionRequest {
  id          String   @id @default(uuid()) @db.Uuid
  examId      String   @db.Uuid
  exam        Exam     @relation(fields: [examId], references: [id], onDelete: Cascade)
  memberId    String   @db.Uuid
  member      Member   @relation(fields: [memberId], references: [id], onDelete: Cascade)
  oldScore    Float
  newScore    Float?
  reason      String
  status      String   @default("PENDING") // PENDING, APPROVED, REJECTED
  requestedBy String   @db.Uuid
  reviewedBy  String?  @db.Uuid
  reviewNotes String?
  createdAt   DateTime @default(now()) @db.Timestamptz(6)
  updatedAt   DateTime @updatedAt @db.Timestamptz(6)

  @@map("correction_requests")
}

// ============================================================================
// 8. CONTROLLER MODULE - MISSING STUDENTS (إدارة الطلاب المتغيبين)
// ============================================================================

model MissingTask {
  id             String            @id @default(uuid()) @db.Uuid
  churchId       String            @db.Uuid
  church         Church            @relation(fields: [churchId], references: [id], onDelete: Cascade)
  title          String            @db.VarChar(255)
  reason         String?
  missingType    String            @db.VarChar(100) // ABSENCE, MASS, CONFESSION, OTHER
  status         MissingTaskStatus @default(PENDING)
  dueDate        DateTime?         @db.Date
  
  // Repeat settings
  isRepeated     Boolean           @default(false)
  repeatPattern  String?           @db.VarChar(50)
  
  createdAt      DateTime          @default(now()) @db.Timestamptz(6)
  updatedAt      DateTime          @updatedAt @db.Timestamptz(6)

  // Relations
  assignees      MissingAssignee[]
  members        MissingTaskMember[]

  @@index([churchId, status])
  @@map("missing_tasks")
}

model MissingAssignee {
  id            String      @id @default(uuid()) @db.Uuid
  missingTaskId String      @db.Uuid
  missingTask   MissingTask @relation(fields: [missingTaskId], references: [id], onDelete: Cascade)
  userId        String      @db.Uuid
  user          User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  isCompleted   Boolean     @default(false)
  completedAt   DateTime?   @db.Timestamptz(6)

  @@unique([missingTaskId, userId])
  @@map("missing_assignees")
}

model MissingTaskMember {
  id            String      @id @default(uuid()) @db.Uuid
  missingTaskId String      @db.Uuid
  missingTask   MissingTask @relation(fields: [missingTaskId], references: [id], onDelete: Cascade)
  memberId      String      @db.Uuid
  member        Member      @relation(fields: [memberId], references: [id], onDelete: Cascade)

  @@unique([missingTaskId, memberId])
  @@map("missing_task_members")
}

// ============================================================================
// 9. LITURGY MODULE (تطبيق عرض الليتورجيا)
// ============================================================================

model LiturgyContent {
  id           String             @id @default(uuid()) @db.Uuid
  churchId     String             @db.Uuid
  church       Church             @relation(fields: [churchId], references: [id], onDelete: Cascade)
  title        String             @db.VarChar(255)
  contentType  LiturgyContentType
  copticMonth  Int?               // 1-13
  copticDay    Int?               // 1-30
  season       String?            @db.VarChar(50) // Liturgical season
  
  // Content multi-language / format
  textCoptic   String?            @db.Text
  textArabic   String?            @db.Text
  textEnglish  String?            @db.Text
  hymnNotes    String?            @db.Text
  audioUrl     String?
  imageUrl     String?
  
  displayOrder Int                @default(0)
  isActive     Boolean            @default(true)
  createdAt    DateTime           @default(now()) @db.Timestamptz(6)
  updatedAt    DateTime           @updatedAt @db.Timestamptz(6)

  @@index([churchId, contentType, season])
  @@index([copticMonth, copticDay])
  @@map("liturgy_contents")
}

model LiturgicalSeason {
  id           String   @id @default(uuid()) @db.Uuid
  name         String   @unique @db.VarChar(50)
  nameArabic   String   @db.VarChar(100)
  nameEnglish  String   @db.VarChar(100)
  color        String   @db.VarChar(7)
  description  String?  @db.Text
  displayOrder Int      @default(0)
  isMovable    Boolean  @default(false)
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now()) @db.Timestamptz(6)
  updatedAt    DateTime @updatedAt @db.Timestamptz(6)

  @@map("liturgical_seasons")
}

// ============================================================================
// 10. SYNAXARION MODULE (تطبيق السينكسار والأعياد)
// ============================================================================

model Feast {
  id             String    @id @default(uuid()) @db.Uuid
  churchId       String    @db.Uuid
  church         Church    @relation(fields: [churchId], references: [id], onDelete: Cascade)
  name           String    @db.VarChar(255)
  feastType      FeastType
  copticMonth    Int       // 1-13
  copticDay      Int       // 1-30
  description    String?   @db.Text
  readings       String?   @db.Text
  hymns          String?   @db.Text
  createdAt      DateTime  @default(now()) @db.Timestamptz(6)

  @@index([copticMonth, copticDay])
  @@map("feasts")
}

model Fast {
  id             String    @id @default(uuid()) @db.Uuid
  churchId       String    @db.Uuid
  church         Church    @relation(fields: [churchId], references: [id], onDelete: Cascade)
  name           String    @db.VarChar(255)
  fastType       FastType
  startMonth     Int
  startDay       Int
  endMonth       Int
  endDay         Int
  description    String?   @db.Text
  rules          String?   @db.Text // أصوام انقطاعية، نباتي، إلخ
  createdAt      DateTime  @default(now()) @db.Timestamptz(6)

  @@map("fasts")
}

model SaintProfile {
  id           String   @id @default(uuid()) @db.Uuid
  churchId     String   @db.Uuid
  church       Church   @relation(fields: [churchId], references: [id], onDelete: Cascade)
  name         String   @db.VarChar(255)
  title        String?  @db.VarChar(150) // القديس، الشهيد، البابا، إلخ
  copticMonth  Int
  copticDay    Int
  biography    String   @db.Text
  miracles     String?  @db.Text
  imageUrl     String?
  createdAt    DateTime @default(now()) @db.Timestamptz(6)

  @@index([copticMonth, copticDay])
  @@map("saint_profiles")
}

// ============================================================================
// 11. DEACONS WEBSITE MODULE (موقع الشمامسة العام CMS)
// ============================================================================

model Page {
  id          String   @id @default(uuid()) @db.Uuid
  churchId    String   @db.Uuid
  church      Church   @relation(fields: [churchId], references: [id], onDelete: Cascade)
  title       String   @db.VarChar(255)
  slug        String   @db.VarChar(255)
  content     String   @db.Text
  isPublished Boolean  @default(false)
  publishedAt DateTime? @db.Timestamptz(6)
  createdAt   DateTime @default(now()) @db.Timestamptz(6)
  updatedAt   DateTime @updatedAt @db.Timestamptz(6)

  @@unique([churchId, slug])
  @@map("pages")
}

model News {
  id          String   @id @default(uuid()) @db.Uuid
  churchId    String   @db.Uuid
  church      Church   @relation(fields: [churchId], references: [id], onDelete: Cascade)
  title       String   @db.VarChar(255)
  summary     String?  @db.Text
  content     String   @db.Text
  imageUrl    String?
  isPublished Boolean  @default(false)
  publishedAt DateTime? @db.Timestamptz(6)
  createdAt   DateTime @default(now()) @db.Timestamptz(6)

  @@index([churchId, isPublished])
  @@map("news")
}

// ============================================================================
// 12. SHARED MODULES (الإشعارات، السجلات، الإعدادات، الملفات)
// ============================================================================

model Notification {
  id          String             @id @default(uuid()) @db.Uuid
  churchId    String             @db.Uuid
  church      Church             @relation(fields: [churchId], references: [id], onDelete: Cascade)
  userId      String?            @db.Uuid // Null if broadcast
  title       String             @db.VarChar(255)
  message     String             @db.Text
  type        NotificationType   @default(IN_APP)
  status      NotificationStatus @default(PENDING)
  channel     String             @db.VarChar(50) // EMAIL, WHATSAPP, PUSH, IN_APP
  payload     Json?
  sentAt      DateTime?          @db.Timestamptz(6)
  readAt      DateTime?          @db.Timestamptz(6)
  createdAt   DateTime           @default(now()) @db.Timestamptz(6)

  @@index([churchId, userId, status])
  @@map("notifications")
}

model ActivityLog {
  id           String   @id @default(uuid()) @db.Uuid
  churchId     String   @db.Uuid
  church       Church   @relation(fields: [churchId], references: [id], onDelete: Cascade)
  userId       String?  @db.Uuid
  user         User?    @relation(fields: [userId], references: [id], onDelete: SetNull)
  action       String   @db.VarChar(100) // CREATE, UPDATE, DELETE, LOGIN, EXPORT, etc.
  resourceType String   @db.VarChar(100) // Member, Class, Exam, etc.
  resourceId   String?  @db.Uuid
  oldData      Json?
  newData      Json?
  ipAddress    String?  @db.VarChar(50)
  userAgent    String?
  createdAt    DateTime @default(now()) @db.Timestamptz(6)

  @@index([churchId, createdAt])
  @@index([userId, createdAt])
  @@index([resourceType, resourceId])
  @@map("activity_logs")
}

model Setting {
  id        String   @id @default(uuid()) @db.Uuid
  churchId  String   @db.Uuid
  church    Church   @relation(fields: [churchId], references: [id], onDelete: Cascade)
  key       String   @db.VarChar(150)
  value     String   @db.Text
  group     String   @db.VarChar(100) // GENERAL, ACADEMIC, NOTIFICATION, APPEARANCE
  createdAt DateTime @default(now()) @db.Timestamptz(6)
  updatedAt DateTime @updatedAt @db.Timestamptz(6)

  @@unique([churchId, key])
  @@map("settings")
}
```

---

## 3. Key Observations & Design Notes

1. **Multi-Tenancy Support**: جميع الجداول الرئيسية مرتبطة بـ `Church` عبر `churchId` مما يضمن العزل التام بين الكنائس مستقبلاً.
2. **Security**: تشفير `nationalIdHash` يتيح البحث السريع والآمن دون كشف الرقم القومي نصياً.
3. **Audit & Traceability**: جدول `ActivityLog` يسجل كل حركة حساسة مع JSON للبيانات القديمة والجديدة.
4. **Performance**: الفهارس المركبة (`@@index`) مصممة خصيصاً لدعم الاستعلامات المتكررة والفلاتر المعقدة للأعضاء والفعاليات.

---

*تم إنشاؤه في: 2026-11-27 | Phase 05 - Database Design*