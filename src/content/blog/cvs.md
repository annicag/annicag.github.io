---
title: "CVS App Redesign"
pitch: "Accessible Mobile App Redesign"
url: "cvs"
description: "Redesigning the CVS mobile app savings page to make it more user-friendly and accessible to a wider audience."
pubDate: "Sep 12 2022"
thumbnail: "/cvs/cvs0.png"
heroImage: "/cvs/cvs0.png"
category: "design-web"
tags: ["UI/UX", "Case Study"]
roles: ["UI/UX Researcher", "UI/UX Designer"]
duration: "1 week"
featured: false
published: true
---

## Project Overview

### Mission
The goal of this project was to improve the usability of the savings tab in the CVS mobile rewards app. By focusing on simplifying navigation, enhancing readability, and addressing accessibility, I aimed to create a design that is intuitive and inviting while aligning with CVS’s brand identity. Recognizing that users often access the app while on the go, I prioritized a seamless, frustration-free experience that balances efficiency with enjoyment.

### Quick Links
- [Research](#research)
- [Design Process](#design-process)
  - [Design Modification](#design-modification)
  - [Innovative Redesign](#innovative-redesign)

---

## Research

### User Research & Key Insights

#### Methodologies
- User interviews
- Online surveys
- Usability testing sessions

#### Key Findings
1. **Navigation Confusion:** Users found it challenging to locate key features.
2. **Outdated Visuals:** The design felt cluttered and visually overwhelming.
3. **Inefficient Task Completion:** Core tasks, such as accessing deals, took longer than expected.

#### Core Insight
Many users access the app while at CVS stores and in a rush. The savings tab's dense and text-heavy layout hindered quick task completion, leading to frustration. To address this, I identified that:
- Essential actions should be clear and immediately accessible.
- The interface needed decluttering to streamline usability.

### User Personas
<div class="carousel-wrapper">
  <button class="carousel-arrow prev" aria-label="Previous">&lsaquo;</button>

  <div class="carousel-track" id="persona-carousel">
    <img src="/cvs/cvs_persona1.png" alt="Persona: On-the-go Shopper">
    <img src="/cvs/cvs_persona2.png" alt="Persona: Busy Parent">
    <img src="/cvs/cvs_persona3.png" alt="Persona: Bargain Hunter">
  </div>

  <button class="carousel-arrow next" aria-label="Next">&rsaquo;</button>
</div>

<div class="carousel-dots" id="persona-dots"></div>

<script>
  (function() {
    const track = document.getElementById('persona-carousel');
    const slides = Array.from(track.children);
    const total = slides.length;
    let currentIndex = 0;

    const prevBtn = document.querySelector('.carousel-arrow.prev');
    const nextBtn = document.querySelector('.carousel-arrow.next');
    const dotsContainer = document.getElementById('persona-dots');

    // Create dots
    slides.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.dataset.index = i;
      dot.addEventListener('click', () => scrollToIndex(i));
      dotsContainer.append(dot);
    });
    const dots = Array.from(dotsContainer.children);

    function updateDots(idx) {
      dots.forEach(d => d.classList.toggle('active', d.dataset.index == idx));
    }

    function scrollToIndex(idx) {
      const slide = slides[idx];
      const offset = slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
      track.scrollTo({ left: offset, behavior: 'smooth' });
      currentIndex = idx;
      updateDots(idx);
    }

    prevBtn.addEventListener('click', () => {
      const newIndex = (currentIndex - 1 + total) % total;
      scrollToIndex(newIndex);
    });

    nextBtn.addEventListener('click', () => {
      const newIndex = (currentIndex + 1) % total;
      scrollToIndex(newIndex);
    });

    // Keep currentIndex in sync if user swipes manually
    let isScrolling;
    track.addEventListener('scroll', () => {
      window.clearTimeout(isScrolling);
      isScrolling = setTimeout(() => {
        const trackCenter = track.scrollLeft + track.clientWidth/2;
        let closest = 0, minDiff = Infinity;
        slides.forEach((s, i) => {
          const slideCenter = s.offsetLeft + s.clientWidth/2;
          const diff = Math.abs(trackCenter - slideCenter);
          if (diff < minDiff) {
            minDiff = diff; closest = i;
          }
        });
        if (closest !== currentIndex) {
          currentIndex = closest;
          updateDots(closest);
        }
      }, 100);
    });

    // Initialize
    scrollToIndex(0);
  })();
</script>



### Current UI Analysis

![Current UI Analysis](/cvs/cvs_investigate.png)

#### Strengths
- Professional design aligned with CVS branding.
- Consistent color palette and typography foster trust.

#### Areas for Improvement
- **Clutter:** Excessive text and redundant information overwhelm users.
- **Inefficiencies:** Repeated buttons and unclear navigation paths create friction.

---

## Design Process

### Approach
I explored two distinct design solutions:
1. **Design Modification:** Focused on resolving key pain points while maintaining the current CVS interface.
2. **Innovative Redesign:** Reimagined the user experience from the ground up to deliver a fresh, modern interface.

### Design Modification

![Design Annotated](/cvs/cvs_investigate.png)

#### Improvements
- Simplified navigation by reorganizing key actions.
- Reduced redundant elements for a cleaner, less cluttered layout.
- Enhanced readability by adjusting text hierarchy and spacing.

<table>
  <tr>
    <th style="text-align:center;">Before</th>
    <th style="text-align:center;">After</th>
  </tr>
  <tr>
    <td style="text-align:center;">
      <div style="height:800px; overflow:hidden; display:flex; align-items:center; justify-content:center;">
        <img src="/cvs/cvs_modify2.png" alt="Before Modification" style="height:100%; width:auto;"/>
      </div>
    </td>
    <td style="text-align:center;">
      <div style="height:800px; overflow:hidden; display:flex; align-items:center; justify-content:center;">
        <img src="/cvs/cvs_modify1.png" alt="After Modification" style="height:100%; width:auto;"/>
      </div>
    </td>
  </tr>
</table>

### Innovative Redesign
#### Ideation
![Innovative Redesign](/cvs/cvs_wireframe.png)

#### Final Design
![Innovative Redesign](/cvs/cvs_innovation.png)

#### Key Features
- **Streamlined Navigation:** Clear pathways for accessing deals and rewards.
- **Decluttered Interface:** Minimized distractions to improve task efficiency.
- **Modern Aesthetic:** Updated visuals to create a fresh, user-friendly design.
- **Accessibility Enhancements:** Inclusive design elements to accommodate diverse user needs.

### Outcome
The innovative redesign directly addresses user pain points by simplifying task flows and creating a visually appealing interface. This solution ensures that users, especially those in a hurry, can navigate the app effortlessly while reinforcing CVS’s commitment to user satisfaction.

![Mobile Screens](/cvs/cvs_phones.png)

---

## Conclusion

The CVS app redesign demonstrates my ability to:
- Conduct thorough user research to uncover actionable insights.
- Address specific user pain points with targeted design solutions.
- Balance usability, aesthetics, and brand consistency.

By delivering a more intuitive and accessible experience, this project highlights my skills in user-centered design and my commitment to improving everyday digital tools.