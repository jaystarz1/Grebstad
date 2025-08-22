# Grebstad Project Style Guide
## A Confluence of Destinies - Landing Page Design System

### Project Overview
Landing page for David Grebstad's historical book about the Winnipeg Falcons' 1920 Olympic Gold Medal victory in ice hockey. The design evokes early 20th century Canadian heritage, WWI remembrance, and Olympic triumph through a sophisticated vintage aesthetic.

---

## Color Palette

### Primary Colors
- **Heritage Gold**: `#D4A574` - Primary accent for headers, CTAs, and Olympic references
- **Manitoba Blue**: `#2C3E50` - Deep blue for body text and major sections
- **Ice White**: `#F8F9FA` - Background and clean space
- **Battleground Grey**: `#4A5568` - Secondary text and WWI references
- **Victory Red**: `#8B2635` - Accent for maple leaf elements and emphasis

### Supporting Colors
- **Parchment Cream**: `#FAF7F2` - Alternate background for quote sections
- **Falcon Brown**: `#6B4423` - Border accents and dividers
- **Prairie Sky**: `#87CEEB` - Light accent for hover states
- **Antwerp Black**: `#1A1A1A` - High contrast text when needed

---

## Typography

### Font Stack
```css
/* Primary Serif - Headers */
font-family: 'Playfair Display', 'Crimson Text', Georgia, serif;

/* Body Serif - Content */
font-family: 'Lora', 'Merriweather', Georgia, serif;

/* Sans-Serif - Accents */
font-family: 'Oswald', 'Bebas Neue', 'Franklin Gothic', sans-serif;
```

### Type Scale
- **Hero Title**: 48px/56px (mobile: 32px/40px)
- **H1**: 42px/50px (mobile: 28px/36px)
- **H2**: 36px/44px (mobile: 24px/32px)
- **H3**: 28px/36px (mobile: 20px/28px)
- **H4**: 24px/32px (mobile: 18px/24px)
- **Body**: 18px/28px (mobile: 16px/24px)
- **Caption**: 14px/20px
- **Button**: 16px/24px (uppercase, letter-spacing: 1px)

---

## Design Elements

### Decorative Components
1. **Art Deco Dividers**
   - Width: 100px-200px
   - Height: 2px with center diamond
   - Color: Heritage Gold (#D4A574)
   - Use between major sections

2. **Vintage Frame Borders**
   - 3px double border
   - Corner flourishes
   - Color: Falcon Brown (#6B4423)
   - Apply to images and testimonials

3. **Timeline Ribbon**
   - Vertical line: 2px solid Heritage Gold
   - Node circles: 16px diameter
   - Date markers in Oswald font

4. **Hockey Stick Crosses**
   - Subtle watermark at 5% opacity
   - 45-degree angles
   - Use in background of stats sections

### Layout Patterns

#### Hero Section
- Full viewport height (100vh)
- Layered parallax backgrounds:
  1. Faded Winnipeg skyline (bottom layer)
  2. WWI battlefield silhouette (middle layer)
  3. Olympic rings watermark (top layer)
- Text overlay with dark gradient backdrop

#### Content Sections
- Max-width: 1200px
- Padding: 80px 20px (mobile: 40px 20px)
- Section alternation: White → Parchment Cream

#### Card Components
- Background: White with subtle shadow
- Border: 1px solid #E5E5E5
- Border-radius: 0 (sharp corners for vintage feel)
- Padding: 30px
- Hover: Transform scale(1.02) with box-shadow increase

---

## Visual Effects

### Animations
```css
/* Page reveal animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Vintage typewriter effect for quotes */
@keyframes typewriter {
  from { width: 0; }
  to { width: 100%; }
}
```

### Hover States
- Links: Underline with Heritage Gold
- Buttons: Darken 15% with subtle shadow
- Cards: Gentle rise with shadow enhancement
- Images: Sepia filter removes to full color

### Texture Overlays
- Paper texture: `opacity: 0.03` over light backgrounds
- Grain effect: CSS `::before` pseudo-element with noise pattern
- Vignette: Radial gradient on hero images

---

## Component Specifications

### Primary CTA Button
```css
.cta-primary {
  background: linear-gradient(135deg, #D4A574 0%, #B8935A 100%);
  color: #FFFFFF;
  padding: 16px 40px;
  font-family: 'Oswald', sans-serif;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  border: none;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
}
```

### Quote Blocks
```css
.historical-quote {
  position: relative;
  padding: 40px;
  background: #FAF7F2;
  border-left: 4px solid #D4A574;
  font-style: italic;
  font-size: 20px;
  line-height: 32px;
}
.historical-quote::before {
  content: '"';
  position: absolute;
  top: -20px;
  left: 20px;
  font-size: 80px;
  color: #D4A574;
  opacity: 0.3;
}
```

### Timeline Cards
```css
.timeline-card {
  position: relative;
  padding-left: 60px;
  margin-bottom: 40px;
}
.timeline-card::before {
  content: '';
  position: absolute;
  left: 20px;
  top: 0;
  bottom: -40px;
  width: 2px;
  background: #D4A574;
}
.timeline-card::after {
  content: '';
  position: absolute;
  left: 14px;
  top: 10px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #D4A574;
  border: 3px solid #FFFFFF;
}
```

---

## Responsive Breakpoints
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

### Mobile Considerations
- Increase touch targets to 44px minimum
- Stack columns vertically
- Reduce decorative elements
- Simplify parallax effects
- Increase line-height for readability

---

## Image Guidelines

### Hero Images
- Aspect ratio: 16:9
- Minimum resolution: 1920x1080
- Apply subtle sepia filter in CSS
- Dark gradient overlay for text readability

### Historical Photos
- Display with worn edge effect
- Add subtle drop shadow
- Frame with vintage border style
- Caption in Oswald font, 14px

### Book Cover
- Display at 400px max-width on desktop
- Float right with text wrap on tablet+
- Center on mobile
- Add "Purchase on Amazon" button below

---

## SEO & Performance

### Meta Tags Structure
```html
<title>A Confluence of Destinies | Winnipeg Falcons 1920 Olympic Gold | David Grebstad</title>
<meta name="description" content="Discover the inspiring story of the Winnipeg Falcons' 1920 Olympic hockey gold medal - a tale of Canadian identity, WWI veterans, and Icelandic immigrants who conquered the world.">
<meta name="keywords" content="Winnipeg Falcons, 1920 Olympics, Canadian hockey history, Olympic gold medal, David Grebstad, Manitoba history, WWI veterans, Icelandic Canadians">
```

### Performance Targets
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Total page weight: < 3MB
- Google PageSpeed score: 90+

---

## Accessibility Standards
- WCAG 2.1 AA compliance
- Color contrast ratio: 4.5:1 minimum
- Focus indicators on all interactive elements
- Alt text for all images
- Semantic HTML structure
- Skip navigation link

---

## File Structure
```
/grebstad/
├── index.html           # Main landing page
├── STYLE-GUIDE.md      # This file
├── /images/
│   ├── book-cover.jpg  # [PLACEHOLDER]
│   ├── author.jpg      # [PLACEHOLDER]
│   ├── falcons-team.jpg # [PLACEHOLDER]
│   ├── winnipeg-1920.jpg # [PLACEHOLDER]
│   └── olympic-medal.jpg # [PLACEHOLDER]
├── /css/
│   └── styles.css      # Extracted styles (optional)
└── /js/
    └── parallax.js     # Parallax scrolling effects (optional)
```

---

## Brand Voice & Tone
- **Authoritative**: Scholarly without being academic
- **Reverent**: Respectful of history and sacrifice
- **Inspiring**: Highlighting triumph over adversity
- **Accessible**: Complex history made engaging
- **Canadian**: Proudly reflecting national identity

---

## Implementation Notes
1. Use semantic HTML5 elements for structure
2. Implement lazy loading for images below fold
3. Include structured data for book information
4. Add Open Graph tags for social sharing
5. Consider adding a reading time estimate
6. Include Canadian spelling conventions
7. Test on multiple browsers including older versions

---

*Last Updated: January 2025*
*Style Guide Version: 1.0*