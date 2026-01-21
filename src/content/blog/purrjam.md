---
title: "Website Design - Purrjam"
url: "purrjam"
description: "Designing and coding a static website for a fictional cover band, Purr Jam, to showcase their music, upcoming events, and band members."
pubDate: "Sep 12 2029"
heroImage: "/purrjam/purrjam1.png"
category: "coding"
tags: ["UI/UX","Web Design", "Coding"]
roles: ["UI/UX Designer", "Brand design", "Debugging"]
duration: "2 weeks"
published: true
---

## Project Overview
This project involved designing and developing a website for the cover band *Purr Jam*. The objective was to create a visually engaging, responsive platform that clearly communicates the band’s unique brand identity while ensuring ease of navigation across devices. Leveraging HTML and CSS, I built a static website with a cohesive design that caters to diverse users.

**Live Website:** [View the Live Site](https://annicag.github.io/cs120/project1/homepage.html)

**Key Objectives:**
- Establish a consistent and unique visual identity.
- Enhance user engagement with clear calls-to-action and accessible contact information.
- Ensure responsiveness across various screen sizes from desktop to mobile.

## Design Process

### Brand & Color Development
I developed a color palette that reflects the energy of a live cover band performance:

<div class="palette" aria-label="Color palette">
  <div class="swatch">
    <span class="dot" style="--c:#121212" aria-label="Dark Base #121212"></span>
    <span class="hex">#121212</span>
  </div>

  <div class="swatch">
    <span class="dot" style="--c:#E2E43D" aria-label="Accent #E2E43D"></span>
    <span class="hex">#E2E43D</span>
  </div>

  <div class="swatch">
    <span class="dot" style="--c:#EBEBE6" aria-label="Light Tone #EBEBE6"></span>
    <span class="hex">#EBEBE6</span>
  </div>

  <div class="swatch">
    <span class="dot" style="--c:#313131" aria-label="Secondary Dark #313131"></span>
    <span class="hex">#313131</span>
  </div>
</div>

<style>
  .palette{
    display:flex;
    gap: 22px;           /* tighter row */
    margin: 1rem 0 0;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: flex-start; /* don’t stretch across full width */
  }

  .swatch{
    display:flex;
    flex-direction: column;
    align-items: center;
  }

  .dot{
    width: 56px;         /* large circles */
    height: 56px;
    border-radius: 999px;
    background: var(--c);
    border: 1px solid rgba(0,0,0,.12); /* subtle outline, no shadow */
  }

  .hex{
    margin-top: 10px;
    font-size: 0.9rem;
    letter-spacing: 0.06em;
    opacity: 0.8;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  }
</style>


### User Personas
To create a user-centric design, I defined key personas to understand the needs and frustrations of the audience:

#### Fanatic Fan Frankie
- **Age:** 33  
- **Location:** Suburban New Jersey  
- **Occupation:** Retail Manager  
- **Goals:** Stay updated on band events and quickly access contact details and social media links.  
- **Frustrations:** Disconnected websites without newsletter signups or easily accessible contact info.

#### Concert-Goer Chris
- **Age:** 27  
- **Location:** Dallas, Texas  
- **Occupation:** Graphic Designer  
- **Goals:** Find upcoming concert dates and venues with ease.  
- **Frustrations:** Cluttered designs and non-mobile friendly interfaces.

#### Event Organizer Erin
- **Age:** 45  
- **Location:** Brooklyn, New York  
- **Occupation:** Event Planner  
- **Goals:** Quickly access band background, contact, and booking information.  
- **Frustrations:** Overly artistic designs that obscure essential details.

### Information Architecture & Wireframing
The layout was carefully structured to prioritize clarity and ease of navigation:
- **Home Page:** Features a central call-to-action and a minimalist design to draw users’ attention.
- **Contact Page:** Prominently displays the newsletter sign-up, social media links, and essential contact details.
- **About Page:** Provides background information on the band, their style, and their journey.
- **Events Page:** Lists upcoming shows, venues, and special events with clear, easy-to-read details.

**Placeholder Sketches & Wireframes:**

![Initial Sketch](/purrjam/purrjam_wireframe1.png)
![Wireframe Concept](/purrjam/purrjam_wireframe2.png)
![Wireframe Concept](/purrjam/purrjam_wireframe3.png)
![Wireframe Concept](/purrjam/purrjam_wireframe4.png)
![Storyboard](/purrjam/purrjam_wireframe5.png)


## Final Interface Design

<div class="purr-grid">
  <img src="/purrjam/purr%201.png" alt="Purr 1" loading="lazy" decoding="async" />
  <img src="/purrjam/purr%202.png" alt="Purr 2" loading="lazy" decoding="async" />
  <img src="/purrjam/purr%203.png" alt="Purr 3" loading="lazy" decoding="async" />
</div>

<style>
  .purr-grid{
    display:grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    width: 100%;
    margin: 1rem 0;
    align-items: start;
  }

  .purr-grid img{
    width: 100%;
    height: auto;      /* keeps proportions */
    display: block;    /* removes inline gaps */
  }

  @media (max-width: 700px){
    .purr-grid{
      grid-template-columns: 1fr;
    }
  }
</style>


### Home Page
- **Features:**  
  - Clean and simple interface that encourages user interaction.
  - A centered call-to-action to drive engagement.

  

### Contact Page
- **Features:**  
  - Integrated newsletter sign-up form.
  - Clearly displayed social media links and contact details for immediate access.

  
![layout](/purrjam/purr5.png)

### About Page
- **Features:**  
  - Detailed background information about *Purr Jam*.
  - Visual elements that capture the band’s history and style.
  - A narrative that connects visitors with the band’s journey and artistic vision.

### Events Page
- **Features:**  
  - An organized list of upcoming shows and events.
  - Easy-to-navigate schedule with dates, venues, and additional details.
  - Visual cues and filters to help users quickly find relevant event information.

## Conclusions
This project highlights my ability to combine strong branding with functional design. By developing detailed user personas, creating an effective color scheme, and structuring a responsive layout that includes dedicated pages for home, contact, about, and events, I successfully delivered a website that not only meets technical requirements but also provides an engaging and accessible user experience. This experience solidified my commitment to user-centric design and responsive web development.