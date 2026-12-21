# Jungle Hut website

Pre-launch homepage, built with Next.js.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Put it online

Push this folder to a GitHub repository, then import that repository in Vercel. No build settings need changing.

## Where things are

| To change | Edit |
| --- | --- |
| Homepage text, products, journeys, stories | `content/home.js` |
| Our Products page | `content/home.js` (`products` and `journeys`), `app/products/page.jsx` |
| Menu, contact details, social links | `content/site.js` |
| Form fields and confirmation messages | `content/forms.js` |
| Gift box, business and culture pages | `app/gifting/`, `app/business/`, `app/culture/` |
| Pages behind the buttons (holding pages for now) | `content/pages.js` |
| Colours, type and layout | `app/globals.css` |
| Photos and video | `public/media/` |

## Replace a placeholder

Add the photo to `public/media/`, then in `content/home.js` give that item a `src` and `alt`:

```
{ name: 'Assam black tea', note: '...', src: '/media/assam.webp', alt: 'A cup of Assam tea' }
```

The business photo is set directly in `app/business/page.jsx`.

## Add the homepage clips

The tea, coffee, fox nut and spice sections each hold three short clips, listed under `clips` in `content/home.js`.

1. Export each clip as below and save it in `public/media/clips/`.
2. Add `src` and `poster` to its line, for example:

```
{ label: 'Coffee cherries being picked', src: '/media/clips/coffee-picking.mp4', poster: '/media/clips/coffee-picking.jpg' }
```

| Setting | Use |
| --- | --- |
| Length | 4 to 5 seconds, cut so the end meets the start |
| Shape | Landscape 16:9, with the subject near the centre |
| Size | 1920 x 1080 for the large clip, 1280 x 720 for the small ones |
| Format | MP4 (H.264), no audio track |
| File size | Under 2.5 MB large, under 1 MB small |
| Poster | A still from the first frame, JPG or WebP |

Clips load and play only while on screen, and stay still for visitors who ask for reduced motion.

## Connect the forms

All forms post to `/api/enquiry`. Set `FORM_WEBHOOK_URL` in Vercel (Settings, Environment Variables) to a Zapier, Make, CRM or Google Sheets webhook, then redeploy. Until then the forms run in preview mode: they tell the visitor that nothing was saved.

## Before launch

- [ ] Connect the forms and send a test through each one
- [ ] Add the privacy policy and terms (`content/pages.js`)
- [ ] Add contact details and social links (`content/site.js`)
- [ ] Client approval for product ranges, taste notes, the coffee journey (not in the brief) and any organic claim
- [ ] Replace the remaining placeholders
- [ ] Set `draft: false` in `content/site.js`, which removes placeholder labels and lets search engines index the site
