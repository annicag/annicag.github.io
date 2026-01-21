---
title: "My 10th Step"
pitch: "UX Overhaul - Social Support"
url: "10step"
description: "A revamp of the My 10th Step app, focusing on enhanced social features and UI improvements to create a more engaging and user-friendly experience."
pubDate: "Mar 12 2025"
thumbnail: "/10step/wide_banner.png"
heroImage: "/10step/super_wide_banner.png"

category: "design-web"
tags: ["UI/UX", "Product Design", "Figma"]
roles: ["UI/UX Designer", "Product Designer", "UX & Product Researcher"]
team: ["Tufts ENP undergraduates", "Pitch15 client"]
duration: "5 months"
featured: true
published: true
---

## Project Overview
The My Tenth Step app supports individuals in recovery by providing a structured platform for self-reflection, accountability, and community engagement, aligning with Step 10 of Alcoholics Anonymous’ 12-step program. Building on work done by a previous team, our focus was on enhancing the Squads and Stats tabs to create a more social and supportive digital experience.

**Goal**: To create a more engaging and user-friendly experience that fosters community and accountability.

We delivered three prototypes aimed at improving engagement through inventory sharing, friend streaks, and group achievements, fostering connection among users. Additionally, we refined navigation and UI, streamlining features like instant commands and nudges while redesigning the stats/profile page for clarity and ease of use.

This project was a response to the challenge of making recovery more interactive and accessible, addressing usability pain points and reinforcing community bonds. Through iterative design and client feedback (weekly CLIMBER-style check-ins), we ensured our solutions aligned with user needs and could be effectively implemented for long-term impact.

A breakdown of how I improved the My 10th Step app by enhancing its social experience and refining the UI. This project focused on research and three key features:
- [Research](#user-research) – Understand our users' needs.
- [Messaging Tab Redesign](#feature-1) – Inventory sharing and expanded in-chat social options.
- [Discoverable Squads](#feature-2) – Public squads and community inventories.
- [Profile & Stats Upgrade](#feature-3) – A more social, visual profile page.

**Team Collaboration:** Worked alongside developers, stakeholders, and users to enhance the My 10th Step app’s social and UI experience.

**Key Contributions:**
- ***UX/UI Design:*** Led the visual redesign of the messaging interface, Squads tab, and early Profile mockups.
- ***Product Design:*** Translated user research, survey insights, and client priorities into concrete features.
- ***Project Management:*** Co-ordinated feature scoping, client feedback, and iteration across three feature tracks.
- ***User Research:*** Helped design and synthesize surveys and usability tests to refine interactions and improve engagement.

---

## Maintaining Brand Identity & Intuitive Interface

Throughout the redesign process, we prioritized creating a clean, intuitive user interface that respected the existing brand identity and fostered trust with users. Given the sensitive and personal nature of the **My 10th Step** app, consistency and familiarity were essential to providing a supportive user experience.

We utilized Google's **Material Design 3 (M3)** system and its Figma toolkit to ensure our design choices aligned seamlessly with industry standards, accessibility requirements, and the app’s current visual language. Material Design provided robust guidelines for clear visual hierarchies, intuitive navigation, and accessible interactions, significantly reducing cognitive load and enhancing usability.

**Key Considerations:**
- **Brand Consistency:** Colors, typography, and interaction patterns closely matched existing brand guidelines.
- **Google Material Design 3:** Leveraged standardized components, ensuring consistency and familiarity across all user interactions.
- **Accessibility and Clarity:** Ensured adequate contrast, logical information flow, and intuitive navigation to support users in their recovery journey.

Aligning closely with existing brand elements and the Material Design system was critical to building user trust, promoting engagement, and effectively supporting users navigating complex emotional processes within the app.

---

## User Research

### Understanding Our Users

To understand our users' needs, we conducted a survey targeting individuals involved in Alcoholics Anonymous (AA). This method allowed us to respect the organization's anonymity while gathering meaningful insights at scale. The survey combined quantitative and qualitative questions covering demographics, sobriety length, step completion, relapse history, support systems used, and preferences around recovery apps and features.

We distributed the survey via AA-related group chats, printed flyers with QR codes, and through our client’s personal AA connections. Online forums like Reddit were explored but ultimately limited outreach due to moderation policies, and many people were understandably cautious about scanning QR codes for a sensitive topic. Despite the modest sample size, responses captured a range of recovery stages and highlighted gaps in existing digital support tools.

Despite challenges like self-reporting bias and privacy concerns, the data revealed distinct user segments and uncovered common barriers to recovery, including "breaking old habits," "finding motivation," and "overcoming stigma."

---

### Key Insights

- **Early-stage users** (often women or non-binary) prioritized emotional support, community, and inclusive resources over hard metrics.
- **Experienced users** (often male, 10+ years in AA) wanted tools that help them sustain long-term recovery without overwhelming them with stats.
- **Users who had relapsed** valued non-judgmental, reflective tools and clearer structure around steps, guidance, and check-ins.
- **Across all groups**, users were dissatisfied with generic recovery apps and wanted personalization, better UX, and AA-specific support rather than generic wellness content.

---

### User Needs & Feature Requirements

| Requirement                | Purpose                                                                 | Priority |
|---------------------------|-------------------------------------------------------------------------|----------|
| Personal Journaling Space | Enables emotional processing and daily reflection.                      | High     |
| Step-specific Guidance    | Offers tailored content based on recovery progress.                     | High     |
| Inclusive Spiritual Support | Avoids overly religious content to respect diverse beliefs.           | Medium   |
| Motivational Check-ins    | Provides encouragement and accountability between meetings.             | Medium   |
| Community Support Tools   | Fosters authentic, inclusive peer connections.                          | High     |

These needs directly informed our focus on journaling (inventories), squads, and social features rather than adding entirely new concepts.

---

### Personas

**Emily – Woman AA Newcomer**  
Struggles with isolation and seeks community. Needs emotionally supportive and inclusive tools.

**Perry – Experienced Male AA Member**  
Focused on sustaining long-term growth. Needs features that balance structure with flexibility.

**Monica – Nonbinary, Recently Relapsed**  
Seeks identity-affirming guidance and recovery support that avoids judgment and builds emotional resilience.

**Alex – Male Newcomer, No Relapse**  
Early in recovery and looking for motivation, structure, and consistent encouragement to continue AA steps.

---

## Feature 1
### Messaging Tab Redesign – Sharing Inventories in Squads

#### Overview
**Problem:** The existing Squad chat supported only Giphy commands, offered limited ways to express support, and didn’t surface inventories (journal entries) in conversation. The interface also felt visually inconsistent and a bit clunky.

**Solution:** We redesigned the messaging interface for clarity, standardized the layout, and expanded the “instant commands” menu so users can share images, inventories, streaks, and achievements directly in chat.

**Highlights:**
- Clean, modern chat layout aligned with Material 3.
- Expanded “+” menu for multiple social actions (images, inventories, streaks, achievements).
- Searchable, filterable, and date-browsable inventory picker so long-term users can still find specific entries.

---

#### The Process

##### **Understanding Our Users (for Feature 1)**
Through discussions with our client and early concept reviews, we learned that long-term users can accumulate hundreds or thousands of inventories. A simple chronological list quickly becomes unusable: people know the “feel” or topic of what they wrote, but not necessarily the exact date.

In usability testing with 8 participants, we found that:
- Most users were very comfortable with messaging apps (avg 4.44 / 5), and 7/8 had used in-app commands before.
- 6/8 rarely used standalone journaling apps, which reinforced the importance of making inventory sharing feel lightweight and embedded in chat—not like a separate, heavy journaling tool.
- All 8 participants successfully located and used the commands and inventory browsing tools, yielding a 100% task success rate.

These findings confirmed that the new flows felt familiar and approachable even for users who don’t see themselves as “journal people.”

---

##### **Wireframes & Drafts**
We started with low-fidelity wireframes exploring:
- How the “+” menu should open over the chat.
- How inventories might appear as cards vs. list items.
- Whether search, filters, and calendar could coexist without overwhelming the screen.

![Wireframe](/10step/wireframe1.png)  
![Wireframe](/10step/wireframe2.png)

---

##### **First Iteration Prototype**
In our first clickable prototype, we focused on refining:
- The visual language of the chat (bubbles, timestamps, system messages).
- A basic inventory list inside a modal triggered from the “+” menu.
- The primary flow of selecting an inventory and posting it into a group chat.

From this round it became clear that a flat list wasn’t enough for power users—scrolling through pages of entries would be frustrating. We needed a better way to jump to “that inventory from last month about family” or “the one I wrote on my 90-day milestone.”

![Prototype](/10step/draft1.png)

---

##### **Second Iteration Prototype**
We introduced a three-part retrieval model:
- **Search:** Free-text search for keywords or phrases in inventories.
- **Filters:** A dropdown to narrow by category or tag (e.g., gratitude, amends, daily check-in).
- **Calendar picker:** A date selector for quickly jumping to inventories from a specific day.

We also refined the default state:
- The picker opens with **most recent inventories first** (past couple of days), matching the most common use case.
- Users can then branch into search, filters, or calendar only if they need something more specific.

![Prototype](/10step/figma1.png)  
![Prototype](/10step/figma2.png)  
![Prototype](/10step/figma3.png)

---

##### **Final Prototype**
The final design balances power and simplicity:
- A single “+” entry point for all instant commands.
- A consistent modal layout for inventories, streaks, and achievements, lowering cognitive load.
- Clear hierarchy: recent inventories up front, with search/filter/calendar as progressive enhancements instead of required steps.

![Prototype](/10step/feature1_demo.gif)

---

#### Testing & Iteration

From user testing on Feature 1, we heard:

**What worked**
- The “+” menu felt intuitive and familiar.
- New sharing options (streaks, inventories, achievements) were perceived as “fun” and “motivating.”
- Users felt confident performing the tasks without much explanation.

**Pain points**
- Filter and calendar icons were easy to miss.
- Terms like “Inventories” and “Streaks” weren’t instantly clear to all users.
- There was no confirmation feedback after sending a command.

**Refinements**
- Increased size/contrast for the “+”, filter, and calendar icons.
- Added inline microcopy and hints to clarify each command.
- Proposed subtle visual or audio feedback after sharing (e.g., a brief toast), to be implemented at development stage.

---

## Feature 2
### Discoverable Squads – Public Squads & Community Inventories

#### Overview
**Problem:** The Squads tab had a lot of unused space and focused only on private squads. There was no clear way to discover new groups or shared resources, which limited users’ ability to “find their people.”

**Solution:** We introduced a **Discover** experience inside the Squads tab with:
- **Public Squads:** Browseable groups users can join or request access to.
- **Community Inventories:** Shared collections of tips, readings, tools, and resources that anyone can explore.

This turns the Squads tab from a static list into a community hub that broadens support networks while keeping private, invite-only groups intact.

---

#### The Process

##### **Early Wireframes**
We first explored how to use the empty space below the squad list:
- Placing Public Squads as a scrollable list.
- Adding Community Inventories as resource tiles.
- Providing multiple join methods (search, QR code, invite links).

![Wireframe suggestion](/10step/feature2_wireframe.png) <!-- optional placeholder if you export one -->

These early drafts validated that there was enough room within the existing layout to support richer social features without restructuring the whole app.

---

##### **Separating “My Squads” and “Discover”**
Initial concepts mixed private and public squads in a single view. In feedback sessions, users reported feeling overwhelmed and wanted a clearer mental model:
- One place for **my existing groups** (trusted, ongoing support).
- A separate place for **finding new communities**.

We responded by:
- Splitting the interface into two tabs: **My Squads** and **Discover**.
- Keeping My Squads focused on private, invite-only groups.
- Using Discover for Public Squads, Community Inventories, and search.

This reduced clutter and made it easier to “hop back into my squad” vs “go browsing for something new.”

![Wireframe](/10step/feature2_frames.png)  

---

##### **Final Layout**
In the updated Squads tab:
- **Discover** shows a scrollable list of Public Squads at the top and a grid of Community Inventories below.
- Cards include short descriptions, so users can quickly gauge fit before joining.
- Search and filtering options support finding squads by interest, identity, or focus (e.g., meditation, queer support, newcomers).

Before, a large portion of the screen was blank. Now, that space is repurposed as a discovery surface for new support and resources—without changing the core navigation framework users already know.


![Wireframe](/10step/feature2_demo.gif)  

---

#### Testing & Iteration

We tested Feature 2 with 8 participants.

**Objectives**
- Locate and join a squad.
- Explore the Discover tab and Public Squads.
- Browse public Community Inventories.

**What we found**
- Participants rated their comfort with messaging apps 4.75 / 5.
- They preferred discoverable entry points like a dedicated tab, search, or invitations from peers.
- Many wanted to see member lists and recent activity before committing to a new squad.
- All participants completed the core tasks successfully (100% task success).

**Pain points**
- The Quote feature was easy to overlook in early designs.
- There was no clear feedback after joining a squad.
- Shared quotes looked too similar to Public Squads listings, causing visual confusion.

**Refinements**
- Increased contrast and added labels to highlight key features.
- Introduced the idea of badges or subtle cues to confirm a successful join.
- Visually separated quotes from squad cards using spacing, section headers, and styling.

**Future opportunities**
- Support visibility levels (public / restricted / private) for squads.
- Add moderation tools and lightweight content flagging for Community Inventories.
- Allow users to follow squads or inventories and receive digest-style updates.

---

## Feature 3
### Profile & Stats Upgrade – From Numbers to People

#### Overview
**Problem:** The original **Stats** tab was dense and stat-heavy, making it feel more like a dashboard than a social, motivating space. Social actions like “nudging” friends were hidden under multiple taps, and there was little sense of personality or celebration.

![Wireframe](/10step/feature3_oldui.png)  

**Solution:** Reimagine the Stats tab as a **Profile** page:
- Shift focus from raw stats to **social and personal achievements**.
- Surface key actions like nudging, messaging, and celebrating friends.
- Add visual elements (avatars, banners, icons) to make recovery feel more human and less clinical.

---

#### Design Direction

Inspired by apps like Duolingo and other gamified platforms, we sketched and mocked up a Profile page that:
- Uses **large, legible icons** and minimized text.
- Highlights streaks, badges, and recent inventories as primary elements.
- Places quick actions (nudge, message, celebrate) front and center.
- Allows personalization via avatar and banner to support identity and ownership.

![Wireframe](/10step/feature3_wireframe.png)  

---

#### Current Status & Next Steps

Because of timeline constraints, Feature 3 is currently at the **high-fidelity mockup** stage and hasn’t yet gone through formal user testing. Our next steps are to:

- Run usability sessions focused on:
  - Finding a friend’s streak.
  - Sending a nudge from the Profile.
  - Customizing avatar and banner.
  - Congratulating an achievement.
- Collect both quantitative metrics (time on task, success rate) and qualitative feedback (clarity, emotional impact).
- Iterate on icon choices, labels, and hierarchy to ensure accessibility and to avoid triggering or overwhelming users in sensitive contexts.

The long-term goal is for the Profile to become a motivating hub where users can see their own progress and meaningfully support others.

![Wireframe](/10step/feature3_frames.png)  

---

## Key Takeaways & Impact

Across Features 1 and 2, our usability tests with 8 participants each showed **100% task success rates**, confirming that the new flows are learnable and intuitive. At the same time, recurring pain points (low-contrast icons, unclear terminology, missing feedback) highlighted how small details significantly shape user confidence—especially in a context as emotionally charged as recovery.

From a user experience standpoint, the project:
- Turned previously underused UI surfaces (Squads tab, instant commands, stats page) into **social, supportive touchpoints**.
- Introduced recovery-specific mechanics like inventory sharing, streaks, and community inventories without breaking the app’s existing mental model.
- Strengthened support for users who are early in their AA journey and for gender minorities who reported feeling isolated or stigmatized in traditional spaces.

From a process standpoint, we learned that:
- **Short, iterative check-ins** with the client were more effective than a single big reveal.
- Testing at the wireframe stage saved rework and helped align expectations early.
- Designing for a community like AA requires extra care around anonymity, inclusivity, and emotional safety, which should drive UX decisions as much as aesthetics.

---

## Final Thoughts

By refining the UI and introducing key social features, I helped enhance user engagement and the overall experience of My 10th Step. This project strengthened my skills in UI/UX design, feature development, and user-centric thinking.

This has been one of my most rewarding projects yet. At the heart of my design philosophy is the belief that technology should be easy to use and accessible to everyone. In this project, I dove deep into understanding the users through surveys, personas, and usability tests, then translated those findings into concrete, shippable features. This experience deepened my passion for using design thinking and user research to craft meaningful digital experiences that positively impact people's lives—especially in sensitive, high-stakes contexts like recovery support.
