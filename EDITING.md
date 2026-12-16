# Updating the invitation

The public site is deployed from this folder to GitHub Pages. Edit `site-config.js` to change the couple names, date/time, venue, map link, photo paths, music file, or RSVP endpoint. After changing files, commit and push them to the `main` branch to publish the update.

## Photos and music

Add your image files to an `images` folder and list their paths in `photoUrls`, for example `["images/couple-1.jpg", "images/couple-2.jpg"]`. Add an audio file to the repository and set `musicUrl`, for example `"music/wedding-song.mp3"`. Leave either value empty until the files are ready.

## Collecting RSVPs in Google Sheets

The current form stores wishes only in each guest's browser. To collect responses centrally:

1. Create a Google Sheet and open **Extensions → Apps Script**.
2. Replace the editor contents with `google-apps-script/Code.gs` and save.
3. Choose **Deploy → New deployment → Web app**. Set **Execute as** to your account and access to **Anyone** so guests can submit.
4. Deploy, copy the web app URL ending in `/exec`, and put it in `googleSheetsUrl` in `site-config.js`.
5. Commit and push `site-config.js` so the change reaches the public site.

Anyone with the public URL can submit an RSVP. Do not put passwords or private keys in the site configuration.
