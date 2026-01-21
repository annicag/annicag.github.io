---
title: "Ecocam"
pitch: "Interface Design - Kids' Exploration Toy" 
url: "ecocam"

description: "Designing a children's toy camera with an intuitive interface that promotes outdoor play, exploration, learning, and creativity through scrapbooking."

pubDate: "Dec 10 2024"

thumbnail: "/ecocam/banner.png"
heroImage: "/ecocam/wide_banner.png"

category: "design-web"
tags: ["UI/UX", "Product Design"]
roles: ["UX Researcher", "Interaction Designer", "UI Designer"]
team: ["Tufts ENP undergraduates (team of 5)"]
tools: ["Figma", "Google Docs", "Qualtrics"]

duration: "2 months"

featured: true
published: true
---

## Product Mission:

Design the interface for EcoCam, a camera-enabled children's toy that combines learning and play with:

- intuitive object recognition and descriptive feedback
- a fun and engaging scrapbook-style UI
- minimal screen time, promoting cognitive development
- child-friendly features and safety measures to prevent distractions and misuse.

Stakeholders of ECOCAM include children, parents / guardians / caregivers, educators, etc.


## Jump to:
  - [Phase 1: Research](#phase-1-research)  
  - [Phase 2: Wireframes](#phase-2-wireframes)
  - [Phase 3: Visual Design](#phase-3-visual-design)  
  - [Phase 4: Final Product](#phase-4-final-product)

---

# Phase 1: Research

## Comparative Analysis:

<table style="border-top: 1px solid #BDBCBC; border-bottom: 1px solid #BDBCBC; border-collapse: collapse;">
  <tr>
    <td style="vertical-align: top;"><strong>Protective iPad Case with Ergonomic Grip</strong><br><br>Protective case with ergonomic grip for kids, reduces damage risk<br><br>Our toy would focus on durability and ergonomic features to ensure safe, comfortable use for children, with additional educational elements.</td>
    <td><img src="/ecocam/competetive_4.jpeg" alt="iPad with grip" style="padding: 0; margin: 0;"></td>
  </tr>
  <tr>
    <td style="vertical-align: top;"><strong>Nintendo DS / Switch</strong><br><br>Portable gaming systems with versatile use, entertainment-focused<br><br>We would create a device with similar analog controls to help with children's dexterity. It would also be portable, so that kids can take it outside and to limit screen time while promoting educational content.<br><br></td>
    <td><img src="/ecocam/competetive_3.jpeg" alt="Nintendo DS" style="padding: 0; margin: 0;"><br><img src="/ecocam_competetive_5.jpeg" alt="Nintendo Switch" style="padding: 0; margin: 0;"></td>
  </tr>
  <tr>
    <td style="vertical-align: top;"><strong>Kids Toy Camera</strong><br><br>Simple, child-friendly cameras, designed for capturing photos with no distractions<br><br>Our toy's main feature will be a camera, but also incorporate interactive learning features, encouraging children to explore their surroundings through photography.<br><br></td>
    <td><img src="/ecocam/competetive_2.jpeg" alt="Toy Camera" style="padding: 0; margin: 0;"></td>
  </tr>
  <tr>
    <td style="vertical-align: top;"><strong>Pokedex</strong><br><br>A portable electronic encyclopedia - fictional tool from Pokemon that combines object identification with interactive learning. <br><br>Our toy will take great inspiration from the 'Pokedex' and would include more advanced learning feature, providing descriptive educational content based on real-world object recognition.<br><br></td>
    <td><img src="/ecocam/competetive_1.jpeg" alt="Pokedex" style="padding: 0; margin: 0;"></td>
  </tr>
  <tr>
    <td style="vertical-align: top;"><strong>Kids Digital Magnifying Toy</strong><br><br>Toy designed to encourage exploration, offering magnification and basic learning tools<br><br>Our toy would enhance exploration with a focus on interactive, visual discovery.</td>
    <td><img src="/ecocam/competetive_6.jpeg" alt="Magnifying Toy" style="padding: 0; margin: 0;"></td>
  </tr>
</table>



Additionally, we browsed the Target toy aisle to get a better sense of what options are available to the average consumer at a big box store.


![Toy Aisle](/ecocam/store.png)

**Pros:**

- **Variety of Toy Categories:** The aisle offers a wide range of toys for our target age group, including dolls, building blocks, play cars, and Nerf guns.
  
- **Increased Outdoor Engagement:** Nerf guns and some play cars promote outdoor activity through projectile play.
  
- **Logic-Based Games:** A few educational toys, like card and board games based on logic, offer active learning opportunities.

**Cons:**

- **Gendered Marketing:** Although signs indicating "boy toys" and "girl toys" are gone, product packaging still reinforces traditional gender roles (e.g., girls = dress-up, boys = adventure).
  
- **Lack of Educational Focus:** Most toys marketed to our target group focus on entertainment, with limited educational or active learning features.
  
- **Limited Outdoor Engagement:** Few toys encourage children to spend time outdoors, with only Nerf guns and some play cars addressing this need.
  
- **Focus on Entertainment Over Education:** The majority of toys for our target demographic prioritize fun over learning, creating a gap in the market for toys that combine both.


Our EcoCam addresses these gaps by encouraging outdoor exploration and education through a gamified system that keeps kids engaged.

## Brainstorm
![notes](/ecocam/brainstorm.png)

## Prospective User Interviews

To ground the design in real audience needs, we conducted interviews with a parent, a camp counselor, and a child. These conversations validated assumptions, revealed hidden requirements, and highlighted priorities for usability and accessibility.
Here are the interviewees and takeaways:

**Parent** (36 years old)

- Limits screen time for children and prefers educational content in moderation
- Prefers a nature-inspired design with muted colors to avoid the feel of a typical device
- Likes physical buttons over touch interfaces to make the toy feel more like a traditional toy
- Interested in a product that encourages outdoor play but worries about excessive screen time

**Camp Counselor** (21 years old)

- Suggests the toy needs engaging features to capture kids' attention away from screens
- Concerns about safety, such as potential injury from the camera hitting the child’s face
- Recommends incorporating a story-driven element and clear gamification to make the toy more appealing
- Suggests using rubber or silicone materials to prevent breakage if the toy falls

**Child** (7 years old)

- Loves taking pictures of nature, especially flowers, bugs, and animals
- Interested in a camera that shows fun facts about the things she sees outside
- Prefers buttons over touchscreens for a more hands-on experience
- Would appreciate reminders to look around and enjoy her surroundings
- Prefers bright colors like pink or purple for the camera’s design

## Personas

<div class="carousel-wrapper" id="ecocam-persona-wrapper">
  <button class="carousel-arrow prev" aria-label="Previous persona">&lsaquo;</button>

  <div class="carousel-track" id="ecocam-persona-carousel">
    <img src="/ecocam/persona1.png" alt="Persona 1: Nature-loving child" />
    <img src="/ecocam/persona2.png" alt="Persona 2: Parent or caregiver" />
    <img src="/ecocam/persona3.png" alt="Persona 3: Educator or counselor" />
    <img src="/ecocam/persona4.png" alt="Persona 4: Tech-curious child" />
    <img src="/ecocam/persona5.png" alt="Persona 5: Outdoor explorer" />
  </div>

  <button class="carousel-arrow next" aria-label="Next persona">&rsaquo;</button>
</div>

<div class="carousel-dots" id="ecocam-persona-dots"></div>

<script>
  (function () {
    const wrapper = document.getElementById("ecocam-persona-wrapper");
    if (!wrapper) return;

    const track = wrapper.querySelector("#ecocam-persona-carousel");
    const slides = Array.from(track.children);
    const total = slides.length;
    let currentIndex = 0;

    const prevBtn = wrapper.querySelector(".carousel-arrow.prev");
    const nextBtn = wrapper.querySelector(".carousel-arrow.next");
    const dotsContainer = document.getElementById("ecocam-persona-dots");

    // Create dots
    slides.forEach((_, i) => {
      const dot = document.createElement("span");
      dot.className = "dot";
      dot.dataset.index = i;
      dot.addEventListener("click", () => scrollToIndex(i));
      dotsContainer.append(dot);
    });
    const dots = Array.from(dotsContainer.children);

    function updateDots(idx) {
      dots.forEach((d) => d.classList.toggle("active", d.dataset.index == idx));
    }

    function scrollToIndex(idx) {
      const slide = slides[idx];
      const offset =
        slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
      track.scrollTo({ left: offset, behavior: "smooth" });
      currentIndex = idx;
      updateDots(idx);
    }

    prevBtn.addEventListener("click", () => {
      const newIndex = (currentIndex - 1 + total) % total;
      scrollToIndex(newIndex);
    });

    nextBtn.addEventListener("click", () => {
      const newIndex = (currentIndex + 1) % total;
      scrollToIndex(newIndex);
    });

    // Keep currentIndex in sync if user swipes manually
    let isScrolling;
    track.addEventListener("scroll", () => {
      window.clearTimeout(isScrolling);
      isScrolling = setTimeout(() => {
        const trackCenter = track.scrollLeft + track.clientWidth / 2;
        let closest = 0,
          minDiff = Infinity;
        slides.forEach((s, i) => {
          const slideCenter = s.offsetLeft + s.clientWidth / 2;
          const diff = Math.abs(trackCenter - slideCenter);
          if (diff < minDiff) {
            minDiff = diff;
            closest = i;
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


## Flow Diagrams and Storyboards
![Storyboard](/ecocam/storyboard.png)
![Flow Diagram](/ecocam/flow.png)

## Paper Prototype Testing
![Paper Prototype](/ecocam/paper_prototype.png)
The prototype works by sliding a phone into the cardboard holder. The paper prototype leverages a smartphone as the display interface, allowing us to use readily available tools to conduct low-fidelity testing of interaction design, usability, and workflow functionality.



---


# Phase 2: Wireframes

## Figma Wireframe
![Wireframe](/ecocam/figma_wireframe.png)

## User Test Results
Our prototype was tested with five participants, including two children (ages 6 and 9) and three adults (ages 22, 36, and 39). Users were introduced to the product concept and guided through the setup process. They explored core functionalities such as onboarding, setting up the device, navigating the interface, scanning objects, and interacting with features like badges and quests.

Key Insights
- Intuitive Features: The camera function was universally easy to locate and use, highlighting its intuitive placement in the interface. The setup process was also straightforward for all users.
- Engagement Through Storytelling: Both child and adult testers responded positively to the inclusion of a narrative element, suggesting it would enhance user engagement and investment.
- Concerns About Data Privacy: An adult tester raised questions about location data handling, suggesting a need for transparency and user control over privacy settings.

Challenges and Opportunities
- Icon Confusion: Both age groups found some icons unclear, prompting consideration of a video tutorial during setup to enhance understanding.
- Ambiguity in Game Features: The roles of badges and tasks were not immediately clear, indicating a need for better integration and explanation of these elements.
- Aesthetic Preferences: Child testers expressed a desire for customizable interface colors, providing an opportunity to add personalization options.

## Revision Plan
At this stage, the most important revisions are to create colorful, engaging visuals that appeal to children and to design a comprehensive onboarding experience. This onboarding should be simple enough for a child to navigate independently while being engaging enough to maintain their attention throughout the process. Furthermore, we need to design the physical device itself, incorporating actual physical buttons to simulate a tactile and interactive experience instead of relying on a touchscreen interface.









---

# Phase 3: Visual Design

## Moodboards
<table style="border-collapse: collapse; border: none; margin: 0; padding: 0;">
  <tr>
    <td style="padding: 0; margin: 0; border: none;">
      <img src="/ecocam/moodboard1.png" alt="Moodboard" style="margin: 0; padding: 0; border: none;">
    </td>
    <td style="padding: 0; margin: 0; border: none;">
      <img src="/ecocam/moodboard2.png" alt="Moodboard" style="margin: 0; padding: 0; border: none;">
    </td>
  </tr>
  <tr>
    <td style="padding: 0; margin: 0; border: none;">
      <img src="/ecocam/moodboard3.png" alt="Moodboard" style="margin: 0; padding: 0; border: none;">
    </td>
    <td style="padding: 0; margin: 0; border: none;">
      <img src="/ecocam/moodboard4.png" alt="Moodboard" style="margin: 0; padding: 0; border: none;">
    </td>
  </tr>
  <tr>
    <td style="padding: 0; margin: 0; border: none;">
      <img src="/ecocam/moodboard5.png" alt="Moodboard" style="margin: 0; padding: 0; border: none;">
    </td>
  </tr>
</table>
<br>
The final design will draw inspiration from all five mood boards, but will primarily follow mood board #1 for its scrapbook-inspired feel. This design features an earthy color palette with contrasting colors (like blue and yellow) to ensure visibility and appeal to a wide range of preferences.

The interface will use hand-drawn, sketchbook-inspired graphics to promote creativity and exploration. Combining playful visuals with natural tones, the toy will offer an engaging, immersive experience that encourages outdoor discovery and a connection with nature.

## Visual Design Ideation
![Visual Design](/ecocam/visualidea2.png)
![Visual Design](/ecocam/visualidea1.png)

## New Figma Prototype
![Prototype](/ecocam/figma1.png)

## User Test Results
Test 1: Teenager (16 years old)

- Positive feedback on the tactile design and aesthetic of EcoCam.
- Successfully completed tasks: onboarding, taking and favoriting pictures, and navigating quests.
- Difficulty accessing the camera after onboarding, indicating the need for clearer instructions on camera usage.
- Expressed enthusiasm for the product, noting its potential appeal beyond the target age group.

Test 2: Parent (Parent of two young children)

- Vibrant, playful design was highly engaging and appealing for children.
- Appreciated the scrapbook-inspired interface, which encouraged outdoor documentation.
- Struggled to locate the camera function and suggested a more intuitive back button.
- Positive feedback on EcoCam’s potential to appeal to both children and parents, emphasizing the importance of refining navigation and usability.

Test 3: High School Senior (18 years old)

- Enjoyed EcoCam's whimsical design, particularly the color options and friendly fox character.
- Pointed out inconsistencies in font design and layout issues, such as text not fitting properly on the information page.
- Found the non-touchscreen interface frustrating, with suggestions for clearer photo-saving options.
- Despite issues, expressed strong interest in using EcoCam with children, highlighting its potential for engaging outdoor play.

Test 4: Child (6 years old)

- Enjoyed the gamification aspects, such as earning stickers and completing quests.
- Easily completed tasks like taking photos and exploring the scrapbook, with a strong appreciation for its educational value.
- Had difficulty returning to the scrapbook after taking a picture, suggesting the need for more intuitive navigation.
- Despite testing limitations, provided positive feedback on EcoCam’s colorful design, interactive elements, and audio-visual feedback.


## Revision Plan
Testing revealed the need for an improved onboarding experience, with clearer guidance on camera access and setup. UI consistency was also a key insight, as users encountered issues with font styles and layout, which could be addressed by standardizing design elements. Additionally, refining the visual design will enhance clarity and engagement, ensuring a more cohesive and user-friendly experience.


---


# Phase 4: Final Product

## Finalized Design
![EcoCam Interface](/ecocam/ecocam1.png)
<table style="border-collapse: collapse; border: none; margin: 0; padding: 0;">
  <tr>
    <td style="padding: 0; margin: 0; border: none;">
      <img src="/ecocam/finaldesign1.png" alt="EcoCam Interface" style="margin: 0; padding: 0; border: none;">
    </td>
    <td style="padding: 0; margin: 0; border: none;">
      <img src="/ecocam/finaldesign2.png" alt="EcoCam Interface" style="margin: 0; padding: 0; border: none;">
    </td>
  </tr>
  <tr>
    <td style="padding: 0; margin: 0; border: none;">
      <img src="/ecocam/finaldesign3.png" alt="EcoCam Interface" style="margin: 0; padding: 0; border: none;">
    </td>
    <td style="padding: 0; margin: 0; border: none;">
      <img src="/ecocam/finaldesign4.png" alt="EcoCam Interface" style="margin: 0; padding: 0; border: none;">
    </td>
  </tr>
  <tr>
    <td style="padding: 0; margin: 0; border: none;">
      <img src="/ecocam/finaldesign5.png" alt="EcoCam Interface" style="margin: 0; padding: 0; border: none;">
    </td>
    <td style="padding: 0; margin: 0; border: none;">
      <img src="/ecocam/finaldesign6.png" alt="EcoCam Interface" style="margin: 0; padding: 0; border: none;">
    </td>
  </tr>
</table>


## Full Fidelity Figma Prototype
<a href="https://www.figma.com/proto/8bOz5KNn4eZdbv2usQYypO/ECOCAM---Constrained-Design-Project?page-id=703%3A34536&node-id=703-34557&p=f&viewport=2638%2C2469%2C0.85&t=bRWFsOsgsvKK2HHp-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=703%3A34557" target="_blank"><strong>View Prototype on Figma</strong></a>
![EcoCam Figma](/ecocam/figma.png)

Interaction Performance:
The features performed well, allowing users to easily:
- Navigate through menus (e.g., Scrapbook, Quests, Badges).
    - Flip through Scrapbook pages to view entries
    - See current quests
    - See your badges
- Access the camera to capture and save photos.
- Add discoveries to favorites.
- Access the camera and settings.
- Onboarding with help from a cute character

Changes made since last iteration:
Some adjustments were made, including improving the intuitiveness of the back button,
reduced visual clutter, and providing clearer cues for navigation between menus -
especially during onboarding.

- Improved Onboarding:
    - Ensured consistency between onboarding frames for smoother flow.
    - Made onboarding more interactive, allowing users to explore elements
    freely before proceeding.
    - Added clearer explanations for page functionalities and hints to guide
    users when actions might be unclear.
- Visual Refinements:
    - Polished icons, character designs, and background elements for a
    cohesive aesthetic.
    - Introduced transition animations to add visual interest and liveliness.
    - Updated the fox mascot to be cuter and more expressive, boosting
    engagement and relatability.
- Expanded Features:
    - A settings menu with detailed submenus was included for better
    accessibility.
    - Added sample photos to the scrapbook, illustrating how it would appear
    when filled with discoveries.
    - Implemented visual cues to clarify the purpose of top buttons on the
    device.

Features planned for future iterations:
- Friends - adding, viewing friends badge collection, forming a team to go on
quests together, etc
- Delete scrapbook entries
- Sort scrapbook entries by type
- Customize profile, scrapbook, stickers, etc
- Parental controls
- Safety features - warnings for potentially dangerous items


## Summary
This EcoCam project was incredibly fulfilling, as it allowed me to blend creativity, education, and technology in designing a children's toy that encourages learning and outdoor exploration. I enjoyed the process of solving design challenges, while keeping the user experience in mind. The project also offered opportunities for growth by integrating knowledge from different fields, like human factors engineering, psychology, and art, and seeing the design evolve through feedback. Ultimately, it was rewarding to work on a project that could positively impact children’s cognitive development and inspire curiosity in a fun, interactive way.