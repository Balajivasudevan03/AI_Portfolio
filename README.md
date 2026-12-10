# My AI Portfolio Website

A simple portfolio site to showcase the AI projects I have built.
It uses plain HTML, CSS and JavaScript, so there is nothing to install and it works directly on GitHub Pages.

## What is in this folder

| File | What it is | Do I edit it? |
|---|---|---|
| `content.js` | **All my text: About Me, skills, projects, links** | **Yes, this is the main file** |
| `index.html` | Page structure and the browser tab title / description | Only the title and description (lines 7-11) |
| `style.css` | Colours and design | Optional (change colours at the top) |
| `script.js` | Builds the page from `content.js` | No |
| `images/` | My photo and project screenshots (create this folder) | Add files here |
| `README.md` | This guide | No |

---

## 1. Edit the About Me section

1. Open `content.js`.
2. Find the block that starts with `const PROFILE = {`.
3. Change the text between the quotes:

```js
const PROFILE = {
  name: "Balaji",
  tagline: "AI Builder | Machine Learning | Robotics",
  intro: "I build practical AI projects, from idea to working demo.",
  photo: "images/me.jpg",          // your photo (or "" for no photo)
  about: [
    "First paragraph about me.",
    "Second paragraph about me."   // add as many lines as you want
  ],
  facts: [
    { label: "Location", value: "India" },
    { label: "Focus", value: "AI, Robotics" }
  ],
  email: "me@example.com",
  github: "https://github.com/my-username",
  linkedin: "https://www.linkedin.com/in/my-username",
  resume: "resume.pdf"             // or "" to hide the button
};
```

4. Save the file and refresh the page.

**Tips**
- To add a paragraph: add a new line of text in quotes inside `about: [ ... ]`, with a comma after the previous line.
- To add a quick fact: copy one `{ label: "...", value: "..." }` line and edit it.
- To hide a link (for example LinkedIn): set it to `""`.
- To add a photo: put the image in the `images` folder (for example `images/me.jpg`) and set `photo: "images/me.jpg"`.

## 2. Add a new project (do this every time you build something new)

1. Open `content.js` and scroll to `const PROJECTS = [`.
2. Copy one full project block, from `{` to `}`.
3. Paste it **below the last project**.
4. Make sure the project above it ends with a comma `,`.
5. Change the details.

```js
  {
    title: "Chatbot for Students",
    description: "A chatbot that answers questions from course notes using an LLM.",
    category: "NLP",
    tech: ["Python", "OpenAI API", "Streamlit"],
    image: "images/chatbot.png",
    github: "https://github.com/my-username/student-chatbot",
    demo: "https://my-chatbot.streamlit.app"
  }
```

What each field does:

- `title`: project name.
- `description`: one or two lines about what it does.
- `category`: a group name. **Filter buttons are created automatically**, so using a new category (for example `"Robotics"`) creates a new button. Spell it the same way every time.
- `tech`: list of tools used, each in quotes, separated by commas.
- `image`: screenshot in the `images` folder, or `""` to show a coloured placeholder.
- `github`: link to the code, or `""` to hide the button.
- `demo`: link to the live demo, or `""` to hide the button.

**To remove a project:** delete its whole `{ ... }` block (and fix the commas).
**To reorder projects:** cut and paste blocks. The first one appears first.

**Common mistake:** forgetting the comma between two project blocks. If the page goes blank after an edit, this is the most likely cause (see Troubleshooting).

## 3. Edit skills

In `content.js`, edit the `SKILLS` list:

```js
const SKILLS = ["Python", "Machine Learning", "Computer Vision"];
```

## 4. Change the browser tab title and description

Open `index.html` and edit the `<title>` and the `<meta name="description" ...>` lines near the top. This is what Google and WhatsApp/LinkedIn previews show.

## 5. Change the colours (optional)

Open `style.css`. The first lines define `--accent` and `--accent-2` (the main colours). Change the hex codes, for example `#6c8cff`.

---

## 6. Preview on my computer

Double-click `index.html` to open it in your browser. Edit `content.js`, save, and refresh to see changes.

## 7. Deploy to GitHub Pages (get my live link)

### Option A: Using the GitHub website (easiest, no commands)

1. Create a free account at https://github.com if you do not have one.
2. Click **+** (top right) > **New repository**.
3. Repository name: `ai-portfolio` (or `YOUR-USERNAME.github.io` for a shorter link, see the note below).
4. Choose **Public**, then click **Create repository**.
5. Click **uploading an existing file**.
6. Drag in `index.html`, `style.css`, `script.js`, `content.js`, `README.md` and the `images` folder (if you have one).
7. Click **Commit changes**.
8. Go to **Settings > Pages**.
9. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
10. Set **Branch** to `main` and folder to `/ (root)`, then click **Save**.
11. Wait 1 to 2 minutes and refresh the Pages screen. A green box shows your link.

### Option B: Using git commands

Install Git first (https://git-scm.com). Create an empty repository on GitHub, then open a terminal in your project folder:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ai-portfolio.git
git push -u origin main
```

Then do steps 8 to 11 from Option A.

### My live link

```
https://YOUR-USERNAME.github.io/ai-portfolio/
```

**Note:** if you name the repository exactly `YOUR-USERNAME.github.io`, the link becomes just `https://YOUR-USERNAME.github.io/`.

## 8. Update the site later (new project or About Me change)

**On the GitHub website:**
1. Open your repository and click `content.js`.
2. Click the pencil icon (Edit).
3. Make your change (add a project, edit About Me).
4. Click **Commit changes**.
5. Wait 1 to 2 minutes and refresh your live link.

To add a screenshot: open the `images` folder in the repository, click **Add file > Upload files**, and upload it. Then use `image: "images/filename.png"` in your project.

**With git:**

```bash
git add .
git commit -m "Add new project"
git push
```

## Troubleshooting

| Problem | Fix |
|---|---|
| Page is blank or sections are empty | A typo in `content.js` (missing comma, quote or bracket). Press **F12**, open **Console**, and read the error line number. |
| 404 error on the live link | Check **Settings > Pages** is set to branch `main`, folder `/ (root)`. Make sure the file is named exactly `index.html` and is not inside another folder. |
| Page has no styling | `style.css` must be in the same folder as `index.html` and named exactly the same (lowercase). |
| Image does not show | Check the path and name match exactly, including capital letters and the extension (`.png` vs `.jpg`). Example: `images/chatbot.png`. A placeholder is shown if the image is missing. |
| Changes not appearing after update | Wait 2 minutes, then hard refresh (Ctrl + Shift + R, or Cmd + Shift + R on Mac). |
| Filter buttons missing | They only appear when you have two or more different categories. |
