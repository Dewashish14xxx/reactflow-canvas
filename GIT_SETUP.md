# Git Setup Instructions

## Issue
Git is installed on your system but not accessible from PowerShell. This happens when Git is not added to the system PATH.

## Solution Options

### Option 1: Open Git Bash (Recommended)
Git Bash is likely installed with your Git installation:

1. Open **Start Menu** and search for "Git Bash"
2. Navigate to your project:
   ```bash
   cd /c/Users/dewas/Documents/finance-tracker/reactflow-canvas
   ```
3. Run the following commands:
   ```bash
   git init
   git config user.name "Dewashish Shahare"
   git config user.email "dewashishshahare1@gmail.com"
   git add .
   git commit -m "Initial commit: ReactFlow Canvas application with all features"
   git branch -M main
   ```
4. Create repository on GitHub:
   - Go to https://github.com/new
   - Name: `reactflow-canvas`
   - Keep it public
   - Don't initialize with README (we already have one)
   - Click "Create repository"
5. Push to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/reactflow-canvas.git
   git push -u origin main
   ```

### Option 2: Use GitHub Desktop
If you have GitHub Desktop installed:

1. Open GitHub Desktop
2. File → Add Local Repository
3. Choose: `C:\Users\dewas\Documents\finance-tracker\reactflow-canvas`
4. Click "create a repository" if prompted
5. Fill in:
   - Name: reactflow-canvas
   - Description: ReactFlow Canvas application for Ainyx Solutions assessment
   - Keep "Git Ignore" and "License" as None
6. Click "Create Repository"
7. Click "Publish repository" 
8. Make it Public
9. Click "Publish Repository"

### Option 3: Use VS Code
If you have VS Code installed:

1. Open VS Code
2. File → Open Folder → Select `reactflow-canvas` folder
3. Click the Source Control icon (left sidebar, looks like branches)
4. Click "Initialize Repository"
5. Stage all changes (click + next to "Changes")
6. Type commit message: "Initial commit: ReactFlow Canvas application"
7. Click the checkmark to commit
8. Click "Publish Branch" at the bottom
9. Choose "Publish to GitHub public repository"
10. Select the name `reactflow-canvas`

### Option 4: Fix PowerShell PATH
Add Git to your PowerShell session:

1. Find your Git installation:
   - Check: `C:\Program Files\Git\cmd\git.exe`
   - Or: `C:\Program Files (x86)\Git\cmd\git.exe`
2. Once found, add to PATH temporarily:
   ```powershell
   $env:Path += ";C:\Program Files\Git\cmd"
   git --version  # Test if it works
   ```
3. Then run the commands from Option 1

## After Pushing to GitHub

Once your repository is on GitHub:

1. Copy the repository URL (e.g., `https://github.com/yourusername/reactflow-canvas`)
2. Go to the submission form: https://forms.gle/AwaEwAv1622T6Z5N7
3. Submit:
   - GitHub Repository URL
   - Your resume

## Project Location
**Full Path:** `C:\Users\dewas\Documents\finance-tracker\reactflow-canvas`

## Deliverables Checklist
- [x] Complete application (all features working)
- [x] README.md (comprehensive documentation)
- [x] reasoning.md (technical decisions)
- [x] TypeScript strict mode
- [x] All required technologies (React, Vite, ReactFlow, Zustand, TanStack Query, MSW)
- [ ] GitHub repository (you're working on this now)
- [ ] Google Form submission

## Need Help?
If you continue to have issues, you can:
1. Take a screenshot of the error
2. Try each option above in order
3. The application is ready and working - just needs to be pushed to GitHub!

**The hard work is done - your application is complete and tested! Just need to get it on GitHub.**
