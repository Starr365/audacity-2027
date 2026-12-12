# The Audacity Conference 2027 (pitch demo)

    npm install
    npm run dev      # http://localhost:3000

Push to your GitHub: `git init && git add . && git commit -m "init" && git remote add origin <your-repo> && git push -u origin main`
Deploy: import the repo on Vercel (zero config).

Swap in real assets:
- Photos: drop into `public/people/` as olushola.jpg, debola.jpg, ibukun.jpg, iren.jpg, triciabiz.jpg
- Logo: replace the `Logo` component in `app/page.js` with an <img> of the official file
- Check the start time: the flyers say both 8am and 9am. The site uses 8:00 AM.

## Admin insights (`/admin`)
- Shows SAMPLE data for the pitch. Wire it to real numbers (GA4 / Plausible / your own store) before launch.
- Add real auth before exposing `/admin` publicly (e.g. Vercel password protection or NextAuth).
- Buy buttons already tag Selar links with `utm_source=website&utm_content=<hero|general|prime|footer>` and push a `buy_click` event to `window.dataLayer` (`lib/track.js`).
- To collect real data: create `.env.local` with `NEXT_PUBLIC_GA_ID=G-XXXXXXX` and read the numbers in Google Analytics, or feed them into `/admin`.
- Completed sales stay in Selar. The admin page has a box to type that number in for the funnel.
