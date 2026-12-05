# Bhavya N — Haute Couture Editorial Portfolio

An exact visual and interactive replica of the luxury editorial landing page design, customized specifically for **Bhavya N**.

---

## 🌟 Visual Replication Breakdown

Based on the reference editorial design (*Tim Cook / Editorial Collection*):

| Element | Inspiration Design | Bhavya N Portfolio Replica |
| :--- | :--- | :--- |
| **Color Palette** | Warm editorial paper cream (`#F4F2EE`), Jet Black (`#000000`), Subtle Muted Text (`#8E8A85`) | Identical warm paper aesthetic with subtle film grain texture |
| **Top Logo** | `ausi` in bold Didone high-contrast serif typography | `ausi` with accompanying `bhavya n` subtitle |
| **Search Bar** | "Search" label + white circle button with magnifying glass | Interactive Search Spotlight (`Cmd/Ctrl + K` or click) |
| **Menu Button** | White circle with two horizontal parallel bars (`=`) | Fullscreen Editorial Navigation Drawer |
| **Background Typography** | Giant faint serif watermark behind portrait (`Tim`) | Giant faint serif watermark (`Bhavya`) spanning across background |
| **Main Heading** | `02` / `Tim cook` / `Maecenas` | `02` / `Bhavya n` / `Maecenas` in Bodoni Moda serif |
| **Navigation Controls** | `< previous` &nbsp;&nbsp;&nbsp;&nbsp; `next >` | Functional pagination switching slides and portfolio cards |
| **Hero Portrait** | Black-and-white high-contrast cutout portrait on the right | Studio cutout portrait of Bhavya N with high-contrast B&W grading |
| **Overlaid Text & Button** | White dash `—`, 3-line quote, and diagonal expand icon `⤢` | Exact white dash, quote, and functional Lightbox modal trigger `⤢` |
| **Bottom Left Block** | Solid black box with `more >` in lower case serif | Jet black `more >` button opening the Case Studies & Archives drawer |
| **Bottom Strip Carousel** | 4 circular thumbnails with project titles and `>` links | 4 interactive project cards (`Harper bazaar`, `Sequester`, `Vogue Tech`, `Neural Flow`) |
| **Floating Action Button** | Bottom-right circular button with sparkle / magnifying icon | Interactive Portfolio AI Assistant (`Ask Bhavya AI`) |

---

## 🚀 How to Run the Portfolio

No installation or build tools required! You can open the project in any of the following ways:

### Method 1: Direct File Launch (Quickest)
Simply double-click [`index.html`](file:///c:/Users/Srikanth/OneDrive/Desktop/landing%20page/index.html) in your file explorer, and it will open in your default web browser (Chrome, Edge, Safari, Firefox).

### Method 2: Local Web Server
If you prefer running a local development server:
```powershell
# Using Python:
python -m http.server 8080

# Then open in your browser:
# http://localhost:8080
```

---

## 📁 Project Architecture

```
landing page/
├── index.html                 # Main markup with semantic HTML5 & accessibility
├── style.css                  # Responsive editorial styling & high-fashion typography
├── script.js                  # Interaction engine (carousel, search, AI assistant, modals)
├── README.md                  # Documentation and feature guide
└── assets/
    ├── bhavya_bw_faded.png    # Editorial Black & White portrait (default replica)
    ├── bhavya_warm_faded.png  # Warm sepia/editorial graded portrait
    ├── bhavya_color_faded.png # Vibrant original studio portrait cutout
    ├── bhavya_original.png    # High-resolution full studio portrait
    ├── reference.png          # Original inspiration reference screenshot
    ├── favicon.svg            # Serif monogram 'b.' favicon
    ├── thumb1.jpg             # Harper Bazaar project thumbnail
    ├── thumb2.jpg             # Sequester Shelter project thumbnail
    ├── thumb3.jpg             # Vogue Tech project thumbnail
    └── thumb4.jpg             # Neural Flow project thumbnail
```

---

## 💎 Interactive Capabilities

1. **Slide Switcher**:
   - Use `< previous` and `next >`, keyboard Left/Right arrows, or click any bottom thumbnail to navigate between milestones and projects.
2. **Search Spotlight (`Cmd/Ctrl + K`)**:
   - Live real-time search across projects, technical competencies, and background information with filter pills.
3. **Executive Bio Lightbox (`⤢` Icon)**:
   - Click the diagonal expand button over the portrait to reveal Bhavya's comprehensive profile, competencies cloud, and one-click CV download.
4. **Fullscreen Editorial Menu (`=` Icon)**:
   - Reveals an animated dark editorial panel with high-contrast navigation links and social connections (GitHub, LinkedIn, Email, X).
5. **Project Showcase Drawer (`more >` Button)**:
   - Detailed project case studies with tech tags, media previews, and deep-dive links.
6. **Portfolio AI Assistant (Bottom-Right Sparkle Button)**:
   - Interactive chat assistant answering queries about Bhavya's background, tech stack, and collaboration availability.
7. **Portrait Grading Switcher**:
   - Seamlessly toggle between **B&W** (exact replica of reference), **Warm** (editorial sepia), and **Color** (original studio photo) in the top header.
