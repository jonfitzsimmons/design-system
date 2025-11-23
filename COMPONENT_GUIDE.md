# Component Development Guide

This guide explains how to build, extract, and maintain components in the design system.

## 📋 Table of Contents

- [Workflow Overview](#workflow-overview)
- [Building Components in Projects](#building-components-in-projects)
- [Extracting Components to Design System](#extracting-components-to-design-system)
- [Component Standards](#component-standards)
- [Best Practices](#best-practices)
- [Examples](#examples)

## 🔄 Workflow Overview

### Recommended Approach: Project-First

1. **Build in Project** → Create component in your project
2. **Use & Refine** → Test it in real context
3. **Extract** → Move to design system when stable
4. **Reuse** → Import in future projects

### When to Extract

Extract a component to the design system when:
- ✅ It's been used and tested in a project
- ✅ It's stable (no major changes needed)
- ✅ It's reusable (not project-specific)
- ✅ You'll use it in multiple projects

## 🏗️ Building Components in Projects

### Step 1: Create Component File

Create your component in your project (e.g., `src/components/MyComponent.tsx`):

```tsx
import { Box, type BoxProps } from "@chakra-ui/react"
import { forwardRef } from "react"

export interface MyComponentProps extends BoxProps {
  variant?: "default" | "primary"
}

export const MyComponent = forwardRef<HTMLDivElement, MyComponentProps>(
  ({ variant = "default", children, ...props }, ref) => {
    return (
      <Box ref={ref} {...props}>
        {children}
      </Box>
    )
  }
)

MyComponent.displayName = "MyComponent"
```

### Step 2: Use Design System Tokens

Always use tokens from the design system:

```tsx
// ✅ Good - uses tokens
<Box 
  p={6}                    // spacing token
  borderRadius="md"        // radii token (16px)
  bg="bg.primary"          // semantic color token
  color="text.primary"     // semantic color token
>

// ❌ Bad - hardcoded values
<Box 
  padding="24px"
  borderRadius="16px"
  bg="#ffffff"
  color="#000000"
>
```

### Step 3: Keep It Generic

Avoid project-specific logic:

```tsx
// ✅ Good - generic and reusable
<Card variant="elevated" size="md">

// ❌ Bad - project-specific
<Card variant="userProfileCard" projectId="123">
```

## 📦 Extracting Components to Design System

### Using the Extract Command

Run the extract command from your project directory:

```bash
npm run ds:extract
```

The command will:
1. Ask for the component file path
2. Analyze the component for improvements
3. Prompt you with questions about fixes
4. Copy the component to the design system
5. Update exports automatically

### Manual Extraction Steps

If you prefer to extract manually:

1. **Copy Component File**
   ```bash
   # From your project
   cp src/components/MyComponent.tsx ../jon-ds/src/components/design-system/
   ```

2. **Review & Refactor**
   - Ensure it uses design system tokens
   - Remove project-specific code
   - Make it generic

3. **Export from Index**
   ```typescript
   // src/components/design-system/index.ts
   export { MyComponent } from "./MyComponent"
   export type { MyComponentProps } from "./MyComponent"
   ```

4. **Add to Demo Page** (optional)
   ```tsx
   // src/app/page.tsx
   import { MyComponent } from "@/components/design-system"
   
   // Add example usage
   ```

5. **Document**
   - Add JSDoc comments
   - Include usage examples

## 📐 Component Standards

### Required Structure

Every component should follow this pattern:

```tsx
import { Component as ChakraComponent, type ComponentProps } from "@chakra-ui/react"
import { forwardRef } from "react"

export interface MyComponentProps extends ComponentProps {
  // Custom props here
  variant?: "default" | "primary"
}

/**
 * MyComponent Description
 * 
 * Brief description of what the component does
 * 
 * @example
 * ```tsx
 * <MyComponent variant="primary">Content</MyComponent>
 * ```
 */
export const MyComponent = forwardRef<HTMLDivElement, MyComponentProps>(
  ({ variant = "default", children, ...props }, ref) => {
    return (
      <ChakraComponent ref={ref} {...props}>
        {children}
      </ChakraComponent>
    )
  }
)

MyComponent.displayName = "MyComponent"
```

### Required Elements

- ✅ `forwardRef` for ref forwarding
- ✅ `displayName` for debugging
- ✅ TypeScript interface for props
- ✅ JSDoc documentation with example
- ✅ Default props where appropriate

### Design System Token Usage

#### Colors
```tsx
// Semantic tokens (adapt to dark mode)
bg="bg.primary"
color="text.primary"
borderColor="border.base"

// Color palettes
colorPalette="primary"
colorPalette="secondary"
colorPalette="success"
colorPalette="warning"
colorPalette="error"
```

#### Spacing
```tsx
// Use spacing tokens
p={4}        // padding
m={2}        // margin
gap={4}      // gap
px={6}       // horizontal padding
py={3}       // vertical padding
```

#### Border Radius
```tsx
// Use radii tokens
borderRadius="md"    // 16px (default)
borderRadius="lg"    // 24px
borderRadius="xl"    // 32px
borderRadius="3xl"   // 48px (iOS-style)
```

#### Shadows
```tsx
// Use shadow tokens
shadow="sm"
shadow="md"
shadow="lg"
shadow="xl"
```

## ✅ Best Practices

### 1. Mobile-Friendly

- Minimum 44px tap targets for interactive elements
- Responsive sizing with breakpoints
- Touch-friendly spacing

```tsx
<Button minH="44px" size="md">
```

### 2. Accessibility

- Use semantic HTML
- Include ARIA labels where needed
- Ensure keyboard navigation works

### 3. Performance

- Use `forwardRef` for ref forwarding
- Avoid unnecessary re-renders
- Keep components focused and simple

### 4. Type Safety

- Export TypeScript interfaces
- Use proper types from Chakra UI
- Avoid `any` types

### 5. Documentation

- Clear JSDoc comments
- Usage examples
- Prop descriptions

## 📚 Examples

### Example 1: Simple Component

```tsx
// src/components/design-system/Badge.tsx
import { Badge as ChakraBadge, type BadgeProps } from "@chakra-ui/react"
import { forwardRef } from "react"

export interface BadgeProps extends ChakraBadge.RootProps {
  variant?: "solid" | "outline" | "subtle"
}

/**
 * Badge Component
 * 
 * Displays a small badge or label
 * 
 * @example
 * ```tsx
 * <Badge colorPalette="primary">New</Badge>
 * <Badge variant="outline">Draft</Badge>
 * ```
 */
export const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ variant = "solid", children, ...props }, ref) => {
    return (
      <ChakraBadge.Root variant={variant} ref={ref} {...props}>
        {children}
      </ChakraBadge.Root>
    )
  }
)

Badge.displayName = "Badge"
```

### Example 2: Complex Component

```tsx
// src/components/design-system/Modal.tsx
import { Dialog, type DialogProps } from "@chakra-ui/react"
import { forwardRef } from "react"

export interface ModalProps extends DialogProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  size?: "sm" | "md" | "lg" | "xl"
}

/**
 * Modal Component
 * 
 * A dialog overlay for displaying content
 * 
 * @example
 * ```tsx
 * <Modal isOpen={isOpen} onClose={onClose} title="Confirm">
 *   <Text>Are you sure?</Text>
 * </Modal>
 * ```
 */
export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  ({ isOpen, onClose, title, size = "md", children, ...props }, ref) => {
    return (
      <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()}>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content 
            ref={ref} 
            size={size}
            borderRadius="md"
            p={6}
            {...props}
          >
            {title && (
              <Dialog.Header>
                <Dialog.Title>{title}</Dialog.Title>
              </Dialog.Header>
            )}
            <Dialog.Body>
              {children}
            </Dialog.Body>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
    )
  }
)

Modal.displayName = "Modal"
```

## 🔍 Component Checklist

Before extracting a component, ensure:

- [ ] Uses design system tokens (colors, spacing, radii)
- [ ] Generic and reusable (no project-specific code)
- [ ] Properly typed with TypeScript
- [ ] Has JSDoc documentation with examples
- [ ] Uses `forwardRef` for ref forwarding
- [ ] Has `displayName` set
- [ ] Mobile-friendly (44px minimum tap targets)
- [ ] Follows existing component patterns
- [ ] Tested and working
- [ ] Exported from `index.ts`

## 🚀 Quick Reference

### Extract Command
```bash
npm run ds:extract
```

### Component Location
```
src/components/design-system/
```

### Export File
```
src/components/design-system/index.ts
```

### Demo Page
```
src/app/page.tsx
```

## 📖 Additional Resources

- [Chakra UI Documentation](https://chakra-ui.com/docs)
- [Design System Tokens](./src/theme/index.ts)
- [Existing Components](./src/components/design-system/)

