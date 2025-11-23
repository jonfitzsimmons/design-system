#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const readline = require('readline')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve)
  })
}

function readFile(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8')
  } catch (error) {
    return null
  }
}

function writeFile(filePath, content) {
  fs.writeFileSync(filePath, content, 'utf8')
}

function analyzeComponent(content, filePath) {
  const issues = []
  const suggestions = []
  const fileName = path.basename(filePath, path.extname(filePath))

  // Check for design system token usage
  const hardcodedColors = /(?:bg|color|borderColor)=["'](?:#|rgb|rgba)[^"']+["']/g
  if (hardcodedColors.test(content)) {
    issues.push({
      type: 'hardcoded-colors',
      message: 'Found hardcoded color values. Use design system tokens instead (bg.primary, text.primary, etc.)',
      severity: 'warning'
    })
  }

  // Check for hardcoded spacing
  const hardcodedSpacing = /(?:p|m|gap|px|py|mx|my)=["']\d+px["']/g
  if (hardcodedSpacing.test(content)) {
    issues.push({
      type: 'hardcoded-spacing',
      message: 'Found hardcoded spacing values. Use spacing tokens (p={4}, m={2}, etc.)',
      severity: 'warning'
    })
  }

  // Check for hardcoded border radius
  const hardcodedRadius = /borderRadius=["']\d+px["']/g
  if (hardcodedRadius.test(content)) {
    issues.push({
      type: 'hardcoded-radius',
      message: 'Found hardcoded border radius. Use radii tokens (borderRadius="md", etc.)',
      severity: 'warning'
    })
  }

  // Check for forwardRef
  if (!content.includes('forwardRef')) {
    issues.push({
      type: 'missing-forwardRef',
      message: 'Component should use forwardRef for ref forwarding',
      severity: 'error'
    })
  }

  // Check for displayName
  if (!content.includes('displayName')) {
    issues.push({
      type: 'missing-displayName',
      message: 'Component should have displayName set for debugging',
      severity: 'error'
    })
  }

  // Check for TypeScript interface
  if (!content.includes('export interface') && !content.includes('export type')) {
    suggestions.push({
      type: 'missing-interface',
      message: 'Consider adding a TypeScript interface for props',
      severity: 'suggestion'
    })
  }

  // Check for JSDoc
  if (!content.includes('/**') || !content.includes('@example')) {
    suggestions.push({
      type: 'missing-jsdoc',
      message: 'Consider adding JSDoc documentation with @example',
      severity: 'suggestion'
    })
  }

  // Check for project-specific patterns
  const projectPatterns = [
    /projectId/i,
    /userId/i,
    /apiKey/i,
    /process\.env/,
    /localhost/,
    /\.env/
  ]
  
  projectPatterns.forEach(pattern => {
    if (pattern.test(content)) {
      issues.push({
        type: 'project-specific',
        message: `Found potentially project-specific code: ${pattern.source}`,
        severity: 'warning'
      })
    }
  })

  // Check component name matches file name
  const componentNameMatch = content.match(/export\s+(?:const|function)\s+(\w+)/)
  if (componentNameMatch) {
    const componentName = componentNameMatch[1]
    const expectedName = fileName
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join('')
    
    if (componentName !== expectedName && componentName !== fileName) {
      suggestions.push({
        type: 'name-mismatch',
        message: `Component name "${componentName}" doesn't match file name "${fileName}". Consider renaming.`,
        severity: 'suggestion'
      })
    }
  }

  return { issues, suggestions }
}

async function fixComponent(content, issues, suggestions) {
  let fixedContent = content
  let needsManualReview = false

  // Fix missing displayName
  if (issues.some(i => i.type === 'missing-displayName')) {
    const componentNameMatch = content.match(/export\s+(?:const|function)\s+(\w+)/)
    if (componentNameMatch) {
      const componentName = componentNameMatch[1]
      if (!content.includes(`${componentName}.displayName`)) {
        const lastBrace = fixedContent.lastIndexOf('}')
        if (lastBrace !== -1) {
          fixedContent = fixedContent.slice(0, lastBrace) + 
            `\n\n${componentName}.displayName = "${componentName}"` +
            fixedContent.slice(lastBrace)
        }
      }
    }
  }

  // Check if we need to ask about other fixes
  const hasErrors = issues.some(i => i.severity === 'error')
  const hasWarnings = issues.some(i => i.severity === 'warning')

  if (hasErrors || hasWarnings || suggestions.length > 0) {
    needsManualReview = true
  }

  return { fixedContent, needsManualReview }
}

async function main() {
  console.log('\n🎨 Design System Component Extractor\n')
  console.log('This tool helps you extract components from projects into the design system.\n')

  // Get component file path
  const filePath = await question('Enter the path to the component file: ')
  
  if (!filePath) {
    console.log('❌ No file path provided. Exiting.')
    rl.close()
    return
  }

  const fullPath = path.resolve(filePath)
  
  if (!fs.existsSync(fullPath)) {
    console.log(`❌ File not found: ${fullPath}`)
    rl.close()
    return
  }

  // Read component content
  const content = readFile(fullPath)
  if (!content) {
    console.log(`❌ Could not read file: ${fullPath}`)
    rl.close()
    return
  }

  console.log('\n📋 Analyzing component...\n')

  // Analyze component
  const { issues, suggestions } = analyzeComponent(content, fullPath)

  // Display issues
  if (issues.length > 0) {
    console.log('⚠️  Issues found:\n')
    issues.forEach((issue, index) => {
      const icon = issue.severity === 'error' ? '❌' : '⚠️'
      console.log(`${icon} ${index + 1}. ${issue.message}`)
    })
    console.log('')
  }

  // Display suggestions
  if (suggestions.length > 0) {
    console.log('💡 Suggestions:\n')
    suggestions.forEach((suggestion, index) => {
      console.log(`💡 ${index + 1}. ${suggestion.message}`)
    })
    console.log('')
  }

  if (issues.length === 0 && suggestions.length === 0) {
    console.log('✅ No issues found! Component looks good.\n')
  }

  // Fix component
  const { fixedContent, needsManualReview } = await fixComponent(content, issues, suggestions)

  // Ask about fixes
  if (needsManualReview) {
    console.log('🔧 Would you like to apply automatic fixes?')
    const applyFixes = await question('(y/n): ')
    
    if (applyFixes.toLowerCase() === 'y') {
      // Ask about each fix
      for (const issue of issues) {
        if (issue.type === 'hardcoded-colors') {
          const fix = await question('Fix hardcoded colors? (y/n): ')
          if (fix.toLowerCase() !== 'y') {
            console.log('⚠️  Please fix hardcoded colors manually before extracting.')
          }
        }
        if (issue.type === 'hardcoded-spacing') {
          const fix = await question('Fix hardcoded spacing? (y/n): ')
          if (fix.toLowerCase() !== 'y') {
            console.log('⚠️  Please fix hardcoded spacing manually before extracting.')
          }
        }
        if (issue.type === 'hardcoded-radius') {
          const fix = await question('Fix hardcoded border radius? (y/n): ')
          if (fix.toLowerCase() !== 'y') {
            console.log('⚠️  Please fix hardcoded border radius manually before extracting.')
          }
        }
        if (issue.type === 'project-specific') {
          const fix = await question('Remove project-specific code? (y/n): ')
          if (fix.toLowerCase() !== 'y') {
            console.log('⚠️  Please remove project-specific code manually before extracting.')
          }
        }
      }
    }
  }

  // Get component name
  const componentNameMatch = fixedContent.match(/export\s+(?:const|function)\s+(\w+)/)
  const componentName = componentNameMatch ? componentNameMatch[1] : path.basename(fullPath, path.extname(fullPath))
  
  const finalComponentName = await question(`\nComponent name (default: ${componentName}): `) || componentName

  // Determine destination
  const designSystemPath = path.join(__dirname, '..', 'src', 'components', 'design-system')
  const destinationFile = path.join(designSystemPath, `${finalComponentName}.tsx`)

  // Check if file already exists
  if (fs.existsSync(destinationFile)) {
    const overwrite = await question(`\n⚠️  File already exists: ${destinationFile}\nOverwrite? (y/n): `)
    if (overwrite.toLowerCase() !== 'y') {
      console.log('❌ Extraction cancelled.')
      rl.close()
      return
    }
  }

  // Copy component
  console.log(`\n📦 Copying component to: ${destinationFile}`)
  writeFile(destinationFile, fixedContent)

  // Update index.ts
  const indexPath = path.join(designSystemPath, 'index.ts')
  const indexContent = readFile(indexPath) || ''
  
  // Check if already exported
  const exportPattern = new RegExp(`export\\s+.*\\s+from\\s+["'].*${finalComponentName}["']`)
  if (!exportPattern.test(indexContent)) {
    const addExport = await question('\n📝 Add export to index.ts? (y/n): ')
    if (addExport.toLowerCase() === 'y') {
      const exportLine = `export { ${finalComponentName} } from "./${finalComponentName}"\n`
      const typeExportLine = `export type { ${finalComponentName}Props } from "./${finalComponentName}"\n`
      
      // Find insertion point (after other exports, before comments)
      const lines = indexContent.split('\n')
      let insertIndex = lines.length
      
      // Find last export statement
      for (let i = lines.length - 1; i >= 0; i--) {
        if (lines[i].trim().startsWith('export')) {
          insertIndex = i + 1
          break
        }
      }
      
      lines.splice(insertIndex, 0, exportLine, typeExportLine)
      writeFile(indexPath, lines.join('\n'))
      console.log('✅ Added exports to index.ts')
    }
  }

  console.log('\n✅ Component extracted successfully!')
  console.log(`\n📁 Location: ${destinationFile}`)
  console.log('\n💡 Next steps:')
  console.log('   1. Review the component for any remaining issues')
  console.log('   2. Add it to the demo page (src/app/page.tsx) if needed')
  console.log('   3. Test it in the design system')
  console.log('   4. Commit to your design system repository\n')

  rl.close()
}

main().catch(console.error)

