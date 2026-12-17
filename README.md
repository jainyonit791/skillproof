# SkillProof

Test the skills on your resume.

Many people add skills to their resume that they cannot explain in an interview.
SkillProof gives a short test for each skill and shows an honest result.

**Live site:** https://skillproof-three-ochre.vercel.app/

## Features

- 11 skills: JavaScript, Python, SQL, React, HTML & CSS, Git, Excel, DSA Basics, Java, C++, Power BI
- 12 questions per skill, 3.5 minute timer per test
- Short explanation after every answer
- Score, verdict and full review at the end
- Best score saved in the browser (localStorage)
- Paste your resume text: it finds the skills in it and starts the tests

## Run locally

No install or build needed. It is plain HTML, CSS and JavaScript.

Open `index.html` in a browser, or run a small server:

```bash
python -m http.server 5173
```

Then open http://127.0.0.1:5173

## Deploy on GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to Settings -> Pages.
3. Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Save. The site will be at `https://<your-username>.github.io/<repo-name>/`.

## Files

```
skillproof/
├── index.html   # page structure
├── styles.css   # styles
├── app.js       # questions, detection, quiz logic
├── README.md
└── .gitignore
```

## Add a new skill

Open `app.js` and add an entry to the `SKILLS` array with `id`, `name`, `icon`,
`desc` and 12 `questions`. Add its keywords to `SKILL_ALIASES` so the
resume detector can find it too.
