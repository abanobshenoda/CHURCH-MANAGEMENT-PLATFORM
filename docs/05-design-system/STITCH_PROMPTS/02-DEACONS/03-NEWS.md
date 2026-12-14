# Stitch Prompt: Deacons Website - News & Events

## CONTEXT
- **Application**: Deacons Website
- **Screens**: News Listing، News Detail، Events Listing، Event Detail
- **Routes**: `/news`، `/news/[slug]`، `/events`، `/events/[slug]`
- **User Role**: Public (Read)، Editor/Admin (Manage)

## STITCH PROMPT FOR GENERATION (NEWS LISTING)
```
Create News Listing page.

LAYOUT:
- PublicLayout + Main
- Header: "الأخبار" + Category Filter (Tabs: All، Spiritual، Community، Announcements، Youth) + Search
- View Toggle: Grid / List
- Grid (Grid View): grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 Gap-6
  * NewsCard: Image (Aspect-video)، Category Badge، Title، Excerpt، Meta (Date، Author)، Read More
  * Featured: First Item Spans 2 Cols على Desktop (إذا Marked Featured)
- List (List View): Flex-col Gap-4
  * Item: Flex Gap-4، Image (w-48 h-32)، Content (Title، Excerpt، Meta)
- Pagination/Infinite Scroll
- Sidebar (Desktop، Collapsible): Categories، Archive (Months)، Tags Cloud، Newsletter Signup

NEWS DETAIL (/news/[slug]):
- Article Layout مشابه Pages Detail
- Hero Image: Full-width، Aspect-video
- Title: Display-md
- Meta: Author Avatar+Name، Published Date، Category، Reading Time، Share/Print
- Content: Prose (RichText Output)
- Related News: Bottom Grid 3
- Comments: إذا Enabled (Moderated)

EVENTS LISTING (/events):
- Similar to News لكن مع EventCard
- Views: Grid / List / Calendar
- Filters: Date (Upcoming/Past/This Month)، Category، Location
- EventCard: Date Badge بارز، Title، Time/Location، CalendarType Color، Register/RSVP Button إذا Open

EVENT DETAIL (/events/[slug]):
- Hero: Image، Date Badge، Title، Status (Upcoming/Ongoing/Past)
- Details Grid: Time، Location (Map Link)، CalendarType، Organizer، Capacity/Registered
- Description: RichText
- Speakers/Program: إذا Applicable
- Register Button: Modal مع Form (Name، Phone، Email، Guests)
- Share، Add to Calendar (ICS Download)
- Related Events

RESPONSIVE: Mobile = Stacked، Sidebar = Sheet
THEMES: Standard + Liturgical (Seasonal Events Highlighted)
ACCESSIBILITY: Semantic، Calendar Events ARIA
```