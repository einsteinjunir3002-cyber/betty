# ⚡ QUICK START GUIDE

Get Betty's Birthday Website running in 60 seconds!

---

## 🚀 STEP 1: Open the Website

1. Navigate to your `betty` folder
2. Right-click on `index.html`
3. Select "Open with" → Your browser (Chrome, Firefox, Safari, etc.)
4. **Done!** The website loads automatically

---

## 🎵 STEP 2: Add Music (Optional but Recommended)

1. Open `MUSIC-SETUP.md` in this folder
2. Follow ONE of the methods to get your music URL
3. Open `script.js` with a text editor
4. Find line 24: `MUSIC_URL: '',`
5. Replace with: `MUSIC_URL: 'YOUR-MUSIC-URL-HERE',`
6. Save and refresh the browser
7. Click the music button (bottom-right corner) to play!

---

## 🎨 STEP 3: Customize Everything

### Quick Edits (Open in Text Editor):

**Edit Main Text:**
- Open `index.html`
- Search and replace text directly
- Save and refresh browser

**Add Your Photos:**
- Open `index.html`
- Find "📸" emoji in memory cards
- Replace with `<img src="your-photo-url.jpg" alt="photo">`
- Repeat for 6 memory cards

**Change Birthday Date:**
- Open `script.js`
- Find line 25: `BIRTHDAY_DATE: new Date(new Date().getFullYear(), 4, 26),`
- Change `4, 26` to `month-1, day` (e.g., `11, 25` for December 25)

**Change Colors:**
- Open `styles.css`
- Top section has color variables
- Edit `--neon-pink: #ff006e;` to your chosen color (hex code)

**Add More Reasons:**
- Open `script.js`
- Find the REASONS array (around line 26)
- Add new reasons in the format: `"Your reason here ✨",`

---

## 🧪 STEP 4: Test Everything

- [ ] Music plays when you click the button
- [ ] Theme toggle works (🌙 button, top-right)
- [ ] Scroll down to see all sections
- [ ] Click envelope cards to see messages
- [ ] Click "Generate Reason" button
- [ ] Test on your phone
- [ ] Check countdown timer date

---

## 📱 STEP 5: Share with Betty

### Online (Easiest):
1. Drag all files to [Netlify.com](https://netlify.com) (free)
2. Get a shareable link
3. Send Betty the link!

### Local:
1. Zip the entire `betty` folder
2. Email or share with Betty
3. She extracts and opens `index.html`

### QR Code:
1. Generate QR code from hosted URL
2. Betty scans and opens in browser

---

## 🎯 ESSENTIAL FILES

| File | Purpose | Edit? |
|------|---------|-------|
| `index.html` | Main content & structure | YES - Text, structure |
| `styles.css` | All styling & animations | MAYBE - Colors, fonts |
| `script.js` | All interactivity | YES - Music URL, date, reasons |
| `README.md` | Full documentation | NO - Reference only |
| `MUSIC-SETUP.md` | Music guide | NO - Reference only |
| `QUICK-START.md` | This file | NO - Reference only |

---

## 💡 QUICK CUSTOMIZATION CHECKLIST

Before sending to Betty:

- [ ] Added your music URL in `script.js` line 24
- [ ] Updated birthday date in `script.js` line 25
- [ ] Edited all section text in `index.html`
- [ ] Replaced emoji with your photos (optional)
- [ ] Added personal reasons in `script.js`
- [ ] Tested music playback
- [ ] Tested on mobile device
- [ ] All links work
- [ ] No spelling errors

---

## 🔧 COMMON EDITS

### Edit Text in Memory Cards
Find in `index.html`:
```html
<h3>The Beginning</h3>
<p>When life was just classes, laughter...</p>
```

Replace with your text. Save and refresh.

### Edit "Open When" Messages
Find in `index.html` the section that says:
```html
<h3>Hey Betty,</h3>
<p>You are so much braver...</p>
```

Replace with your personal messages.

### Add Your First Photo
In memory card, change:
```html
<div class="memory-image placeholder-img">📸</div>
```

To:
```html
<div class="memory-image placeholder-img">
    <img src="https://your-image-url.jpg" style="width:100%; height:100%; object-fit:cover; border-radius:15px;">
</div>
```

---

## ⌨️ KEYBOARD SHORTCUTS

While on the website:
- **M** - Toggle music
- **T** - Toggle theme (dark/light)
- **Click 5 stars** - Easter egg!

---

## 🎯 MOST IMPORTANT STEPS

1. **Add Music URL** ← Do this first!
2. **Update Birthday Date** ← So countdown works
3. **Edit Personal Text** ← Make it about Betty
4. **Test on Mobile** ← Looks amazing everywhere
5. **Share with Betty** ← She'll love it!

---

## 📞 IF SOMETHING BREAKS

1. **Music doesn't play?** → Check MUSIC-SETUP.md
2. **Text doesn't show?** → Save the file again
3. **Colors look wrong?** → Clear browser cache (Ctrl+Shift+Delete)
4. **Mobile looks bad?** → Zoom out browser
5. **Still stuck?** → Check README.md troubleshooting section

---

## 🎉 YOU'RE READY!

Your website is ready to customize. Start with:
1. Add your music
2. Update the birthday date
3. Edit the text to be personal to Betty
4. Share and celebrate!

---

## 📋 FILE STRUCTURE

```
betty/
├── index.html          (Main website)
├── styles.css          (All styling)
├── script.js           (All interactivity)
├── README.md           (Full documentation)
├── MUSIC-SETUP.md      (Music guide)
├── QUICK-START.md      (This file)
└── song.mp3            (Optional - your music file)
```

---

## 🌟 NEXT STEPS

1. Open `index.html` in your browser
2. Open this folder in your text editor
3. Start customizing!
4. Test in browser as you go
5. Refresh (Ctrl+R or Cmd+R) to see changes
6. Share with Betty when ready!

---

**That's it! Have fun and Happy Birthday Betty! 🎉💕**

---

### Pro Tips:
- Save all text edits before refreshing browser
- Use Chrome DevTools (F12) to test responsive design
- Keep backup of original files before major changes
- Test music on different devices
- Share on mobile to check mobile experience

---

Need more help? Open **README.md** for complete documentation.
