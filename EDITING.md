# Updating the invitation

The public site is deployed from this folder to GitHub Pages. Edit `site-config.js` to change the couple names, date/time, venue, map link, photo paths, music file, or RSVP endpoint. After changing files, commit and push them to the `main` branch to publish the update.

## Add your own photos and music on GitHub

1. Open the repository on GitHub and open the `images` folder.
2. Select **Add file → Upload files**, choose your JPG or PNG photos, then commit the upload to `main`.
3. Open `site-config.js`, select the pencil icon, and list the exact uploaded paths in `photoUrls`. For example:

   ```js
   photoUrls: ["images/couple-1.jpg", "images/couple-2.jpg"],
   ```

4. Commit the settings change to `main`. The site redeploys automatically.

To add original music, upload an MP3 or OGG file into the `music` folder in the same way, then set its exact path:

```js
musicUrl: "music/our-song.mp3",
```

The opening video section plays `videos/wedding-intro.mp4` muted and on repeat, with the full video frame visible. Replace that file to use another H.264 MP4 clip. Browsers block sound autoplay in many cases, so the YouTube song starts automatically where allowed; guests can use the music button if it is blocked.

The gallery displays up to four photos. Keep the filenames and letter case exactly the same as the uploaded files.

## Collecting RSVPs in Google Sheets

The current form stores wishes only in each guest's browser. To collect responses centrally:

1. Create a Google Sheet and open **Extensions → Apps Script**.
2. Replace the editor contents with `google-apps-script/Code.gs` and save.
3. Choose **Deploy → New deployment → Web app**. Set **Execute as** to your account and access to **Anyone** so guests can submit.
4. Deploy, copy the web app URL ending in `/exec`, and put it in `googleSheetsUrl` in `site-config.js`.
5. Commit and push `site-config.js` so the change reaches the public site.

Anyone with the public URL can submit an RSVP. Do not put passwords or private keys in the site configuration.
