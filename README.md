# Joydip Dey — Portfolio

Static site (HTML, CSS, JavaScript). No build step.

## Push to GitHub
Create an empty repository named `portfolio` on GitHub, then run this inside this folder:

    git init
    git add .
    git commit -m "Portfolio"
    git branch -M main
    git remote add origin https://github.com/joydipdey01/portfolio.git
    git push -u origin main

## Deploy on Vercel
1. vercel.com > Add New > Project > import the repository.
2. Project name: `joydipdey`. Framework preset: Other. Leave build settings empty.
3. Deploy.

If your address is not https://joydipdey.vercel.app, run `python tools/set-domain.py https://your-address.vercel.app`, then commit and push.

## Get found on Google
1. Open Google Search Console, add your site as a "URL prefix" property.
2. Verify with the HTML tag method: paste the tag inside `<head>` in index.html and push.
3. Submit `sitemap.xml`, then use URL inspection > Request indexing.
4. Do the same in Bing Webmaster Tools.
5. Link to the new site from GitHub, LinkedIn and your project READMEs.
6. Delete the old Netlify site (or redirect it) so Google does not see two copies.
