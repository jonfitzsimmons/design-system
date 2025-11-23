# GitHub Setup Instructions

Follow these steps to set up your design system on GitHub.

## Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in the details:
   - **Repository name**: `jon-ds` (or your preferred name)
   - **Description**: "Reusable design system built with Chakra UI and Next.js"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **"Create repository"**

## Step 2: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# If you haven't committed yet (you should have, but just in case)
git add .
git commit -m "Initial commit: Design system with Chakra UI v3"

# Add the remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/jon-ds.git

# Or if you prefer SSH:
# git remote add origin git@github.com:YOUR_USERNAME/jon-ds.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Verify Setup

1. Go to your repository on GitHub
2. You should see all your files
3. Check that the README displays correctly
4. Verify the repository structure looks good

## Step 4: Set Up GitHub Actions (Optional)

The CI workflow is already configured in `.github/workflows/ci.yml`. It will:
- Run on every push to main
- Run on pull requests
- Test the build and linting

GitHub Actions will automatically run when you push.

## Step 5: Configure Repository Settings

### Recommended Settings:

1. **Settings → General**
   - Enable "Issues" (for component requests)
   - Enable "Discussions" (optional, for community)

2. **Settings → Pages** (if you want GitHub Pages)
   - Source: Deploy from a branch
   - Branch: `main` / `docs` folder (if you add one)

3. **Settings → Actions → General**
   - Allow all actions and reusable workflows

## Step 6: Add Topics/Tags

Add topics to your repository for discoverability:
- `design-system`
- `chakra-ui`
- `nextjs`
- `typescript`
- `react`
- `component-library`

## Using the Repository in Projects

### Option 1: Clone and Copy Files

```bash
# Clone the design system
git clone https://github.com/YOUR_USERNAME/jon-ds.git

# Copy relevant files to your project
cp -r jon-ds/src/theme your-project/src/
cp -r jon-ds/src/components/design-system your-project/src/components/
cp jon-ds/src/components/ui/provider.tsx your-project/src/components/ui/
```

### Option 2: Use as Git Submodule

```bash
# In your project directory
git submodule add https://github.com/YOUR_USERNAME/jon-ds.git design-system
```

### Option 3: Use as Template

1. Click "Use this template" on GitHub
2. Create a new repository from the template
3. Customize for your project

## Updating the Design System

When you make changes:

```bash
# Make your changes
# ...

# Commit and push
git add .
git commit -m "Add new component: Modal"
git push origin main
```

## Sharing with Team

1. Add collaborators in **Settings → Collaborators**
2. Or create an organization and move the repository there
3. Set up branch protection rules if needed

## Next Steps

- [ ] Create the GitHub repository
- [ ] Push your code
- [ ] Set up repository settings
- [ ] Test the CI workflow
- [ ] Share with your team
- [ ] Start using in projects!

