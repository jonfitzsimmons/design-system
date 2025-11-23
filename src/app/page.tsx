"use client"

import {
  Box,
  Heading,
  Text,
  VStack,
  HStack,
  Button,
  Card,
  Input,
  Badge,
  Separator,
  ColorModeToggle,
} from "@/components/design-system"

export default function Home() {
  return (
    <Box maxW="1280px" mx="auto" px={4} py={12} minH="100vh" bg="bg.primary">
      <VStack gap={8} align="stretch">
        {/* Header */}
        <Box>
          <HStack justify="space-between" align="flex-start" mb={4}>
            <Box>
              <Heading size="3xl" mb={4}>
                Design System
              </Heading>
              <Text fontSize="xl" color="text.secondary">
                A reusable design system built with Chakra UI
              </Text>
            </Box>
            <ColorModeToggle />
          </HStack>
        </Box>

        <Separator />

        {/* Buttons Section */}
        <Box>
          <Heading size="xl" mb={4}>
            Buttons
          </Heading>
          <HStack gap={4} flexWrap="wrap">
            <Button colorPalette="primary">Primary</Button>
            <Button colorPalette="secondary">Secondary</Button>
            <Button colorPalette="success">Success</Button>
            <Button colorPalette="warning">Warning</Button>
            <Button colorPalette="error">Error</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </HStack>
          <HStack gap={4} mt={4} flexWrap="wrap">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </HStack>
        </Box>

        {/* Cards Section */}
        <Box>
          <Heading size="xl" mb={4}>
            Cards
          </Heading>
          <HStack gap={4} align="stretch" flexWrap="wrap">
            <Card variant="elevated" p={6} flex="1" minW="200px">
              <Heading size="md" mb={2}>
                Elevated Card
              </Heading>
              <Text color="text.secondary">
                This card has a shadow for depth
              </Text>
            </Card>
            <Card variant="outlined" p={6} flex="1" minW="200px">
              <Heading size="md" mb={2}>
                Outlined Card
              </Heading>
              <Text color="text.secondary">
                This card has a border outline
              </Text>
            </Card>
            <Card variant="filled" p={6} flex="1" minW="200px">
              <Heading size="md" mb={2}>
                Filled Card
              </Heading>
              <Text color="text.secondary">
                This card has a filled background
              </Text>
            </Card>
          </HStack>
        </Box>

        {/* Inputs Section */}
        <Box>
          <Heading size="xl" mb={4}>
            Inputs
          </Heading>
          <VStack gap={4} align="stretch" maxW="400px">
            <Input placeholder="Default input" />
            <Input placeholder="Large input" size="lg" />
            <Input placeholder="Subtle variant" variant="subtle" />
          </VStack>
        </Box>

        {/* Badges Section */}
        <Box>
          <Heading size="xl" mb={4}>
            Badges
          </Heading>
          <HStack gap={4} flexWrap="wrap">
            <Badge colorPalette="primary">Primary</Badge>
            <Badge colorPalette="secondary">Secondary</Badge>
            <Badge colorPalette="success">Success</Badge>
            <Badge colorPalette="warning">Warning</Badge>
            <Badge colorPalette="error">Error</Badge>
          </HStack>
        </Box>
      </VStack>
    </Box>
  )
}
