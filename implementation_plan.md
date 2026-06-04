# Implementation Plan - Unique Glassmorphic Design with Floating Navigation

This plan details the overhaul of **Veluru Chandrasekhar's** portfolio to build a premium, unique, dark-themed glassmorphism interface, highlight 3+ years of experience with AI tools, fix the resume download functionality, and replace the traditional top navigation bar with a unique floating glassmorphic bottom dock navigation.

## Proposed Layout Changes

### 1. Navigation System (Unique Dock Style)
- **REMOVE** the traditional top navigation bar banner.
- **ADD** a floating, glassmorphic **Bottom Navigation Dock** (similar to macOS/iOS dock or premium mobile apps).
- It will float at the bottom center of the screen, featuring glassmorphic blur, modern glow outlines, tooltips, and interactive micro-animations.
- Items: About, Skills, Experience, Projects, Contact.

### 2. Premium Design System (Aesthetics)
- **Dark Mode by Default**: Obsidian/slate background (`#050811` to `#0d1527`) with a faint grid texture and radial glowing blobs moving in the background.
- **Glassmorphism everywhere**: Sections and cards with high blur (`backdrop-filter: blur(20px)`), glowing borders, and drop shadows.
- **Dynamic Mouse Glow**: A radial gradient glow following the cursor location to make the interface feel alive.
- **Typography**: Sleek geometric font (Outfit or Inter) from Google Fonts.

### 3. AI Tools Experience (3+ Years)
- Refocus the portfolio from a learner profile to a professional profile with **3+ years of experience in AI Tools Integration, Agentic Workflows, and Full-Stack Development**.
- Update content to feature LLMs (OpenAI, Claude, Gemini), LangChain, vector databases (Chroma/Pinecone), RAG architectures, and AI automation.

### 4. Resume Feature
- A new interactive file [resume.html](file:///c:/Users/sudha/Downloads/protofolio1-main/protofolio1-main/resume.html) that displays a high-end printable version of the resume.
- Let the "Download Resume" button link to this interactive CV and trigger `window.print()` automatically so the user can easily "Save as PDF" with perfect styling.
- Create a clean PDF placeholder `resume.pdf` in the workspace to act as a direct download.

---

## Proposed Changes

### Configuration and Assets
#### [NEW] [resume.html](file:///c:/Users/sudha/Downloads/protofolio1-main/protofolio1-main/resume.html)
- A print-optimized, clean HTML resume matching the new design guidelines.

### Frontend Components
#### [MODIFY] [index.html](file:///c:/Users/sudha/Downloads/protofolio1-main/protofolio1-main/index.html)
- Clean up the HTML structure and remove old style block.
- Replace the `nav` section with a bottom-floating `<nav class="floating-dock">`.
- Update section contents (Hero, Stats, About, Skills, Projects, Contact) for 3 years of AI tools experience.
- Link the new stylesheet and script.

#### [MODIFY] [style.css](file:///c:/Users/sudha/Downloads/protofolio1-main/protofolio1-main/style.css)
- Implement variables for the HSL-based glow colors.
- Write the styles for the background grid, radial moving mesh, and interactive mouse-glow circle.
- Write custom CSS for the floating bottom navigation dock, glass cards, hover highlights, and fluid responsive layouts.

#### [MODIFY] [script.js](file:///c:/Users/sudha/Downloads/protofolio1-main/protofolio1-main/script.js)
- Add mouse-move listeners to position the background cursor glow element.
- Implement a custom typing text animation for the hero title.
- Handle active navigation updates in the bottom dock when scrolling.

---

## Verification Plan

### Manual Verification
- Verify the website runs locally.
- Test scrolling to see the floating bottom dock lock active states perfectly.
- Move the cursor to verify the radial glow trail is smooth and visible.
- Click "Download Resume" to check if the printable resume works out-of-the-box.
