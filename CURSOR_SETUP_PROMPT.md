# Cursor Setup Prompt

Copy and paste this prompt into Cursor when starting a new project:

---

**"Set up the design system from my GitHub repository `jonfitzsimmons/design-system`. Copy the theme configuration, design system components, and provider setup. Install the required dependencies and configure it for this project."**

---

## Alternative Detailed Prompt

If you want more control, use this:

---

**"I want to integrate my design system from https://github.com/jonfitzsimmons/design-system into this project. Please:**

1. **Clone or copy the design system files:**
   - Copy `src/theme/` directory → `src/theme/`
   - Copy `src/components/design-system/` directory → `src/components/design-system/`
   - Copy `src/components/ui/provider.tsx` → `src/components/ui/provider.tsx`

2. **Install required dependencies:**
   - `@chakra-ui/react`
   - `@emotion/react`
   - `framer-motion`
   - `next-themes` (if using dark mode)

3. **Set up the Provider:**
   - Wrap the app with the Provider component in the root layout
   - Ensure it's configured for Next.js App Router

4. **Customize the theme:**
   - Update colors in `src/theme/index.ts` to match this project's brand
   - Adjust any other theme tokens as needed

5. **Verify setup:**
   - Make sure the design system components can be imported
   - Test that the Provider is working correctly"

---

## Quick Reference

### What Gets Copied:
- `src/theme/index.ts` - Theme configuration
- `src/components/design-system/` - All design system components
- `src/components/ui/provider.tsx` - Chakra UI provider

### Dependencies to Install:
```bash
npm install @chakra-ui/react @emotion/react framer-motion next-themes
```

### Basic Usage:
```tsx
import { Button, Card, Input } from "@/components/design-system"
```

---

## Tips for Cursor

- **Be specific**: Mention the GitHub repo URL
- **Specify framework**: "Set up for Next.js App Router" or "Set up for Vite + React"
- **Customization**: "Update the primary color to #FF5733" or "Use Inter font"
- **Components needed**: "Only copy Button, Card, and Input components"

