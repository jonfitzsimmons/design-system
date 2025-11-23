# Design System Usage Guide

## Quick Start

### 1. Using in a New Project

Copy the following directories/files to your new project:
- `src/theme/` - Theme configuration
- `src/components/design-system/` - Design system components
- `src/components/ui/provider.tsx` - Chakra UI provider

Then install dependencies:
```bash
npm install @chakra-ui/react @emotion/react framer-motion
```

### 2. Setting Up the Provider

Wrap your app with the Provider in your root layout:

```tsx
// app/layout.tsx
import { Provider } from "@/components/ui/provider"

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  )
}
```

### 3. Using Components

```tsx
import { Button, Card, Input, Heading, Text, VStack } from "@/components/design-system"

export default function MyPage() {
  return (
    <VStack gap={4}>
      <Heading size="xl">Welcome</Heading>
      <Card variant="elevated" p={6}>
        <Text mb={4}>Enter your name:</Text>
        <Input placeholder="Name" />
        <Button colorPalette="primary" mt={4}>Submit</Button>
      </Card>
    </VStack>
  )
}
```

## Customizing the Theme

### Colors

Edit `src/theme/index.ts` to customize colors:

```typescript
colors: {
  primary: {
    500: { value: "#YOUR_BRAND_COLOR" },
    // ... other shades
  },
}
```

### Typography

```typescript
fonts: {
  heading: { value: "Your Heading Font" },
  body: { value: "Your Body Font" },
}
```

### Spacing & Sizing

Modify tokens in the `tokens` section:
- `spacing` - For gaps, padding, margins
- `radii` - For border radius
- `fontSizes` - For text sizes
- `shadows` - For elevation

## Component API

### Button

```tsx
<Button 
  colorPalette="primary" // primary, secondary, success, warning, error
  variant="solid"        // solid, outline, ghost
  size="md"             // sm, md, lg
>
  Click me
</Button>
```

### Card

```tsx
<Card 
  variant="elevated"    // elevated, outlined, filled
  p={6}                 // padding
>
  Content
</Card>
```

### Input

```tsx
<Input 
  placeholder="Enter text"
  size="md"            // sm, md, lg
  variant="outline"    // outline, subtle, flushed
/>
```

## Design Tokens

### Semantic Colors

Use semantic tokens for theme-aware colors:

```tsx
<Box bg="bg.primary" color="text.primary">
  Content
</Box>
```

Available semantic tokens:
- `bg.primary` - Primary background
- `bg.secondary` - Secondary background
- `text.primary` - Primary text
- `text.secondary` - Secondary text
- `border.base` - Base border color

### Spacing

Use spacing tokens:

```tsx
<VStack gap={4}>        // gap={4} = 1rem
<Box p={6}>            // padding={6} = 1.5rem
<Button mt={2}>         // margin-top={2} = 0.5rem
```

## Best Practices

1. **Use semantic tokens** for colors that should adapt to light/dark mode
2. **Consistent spacing** - Use the spacing scale (xs, sm, md, lg, xl, etc.)
3. **Component composition** - Build complex UIs by composing simple components
4. **Type safety** - All components are fully typed with TypeScript

## Extending the Design System

### Adding New Components

1. Create a new file in `src/components/design-system/`:

```tsx
// src/components/design-system/MyComponent.tsx
import { Box, type BoxProps } from "@chakra-ui/react"
import { forwardRef } from "react"

export const MyComponent = forwardRef<HTMLDivElement, BoxProps>(
  ({ children, ...props }, ref) => {
    return (
      <Box ref={ref} {...props}>
        {children}
      </Box>
    )
  }
)

MyComponent.displayName = "MyComponent"
```

2. Export it from `src/components/design-system/index.ts`:

```typescript
export { MyComponent } from "./MyComponent"
```

### Adding Theme Tokens

Add new tokens in `src/theme/index.ts`:

```typescript
tokens: {
  colors: {
    myColor: {
      500: { value: "#ff0000" },
    },
  },
}
```

## Troubleshooting

### Build Errors

If you see TypeScript errors:
1. Make sure all imports are from `@/components/design-system`
2. Check that component props match Chakra UI v3 API
3. Use `gap` instead of `spacing` for Stack components

### Styling Issues

1. Ensure the Provider wraps your entire app
2. Check that theme tokens are properly defined
3. Verify semantic tokens use the correct format

## Resources

- [Chakra UI Documentation](https://chakra-ui.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment](https://vercel.com/docs)

