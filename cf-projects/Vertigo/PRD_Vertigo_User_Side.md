# Product Vertigo - User-Side Product Requirements Document (PRD)

**Version:** 1.0
**Date:** February 15, 2026
**Product:** Vertigo (CF Vertigo / WL Vertigo)
**Scope:** User/Audience-Side Experience (Web + Mobile)
**Status:** Draft for Review

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Market Context & Product-Market Fit](#2-market-context--product-market-fit)
3. [Target Users & Personas](#3-target-users--personas)
4. [Product Architecture Overview](#4-product-architecture-overview)
5. [Feature 1: Navigation System](#5-feature-1-navigation-system)
6. [Feature 2: Dashboard (Home)](#6-feature-2-dashboard-home)
7. [Feature 3: Long-Form Content (LMS)](#7-feature-3-long-form-content-lms)
8. [Feature 4: Short-Form Content (Feeds)](#8-feature-4-short-form-content-feeds)
9. [Feature 5: Communications (Chat + Voice/Video)](#9-feature-5-communications-chat--voicevideo)
10. [Feature 6: Custom Embeds/Apps](#10-feature-6-custom-embedsapps)
11. [Feature 7: AI Assistant](#11-feature-7-ai-assistant)
12. [Feature 8: User Profiles](#12-feature-8-user-profiles)
13. [Feature 9: Members Directory](#13-feature-9-members-directory)
14. [Feature 10: Roles, Tiers & Permissions](#14-feature-10-roles-tiers--permissions)
15. [Feature 11: Notifications System](#15-feature-11-notifications-system)
16. [Feature 12: Search (Global)](#16-feature-12-search-global)
17. [Feature 13: Settings & Preferences](#17-feature-13-settings--preferences)
18. [Feature 14: Onboarding Flow](#18-feature-14-onboarding-flow)
19. [Feature 15: Gamification & Engagement](#19-feature-15-gamification--engagement)
20. [Feature 16: White-Label & Theming](#20-feature-16-white-label--theming)
21. [Feature 17: Responsiveness & Cross-Platform](#21-feature-17-responsiveness--cross-platform)
22. [Monetization Model (User-Facing)](#22-monetization-model-user-facing)
23. [Competitive Positioning](#23-competitive-positioning)
24. [Success Metrics](#24-success-metrics)
25. [Appendix: Competitor Landscape Summary](#25-appendix-competitor-landscape-summary)

---

## 1. Executive Summary

### Product Vision

Vertigo is a white-label-ready community platform that enables creators, brands, and companies to build a complete, monetizable experience for their audience. It combines long-form education (LMS), short-form engagement (Feeds), real-time communication (Chat + Voice/Video), custom apps/embeds, and an AI assistant into a single unified product -- while a persistent voice/video layer allows members to stay connected across all sections.

### What Makes Vertigo Different

| Capability | Existing Platforms | Vertigo |
|---|---|---|
| LMS + Community | Separate tools (Teachable + Discord) | Unified, single product |
| Short-form content | No competitor has 2-way short-form in community | Categorized, 2-way user + creator short-form feeds |
| Persistent Voice/Video | Discord only (not in creator-focused tools) | Always-on voice panel across every screen |
| Custom Apps/Embeds | No competitor supports embedded custom apps | iframe/native custom apps in sidebar |
| AI with full community context | Minimal across all competitors | Context-aware AI across courses, feeds, and community |
| White-label with full theming | Only Mighty Pro at $3K+/mo | Affordable white-label with full brand control |

### Core Design Principle

**"Stay connected while doing anything."** -- The persistent Voice Channel panel and seamless navigation mean a user can be in a voice call while watching a course, browsing shorts, chatting, or using a custom app. This ambient connectivity is the signature UX differentiator.

---

## 2. Market Context & Product-Market Fit

### Market Opportunity

- The creator economy is valued at approximately $250-300 billion (2025), projected to reach $480-500 billion by 2027-2028.
- 200+ million creators globally, with 2-4 million full-time professionals.
- Community-based revenue (memberships, paid communities) is the fastest-growing segment, outpacing ad and sponsorship revenue.
- The "middle class" of creators (earning $50K-$150K/year) is growing fastest, driven by community monetization.

### Key Market Gaps Vertigo Fills

1. **Fragmentation Problem**: Creators currently use 5-10 tools (LMS + Chat + Voice + Email + Payments + Analytics). Vertigo consolidates the core experience into one product.

2. **Short-Form Engagement Gap**: No community platform offers categorized, 2-way short-form content. Skool, Circle, and Mighty Networks have basic video in posts but nothing resembling a structured short-form feed.

3. **Persistent Voice Gap**: Discord's always-on voice channels are its most loved feature, yet no creator-focused platform offers this. Vertigo brings this to a creator-first product.

4. **Affordable White-Label Gap**: The price jump from $200/mo web platforms to $3,000+/mo white-label apps (Mighty Pro) leaves a massive gap. Vertigo's WL plan targets the $300-$800/mo range.

5. **AI-Native Community Gap**: Despite hype, no platform deeply integrates AI for content navigation, FAQ, personalized recommendations, and community context. Vertigo's AI assistant has full context of courses, feeds, and conversations.

### Product-Market Fit Enhancements Applied

Based on competitive analysis, the following enhancements have been applied to the original product concept (no major changes, only market-fit improvements):

| Original Feature          | Enhancement                                                         | Rationale                                                                          |
| ------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Dashboard                 | Added "New Updates" section, "Ask Anything" AI box, streaks display | Competitors show retention is driven by habit loops and quick time-to-value        |
| LMS                       | Added progress tracking, completion certificates, bookmarks         | All top LMS tools (Kajabi, Teachable) have these; expected by users                |
| Short-form Feeds          | Added like, comment, share + creator profile on video overlay       | Standard engagement primitives; missing from original description                  |
| Chats                     | Added reply threads, reactions, pinned messages, message search     | Discord-level chat features are the baseline expectation                           |
| Voice/Video               | Added "Currently Live" indicators, scheduled rooms, recording       | Discord + Twitter Spaces best practices                                            |
| Profiles                  | Added activity stats, social links, voice channel status            | Retention research shows member-to-member connection is the #1 retention driver    |
| (NEW) Members Directory   | Added complete members list with search, filter, roles              | Basic feature missing from original spec; essential for community                  |
| (NEW) Onboarding Flow     | Added guided first-7-day experience                                 | Structured onboarding increases 30-day retention by 20-40%                         |
| (NEW) Gamification        | Added XP system with creator-defined events, streaks                | Skool's gamification drives 2-3x higher engagement                                 |
| (NEW) Global Search       | Added unified search across all content types                       | "Can't find what was discussed" is the #1 user complaint in community platforms    |
| (NEW) Notification System | Added smart, personalized notification strategy                     | Critical for mobile engagement; prevents both notification fatigue and abandonment |

---

## 3. Target Users & Personas

### Primary: Community Member / Audience

These are the end-users of Vertigo -- the audience of a creator, brand, or company who has set up a Vertigo community.

#### Persona 1: Active Learner (60% of users)
- **Demographics**: 20-35 years old, professional or aspiring professional
- **Goal**: Learn from the creator's courses/content, improve skills
- **Behavior**: Watches long-form content regularly, completes modules, asks questions in chat
- **Needs**: Clear learning paths, progress tracking, ability to bookmark and resume, mobile access during commute
- **Pain Points**: Overwhelm from too much content, loses track of where they left off, wants quick answers

#### Persona 2: Community Socializer (25% of users)
- **Demographics**: 18-40 years old, engaged fan or community participant
- **Goal**: Connect with like-minded people, participate in discussions, share their own content
- **Behavior**: Active in chats, joins voice rooms, uploads shorts, reacts to others' content
- **Needs**: Easy content creation, real-time social features, recognition for contributions
- **Pain Points**: Feels lost in large communities, wants to be noticed, craves belonging

#### Persona 3: Casual Consumer (15% of users)
- **Demographics**: Any age, typically on free or lower tier
- **Goal**: Access specific content, browse casually, get value without heavy participation
- **Behavior**: Watches content passively, rarely posts, occasional voice room listener
- **Needs**: Simple navigation, quick access to content, no pressure to participate
- **Pain Points**: Too many notifications, complex UIs, forced engagement

### Creator Types Served (Affects User Experience)

| Creator Type | Community Vibe | Key User Features Used |
|---|---|---|
| **Solo Creator / Influencer** | Personal, intimate, fan-community | Feeds, Voice rooms, AI FAQ, Profiles |
| **Educator / Coach** | Structured, learning-focused | LMS, Dashboard progress, Certificates, Chat Q&A |
| **Brand / Company** | Professional, resource-heavy | Custom apps, LMS, Members directory, Roles |
| **Gaming / Entertainment** | Fun, interactive, social | Custom embeds (games), Voice rooms, Feeds, Gamification |
| **Productivity / Professional** | Focused, tool-oriented | Custom apps (todo lists), LMS, Voice co-working rooms |

---

## 4. Product Architecture Overview

### Layout Structure (Desktop)

```
+-------+---------------------------+-------------------+
|       |                           |                   |
| NAV   |     MAIN CONTENT AREA     |  VOICE CHANNELS   |
| BAR   |     (Changes per section) |  PANEL            |
|       |                           |  (Persistent)     |
| 56px  |     Flexible width        |  280px            |
| wide  |                           |                   |
|       |                           |                   |
+-------+---------------------------+-------------------+
```

### Three-Column Architecture

1. **Navigation Bar (Left, 56px)**: Fixed vertical icon bar inspired by Discord's server tab. Always visible. Contains section icons + profile + theme toggle.

2. **Main Content Area (Center, Flexible)**: Changes based on selected section. May have its own sub-navigation (e.g., LMS course sidebar, Feed categories sidebar). This is where the primary content lives.

3. **Voice Channels Panel (Right, 280px)**: Persistent across ALL screens. Shows available voice rooms, participant count, participant avatars, and join buttons. This is the "upper layer" that enables ambient connectivity.

### Layout Structure (Tablet)

```
+-------+---------------------------+
|       |                           |
| NAV   |     MAIN CONTENT AREA     |
| BAR   |                           |
| 48px  |     Flexible width        |
|       |                           |
+-------+---------------------------+
         Voice Channels: Collapsible overlay (swipe from right)
```

### Layout Structure (Mobile)

```
+-----------------------------------+
|                                   |
|       MAIN CONTENT AREA           |
|       (Full width)                |
|                                   |
+-----------------------------------+
|  HOME | LMS | FEED | CHAT | MORE |
+-----------------------------------+
  Voice: Floating mini-bar (bottom, above nav)
```

---

## 5. Feature 1: Navigation System

### 5.1 Overview

The Navigation Bar is the primary wayfinding tool for the entire product. It is a vertical icon-based rail positioned on the left edge of the screen (desktop/tablet) or a horizontal bottom tab bar (mobile). Inspired by Discord's server navigation but simplified for a creator-community context.

### 5.2 Desktop/Tablet Navigation Bar

**Position**: Fixed left column, 56px wide (desktop), 48px (tablet)
**Background**: Adapts to theme (dark/light mode)
**Scroll**: Non-scrollable if icons fit; scrollable with subtle overflow indicator if many custom apps

**Icons (Top to Bottom)**:

| Order | Icon | Label (tooltip) | Destination | Notes |
|---|---|---|---|---|
| 1 | Community Logo | "{Community Name}" | Dashboard (Home) | Creator-uploaded logo; circular or rounded-square; acts as "home" button |
| 2 | Graduation Cap / Play icon | "Courses" | Long-Form Content (LMS) | Fixed position |
| 3 | Film/Reel icon | "Feeds" | Short-Form Content | Fixed position |
| 4 | Chat Bubble icon | "Community" | Communications (Chat + Voice Rooms) | Fixed position |
| 5 | AI Sparkle icon | "AI Assistant" | AI Chatbot | Fixed position |
| 6-9 | Custom App Icons | "{App Name}" | Custom Embed/App | Variable; set by admin. Each app has its own icon uploaded by admin |
| --- | Divider | --- | --- | Visual separator before bottom section |
| B1 | Members icon | "Members" | Members Directory | Shows online count badge |
| B2 | User Avatar | "{User Name}" | Profile Menu | Opens dropdown: Edit Profile, Settings, Notifications, Logout |
| B3 | Sun/Moon icon | "Theme" | Toggle Dark/Light Mode | Single click toggle with smooth transition |

**Active State**: Active icon has a pill-shaped highlight bar on its left edge (similar to Discord's server indicator) + slight scale increase.

**Hover State**: Tooltip appears with section name. Icon scales up slightly (1.1x) with smooth transition.

**Notification Badges**: Red dot or count badge on icons when there are unread items (e.g., unread chat messages, new feed posts, new course content).

### 5.3 Mobile Bottom Navigation Bar

**Position**: Fixed bottom, full width, 56px height
**Style**: 5 tabs with icon + label

| Tab | Icon | Label |
|---|---|---|
| 1 | Home icon | Home |
| 2 | Play icon | Courses |
| 3 | Reel icon | Feeds |
| 4 | Chat icon | Chat |
| 5 | Hamburger / Grid | More |

**"More" Menu Opens**: AI Assistant, Custom Apps, Members, Profile, Settings, Theme Toggle, Logout.

**Voice Indicator on Mobile**: When user is in a voice channel, a floating mini-bar appears just above the bottom navigation showing: room name, duration, mute toggle, hang up button. Tapping it expands to full voice/video view.

### 5.4 Navigation Behaviors

- **Deep Linking**: Each section and sub-section has a unique URL for bookmarking and sharing.
- **Back Navigation**: Browser back button and swipe-back gesture (mobile) navigate within the section hierarchy, not between sections.
- **Keyboard Shortcuts (Desktop)**:
  - `Ctrl/Cmd + 1` = Dashboard
  - `Ctrl/Cmd + 2` = Courses
  - `Ctrl/Cmd + 3` = Feeds
  - `Ctrl/Cmd + 4` = Chat
  - `Ctrl/Cmd + K` = Global Search
- **Unread Indicators**: Badge counts reset when user visits the section. Red dot for "new content available" vs. numbered badge for "unread messages."

---

## 6. Feature 2: Dashboard (Home)

### 6.1 Overview

The Dashboard is the landing page and "hello screen" for the user. It provides a personalized overview of the user's activity, new content, community vitals, and quick-access shortcuts. It answers: "What's happened since I was last here?" and "What should I do next?"

### 6.2 Dashboard Sections (Top to Bottom)

#### 6.2.1 Greeting Banner

- **Content**: "Welcome back, {First Name}" with time-appropriate greeting (Good Morning/Afternoon/Evening)
- **Subtext**: Shows current date, user's current streak count (if gamification enabled), and tier badge
- **Creator Announcement Banner (Optional)**: If the creator has pinned an announcement, it appears here as a dismissible banner with accent color background. Can include text, image, and CTA button.

#### 6.2.2 "Ask Anything" AI Box

- **Position**: Prominent placement below greeting
- **Design**: A text input field with placeholder text: "Ask anything about {Community Name}..."
- **Behavior**: On click/focus, the input expands slightly. User types query and presses Enter or clicks send icon.
- **Action**: Navigates to the AI Assistant section with the query pre-filled and response loading.
- **Quick Prompts**: Below the input, 3-4 quick-prompt chips that rotate: "What should I learn next?", "Summarize today's chat", "What's new this week?", "Help me get started"

#### 6.2.3 Continue Where You Left Off

- **Content**: Horizontal scrollable card carousel showing the user's in-progress items:
  - **Course modules in progress**: Thumbnail, course title, module name, progress bar (e.g., "45% complete"), "Continue" button, time spent
  - **Partially watched shorts**: Thumbnail, feed category, title
  - **Draft short-form uploads**: If user started uploading but didn't finish
- **Card Design**: 280px wide, 160px tall, rounded corners, thumbnail as background with gradient overlay for text
- **Empty State**: If user has no in-progress items: "Start your journey -- explore courses or feeds below"
- **Max Cards**: Show up to 8; if more, show "View All" at end of scroll

#### 6.2.4 New & Updated Content

- **Content**: Cards for recently added content by the creator/admin:
  - **New Courses**: Course thumbnail, title, brief description, "Start Course" CTA
  - **New Course Modules**: "New module added to {Course Name}: {Module Title}"
  - **New Short-Form Content**: Category tag, thumbnail, title, creator name
- **Design**: Grid layout (2 columns on desktop, 1 column on mobile), each card with small banner/thumbnail and text
- **Badge**: "NEW" tag on items added in last 72 hours
- **Behavior**: Clicking navigates to the respective content. Cards auto-dismiss after user has viewed the content.

#### 6.2.5 Recent Activity Feed

- **Content**: Timeline view of the user's recent actions and relevant community events:
  - Courses completed/started with timestamps and effort stats
  - Course progress status indicators (COMPLETED, ADVANCED, IN PROGRESS, COMMUNICATION)
  - Tags/labels per course (e.g., "#Scalability", "#Revenue_Systems")
  - "View Details" link per activity item
  - Progress percentage (e.g., "+8.2% Overall Progress")
  - Time spent per course (e.g., "Effort: 14h 20m")
- **Filter**: "Last 30 Days" dropdown with options: Last 7 Days, Last 30 Days, All Time
- **Design**: Vertical timeline with green dot indicators for activity status

#### 6.2.6 Message Insights

- **Content**: Statistics card showing:
  - Messages Sent (total count, e.g., 12,458)
  - Characters Total (e.g., 966,432)
  - Edited count and Created count
  - Activity Streaks: Current Days, Best Days, Active Total (displayed as numbered blocks)
  - "76 Active" online indicator
- **Design**: Dark card with accent-colored stats, streak visualization as numbered blocks
- **Interaction**: Clicking opens detailed messaging analytics

#### 6.2.7 Voice Analytics

- **Content**: User's voice channel participation stats:
  - Total Airtime (e.g., "64h 50m")
  - Total Sessions (e.g., "60")
  - Activity Breakdown: Pie chart or bar showing Unmuted / Muted / Deafened time ratios with color coding
  - Streaming time and Video On time indicators
  - Voice Members leaderboard: Top 5 voice participants with avatar, name, session count, and total time (e.g., "Isha - 17 sessions - 16h 53m")
- **Design**: Card with chart visualization (horizontal stacked bar for breakdown), member avatars with time stats

#### 6.2.8 Reaction Activity

- **Content**: User's reaction/emoji interaction stats:
  - Pct. Breakdown: Visual bar showing ratio distribution
  - Sent count and Deleted count
- **Design**: Compact card with horizontal ratio bar and stat counters

#### 6.2.9 Channel Activity

- **Content**: Bar chart showing top-performing text channels by message volume:
  - Channel names on Y-axis (e.g., "study-group", "assignments", "exam-prep", "career-guidance", "general-discussion")
  - Message count on X-axis with blue bars
  - "# Active Channels" count at bottom
  - "View Analytics" link
- **Design**: Horizontal bar chart with labeled values, sorted by activity (highest first)

#### 6.2.10 Scheduled Events

- **Content**: All upcoming scheduled voice/video events, live sessions, and creator-scheduled events displayed prominently on the Dashboard.
  - Event title, time (with user's local timezone), host name, expected duration, RSVP count
  - "Set Reminder" / "Join" button per event
  - Events are sorted chronologically (nearest first)
  - Shows up to 5 events; "View All Events" link if more
- **Event Card Design**: Each event displayed as a card with accent-colored left border, event icon (calendar/mic/video), title, date/time, host avatar + name, and CTA button.
- **Empty State**: "No upcoming events. Check back soon!"
- **Integration**: Scheduled events created by admins (from Voice/Video section 9.4.4) automatically appear here. This is the primary discovery point for upcoming events on the platform.

#### 6.2.11 Quick Access Grid (Enhancement)

- **Content**: 4-6 quick-access tiles at bottom of dashboard:
  - "Browse Courses" | "Watch Feeds" | "Join Voice Room" | "Chat" | "Your Profile" | "Members"
- **Design**: Icon + label grid, 2x3 on desktop, 2x3 on mobile

### 6.3 Dashboard Behavior

- **Auto-Refresh**: Dashboard data refreshes on every visit and every 5 minutes while active.
- **Personalization**: Cards are ordered by relevance to the specific user (most-used features first). Over time, the dashboard adapts to user behavior.
- **Scroll**: Single vertical scroll on all devices. Sections stack vertically.
- **Loading**: Skeleton loading screens for perceived performance during data fetch.

---

## 7. Feature 3: Long-Form Content (LMS)

### 7.1 Overview

The LMS is the structured, long-form content module of Vertigo. It hosts courses, modules, and video series published by the creator/admin. Content is presented in a landscape (16:9) video format with descriptions, organized into courses and playlists/modules. Some content may be free; other content may be gated behind subscription tiers.

### 7.2 LMS Layout

**Desktop Layout**:
```
+-------+---------------+---------------------------+-------------------+
| NAV   | Course        |   Video Player +          | Voice Channels    |
| BAR   | Sidebar       |   Course Content          | Panel             |
|       | (240px)       |   (Flexible)              | (280px)           |
+-------+---------------+---------------------------+-------------------+
```

**Course Sidebar (Left sub-panel, 240px)**:
- Shows all available courses as vertical cards
- Each card: Course thumbnail (small), course title, brief description (1 line, truncated)
- Active course is highlighted with accent border
- Courses gated by tier show a lock icon with tier name
- Scrollable if many courses

### 7.3 Course List View

- **Course Card (in sidebar)**:
  - Thumbnail image (uploaded by admin)
  - Course title (bold, max 2 lines)
  - Short description (1 line, truncated with ellipsis)
  - Progress indicator: Small circular progress ring or "Not Started" / "In Progress" / "Completed" badge
  - Lock icon + tier badge if behind paywall (e.g., "PRO" tag)
- **Sorting**: Admin-defined order (manual arrangement)
- **Filter** (Enhancement): "All", "In Progress", "Completed", "Not Started"

### 7.4 Course Detail View (Main Content Area)

When a course is selected:

#### 7.4.1 Video Player

- **Position**: Top of main content area, full width within its column
- **Aspect Ratio**: 16:9
- **Controls**: Play/Pause, Seek bar, Volume, Playback Speed (0.5x, 0.75x, 1x, 1.25x, 1.5x, 2x), Quality selector (Auto, 360p, 480p, 720p, 1080p), Fullscreen, Picture-in-Picture, Captions/Subtitles toggle (if available)
- **"Continue Watching" Button**: If user has previously watched this video, a "Continue Watching" pill button appears on the player indicating where they left off with a timestamp
- **Progress**: Video progress is auto-saved. Returning to a partially watched video resumes from the saved position.
- **Keyboard Shortcuts**: Space (play/pause), Arrow Left/Right (seek 5s), Arrow Up/Down (volume), F (fullscreen), M (mute)

#### 7.4.2 Course Title & Metadata

- **Below player**: Course title (large heading), "Continue watching" indicator
- **Description**: Full course description text. Can contain formatted text and hyperlinks. Collapsible if long (show first 3 lines with "Read More").

#### 7.4.3 Module / Playlist Structure

- **Section Heading**: Module number and title (e.g., "1. Ideation & Validation")
- **Module Description**: Brief text describing the module's content and learning objectives
- **Video List within Module**: Horizontal scrollable row of video cards:
  - Each card: Thumbnail, video title, brief description (2 lines), duration
  - Currently playing video has an accent border/highlight
  - Watched videos show a checkmark overlay on thumbnail
  - Locked videos show lock overlay with tier requirement

#### 7.4.4 Multiple Modules

- Modules stack vertically below the player
- Each module is a collapsible section (expanded by default for the active module, collapsed for others)
- Module sections numbered sequentially (1, 2, 3...)
- Each module can contain 1-50+ videos

### 7.5 Video Viewing Experience

- **Auto-Play Next**: When a video finishes, auto-advance to next video in the module after a 5-second countdown with "Up Next: {Title}" overlay. User can cancel.
- **Bookmarking** (Enhancement): Users can bookmark specific videos for easy access later. Bookmarked videos appear in a "Bookmarks" section accessible from the course sidebar or profile.
- **Notes** (Enhancement): Users can take timestamped notes during a video. Notes are saved per-video and accessible from a "My Notes" section. Clicking a note jumps to that timestamp.
- **Progress Tracking**: Per-video: watched/not-watched. Per-module: X/Y videos completed. Per-course: overall percentage. All displayed in sidebar and dashboard.
- **Completion Certificate** (Enhancement): When a user completes all videos in a course (100% watched), they receive a digital completion certificate. Certificate shows: community name, course name, user name, completion date. Downloadable as PDF/image. Shareable to social media.

### 7.6 Content Gating (Tier-Based Access)

- **Free Content**: Accessible to all registered users regardless of tier
- **Tier-Gated Content**: Courses or individual modules can be locked behind specific subscription tiers
- **Lock Overlay**: Gated content shows a blurred thumbnail with lock icon, tier name required, and "Upgrade" CTA button
- **Upgrade Flow**: Clicking "Upgrade" opens a modal or navigates to subscription management showing tier options, pricing, and features included
- **Partial Access**: A course can have some free modules and some gated modules (e.g., "Module 1 free, Modules 2-5 require Pro tier")

### 7.7 LMS Mobile Experience

- Course sidebar becomes a dropdown/select menu at the top
- Video player is full-width, maintains 16:9 ratio
- Module list stacks vertically below player
- Landscape video viewing supported with auto-rotation
- Download for offline viewing (Enhancement): Tier-dependent; higher tiers can download videos for offline access on mobile

---

## 8. Feature 4: Short-Form Content (Feeds)

### 8.1 Overview

Feeds is Vertigo's short-form content module, designed for vertical (9:16) video content organized by categories. This is a **2-way feature**: both creators/admins AND users can upload short-form content (based on permissions/tier). This is a key differentiator from the 1-way LMS, driving higher engagement through user participation. Categories are defined by the creator/admin (e.g., "Mindset", "Tools & Tech Stack", "Growth", "Daily Challenge").

### 8.2 Feeds Layout

**Desktop Layout**:
```
+-------+---------------+---------------------------+-------------------+
| NAV   | Category      |   Video Feed              | Voice Channels    |
| BAR   | Sidebar       |   (Vertical scroll)       | Panel             |
|       | (180px)       |   (Flexible, centered)    | (280px)           |
+-------+---------------+---------------------------+-------------------+
```

**Category Sidebar (Left sub-panel, 180px)**:
- **Top item**: "Upload" button (prominent, with upload icon) -- visible only if user has upload permission for their tier
- **Category List**: Vertically stacked category items with emoji/icon + category name
  - e.g., "🧠 Mindset", "🛠 Tools & Tech Stack", "🌱 Growth"
- **Active category**: Highlighted with accent background
- **"All" category**: Shows mixed feed from all categories (default view)
- **Category count**: Small number showing total posts in each category

### 8.3 Video Feed (Main Content Area)

#### 8.3.1 Feed Display

- **Format**: Vertical scroll (one video at a time, snap-scroll between videos), similar to TikTok/Reels/YouTube Shorts
- **Video Display**: 9:16 aspect ratio, centered in the main content area
- **Desktop**: Video is contained within a phone-shaped frame centered in the content area (not full-width, as that would look stretched on wide screens). Max height: 80vh. Background: blurred version of the video or solid dark color.
- **Mobile**: Full-screen video experience
- **Navigation**: Up/Down arrow buttons on the right side of the video (desktop). Swipe up/down (mobile). Keyboard Up/Down arrows (desktop).
- **Auto-Play**: Videos auto-play (muted initially on first load, unmuted after first user interaction)

#### 8.3.2 Video Overlay (On the Video Itself)

**Right Side (Vertical stack, bottom-aligned)**:
| Element | Description |
|---|---|
| **Profile Avatar** | Circular avatar of the uploader, tappable to view profile |
| **Like Button** | Heart icon + count. Tap to like/unlike. Animated fill on like. |
| **Comment Button** | Comment icon + count. Tap to open comments overlay/drawer. |
| **Share Button** | Share icon. Tap to open share options: Copy Link, Share to Chat (within community), Share to external (native share sheet on mobile). |

**Bottom Left (Text overlay on video)**:
- **Username**: @handle or display name of uploader, with role/tier badge
- **Caption/Description**: Title + description text (max 2 lines visible, "...more" to expand)
- **Category Tag**: Small chip/tag showing which feed category this belongs to
- **Music/Audio tag** (if applicable): Small audio icon + audio name (future enhancement)

**Bottom Center**:
- **Video Progress Bar**: Thin progress bar showing current position in the video
- **Play/Pause**: Tap on the video to toggle play/pause
- **Volume**: Speaker icon in bottom-right for mute/unmute

#### 8.3.3 Comments Drawer

- **Trigger**: Tap comment button on video overlay
- **Design**: Bottom sheet (mobile) or side panel (desktop) sliding in from the right
- **Content**:
  - Comment count header
  - Comment list: Avatar, username (with tier badge), timestamp, comment text
  - Reply support: Each comment can have nested replies (1 level deep)
  - Like button per comment
  - "Add a comment..." input field at bottom with send button
  - Emoji picker accessible from comment input
- **Sorting**: Newest first (default), Most liked
- **Moderation**: Comments that violate community guidelines can be reported (flag icon on long-press/hover)

### 8.4 Upload Short-Form Content

#### 8.4.1 Upload Access

- Upload capability is **permission-based** (controlled by admin per tier):
  - Some tiers may allow uploading to all categories
  - Some tiers may allow uploading to specific categories only
  - Some tiers may not allow uploading at all (view-only)
  - Creator/Admin can always upload to all categories

#### 8.4.2 Create Reel Flow

**Trigger**: Click "Upload" in the category sidebar (desktop) or "+" button (mobile)

**Upload Form**:
- **Title**: "Create Reel" heading with subtitle "Share your moment with your community."
- **Destination Feed**: Dropdown to select category (e.g., "Mindset", "Growth"). Required field.
- **Title**: Text input, placeholder "Give it a name..." (max 100 characters). Required.
- **Description**: Textarea, placeholder "What's happening in this video?" (max 500 characters). Optional.
- **Video Upload Area**:
  - Drag-and-drop zone with camera icon
  - "Upload Video Reel" heading
  - "Drag and drop or click to browse files"
  - Supported formats: MP4, MOV (recommended); max file size displayed (e.g., "25 MB recommended")
  - Upload progress bar during upload
  - Video preview after upload (playable within the form)
  - Option to trim video (start/end trimming) as enhancement
- **"Post Video" Button**: Purple/accent-colored CTA button. Disabled until required fields are filled and video is uploaded.

**Post-Upload**:
- Video enters processing queue (transcode for different qualities)
- User sees "Processing..." status
- Once processed, video appears in the selected category feed
- Creator notification: Admin gets notified of new user-uploaded content (for moderation if enabled)

#### 8.4.3 Content Moderation

- **Pre-publish review** (optional, admin-configurable): New user uploads go into a review queue before appearing publicly
- **Post-publish moderation**: Any member can report a video. Reported videos are flagged for admin review.
- **Auto-moderation** (Enhancement): AI-based content screening for explicit/inappropriate content before publishing

### 8.5 Feeds Mobile Experience

- Category sidebar becomes a horizontal scrollable tab bar at the top
- Upload button becomes a floating "+" button or a dedicated tab in the top bar
- Video is full-screen (edge-to-edge) in mobile
- Swipe up/down for navigation between videos
- Double-tap to like (with heart animation)
- Comments open as bottom sheet (half-screen by default, draggable to full-screen)

---

## 9. Feature 5: Communications (Chat + Voice/Video)

### 9.1 Overview

The Communications section is Vertigo's real-time interaction hub, combining text-based group chats and persistent voice/video rooms. Inspired by Discord but simplified for creator communities. Chat channels and Voice rooms are displayed together in a single sidebar view — chat channels listed at the top and voice rooms listed below — with no tab switcher.

### 9.2 Communications Layout

**Desktop Layout**:
```
+-------+---------------+---------------------------+-------------------+
| NAV   | Chat/Rooms    |   Chat Messages /         | Voice Channels    |
| BAR   | Sidebar       |   Voice Room View         | Panel             |
|       | (220px)       |   (Flexible)              | (280px)           |
+-------+---------------+---------------------------+-------------------+
```

**Sidebar (220px)**:
- **No Tab Switcher**: Chat channels and Voice rooms are displayed together in a single scrollable sidebar (no tabs).
- **Chat Channels (Top Section)**: Lists all text chat channels under a "Chat Channels" header.
- **Voice Rooms (Bottom Section)**: Lists all voice/video rooms under a "Voice Rooms" header, positioned below the chat channels list. A subtle divider separates the two sections.

### 9.3 Text Chat

#### 9.3.1 Channel List (Sidebar, Chat Tab)

- **Section Grouping**: Channels organized under headers (e.g., category headers set by admin)
  - e.g., Header: "General" → Channels: #founder's-hub, #build-in-public, #announcements
- **Channel Item**:
  - Hash (#) icon or custom emoji + Channel name
  - Unread indicator: Bold name + blue dot for unread messages
  - Unread count badge for high-volume unread
- **Channel Types**:
  - **Standard**: Open to all members (or tier-gated)
  - **Announcement**: Only admin/creator can post; members can react and comment (read-heavy)
  - **Tier-Gated**: Lock icon shown for channels the user cannot access
- **Search**: Channel search/filter at the top of the channel list

#### 9.3.2 Chat Message Area

**Header Bar**:
- Channel name with # icon
- Channel description (truncated, expandable on click)
- Right side: Search icon (search within channel), Members icon (shows channel member list), Pin icon (shows pinned messages)

**Message Feed**:
- Messages displayed chronologically (oldest at top, newest at bottom)
- Auto-scroll to newest message on load
- Scroll-up to load older messages (infinite scroll / pagination)
- "New Messages" divider when returning to a channel with unread messages

**Individual Message**:
- **Avatar**: User's profile picture (circular, 36px)
- **Username**: Display name with role/tier color and badge (e.g., colored name for PRO tier, badge icon for FOUNDER role)
- **Timestamp**: Relative time (e.g., "14/02/26, 11:04 PM"), full timestamp on hover
- **Message Body**: Rich text content supporting:
  - Plain text
  - **Bold**, *italic*, ~~strikethrough~~, `code`, ```code blocks```
  - Links (auto-preview with Open Graph cards for supported URLs)
  - @mentions (highlight color, notification to mentioned user)
  - #channel-links (clickable, navigates to channel)
  - Emoji (standard Unicode + custom community emoji if configured)
- **Media Attachments**:
  - Images: Inline preview (max 400px wide), click to expand in lightbox
  - Videos: Inline player (max 400px wide)
  - Files: File icon + filename + size, click to download
  - GIFs: Inline animated preview
- **Reactions**: Emoji reaction bar below message. Click "+" to add reaction. Existing reactions show emoji + count. Click existing reaction to add/remove yours.
- **Reply Thread**: "Reply" button on hover/long-press. Opens a thread view (side panel on desktop, full screen on mobile) showing the original message + thread replies.
- **Message Actions (on hover/long-press)**:
  - React (emoji picker)
  - Reply (start/open thread)
  - Edit (own messages only)
  - Delete (own messages only, with confirmation)
  - Pin (admin/moderator only)
  - Report (flag for moderation)
  - Copy Text

**Pinned Messages**:
- Clicking pin icon in header opens a panel showing all pinned messages in the channel
- Each pinned message shows: content preview, who pinned it, when, and "Jump to message" link

#### 9.3.3 Message Input

- **Position**: Fixed at bottom of chat message area
- **Components**:
  - Attachment button (📎): Opens file picker for images, videos, files, GIFs
  - Text input field: Placeholder "Message #{channel-name}"
  - Emoji button (😊): Opens emoji picker
  - Send button (➤): Sends message. Also accessible via Enter key.
- **Typing Indicator**: "{User} is typing..." appears above input when another member is typing in the channel
- **Slash Commands** (Enhancement): `/giphy {search}` for GIFs, other community-specific commands
- **Mention Autocomplete**: Typing `@` shows a dropdown of member names to mention. Typing `#` shows channel names.
- **Multi-line**: Shift+Enter for new line within message. Enter to send.
- **Draft Persistence**: Unsent message text is saved per-channel so switching channels and returning preserves the draft

#### 9.3.4 Direct Messages (DMs)

- Accessible from: Member profile click → "Send Message", or from a DM section in the chat sidebar
- **DM List**: Shown in sidebar under a "Direct Messages" section (collapsible)
- **DM Conversation**: Same UI as channel messages but between 2 users (or group DMs with up to 10 users)
- **DM Privacy**: DMs are private between participants. Admins cannot read DMs (unless platform-level moderation policy states otherwise, disclosed to users).

### 9.4 Voice/Video Rooms

#### 9.4.1 Voice Rooms List (Sidebar + Persistent Right Panel)

**In Sidebar (Below Chat Channels)**:
- Listed under "Voice Rooms" header (below the Chat Channels section, no tab switching required)
- Each room shows:
  - Status indicator (colored dot: green = active, gray = empty)
  - Room name (e.g., "Deep Work", "Pitch Deck", "Townhall")
  - Participant count / capacity (e.g., "1 / 40", "0 / 30")
  - If active: List of participant names/avatars currently in the room (expandable)

**In Persistent Voice Channels Panel (Right, 280px)**:
- **Header**: "Voice Channels" with a settings/info icon
- **Room Cards**: Each voice room as a card:
  - Colored header bar (each room gets an accent color)
  - Room name (e.g., "Deep Work")
  - "🎙 Participants" label with participant avatars (horizontal row, max 5 shown + "+N" for overflow)
  - "Room is empty" text if no participants
  - **"Join Room"** button: Prominent CTA. Single click to join.
- **Currently Live Indicator** (Enhancement): If someone is in a voice room, a subtle animated indicator (pulsing dot or sound wave icon) appears on the room card.
- **Room Types**:
  - **Open**: Anyone can join
  - **Tier-Gated**: Only accessible to specific subscription tiers (lock icon + tier name shown)
  - **Capacity-Limited**: Max participant limit set by admin (e.g., 40)

#### 9.4.2 Voice Room Experience (In-Room)

When user joins a voice room:

**Desktop**: The main content area transforms into a full-screen voice/video room view. The persistent Voice Channels Panel (right sidebar) is hidden when a voice room is opened, as the room itself occupies the full main content area for an immersive experience.
```
+-------+---------------------------------------------------------------------+
| NAV   |                                                                     |
| BAR   |            Voice/Video Room View                                    |
|       |            (Full width — Voice Channels Panel hidden)               |
+-------+---------------------------------------------------------------------+
```

**Room View Content**:

**If audio-only (no video active)**:
- Grid of participant avatars (circular, 80px)
- Speaking indicator: Green glow/ring around avatar when speaking
- Mute indicator: Mute icon overlay on avatar when muted
- Participant name below avatar with role/tier badge

**If video active (one or more participants have camera on)**:
- Dominant speaker layout: Active speaker's video fills the main area
- Other participants shown as small thumbnails in a row at top or bottom (PiP-style)
- Or grid layout: All video participants shown in equal-sized tiles (auto-adjusting grid)
- Non-video participants shown as avatars in a separate row

**Room Controls (Bottom bar)**:
| Control | Icon | Function |
|---|---|---|
| Leave | Red phone icon | Leave the voice room |
| Mute/Unmute | Microphone icon | Toggle microphone. Joined muted by default. |
| Camera On/Off | Camera icon | Toggle video camera |
| Screen Share | Monitor icon | Share screen (desktop only) |
| Deafen/Undeafen | Headphone icon | Mute all incoming audio |
| Raise Hand | Hand icon | Raise hand to speak (for larger rooms with moderation) |
| Chat | Chat bubble icon | Open in-room text chat sidebar |
| Settings | Gear icon | Audio/video device settings |

**In-Room Text Chat** (Enhancement):
- Small chat panel within the voice room for sharing links, text, and reactions without unmuting
- Only visible to current room participants
- Does not persist after leaving the room (ephemeral)

#### 9.4.3 Persistent Voice (The "Upper Layer")

This is Vertigo's signature feature: **users can remain in a voice room while navigating to any other section of the product**.

**Behavior**:
- When user joins a voice room and then navigates away (to Dashboard, LMS, Feeds, etc.), the voice connection persists.
- **Desktop**: The Voice Channels Panel (right sidebar) shows the user as "in room" with a highlighted indicator. A small "Connected to {Room Name}" banner appears at the top or bottom of the Voice Channels Panel with: room name, duration, mute/unmute, leave button.
- **Mobile**: A floating mini-bar appears above the bottom navigation showing: room name, time, mute toggle, hang up. Tapping expands to full room view.
- **Audio continues**: Voice audio plays while user is watching courses, browsing feeds, chatting, or using custom apps.
- **Picture-in-Picture (Video)**: If video is active, a floating PiP window shows the active speaker's video while browsing other sections.

#### 9.4.4 Scheduled Voice Events (Enhancement)

- Admins/creators can schedule voice/video events in advance
- Scheduled events appear in: Dashboard "Upcoming Events" section, Voice Channels Panel with countdown, and Notification system
- At scheduled time: Room auto-opens, push notification sent to registered attendees
- Event details: Title, description, host(s), scheduled time, expected duration, RSVP count
- Attendees can "Set Reminder" to get notified 15 min before

#### 9.4.5 Room Recording (Enhancement)

- Admins can enable recording for a voice room session
- Recording indicator (red dot + "REC") visible to all participants
- After session: Recording is processed and available as an audio/video file
- Accessible from: A "Recordings" section within the Communications tab, or linked in chat
- Useful for members who missed a live session (timezone coverage)

### 9.5 Communications Mobile Experience

- **No tab switcher**: Chat channels and Voice rooms are displayed together on a single scrollable screen — Chat channels listed at the top, Voice rooms listed below (same layout principle as desktop sidebar, but full-width).
- Channel list is full-screen (tap to open a channel)
- Chat messages are full-screen with input at bottom
- Back navigation returns to the combined channel/rooms list
- Voice rooms: Joining opens a full-screen room view with large controls
- When in voice room + navigating away: Floating mini-bar at bottom

### 9.6 Prototype Implementation Status

**Implemented in prototype (mock data, no backend):**

| Feature | Status | Notes |
|---------|--------|-------|
| Channel sidebar (220px, category-grouped) | Done | `channel-sidebar.tsx` + `channel-item.tsx` |
| Channel selection (desktop: store, mobile: URL routing) | Done | `useChatStore` for desktop, `router.push` for mobile |
| Chat header (channel name, pin count, members icon) | Done | `chat-header.tsx` |
| Message list with native scroll | Done | `message-list.tsx` — uses `overflow-y-auto`, NOT Radix ScrollArea |
| Message bubbles (avatar, role color, tier badge, timestamp) | Done | `message-bubble.tsx` |
| Reply-to indicators | Done | Shows "Replying to {author}" above message |
| Reactions (emoji + count, teal active state) | Done | `message-reactions.tsx` |
| Pinned message indicator | Done | Pin icon on pinned messages |
| Image attachment preview | Done | Inline image with border + rounded corners |
| File attachment display | Done | File name chip |
| Hover action bar (reply, react, pin, more) | Done | Desktop only, opacity transition |
| Auto-resizing message input | Done | `message-input.tsx` — textarea with auto-height, Enter to send |
| Mobile: full-screen channel list → channel view | Done | `/chat` → `/chat/[channelId]` with back button |
| Voice rooms in sidebar | Done | Listed below channels with live/joined indicators |
| Auto-scroll to latest message | Done | `scrollIntoView` on mount + channel change |

**Not yet implemented (future iterations):**
- Rich text formatting (bold, italic, code blocks)
- @mentions with highlighting
- Message search within channel
- Threaded replies
- Link previews (Open Graph cards)
- Typing indicators
- Draft persistence per channel
- Direct Messages (DM) creation flow
- "New Messages" unread divider
- Infinite scroll / older message loading

---

## 10. Feature 6: Custom Embeds/Apps

### 10.1 Overview

Custom Embeds/Apps are creator-configured sections that extend Vertigo's functionality with specialized tools, games, or embedded web applications. These appear as additional navigation items in the Nav Bar (after the fixed features). Each embed/app is a full-screen experience within the main content area, with the Nav Bar and Voice Channels Panel still visible.

### 10.2 How Custom Apps Work

- **Configuration**: Admin/creator configures each custom app with:
  - App Name (displayed in Nav Bar tooltip and header)
  - App Icon (custom icon uploaded, displayed in Nav Bar)
  - App URL (iframe source) OR native app type (for built-in app templates)
  - Tier Access (which subscription tiers can access this app)
  - Description (shown in app header or tooltip)

- **Display**: The app loads within the main content area as an iframe (for external embeds) or as a native component (for built-in app templates).

### 10.3 App Types

#### 10.3.1 Iframe Embeds (External)

- Any web application or website can be embedded via iframe
- Examples from screenshots:
  - **SlowRoads.io** (driving game): Full interactive game playable within Vertigo
  - **External tools**: Notion, Google Docs, Miro, Figma (if they allow iframe embedding)
- **Behavior**: Full interactivity within the iframe. Navigation within the iframe does not affect Vertigo's navigation.
- **Security**: Sandboxed iframe with configurable permissions (allow-scripts, allow-same-origin, etc. set by admin)
- **Loading**: Loading spinner while iframe loads. Error state if URL is unreachable.

#### 10.3.2 Built-In App Templates (Native)

- Pre-built app experiences that admin can enable and configure:
  - **Todo List / Task Tracker**: As shown in Embed #2 screenshot
    - Daily/weekly task management
    - "Home" and "History" tabs
    - Day-by-day task list (e.g., "Saturday - Week 7": Task 1, Task 2, Task 3, Task 4)
    - "Yesterday's Tasks" navigation
    - Weekly progress tracker: "This Week's Progress" with week number, total tasks, completed tasks, progress percentage
    - Day-of-week grid (SUN-SAT) with completion indicators
    - Custom branded background image (set by admin)
    - Motivational text (e.g., "Let's Get Things Done 🤝")
  - **Polls & Surveys**: Quick polls for community feedback
  - **Resource Library**: Curated link/file library organized by category
  - **Event Calendar**: Community event calendar with RSVP

#### 10.3.3 Future: Vibe-Coded Apps

- Planned feature: Allow creators to describe an app in natural language and have AI generate it
- Or: Provide a no-code/low-code builder for simple custom apps
- Scope: Future roadmap, not MVP

### 10.4 Custom App UX

- **Header**: App name displayed at top of main content area with app icon
- **Full-Screen Content**: App takes up the entire main content area (no additional chrome)
- **Voice Persistent**: Voice Channels Panel remains visible on the right, voice connection persists
- **Loading**: Skeleton/spinner while app loads
- **Error State**: If app fails to load: "This app couldn't be loaded. Try refreshing." with retry button.
- **Tier Gating**: If user's tier doesn't have access, show lock screen with upgrade CTA

### 10.5 Custom Apps Mobile Experience

- **Access**: Custom apps are accessible from the "More" menu in the mobile bottom navigation bar. Each app appears as a list item with its icon, name, and description.
- **Full-Screen View**: Tapping an app opens it full-screen within the main content area. The bottom navigation bar remains visible for switching sections.
- **Header**: A top bar shows the app name with a back arrow to return to the "More" menu.
- **Iframe Embeds**: Iframe-based apps load full-width and adjust to the mobile viewport. Horizontal scrolling is disabled by default (responsive embeds expected). If the embedded content is not mobile-responsive, a horizontal scroll is allowed with a subtle indicator.
- **Built-In App Templates**: Native app templates (e.g., Todo List, Polls, Resource Library, Event Calendar) are fully responsive and optimized for touch interactions on mobile — larger tap targets, swipeable cards, pull-to-refresh where applicable.
- **Tier Gating**: If the user's tier does not have access, the app shows a lock screen with the tier name and an "Upgrade" CTA button (same behavior as desktop).
- **Loading & Error States**: Loading spinner while the app loads. If the app fails to load, a retry prompt is shown: "This app couldn't be loaded. Try refreshing."
- **Voice Persistent**: If the user is in a voice room, the floating voice mini-bar remains visible above the bottom navigation while using custom apps.

### 10.6 App Navigation Position

- Custom apps appear in the Nav Bar after the fixed features (Dashboard, Courses, Feeds, Chat, AI)
- Each app gets its own icon in the Nav Bar
- Max recommended apps: 6 (beyond this, Nav Bar becomes crowded; admin should be guided)
- If more than 6: A "More Apps" overflow icon appears at the end, opening a grid of additional apps

---

## 11. Feature 7: AI Assistant

### 11.1 Overview

The AI Assistant is a conversational bot accessible from the Nav Bar that has full context of the community: courses, feed content, chat history (public channels), creator's niche, community FAQ, and general knowledge. It serves as a concierge for the community member, answering questions, providing recommendations, and assisting with navigation.

### 11.2 AI Assistant Layout

**Desktop**:
```
+-------+---------------------------+-------------------+
| NAV   |   AI Chat Interface       | Voice Channels    |
| BAR   |   (Full main content)     | Panel             |
+-------+---------------------------+-------------------+
```

### 11.3 AI Chat Interface

**Header**:
- "AI Assistant" title with sparkle icon
- Subtitle: "{Community Name}'s AI" (e.g., "Clanflare's AI")
- "New Chat" button to start a fresh conversation

**Chat Area**:
- Conversational interface with user messages (right-aligned) and AI responses (left-aligned)
- AI responses support: Formatted text (markdown), clickable links to courses/feeds/channels, embedded video/content previews, bulleted lists, code blocks
- **Quick Action Chips**: Below AI responses, contextual quick-action buttons:
  - "Take me to this course" (deep link to LMS)
  - "Show me related shorts" (deep link to Feeds)
  - "Ask in #general chat" (deep link to chat channel)
- **Typing Indicator**: Animated dots while AI is generating response

**Input Area**:
- Text input field: "Ask me anything..."
- Send button
- Suggested prompts (shown when conversation is empty):
  - "What should I learn next?"
  - "Summarize what I missed this week"
  - "Explain {topic from course}"
  - "Who are the most active members?"
  - "What events are coming up?"

### 11.4 AI Capabilities

#### 11.4.1 Tier 1: Core Capabilities

| Capability | Description |
|---|---|
| **FAQ & Support** | Answers common questions about the community, subscription tiers, features, and how-to's |
| **Course Content Q&A** | Answers questions about course material, explains concepts from videos, provides study guidance |
| **Community Navigation** | Directs users to relevant channels, courses, feeds, or features ("Where can I find X?") |
| **Content Search** | Finds relevant discussions, videos, or resources based on natural language queries |
| **Creator Context** | Knows the creator's niche, brand, and can answer questions in the creator's domain |

#### 11.4.2 Tier 2: Enhanced Capabilities

| Capability | Description |
|---|---|
| **Personalized Recommendations** | "Based on your progress, you should watch Module 3 next" |
| **Weekly Digest** | "Here's what happened in the community this week" (summarizes activity) |
| **Discussion Summarization** | Summarizes long chat threads or active discussions |
| **Learning Path Suggestions** | Based on user's goals and progress, suggests an ordered content path |
| **Translation** | Translates messages or content for multilingual communities |

#### 11.4.3 Boundaries

- AI should **augment**, not replace, human interaction
- AI should escalate to human moderators/creator when confidence is low
- AI should not answer on behalf of the creator for sensitive topics (financial advice, personal opinions unless the creator has provided explicit content)
- AI responses should cite sources when referencing specific course content or discussions (e.g., "From Module 2, Video 3 of 'The Startup Launchpad'")

### 11.5 AI Entry Points

1. **Nav Bar Icon**: Primary entry point, opens full AI chat
2. **Dashboard "Ask Anything" Box**: Text input on dashboard, navigates to AI chat with query
3. **In-Context AI** (Enhancement): Within LMS, a small "Ask AI about this lesson" button below the video player. Opens a small chat overlay contextual to the current video/module.
4. **Chat Command** (Enhancement): Typing `/ai {question}` in any chat channel triggers the AI to respond in the thread

### 11.6 AI Mobile Experience

- Full-screen chat interface when accessed from Nav
- "Ask Anything" box on dashboard functions the same
- Voice input support (tap microphone icon to speak question)
- Responses are formatted for mobile (shorter paragraphs, larger tap targets for links)

---

## 12. Feature 8: User Profiles

### 12.1 Overview

Every community member has a profile that serves as their identity within the community. Profiles display personal information, social connections, activity stats, roles/tiers, and current voice channel status. Profiles are viewable by other members and editable by the profile owner.

### 12.2 Profile View (Viewing Another Member's Profile)

**Trigger**: Click on a member's avatar or username anywhere in the product (chat, feeds, members list, voice room, leaderboard).

**Profile Card / Page**:

#### 12.2.1 Header Section
- **Cover Image**: Optional banner image (default: gradient matching community theme)
- **Avatar**: Large circular avatar (120px), with online/offline status indicator (green dot / gray)
- **Display Name**: Large text with role/tier color applied to the name text
- **Role/Tier Badges**: Displayed after the name (e.g., "PRO" badge, "FOUNDER" badge, "MODERATOR" badge). Multiple badges possible.
- **Tagline/Bio**: User's self-written tagline (max 160 characters)

#### 12.2.2 Bio Section
- **About**: Longer bio text (max 500 characters)
- **Connected Socials**: Icons/links to connected external accounts:
  - Instagram, Facebook, Twitter/X, Telegram, GitHub, Spotify, LinkedIn, YouTube, TikTok, Personal Website
  - Each shows the platform icon; clicking opens the external profile in a new tab
  - Only shows platforms the user has connected

#### 12.2.3 Current Activity
- **Voice Channel Status**: If the member is currently in a voice room:
  - "🎙 In Voice: {Room Name}"
  - Clicking opens a preview of the room showing other participants
  - "Join" button to join the same room
- **Online Status**: Online / Offline / Idle (auto-detected based on last activity)

#### 12.2.4 Stats Section (Enhancement)
- **Member Since**: Join date
- **Messages Sent**: Total count
- **Voice Hours**: Total time in voice rooms
- **Content Created**: Number of shorts uploaded
- **Courses Completed**: Count
- **Current Streak**: Days of consecutive activity
- **XP / Level** (if gamification enabled): Current points and level with progress bar to next level

#### 12.2.5 Roles & Tiers
- List of all roles assigned to the user (e.g., "Moderator", "Beta Tester")
- Subscription tier displayed with tier icon (e.g., "PRO", "VIP", "FREE")

#### 12.2.7 Action Buttons
- **Send Message**: Opens DM with this member
- **Report**: Report user for misconduct (opens report form)
- **Block**: Block user from messaging you and appearing in your feed

> **Future Scope**: Mutual connections and follow/friend features will be introduced in a future version alongside 1:1 direct messaging enhancements.

### 12.3 Profile Edit (Own Profile)

**Access**: Click profile avatar in Nav Bar (bottom) → "Edit Profile" from dropdown menu.

**Editable Fields**:
| Field | Type | Max Length | Notes |
|---|---|---|---|
| Display Name | Text | 50 chars | How others see your name |
| Avatar | Image upload | 5MB max | Circular crop, supports JPG/PNG/GIF |
| Cover Image | Image upload | 10MB max | Banner image, 1500x500px recommended |
| Tagline | Text | 160 chars | Short one-liner |
| Bio / About | Textarea | 500 chars | Longer description |
| Connected Socials | Link inputs | - | URL fields for each platform (Instagram, Twitter, GitHub, etc.) |

**Save Behavior**: Changes save on "Save" button click. Profile updates are reflected immediately across the platform.

### 12.4 Profile Mobile Experience

- Profile opens as a full-screen modal or new page
- Scrollable with all sections stacked vertically
- Edit mode is a full-screen form
- Social links open in-app browser or external app

---

## 13. Feature 9: Members Directory

### 13.1 Overview

The Members Directory is a dedicated section for discovering and browsing all community members. This is a basic but essential feature for community building, enabling member-to-member connections.

### 13.2 Members Directory Layout

**Desktop**:
```
+-------+------------------------------------------+-------------------+
| NAV   |   Members Directory                      | Voice Channels    |
| BAR   |   (Full main content area)               | Panel             |
+-------+------------------------------------------+-------------------+
```

### 13.3 Directory Features

#### 13.3.1 Member List

- **Display**: Grid view (cards) or List view (rows) toggle
- **Member Card (Grid View)**:
  - Avatar (64px circular)
  - Display name (with role/tier color)
  - Tier badge
  - Tagline (1 line, truncated)
  - Online/Offline indicator
  - "View Profile" button
- **Member Row (List View)**:
  - Avatar (36px) | Name (with role color) | Role | Tier | XP (with level) | Status (online/offline) | Joined Date

#### 13.3.2 Search & Filter

- **Search**: Text search by name, username, or tagline
- **Filters**:
  - By Role (Dropdown: All, Admin, Moderator, Member, etc.)
  - By Tier (Dropdown: All, Free, Basic, Pro, VIP, etc.)
  - By Status (All, Online, Offline)
- **Sort**: Alphabetical (A-Z, Z-A), Newest Members, Most Active, Currently Online First, XP (Highest First), XP (Lowest First)

#### 13.3.3 Online Count

- Header shows: "{X} members online" with green dot indicator
- Total community size: "{Y} total members"

#### 13.3.4 Pagination / Infinite Scroll

- Display 50 members per page, load more on scroll
- For large communities (1000+), efficient pagination is essential

### 13.4 Members Directory Mobile Experience

- Full-screen list view (grid is too compact on mobile)
- Search bar at top with filter icon
- Pull-to-refresh to update online statuses
- Tap member to open profile

---

## 14. Feature 10: Roles, Tiers & Permissions

### 14.1 Overview

Vertigo uses a dual system of **Roles** (functional permissions) and **Tiers** (subscription-based access) to manage member capabilities and content access. This system determines what each user can see, do, and access.

### 14.2 Tiers (Subscription-Based)

Tiers are subscription levels that a user purchases to access different levels of content and features. Tiers are defined by the creator/admin.

#### 14.2.1 Default Tier Structure (Recommended, Customizable by Admin)

| Tier | Typical Price | Access Level |
|---|---|---|
| **Free** | $0 | Basic community access: limited chat channels, some free courses, view public feeds |
| **Basic / Member** | $9-$29/mo | Core access: all chat channels, more courses, view and upload to feeds, voice rooms |
| **Pro / Premium** | $49-$99/mo | Full access: all courses, all feeds, priority voice rooms, custom apps, DMs |
| **VIP / Inner Circle** | $149-$299/mo | Everything + exclusive channels, direct creator access, private voice rooms, early access |

#### 14.2.2 Tier Display

- **Tier Badge**: Small colored badge displayed after the user's name everywhere it appears (chat messages, profiles, member directory, voice rooms, feed posts)
- **Tier Color**: The user's display name is rendered in their tier's color (e.g., Free = gray, Basic = blue, Pro = purple, VIP = gold)
- **Tier Icon**: Each tier has a small icon/emblem (e.g., star, crown, diamond) set by admin

#### 14.2.3 Tier-Gated Content

Content/features that can be gated by tier:
- Specific courses or individual modules within courses
- Specific feed categories (view and/or upload)
- Specific chat channels
- Specific voice rooms
- Custom apps
- DM capabilities
- Upload capabilities (short-form content)
- Download capabilities (offline content)
- AI Assistant access (or enhanced AI features)

#### 14.2.4 Upgrade Flow (User-Facing)

When a user encounters gated content:
1. Lock overlay appears with tier name required and "Upgrade" button
2. Clicking "Upgrade" opens a modal/page showing all available tiers with feature comparison
3. User selects a tier and completes payment (Stripe-powered)
4. Access is granted immediately
5. Subscription management: User can upgrade, downgrade, or cancel from Settings

### 14.3 Roles (Functional Permissions)

Roles are assigned by admin/creator and determine what actions a member can perform.

#### 14.3.1 Default Roles

| Role | Who Gets It | Key Permissions |
|---|---|---|
| **Owner / Creator** | Platform owner | All permissions, cannot be removed |
| **Admin** | Trusted team members | Manage members, content, channels, settings. Cannot delete community. |
| **Moderator** | Community staff | Pin messages, delete messages, mute members, manage reported content |
| **Member** | All standard users | Post, comment, react, upload (if tier allows), join voice rooms |
| **Guest** | Visitors / free tier | View limited content, no posting (configurable) |

#### 14.3.2 Custom Roles (Admin-Created)

- Admin can create custom roles (e.g., "Beta Tester", "Ambassador", "Speaker")
- Each custom role has a name, color, icon/badge, and set of permissions
- Custom roles can be assigned to specific members manually or via automation

#### 14.3.3 Role Display

- Role badges appear on profiles and (optionally) in chat messages
- Multiple roles: Highest-priority role determines name color; all role badges are shown
- Role hierarchy: Determines which roles can manage which other roles

### 14.4 Special Designations

- **Creator's Special Guests**: Sponsors, guest speakers, special invitees get a custom badge (e.g., "VIP Guest", "Sponsor"). These are assigned manually by admin.
- **Staff**: Admin and Moderator roles collectively, distinguished from regular paying members.

---

## 15. Feature 11: Notifications System

### 15.1 Overview

Notifications keep users informed about relevant activity without overwhelming them. The system supports in-app notifications, push notifications (mobile), and email digests.

### 15.2 Notification Types

| Category | Notification | Default State |
|---|---|---|
| **Chat** | @mention in a channel | On (Push + In-App) |
| **Chat** | Reply to your message | On (In-App) |
| **Chat** | New message in followed channel | On (In-App only) |
| **Feeds** | Like on your short | On (In-App) |
| **Feeds** | Comment on your short | On (In-App) |
| **Feeds** | New content in followed category | On (In-App) |
| **LMS** | New course/module published | On (Push + In-App) |
| **LMS** | Course completion congratulations | On (Push + In-App) |
| **Voice** | Scheduled event starting soon (15 min) | On (Push + In-App) |
| **Voice** | Someone joined your room | Off |
| **Community** | New member joined (for admins) | On (In-App) |
| **Community** | Role/tier change | On (Push + In-App) |
| **AI** | AI response ready (if async) | On (In-App) |
| **Gamification** | Streak milestone (7, 30, 100 days) | On (Push + In-App) |
| **Gamification** | Level-up achieved | On (Push + In-App) |
| **System** | Subscription renewal reminder | On (Push + Email) |
| **System** | Platform updates/announcements | On (Email) |

### 15.3 Notification Center (In-App)

**Access**: Bell icon in header, or from Profile menu → Notifications

**Design**:
- Dropdown panel (desktop) or full-screen page (mobile)
- Notifications listed chronologically (newest first)
- Each notification: Icon, text description, timestamp, read/unread indicator
- Click notification to navigate to the relevant content (deep-link)
- "Mark All as Read" button
- Filter tabs: All, Mentions, Replies, Content, System

### 15.4 Push Notifications (Mobile)

- Sent via FCM (Android) and APNs (iOS)
- Deep-linking: Tapping opens the app directly to the relevant content
- Rich notifications: Include avatar image, preview text
- Notification grouping: Multiple messages from same channel are grouped

### 15.5 Email Digests (Enhancement)

- **Weekly Digest**: Summary of community activity sent every Monday
  - New courses/content published
  - Top discussions
  - Upcoming events
  - Personal stats (streak, XP gained, courses progressed)
- **Configurable**: Users can opt in/out from Settings
- **Smart Frequency**: If user is highly active in-app, email frequency is reduced (they already see everything). If user hasn't logged in for 7+ days, re-engagement email is sent.

### 15.6 Notification Preferences (User-Facing)

Accessible from: Settings → Notifications

- **Per-channel mute**: Right-click channel → "Mute Channel" (suppresses all notifications from that channel)
- **Global toggles**: Enable/disable Push, Email, and In-App notifications independently
- **Per-category toggles**: Fine-grained control per notification type (table above)
- **Quiet Hours**: Set a time range (e.g., 10pm-8am) when push notifications are suppressed
- **DND Mode**: One-click "Do Not Disturb" that mutes all notifications until turned off

---

## 16. Feature 12: Search (Global)

### 16.1 Overview

Global Search enables users to find content across all sections of Vertigo from a single search interface. This addresses the #1 user complaint in community platforms: "I can't find what was discussed."

### 16.2 Search Access

- **Keyboard Shortcut**: `Ctrl/Cmd + K` opens search overlay (command palette style)
- **Search Icon**: In the main header area (if implemented) or accessible from Nav Bar
- **Dashboard**: "Ask Anything" box also functions as a search entry point

### 16.3 Search Interface

**Design**: Modal overlay (command palette) that appears centered on screen.

**Components**:
- Search input field with placeholder: "Search messages, courses, feeds, members..."
- **Scope Tabs**: All | Messages | Courses | Feeds | Members | Files
- **Results**: Live-updating results as user types (debounced, 300ms)
- **Result Items**:
  - **Messages**: Channel name, sender, message preview, timestamp. Click → navigate to message.
  - **Courses**: Course name, module name, description preview. Click → navigate to course.
  - **Feeds**: Video title, category, creator, thumbnail. Click → navigate to video.
  - **Members**: Avatar, name, tagline. Click → open profile.
  - **Files**: Filename, channel where shared, file type icon. Click → download or navigate.
- **Recent Searches**: Shown when search is opened (empty state), last 5 searches
- **Empty State**: "No results found. Try a different search term."

### 16.4 Search Capabilities

- **Full-text search**: Searches message content, course titles/descriptions, feed titles/descriptions, member names/bios
- **Semantic search** (Enhancement via AI): Understands intent, not just keywords. "How do I set up email automations?" finds relevant discussions even if those exact words aren't used.
- **Filters**: Date range, sender, channel, content type
- **Keyboard navigation**: Arrow keys to navigate results, Enter to select

---

## 17. Feature 13: Settings & Preferences

### 17.1 Overview

User-facing settings for managing account, preferences, subscription, and privacy.

### 17.2 Settings Access

- Profile avatar (Nav Bar) → "Settings" from dropdown menu

### 17.3 Settings Sections

#### 17.3.1 Account

| Setting | Description |
|---|---|
| Email | View/change email address |
| Password | Change password |
| Two-Factor Authentication | Enable/disable 2FA (Enhancement) |
| Delete Account | Permanently delete account and data (with confirmation) |

#### 17.3.2 Subscription

| Setting | Description |
|---|---|
| Current Plan | Shows current tier name, price, billing cycle |
| Upgrade/Downgrade | Opens tier comparison and change flow |
| Billing History | List of past invoices with download option |
| Payment Method | View/update credit card or payment method |
| Cancel Subscription | Cancel with retention offer and confirmation |

#### 17.3.3 Notifications

- See Feature 15 (Notification Preferences)

#### 17.3.4 Appearance

| Setting | Description |
|---|---|
| Theme | Dark Mode / Light Mode / System Default |
| Language | Language selector (for multi-language communities) |
| Compact Mode | Reduce spacing for denser information display (Enhancement) |

#### 17.3.5 Privacy

| Setting | Description |
|---|---|
| Profile Visibility | Public (all members) or Limited (name and avatar only) |
| Online Status | Show online status to others: Yes / No |
| DM Permissions | Who can DM you: Everyone / Members with roles / Nobody |
| Activity Visibility | Show your activity stats on profile: Yes / No |

#### 17.3.6 Audio & Video

| Setting | Description |
|---|---|
| Input Device | Select microphone |
| Output Device | Select speaker/headphones |
| Camera | Select camera |
| Noise Suppression | Enable/disable background noise reduction |
| Auto-Join Muted | Always join voice rooms muted (recommended, default ON) |
| Push-to-Talk | Enable push-to-talk mode with configurable key |

#### 17.3.7 Connected Apps

| Setting | Description |
|---|---|
| Social Connections | Manage linked Instagram, Twitter, GitHub, etc. accounts |
| Disconnect | Remove a linked account |

---

## 18. Feature 14: Onboarding Flow

### 18.1 Overview

A guided onboarding flow for new members in their first 7 days to ensure quick time-to-value. Research shows structured onboarding increases 30-day retention by 20-40%.

### 18.2 Onboarding Steps

#### Step 1: Welcome Screen (Immediately After Sign-Up)

- "Welcome to {Community Name}!" with community logo and creator's avatar/welcome message
- Brief description of what the community offers (3-4 bullet points)
- "Let's Get Started" CTA button

#### Step 2: Profile Setup

- Upload avatar (or choose from defaults)
- Set display name
- Write tagline (with suggestions: "I'm here to learn about...", "Excited to connect with...")
- Optional: Connect social accounts
- Progress bar: Step 2 of 5

#### Step 3: Interest Selection

- "What are you most interested in?" Multi-select from community topics/categories
- Used to personalize Dashboard, Feed recommendations, and AI suggestions
- e.g., "Mindset", "Business Strategy", "Tech Tools", "Networking"
- Progress bar: Step 3 of 5

#### Step 4: Community Tour (First-Time Tooltips)

A guided tooltip tour is shown the **first time a user accesses the platform** after completing profile setup. Tooltips are contextual overlays that highlight key UI elements one-by-one, helping the user understand the interface without leaving the actual product.

**Tooltip Behavior**:
- Each tooltip is a small floating card that points to a specific UI element with an arrow.
- The rest of the screen is dimmed (dark overlay with the target element spotlighted).
- Each tooltip has: a **title** (e.g., "Your Courses"), a **short description** (1-2 sentences), a **"Next"** button to advance, and a **"Skip Tour"** link to dismiss.
- Tooltips appear in a fixed sequence (see below). User taps "Next" to progress through them.
- The tour state is saved — if the user dismisses or closes the app mid-tour, it resumes from where they left off on next visit.
- Once completed or skipped, tooltips do not appear again (user can re-trigger from Settings → "Replay Onboarding Tour" if desired).

**Tooltip Sequence**:

| # | Target Element | Title | Description |
|---|---|---|---|
| 1 | Nav Bar (left rail / bottom tabs on mobile) | "Navigate Your Community" | "Use these icons to switch between sections — Dashboard, Courses, Feeds, Chat, and more." |
| 2 | Dashboard greeting area | "Your Home Base" | "This is your Dashboard. See your progress, new content, and upcoming events at a glance." |
| 3 | "Continue Where You Left Off" section | "Pick Up Where You Left Off" | "Jump back into courses and videos you've started." |
| 4 | Courses icon (Nav Bar) | "Learn at Your Pace" | "Access all courses and track your progress here." |
| 5 | Feeds icon (Nav Bar) | "Short-Form Content" | "Watch and share short videos with the community." |
| 6 | Chat icon (Nav Bar) | "Chat & Voice Rooms" | "Chat channels are at the top, voice rooms below. Jump into any conversation." |
| 7 | Voice Channels Panel (desktop) / Voice mini-bar area (mobile) | "Stay Connected" | "Join a voice room and stay connected while browsing any section." |
| 8 | AI Assistant icon (Nav Bar) | "Your AI Assistant" | "Ask anything about the community — courses, discussions, recommendations, and more." |
| 9 | Profile avatar (Nav Bar) | "Your Profile" | "Edit your profile, manage settings, and customize your experience." |

**Mobile-Specific**: On mobile, tooltips adjust their position to stay within the viewport. Target elements that are off-screen are scrolled into view before the tooltip appears.

#### Step 5: First Action Prompt

- "Choose your first action:"
  - "Start a Course" → navigates to LMS
  - "Browse the Feed" → navigates to Feeds
  - "Say Hello in Chat" → navigates to community chat channel with pre-filled "Hey everyone! Just joined 👋" (editable)
  - "Join a Voice Room" → navigates to voice rooms
- Completing any of these marks onboarding as "Step 5 complete"

### 18.3 Ongoing Onboarding (Days 2-7)

**Onboarding Checklist Widget** (appears on Dashboard for first 7 days or until completed):

| Task | When | XP Reward |
|---|---|---|
| Complete your profile | Day 1 | 50 XP |
| Introduce yourself in chat | Day 1-2 | 25 XP |
| Watch your first video (short or long) | Day 1-2 | 25 XP |
| Join a voice room for 5 minutes | Day 2-3 | 50 XP |
| React to 3 messages | Day 2-3 | 15 XP |
| Upload a short video (if allowed) | Day 3-5 | 75 XP |
| Complete a course module | Day 5-7 | 100 XP |
| Connect a social account | Day 3-7 | 25 XP |

- Progress bar showing completion percentage
- "Dismiss" option to hide the checklist
- Completing all tasks: Celebration screen + bonus XP reward

### 18.4 Automated Welcome DM

- Upon joining, user receives an automated DM from the creator (or a bot/AI acting as the creator's welcome system):
  - "Hey {Name}! Welcome to {Community}. Here's how to get started..."
  - Links to: recommended first course, active discussion, upcoming event
  - Personalized based on interest selection (Step 3)

---

## 19. Feature 15: Gamification & Engagement

### 19.1 Overview

Gamification mechanics drive consistent engagement and reward active participation. Based on Skool's proven model (which drives 2-3x higher engagement) but adapted for Vertigo's multi-feature platform. Gamification is **optional** (admin can enable/disable).

### 19.2 XP (Experience Points) System

#### 19.2.1 XP Actions

| Action | XP Earned | Frequency Limit |
|---|---|---|
| Post a message in chat | 5 XP | Max 100 XP/day from messages |
| Receive a reaction on your message | 2 XP | Unlimited |
| Reply to someone's message | 3 XP | Max 60 XP/day from replies |
| Upload a short-form video | 25 XP | Max 3/day |
| Complete a course video | 10 XP | Unlimited |
| Complete a course module | 50 XP | Unlimited |
| Complete a full course | 200 XP | Unlimited |
| Join a voice room (per 15 min block) | 5 XP | Max 40 XP/day from voice |
| Complete onboarding task | Variable | One-time |
| Daily login | 5 XP | 1/day |
| First action of the day | 10 XP (bonus) | 1/day |

#### 19.2.2 Creator-Defined XP Events

Creators/admins can configure custom XP rewards for specific behaviors and events they want to incentivize:

| Example Event | XP Earned | Description |
|---|---|---|
| Complete a challenge | Variable (set by creator) | XP awarded when a user completes a creator-defined challenge (e.g., "30-day fitness challenge", "Build a landing page") |
| Attend a scheduled session | Variable (set by creator) | XP awarded for attending a scheduled voice/video event or live session |
| External action (e.g., Like a video on YouTube) | Variable (set by creator) | XP awarded for completing an external action verified via link click or manual confirmation by admin |

- **Admin Configuration**: Creators define custom XP events from the admin panel with: event name, XP amount, trigger type (automatic or manual), and frequency limit.
- **Manual Verification**: For external actions (e.g., "Like our YouTube video"), admin can manually award XP or use link-tracking confirmation.
- **Display**: Custom XP events appear in the user's XP history alongside standard XP actions.

#### 19.2.3 XP Display

- **Profile**: XP total and current level are displayed on the user's profile (section 12.2.4).
- **Members Directory**: XP is shown as a column/field in the Members Directory. The member list can be sorted in **ascending or descending order of XP**, allowing users to see top contributors or find peers at similar levels.
- **No Separate Leaderboard**: There is no dedicated leaderboard page. XP ranking is accessible through the Members Directory sort functionality.

#### 19.2.2 Levels

XP accumulates to determine a member's level. Levels are displayed on profiles and optionally in chat.

| Level | XP Required | Title |
|---|---|---|
| 1 | 0 | Newcomer |
| 2 | 100 | Member |
| 3 | 300 | Active |
| 4 | 750 | Contributor |
| 5 | 1,500 | Engaged |
| 6 | 3,000 | Dedicated |
| 7 | 6,000 | Expert |
| 8 | 12,000 | Champion |
| 9 | 25,000 | Legend |
| 10 | 50,000 | Icon |

- Level-up notification with celebration animation
- Level displayed as small badge on avatar (e.g., "Lv. 7")

### 19.3 Streaks

- **Definition**: Consecutive days where the user performs at least one qualifying action (post, comment, watch content, join voice)
- **Display**: Fire icon + day count on Dashboard greeting and profile
- **Streak Milestones**: Celebration at 7, 14, 30, 60, 100, 365 days
- **Streak Freeze** (Enhancement): Users get 1 free streak freeze per 30 days (day off without breaking streak). Additional freezes can be earned via high engagement.
- **Streak Visibility**: Shown on user's profile. Dashboard streaks section shows: Current Days, Best Days (record), Active Total.

> **Future Scope**: Badges and achievements will be introduced in future versions of the platform.

### 19.4 Engagement Nudges

- **Re-engagement**: If user hasn't logged in for 7+ days, push notification: "You're missing out! {X} new things happened in {Community Name}"
- **Streak at risk**: If user hasn't performed qualifying action by 8pm, notification: "Don't lose your {X}-day streak! Quick, post or watch something."
- **Level-up near**: "You're 50 XP away from reaching Level 5!"
- **Frequency cap**: Max 2 nudges per day, configurable by user in notification settings

---

## 20. Feature 16: White-Label & Theming

### 20.1 Overview

Vertigo supports two versions: **CF Vertigo** (original branding) and **WL Vertigo** (white-labeled for each creator's brand). The theming system ensures every community can have a unique visual identity.

### 20.2 Two Product Versions

#### 20.2.1 CF Vertigo (Clanflare Vertigo)
- Default product with Vertigo/Clanflare branding
- Standard dark theme with teal/green accent color (as seen in screenshots)
- Used for Vertigo's own community and as the default for creators who don't need white-labeling
- Vertigo logo in Nav Bar, "Powered by Vertigo" in footer

#### 20.2.2 WL Vertigo (White-Labeled Vertigo)
- Fully customized to the creator's brand
- No Vertigo/Clanflare branding visible to end users
- Custom domain (e.g., `community.creatorbrand.com`)
- Creator's logo, colors, fonts, and assets throughout

### 20.3 Customizable Brand Elements (Admin-Configured, User-Visible)

| Element | Customizable | Details |
|---|---|---|
| **Logo** | Yes | Nav Bar logo, favicon, loading screen logo |
| **Color Palette** | Yes | Primary accent color, secondary color, text colors, backgrounds |
| **Dark/Light Mode Colors** | Yes | Custom palettes for both modes |
| **Fonts** | Yes | Heading font, body font (from Google Fonts or custom upload) |
| **Community Name** | Yes | Displayed in browser tab, welcome messages, AI references |
| **Login/Signup Page** | Yes | Custom background image, welcome text, branding |
| **Email Templates** | Yes | Custom branding in notification emails and digests |
| **Custom Domain** | Yes | Full custom domain with SSL |
| **Loading Screen** | Yes | Custom logo animation during app load |
| **App Icon** (Mobile) | Yes | Custom icon for PWA home screen bookmark |
| **OG Image** | Yes | Custom Open Graph image for link sharing |

### 20.4 Dark/Light Mode (User-Facing)

**Toggle Location**: Bottom of Nav Bar (sun/moon icon)

**Behavior**:
- Single click toggles between dark and light mode
- Transition: Smooth 300ms crossfade
- Preference is saved per-user and persists across sessions
- Initial state: Matches system preference, or community default set by admin

**Dark Mode** (Default in screenshots):
- Background: Near-black (#0D0D0D to #1A1A1A)
- Surface: Dark gray (#1E1E1E to #2A2A2A)
- Text: White (#FFFFFF) to light gray (#B0B0B0)
- Accent: Community-defined (teal/green in CF Vertigo)

**Light Mode**:
- Background: White (#FFFFFF) to off-white (#F5F5F5)
- Surface: Light gray (#F0F0F0 to #E5E5E5)
- Text: Near-black (#111111) to dark gray (#444444)
- Accent: Community-defined (same accent works in both modes)

---

## 21. Feature 17: Responsiveness & Cross-Platform

### 21.1 Overview

Vertigo must be fully responsive and optimized for three primary device categories: Desktop/Laptop, Tablet, and Mobile Phone. The product should be a Progressive Web App (PWA) for web with potential for native app wrappers.

### 21.2 Breakpoints

| Device | Breakpoint | Layout |
|---|---|---|
| **Desktop** | ≥1280px | 3-column (Nav + Content + Voice Panel) |
| **Small Desktop / Landscape Tablet** | 1024px-1279px | 3-column (compressed) |
| **Tablet Portrait** | 768px-1023px | 2-column (Nav + Content). Voice Panel as overlay. |
| **Mobile** | < 768px | 1-column. Bottom tab nav. Voice as floating mini-bar. |

### 21.3 Desktop (≥1280px)

- Full 3-column layout as described throughout this PRD
- Nav Bar: 56px left rail
- Voice Panel: 280px right rail
- Hover states, tooltips, keyboard shortcuts all active
- Optimal for extended sessions: course watching, deep chat, content creation

### 21.4 Tablet (768px-1023px)

- **Nav Bar**: Condensed to 48px left rail with icons only (no labels)
- **Voice Panel**: Collapsed by default. Accessible via swipe from right edge or a floating "Voice" button. Shows as overlay panel.
- **Main Content**: Full remaining width
- **Chat**: Full-width message area
- **LMS**: Course sidebar collapses to dropdown menu
- **Feeds**: Video player adjusts to available width

### 21.5 Mobile (<768px)

- **Navigation**: Bottom tab bar (5 tabs: Home, Courses, Feeds, Chat, More)
- **Voice**: Floating mini-bar above bottom nav when in a call
- **Content**: Full-width, single column
- **LMS**: Video player full-width, course/module list below
- **Feeds**: Full-screen vertical video experience
- **Chat**: Full-screen message view with back button to channel list
- **Profiles**: Full-screen modal
- **Search**: Full-screen overlay
- **Touch Interactions**: Swipe gestures for navigation, pull-to-refresh, double-tap to like
- **Thumb Zone**: All primary actions in lower 60% of screen

### 21.6 PWA Features

- **Installable**: "Add to Home Screen" prompt on mobile browsers
- **Offline Support**: Basic offline caching for recently viewed content
- **Push Notifications**: Supported on Android fully; iOS 16.4+ for PWA push
- **Background Sync**: Messages and content created offline sync when connection returns

### 21.7 Performance Targets

| Metric | Target |
|---|---|
| First Contentful Paint | <1.5s |
| Largest Contentful Paint | <2.5s |
| Time to Interactive | <3.0s |
| Cumulative Layout Shift | <0.1 |
| Video Start Time | <2.0s |
| Voice Room Join Time | <1.5s |

---

## 22. Monetization Model (User-Facing)

### 22.1 How Users Pay (Audience/Member Side)

Users pay the **creator** (not Vertigo directly) for access to the community via subscription tiers.

#### 22.1.1 Subscription Flow

1. User discovers the community (via creator's marketing, referral, etc.)
2. User signs up (free account creation)
3. User sees available tiers with features and pricing
4. User selects a tier and enters payment information
5. Payment processed via Stripe (credit/debit card)
6. User gets immediate access to tier-gated content
7. Subscription auto-renews monthly or annually (based on plan selected)

#### 22.1.2 Pricing Display

- **Tier Comparison Page**: Full-screen page showing all tiers side-by-side with:
  - Tier name, icon, and price
  - Feature checklist (checkmarks for included, X for not included)
  - "Current Plan" indicator on user's active tier
  - "Upgrade" / "Downgrade" buttons
  - Annual discount callout (e.g., "Save 20% with annual billing")

#### 22.1.3 Free Tier Experience

- Users on free tier can access limited content as configured by admin
- Gated content shows upgrade prompts (not hidden -- visible but locked)
- This "visible but locked" approach drives conversion by showing users what they're missing

#### 22.1.4 Subscription Management

Accessible from: Settings → Subscription

- View current plan details
- View next billing date and amount
- Upgrade to higher tier (prorated billing)
- Downgrade to lower tier (effective at next billing cycle)
- Switch between monthly and annual billing
- Update payment method
- View billing history and download invoices
- Cancel subscription (with retention offer: "Are you sure? Here's what you'll lose...")

### 22.2 How Vertigo Makes Money (Platform Side)

Two revenue streams (visible to the creator, not the end user):

1. **One-Time Setup Cost**: Charged to creator for community setup, branding, and onboarding
2. **Percentage on Subscriptions**: Vertigo takes a percentage of creator's subscription revenue (specific % TBD, competitive with industry standards: 3-8% range is market-friendly)

This model is transparent to end users -- they pay the creator's listed price, and Vertigo's fee is deducted on the creator's side.

---

## 23. Competitive Positioning

### 23.1 Vertigo vs. Key Competitors (User Experience Perspective)

| Dimension | Vertigo | Circle | Skool | Discord | Mighty Networks |
|---|---|---|---|---|---|
| **First Impression** | Personalized dashboard with analytics & progress | Community feed | Community feed with leaderboard | Server with channels | Activity feed |
| **Content: Long-Form** | Built-in LMS with modules, progress, certificates | Course add-on | Basic course hosting | None | Built-in courses |
| **Content: Short-Form** | Categorized 2-way feeds (unique) | None native | None | None | None |
| **Chat** | Discord-inspired channels | Discussion spaces | Community feed (no real-time chat) | Excellent real-time chat | Activity feed discussions |
| **Voice/Video** | Persistent rooms across all screens | Limited events | None | Best-in-class | Live events |
| **Custom Apps** | Iframe embeds + native templates | None | None | Bots/integrations | None |
| **AI** | Full community-context assistant | Basic AI search | None | Third-party bots | Co-Host AI |
| **Gamification** | XP, streaks, levels, creator-defined XP events | Limited | Excellent (benchmark) | Via bots | Limited |
| **White-Label** | Affordable full white-label | Expensive | No | No | Very expensive |
| **Mobile** | Responsive + PWA | App available | PWA | Excellent native app | App available |

### 23.2 Vertigo's Unique Value Proposition (User Perspective)

**"Everything you need in one place, without switching tabs."**

1. Learn (LMS), create (Feeds), connect (Chat + Voice), and use tools (Custom Apps) -- all in one product
2. Stay in a voice call while doing anything else (persistent voice layer)
3. AI that actually knows your community and can help you navigate it
4. Short-form content creation that makes you a contributor, not just a consumer
5. Beautifully branded to your creator's identity (doesn't feel like a generic platform)

---

## 24. Success Metrics

### 24.1 User Engagement Metrics

| Metric | Definition | Target (Healthy Community) |
|---|---|---|
| **DAU/MAU Ratio** | Daily active / Monthly active users | >30% |
| **Day-1 Activation** | % of new users completing onboarding Step 5 | >60% |
| **Day-7 Return Rate** | % of new users returning within 7 days | >40% |
| **Weekly Active Rate** | % of total members active in a given week | >35% |
| **Messages per Active User** | Avg messages sent per week per active user | >5 |
| **Voice Room Participation** | % of active users joining voice rooms weekly | >15% |
| **Content Completion Rate** | % of started courses that are completed | >25% |
| **Feed Engagement Rate** | (Likes + Comments + Shares) / Views | >8% |
| **User-Generated Content** | % of feed content created by non-admin users | >30% |

### 24.2 Retention Metrics

| Metric | Target |
|---|---|
| **30-Day Retention** | >50% |
| **90-Day Retention** | >35% |
| **Monthly Churn Rate (Paid)** | <5% |
| **Average Member Tenure** | >6 months |
| **NPS Score** | >50 |

### 24.3 Platform Health Metrics

| Metric | Target |
|---|---|
| **Reply Rate** | >70% of posts get at least 1 reply |
| **Time to First Response** | <4 hours average |
| **Onboarding Completion** | >75% complete all onboarding steps |
| **AI Satisfaction** | >80% of AI interactions rated helpful |
| **Page Load Time** | <2.5s (LCP) |
| **Voice Quality (MOS)** | >4.0 out of 5.0 |

---

## 25. Appendix: Competitor Landscape Summary

### 25.1 Competitive Analysis Matrix

| Feature | Circle | Skool | Mighty Networks | Discord | Kajabi | Patreon | **Vertigo** |
|---|---|---|---|---|---|---|---|
| Starting Price (Creator) | $89/mo | $99/mo | $41/mo | Free | $55/mo | 8% rev | Setup + % |
| Community Core | Strong | Strong | Strong | Excellent | Moderate | Weak | **Strong** |
| Course Builder | Good | Basic | Strong | None | Excellent | None | **Good** |
| Short-Form 2-Way | None | None | None | None | None | None | **Yes (Unique)** |
| White Label | $$$ | No | $$$$ | No | Partial | No | **Affordable** |
| Native Mobile App | Yes | PWA | Yes (Pro) | Yes | Yes | Yes | **PWA + Wrapper** |
| Gamification | Limited | Excellent | Limited | Via bots | None | None | **XP + Streaks** |
| Live Voice/Video | Limited | None | Events only | Excellent | Limited | None | **Persistent** |
| Custom Apps/Embeds | None | None | None | Bots | None | None | **Yes (Unique)** |
| AI Assistant | Basic | None | Co-Host | Bots | Emerging | None | **Full Context** |
| Analytics (User-Facing) | Moderate | Basic | Moderate | None | Good | Good | **Detailed** |
| Onboarding Flow | Basic | Minimal | Moderate | None | Moderate | None | **Guided 7-Day** |

### 25.2 Key Competitive Insights

1. **No competitor combines LMS + Short-form feeds + Persistent Voice + Custom Apps in one product.** This is Vertigo's structural moat.

2. **The 2-way short-form content feature is completely novel** in the community platform space. No competitor (Circle, Skool, Mighty Networks, Discord) offers categorized, user-uploadable short-form video feeds.

3. **Persistent voice across all screens** exists only in Discord (which is not a creator platform) and is absent from every creator-focused tool. This is a major engagement differentiator.

4. **The "affordable white-label" gap** between $200/mo web platforms and $3,000+/mo Mighty Pro is massive. Vertigo's WL offering fills this gap.

5. **AI assistants with full community context** are still emerging across all platforms. Vertigo's AI has the advantage of being designed context-aware from day one, not bolted on.

### 25.3 Market Trends Informing Vertigo

| Trend | Vertigo's Response |
|---|---|
| Community as the product (not just a feature) | Community is the entire product, not an add-on to courses |
| Async + Sync convergence | Chat (async) + Voice (sync) + Feeds (async) all in one |
| AI-native community management | Full-context AI assistant built into the platform |
| Creator ownership and white-labeling | WL Vertigo with affordable custom branding |
| Mobile-first usage (60-75% on mobile) | Responsive design with mobile-optimized layouts |
| Retention > Acquisition focus | Gamification, onboarding, streaks, engagement nudges |
| All-in-one with strong core features | LMS + Community + Voice + Feeds (opinionated all-in-one) |
| Short-form content dominance | 2-way categorized short-form feeds |

---

*End of PRD v1.0*

*This document covers the user/audience-side product experience for Vertigo. The admin/creator-side management features (content management, member management, analytics dashboards, tier/role configuration, billing, etc.) will be covered in a separate PRD.*
