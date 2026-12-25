# CompTIA portfolio

Danilo Piga's study notes, network tools and certification journey. Plain HTML, CSS and JavaScript, with no build step and nothing loaded from other sites.

## Put it online with GitHub Pages

1. Create a new public repository on GitHub, for example `comptia-portfolio`.
2. From inside this folder, run:

   ```
   git init -b main
   git add .
   git commit -m "First version of the site"
   git remote add origin https://github.com/YOUR-USERNAME/comptia-portfolio.git
   git push -u origin main
   ```

3. On GitHub, open the repository's **Settings**, then **Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/comptia-portfolio/`.

Every link is relative, so the site also works at `YOUR-USERNAME.github.io` or on your own domain.

## Updating the site later

Copy the new files over the old ones, but keep your own `assets/contact.js`. Then run:

```
git add .
git commit -m "Update the site"
git push
```

## See it on your computer first

Double-clicking a page won't follow the folder links properly. Run a small local server from this folder instead:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Where to change things

| To change | Open |
| --- | --- |
| Email, LinkedIn and GitHub links | `assets/contact.js` |
| Text, tables and cards | the page's `index.html`, straight in the HTML |
| Lookup answers and flashcards on a topic page | `DATA`, in the `page.js` file beside that page |
| Ports in the port lookup and quiz | the list in the port numbers `page.js`. Update the table in its `index.html` too |
| How the lookup screen works on topic pages | `assets/topic.js` |

The Contact section stays hidden until `assets/contact.js` has at least one link in it.

## Security

Every page carries a Content Security Policy: only scripts, fonts and images from this site can load, and forms are blocked. Scripts written inside a page will not run, so put new code in a `.js` file. If you edit the script in `404.html`, its `sha256-` value needs updating too.

There are no cookies, no tracking and no logins. Anything in this repository is public, including its history, so never commit passwords, keys or private details.

## Folders

```
index.html                     Home
certs/a-plus/<group>/<topic>/  20 A+ topic pages
certs/network-plus/            Network+ plan, and eight pages from CCNA study
toolkit/                       Subnet calculator and data unit converter
resources/                     Courses and practice sites
assets/                        Scripts, fonts, badge and icon
404.html                       Shown for a wrong address
```

## Fonts

IBM Plex Sans and VT323 are included under the SIL Open Font License. The licence files are in `assets/fonts/`. The CompTIA badge belongs to CompTIA.
