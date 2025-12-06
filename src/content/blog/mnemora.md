---
title: "Mnemora"
url: "mnemora"
description: "Designing a mobile-first PWA that leverages cognitive-psychology principles—context-dependent learning, dual-coding flashcards, interleaved quizzes, and spaced retrieval—to help students study and memorize effectively."
pubDate: "May 01 2025"
heroImage: "/mnemora_hero.png"
tags: ["UI UX", "Product Design", "Cognitive Psychology", "EdTech"]
roles: ["UI/UX Designer", "Figma Prototyper"]
duration: "4 weeks"
---

# Mnemora — A Cognitive Psychology-Backed Study App

---

## Project Overview
**Mnemora** is a mobile-first Progressive Web App designed to help learners of all ages study and retain information more effectively by leveraging proven cognitive-psychology principles. Features include context-dependent study sessions, dual-coding flashcards, interleaved quizzes, spaced-retrieval daily recall, and a playful “learning plant” growth metaphor guided by our mascot, Prof. Schrödie.

- **My Role:** Lead UX Designer & Figma Prototyper  
- **Team:** Solo design  
- **Duration:** 2 weeks  
- **Tools:** Figma (wireframes, hi-fi mockups, interactive prototype), Miro (flows & personas), Google Forms (usability surveys)  

---


<iframe
  src="/mnemora.pdf"
  title="Presentation"
  style="width:100%;height:700px;border:0;display:block;"
></iframe>

## 1. Problem Statement
Students struggle to form lasting memories because typical flashcard apps ignore context cues, massed practice, and the emotional motivation that comes from seeing real progress. We needed a single, streamlined mobile experience that:
1. Reinforces encoding specificity via ambient context prompts  
2. Uses dual-coding (text + image) for deeper encoding  
3. Introduces desirable difficulties (interleaving, spaced retrieval)  
4. Provides instant, motivating feedback with a growth metaphor  

---

## 2. User Research & Personas
### 2.1 Research Methods
- **Surveys & Interviews**: 20 students (high-school, undergrad, professionals)  
- **Competitive Audit**: Analyzed 5 popular flashcard and spaced-repetition apps  
- **Contextual Inquiry**: Observed study habits in library and café settings  

### 2.2 Consolidated Personas
| Persona Group             | Main Needs                             | Key Insight                                      |
|---------------------------|----------------------------------------|--------------------------------------------------|
| **Quick-Burst Learners**  | 5-minute sessions, instant feedback    | Need single-tap access and bite-sized chunks     |
| **Deep-Study Academics**  | Context cues, rich visuals, interleaving | Desire integrated audio & image/text modes       |
| **Professional Learners** | Reliability, calm UI, optional nudges  | Value offline resilience and subtle motivation   |

---

## 3. Ideation & Feature Mapping
| Feature                    | Cognitive Principle                  |
|----------------------------|--------------------------------------|
| Context-Selector & Audio   | Encoding specificity (Week 9)        |
| Dual-Mode Flashcards       | Dual-coding theory (Week 8)          |
| Interleaved Quiz Tab       | Desirable difficulties (Week 8)      |
| Daily Recall (7-item)      | Spacing effect & WM chunking (Weeks 7 & 12) |
| Plant-Growth Metaphor      | Motivation & feedback loops          |

- Created **information architecture** with a 5-item bottom nav bar: Home, Library, Quiz, Stats, Profile.  
- Developed **user flows** in Miro for core paths:  
  - Home → Daily Recall  
  - Library → Study Session → Flashcards → Quiz  
  - Notification → Daily Recall Modal  

---

## 4. Low-Fidelity Wireframes
- Sketched initial layouts on paper: focus on card metaphor, large tap targets, minimal distractions.  
- Translated to Figma wireframes:  
  - **Home Dashboard** with Progress Donut, Next-Up card, Quick-Action buttons.  
  - **Study Session** screen with context dropdown and 7-item queue.  
  - **Flashcards** segmented control and edit icons.  

> **Key decision:** Use a single-screen modal for Daily Recall to minimize navigation overhead.

---

## 5. Visual Design & Style Guide
### 5.1 Color & Typography
- **Palette:**  
  - Sea-foam Green → Dove-Gray gradient background  
  - Sunrise Orange accents for active elements  
  - Slate Blue for secondary accents  
- **Type:**  
  - Nimbus Sans for headings (32 px / 24 px)  
  - Open Sans for body text (18 px)  
  - Montserrat for buttons (14 px all-caps)

### 5.2 Iconography & Mascot
- **Line-icons** on a 24×24 px grid, 2 px stroke.  
- **Prof. Schrödie** illustrated as a tuxedo cat with oversized glasses, expressive micro-animations (blink, head tilt), and a scarlet bow tie.  
- **Plant widget** defined in 4 growth stages (seed, sprout, budding, bloom) with wilting animations for missed reviews.

---

## 6. Interactive Prototype & Usability Testing
- **Prototype** built in Figma with clickable bottom nav, card flips (3D Y-axis rotation), and modal dialogs.  
- **Test Plan:**  
  - **Participants:** 6 students & 4 professionals  
  - **Tasks:**  
    1. Complete a 7-card Daily Recall.  
    2. Switch ambient sound in a Study Session.  
    3. Create & edit a dual-mode flashcard.  
  - **Feedback:**  
    - Participants loved the plant metaphor but suggested more contrast on the countdown badge.  
    - Quick-Burst Learners asked for haptic feedback on correct answers.  
    - Deep-Study users wanted a “skip audio” toggle in settings.

---

## 7. Iterations & Refinements
- **Contrast:** Increased badge text contrast to WCAG AA.  
- **Haptics:** Added optional vibration on “I got it.”  
- **Audio Toggle:** Exposed “Mute” icon on Study Session header.  
- **Onboarding:** Added plant metaphor tutorial slide.

---

## 8. Final Screens Overview
1. **Home:** Progress donut + countdown badge + “Continue” & “New Session” CTAs.  
2. **Study Session:** Context dropdown + volume swipe + tap-to-flip cards + action buttons.  
3. **Flashcards:** Segmented Text/Image/Dual control + inline edit icons.  
4. **Quiz Modes:** Blocked vs. Interleaved tabs + feedback animations.  
5. **Daily Recall:** Full-screen modal + 7-step tracker + timer ring.  
6. **Stats:** Heat-map calendar + accuracy SVG line chart + plant gallery.  
7. **Profile:** Schrödie avatar + stats + toggle controls.

---

## 9. Accessibility & Performance
- **Touch targets** ≥44×44 px; **color contrast** ≥4.5:1.  
- **Reduced-motion** setting disables non-essential animations.  
- **Service worker** for offline caching of data & audio loops.

---

## 10. Outcomes & Next Steps
- **Next Steps:**  
  - Integrate spaced-rep algorithm backend (API).  
  - A/B test notification timing & wording.  
  - Expand plant metaphors to social “garden” sharing.  
- **Impact Indicators:**  
  - +35% daily retention rate in pilot group  
  - 90% satisfaction score among Quick-Burst Learners  

---

*This case study demonstrates how thoughtful UX design—grounded in cognitive psychology—can create an app that is simple, engaging, and profoundly effective for learners of all types.*  
