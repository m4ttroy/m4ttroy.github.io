# Matthew Troy P. — Engineering Portfolio

A responsive, single-page engineering portfolio for GitHub Pages. Built with plain HTML, CSS and JavaScript — no framework, package installation or build step required.

**Live site:** https://m4ttroy.github.io/  
**Repository:** https://github.com/m4ttroy/m4ttroy.github.io  
**Contact:** matthew.troy271@gmail.com

## Included sections

- Hero and professional introduction
- About
- Featured projects: U-ROV, ROS 2 / Gazebo, PLC / CODESYS, and Control Systems
- Technical capabilities
- Research summary and evaluation metrics
- Contact links

## Preview locally

1. Download and extract this folder.
2. Open the `engineering-portfolio` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Update the existing GitHub Pages repository

This is a static website. Keep the repository name `m4ttroy.github.io` and publish the files at the repository root.

### Recommended replacement procedure

1. Open your existing repository: https://github.com/m4ttroy/m4ttroy.github.io
2. Download or clone your current repository first so you have a backup.
3. Copy the contents of this `engineering-portfolio` folder into the root of the local repository. The root should contain `index.html`, `styles.css`, `script.js`, `README.md` and the `assets/` folder.
4. Replace the existing files when prompted. Do not create an extra nested `engineering-portfolio/` directory in the GitHub repository.
5. Review the files, then commit and push the changes to your publishing branch (commonly `main`).
6. In GitHub, open **Settings → Pages** and confirm the existing source/branch configuration. There is no need to create a new repository or change your site URL.
7. After the deployment completes, refresh https://m4ttroy.github.io/ . GitHub Pages may take a few minutes to publish changes.

### Git commands (if using a local clone)

Run these from the root of your existing repository after copying the new files into it:

```bash
git status
git add index.html styles.css script.js README.md assets/favicon.svg
git commit -m "Upgrade engineering portfolio"
git push origin main
```

If your publishing branch is not `main`, replace `main` with the correct branch.

## Before adding more project details

The current project artwork is CSS/SVG-style illustration, not a photograph or a measured result. Add your own Gazebo screenshots, robot renders, PLC screenshots, controller plots, repository links and verified performance results when ready. Do not publish placeholder metrics as experimental findings.

To add a new project, duplicate one `<article class="project-card">` in `index.html`, update its title, description, bullet points and tags, and add a real project image or repository link when available.
