# Stitch Prompt: Controller - Settings

## CONTEXT
- **Application**: Controller
- **Screen**: Settings (الإعدادات)
- **Route**: `/settings`
- **User Role**: Admin، Controller (Permissions: settings:read، settings:update)
- **Parent Screen**: Dashboard → Settings

## FUNCTIONALITY
- **Primary Purpose**: إعدادات النظام العامة، الأكاديمية، الإشعارات، المظهر
- **Key Actions**: 
  - General Settings (Church Info، Contact، Logo)
  - Academic Settings (Grade Scale، Pass Threshold، Behavior Default)
  - Notification Settings (Email، WhatsApp، Push Config)
  - Appearance Settings (Theme، Liturgical Theming، Font Scale، High Contrast)

## LAYOUT STRUCTURE
- **Layout**: AppLayout
- **Tabs**: General | Academic | Notifications | Appearance | Advanced
- **Each Tab**: Form Sections مع Save Button

## STITCH PROMPT FOR GENERATION
```
Create Settings page.

LAYOUT:
- AppLayout + Main
- Tabs: General | Academic | Notifications | Appearance | Advanced

GENERAL TAB:
- Sections (Cards Gap-6):
  1. Church Information:
     * Name (Required)، Code (Unique)، Address، Phone، Email، Website
     * Logo Upload (Preview، Crop، Default)
  2. Contact Information:
     * Primary Contact Name/Phone/Email
     * Emergency Contact
  3. Localization:
     * Default Language (AR/EN)
     * Timezone (Select)
     * Date Format، Number Format
  4. Save Button (Sticky Bottom أو في Header)

ACADEMIC TAB:
- Sections:
  1. Grade Scale:
     * Grade Scale Builder: Rows (Grade، Min%، Max%، Color، Label)
     * Add/Remove Rows، Drag Reorder
     * Preset: Egyptian، American، Custom
  2. Pass Threshold:
     * Global Pass % (Default 50)
     * Per-Subject Override Toggle
  3. Behavior Settings:
     * Default Behavior Degree (10)
     * Max/Min Behavior
  4. Academic Year Defaults:
     * Default Periods: Study/Review/Exams/Break Durations
  5. Save Button

NOTIFICATIONS TAB:
- Sections:
  1. Email (SMTP):
     * Host، Port، Username، Password، From Name/Email، Test Button
  2. WhatsApp (Business API):
     * Phone Number ID، Access Token، Verify Token، Template Namespace، Test Button
  3. Push (FCM/OneSignal):
     * App ID، Server Key، Test Button
  4. Default Channels per Module:
     * Matrix: Module × Channels (In-App/Email/WhatsApp/Push) Checkboxes
  5. Quiet Hours: Global Start/End
  6. Save Button

APPEARANCE TAB:
- Sections:
  1. Theme:
     * Default Theme: Light/Dark/System
     * Allow User Override Toggle
  2. Liturgical Theming:
     * Enable Seasonal Themes Toggle
     * Custom Colors per Season (Optional)
  3. Font Scaling:
     * Enable User Font Scale Toggle
     * Default Scale (1.0)، Min/Max
  4. High Contrast:
     * Enable for Projector Toggle
     * Auto-enable for Liturgy App
  5. Custom CSS: Textarea (Advanced)
  6. Save Button

ADVANCED TAB:
- Sections:
  1. Feature Flags: Toggles لـ Features تجريبية
  2. API Rate Limits: Per Endpoint
  3. Backup Schedule: Cron، Retention
  4. Audit Log Retention: Days
  5. Session Settings: Timeout، Max Sessions
  6. Save Button

RESPONSIVE: Mobile = Stacked Cards، Sidebar = Sheet للـ Tabs
THEMES: Standard
ACCESSIBILITY: Form Validation ARIA، Save Confirmation
```