# Design Guidelines for Multi-AI Chat Interface

## Design Approach
**Reference-Based Approach**: Taking inspiration from AI chat interfaces like ChatGPT, Claude, and the provided AI Fiesta screenshot. The design prioritizes utility and efficiency for productive AI interactions while maintaining visual appeal through a modern dark theme.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary**:
- Background: 240 5% 6% (deep charcoal)
- Sidebar: 240 5% 4% (darker charcoal)  
- Cards/Panels: 240 5% 8% (medium charcoal)
- Text Primary: 0 0% 95% (near white)
- Text Secondary: 0 0% 65% (muted gray)
- Accent: 262 80% 50% (vibrant purple for branding)
- Success: 142 70% 45% (green for enabled states)
- Border: 240 5% 15% (subtle gray borders)

### B. Typography
- **Primary Font**: Inter via Google Fonts CDN
- **Headers**: 600 weight, varied sizes (text-xl to text-3xl)
- **Body**: 400 weight, text-sm to text-base
- **UI Elements**: 500 weight for buttons and labels

### C. Layout System
**Tailwind Spacing**: Primarily use units 2, 4, 6, 8, 12, 16
- Padding: p-4, p-6 for cards; p-2, p-3 for compact elements
- Margins: m-4, m-6 for separation; m-2 for tight spacing
- Gaps: gap-4, gap-6 for grid layouts

### D. Component Library

**Sidebar** (Fixed Left):
- Width: w-80 (320px)
- Dark background with "AI Fiesta" branding at top
- "New Chat" button with rounded corners and purple accent
- Three AI model cards with toggle switches
- Each card shows model name, description, and enable/disable state

**Main Content Area**:
- Global input textarea at bottom with rounded borders
- "Ask me anything..." placeholder text
- Send button with paper plane icon (Heroicons)
- Response grid showing enabled AI models in columns
- Each response area has model header and scrollable content

**AI Model Cards**:
- Toggle switches using green success color when enabled
- Model descriptions: 
  - Gemini 2.5 Pro: "Advanced reasoning and multimodal AI"
  - Perplexity Pro: "Real-time search and analysis"
  - Deepseek R1: "Open-source reasoning model"

**Response Areas**:
- Individual containers for each enabled AI
- Copy, thumbs up, and share buttons at bottom of each response
- Loading states with subtle animations
- Scrollable content areas with proper spacing

### E. Interactive Elements
- Toggle switches with smooth transitions
- Hover states for buttons using opacity changes
- Focus states for accessibility
- Disabled states for inactive AI models
- Send button disabled when textarea is empty

## Key Design Principles
1. **Dark-First Design**: Consistent dark theme throughout
2. **Information Hierarchy**: Clear visual separation between sidebar and content
3. **Responsive Grid**: Dynamic column layout based on enabled AI models
4. **Minimal Animations**: Subtle transitions only for state changes
5. **Accessibility**: Proper contrast ratios and keyboard navigation

## Icons
Use Heroicons via CDN for all interface icons:
- Paper plane for send button
- Toggle switches for AI model states
- Copy, heart, and share icons for response actions

This design maintains the exact visual structure from the provided screenshot while ensuring a professional, dark-themed interface optimized for multi-AI interactions.