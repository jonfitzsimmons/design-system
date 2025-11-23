# Design System

A reusable design system built with [Chakra UI](https://chakra-ui.com) and Next.js. This design system can be pulled into new projects and customized per project needs.

## 🚀 Features

- **Built with Chakra UI v3** - Modern, accessible component library
- **Customizable Theme** - Easy-to-modify color palette, typography, and spacing
- **TypeScript** - Full type safety
- **Component Library** - Pre-built components (Button, Card, Input, etc.)
- **Dark Mode** - Built-in light/dark mode support
- **Mobile-Friendly** - 44px minimum tap targets, responsive design
- **Vercel Ready** - Optimized for deployment on Vercel
- **Reusable** - Designed to be pulled into multiple projects

## 📦 Installation

### Quick Setup in Cursor

When starting a new project in Cursor, use this prompt:

> **"Set up the design system from my GitHub repository `jonfitzsimmons/design-system`. Copy the theme configuration, design system components, and provider setup. Install the required dependencies and configure it for this project."**

See [CURSOR_SETUP_PROMPT.md](./CURSOR_SETUP_PROMPT.md) for detailed instructions.

### Manual Setup

1. **Clone or copy this repository** into your new project
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Customize the theme** in `src/theme/index.ts` for your project's brand
4. **Start developing:**
   ```bash
   npm run dev
   ```

### Using as a Reference

You can also use this as a reference and copy the relevant files:
- `src/theme/` - Theme configuration
- `src/components/design-system/` - Design system components
- `src/components/ui/provider.tsx` - Chakra UI provider setup

## 🎨 Customizing the Theme

The theme is located in `src/theme/index.ts`. You can customize:

### Colors

Modify the color palette in the `tokens.colors` section:

```typescript
colors: {
  primary: {
    500: { value: "#0073e6" }, // Your brand color
    // ... other shades
  },
  // Add your custom colors
}
```

### Typography

Customize fonts and font sizes:

```typescript
fonts: {
  heading: { value: "Your Heading Font" },
  body: { value: "Your Body Font" },
}
```

### Spacing & Sizing

Adjust spacing, border radius, and other design tokens in the `tokens` section.

## 🧩 Using Components

Import components from the design system:

```tsx
import { Button, Card, Input, Heading, Text } from "@/components/design-system"

export default function MyPage() {
  return (
    <Card variant="elevated" p={6}>
      <Heading size="xl" mb={4}>Welcome</Heading>
      <Text mb={4}>Enter your information:</Text>
      <Input placeholder="Name" mb={4} />
      <Button colorPalette="primary">Submit</Button>
    </Card>
  )
}
```

### Available Components

- **Button** - Multiple variants and sizes (mobile-friendly 44px+)
- **Card** - Elevated, outlined, or filled variants
- **Input** - Form input with consistent styling
- **ColorModeToggle** - Dark/light mode toggle
- **Chakra UI Primitives** - Box, Flex, Stack, Heading, Text, etc.

See `src/app/page.tsx` for examples of all components.

## 📚 Component Development

### Adding Components to the Design System

Use the extract command to add components from your projects:

```bash
npm run ds:extract
```

This interactive command will:
- Analyze your component for best practices
- Prompt you with improvement suggestions
- Copy the component to the design system
- Update exports automatically

For detailed information, see [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md).

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with Provider
│   └── page.tsx           # Example page with components
├── components/
│   ├── design-system/     # Design system components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── index.ts       # Component exports
│   └── ui/
│       └── provider.tsx   # Chakra UI provider
└── theme/
    └── index.ts           # Theme configuration
```

## 🚢 Deployment to Vercel

This project is ready for Vercel deployment:

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial design system"
   git push origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js and deploy

3. **Environment Variables:**
   - No environment variables needed for basic setup

## 🔧 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Extract component from project
npm run ds:extract
```

## 📝 Customizing for a New Project

When using this design system in a new project:

1. **Update theme colors** in `src/theme/index.ts` to match your brand
2. **Add custom components** in `src/components/design-system/`
3. **Extend the theme** with project-specific tokens
4. **Update metadata** in `src/app/layout.tsx`

## 🎯 Best Practices

- **Keep components simple** - Design system components should be composable
- **Use semantic tokens** - For colors that change with theme (light/dark mode)
- **Document variants** - Add JSDoc comments to component props
- **Maintain consistency** - Use the theme tokens for spacing, colors, etc.
- **Mobile-first** - Ensure 44px minimum tap targets

## 📚 Resources

- [Component Development Guide](./COMPONENT_GUIDE.md) - How to build and extract components
- [Usage Guide](./USAGE.md) - Detailed usage examples
- [Chakra UI Documentation](https://chakra-ui.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)

## 📄 License

MIT
