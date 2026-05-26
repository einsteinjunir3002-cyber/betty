# 🎨 CUSTOMIZATION TEMPLATE

Copy-paste these templates to quickly customize sections.

---

## 📸 MEMORY CARD TEMPLATE

Find in `index.html`, around line 154-215, and replace sections like this:

### Template Format:
```html
<!-- Memory Card X -->
<div class="memory-card" data-year="YEAR">
    <div class="card-inner">
        <div class="card-front">
            <div class="memory-image placeholder-img">EMOJI</div>
        </div>
        <div class="card-back">
            <h3>TITLE</h3>
            <p>DESCRIPTION OF MEMORY</p>
        </div>
    </div>
</div>
```

### Example Custom Card:
```html
<!-- Memory Card 1 -->
<div class="memory-card" data-year="2019">
    <div class="card-inner">
        <div class="card-front">
            <div class="memory-image placeholder-img">🎊</div>
        </div>
        <div class="card-back">
            <h3>When We Met</h3>
            <p>That first day we became friends and I knew my life would never be the same. You made everything feel right.</p>
        </div>
    </div>
</div>
```

---

## 💌 OPEN WHEN LETTER TEMPLATE

Find around line 270-335 and customize messages:

### Template:
```html
<!-- Envelope X -->
<div class="envelope-card">
    <div class="envelope">
        <div class="envelope-flap"></div>
        <div class="envelope-body">
            <p class="envelope-label">Open when CONDITION</p>
            <div class="envelope-icon">EMOJI</div>
        </div>
    </div>
    <div class="letter-content hidden">
        <h3>Dear Betty,</h3>
        <p>YOUR PERSONALIZED MESSAGE HERE</p>
    </div>
</div>
```

### Example Custom Letter:
```html
<!-- Envelope Custom -->
<div class="envelope-card">
    <div class="envelope">
        <div class="envelope-flap"></div>
        <div class="envelope-body">
            <p class="envelope-label">Open when you need a laugh</p>
            <div class="envelope-icon">😄</div>
        </div>
    </div>
    <div class="letter-content hidden">
        <h3>Betty,</h3>
        <p>Remember that time we did [inside joke]? I'm laughing just thinking about it. You have such a gift for making people smile. That's one of my favorite things about you. Go smile at someone today - you're amazing at it. 😄</p>
    </div>
</div>
```

---

## ⭐ REASONS TEMPLATE

Find in `script.js` around line 26 in the `REASONS` array:

### Current Format:
```javascript
REASONS: [
    "Reason 1 EMOJI",
    "Reason 2 EMOJI",
    "Reason 3 EMOJI",
],
```

### Add Your Custom Reasons:
```javascript
REASONS: [
    "You're an amazing listener and actually care ❤️",
    "Your creativity inspires everyone around you 🎨",
    "You handle challenges with grace and strength 💪",
    "Your laugh is contagious and brings joy 😄",
    "You make people feel valued just by being present 🌟",
    "Your loyalty means the world to me 👑",
    "You deserve all the happiness in the world 💕",
],
```

---

## 🎉 FINAL MESSAGE TEMPLATE

Find around line 590 in `index.html`, final-text section:

### Current:
```html
<p class="final-text">
    People change, time moves, and life becomes busy. 
    But some people leave fingerprints on your memories forever. 
    <br><br>
    <span class="highlight">Thank you for being part of mine.</span>
    <br><br>
    Happy Birthday Betty ❤️
</p>
```

### Customize to:
```html
<p class="final-text">
    Through every season of life, through every change and every mile between us,
    you've remained constant in my heart. 
    <br><br>
    <span class="highlight">Thank you for being YOU.</span>
    <br><br>
    Today we celebrate you, Betty. Forever and always. 💕
</p>
```

---

## 📮 GUESTBOOK TEMPLATE

Around line 575-590, customize sample messages:

### Template:
```html
<div class="message-box sample-message">
    <div class="message-author">Person's Name</div>
    <p class="message-text">
        "Their birthday message here. Make it heartfelt and genuine."
    </p>
</div>
```

### Example:
```html
<div class="message-box sample-message">
    <div class="message-author">Your Friend</div>
    <p class="message-text">
        "Betty, you're the kind of friend everyone wishes they had. Your kindness, your humor, your authenticity - it all makes the world better. Happy Birthday to someone truly special! 🎉"
    </p>
</div>
```

---

## 🎵 MUSIC URL TEMPLATE

In `script.js` around line 24:

### Current:
```javascript
MUSIC_URL: '',
```

### With Cloudinary:
```javascript
MUSIC_URL: 'https://res.cloudinary.com/YOUR_NAME/video/upload/v12345/song.mp3',
```

### With Local File:
```javascript
MUSIC_URL: './song.mp3',
```

### With Firebase:
```javascript
MUSIC_URL: 'https://firebasestorage.googleapis.com/v0/b/project.appspot.com/o/song.mp3',
```

---

## 📅 BIRTHDAY DATE TEMPLATE

In `script.js` around line 25:

### Current (May 26):
```javascript
BIRTHDAY_DATE: new Date(new Date().getFullYear(), 4, 26),
```

### Change Month/Day:
```javascript
// January 15
BIRTHDAY_DATE: new Date(new Date().getFullYear(), 0, 15),

// February 14
BIRTHDAY_DATE: new Date(new Date().getFullYear(), 1, 14),

// March 21
BIRTHDAY_DATE: new Date(new Date().getFullYear(), 2, 21),

// April 30
BIRTHDAY_DATE: new Date(new Date().getFullYear(), 3, 30),

// May 26 (current)
BIRTHDAY_DATE: new Date(new Date().getFullYear(), 4, 26),

// June 10
BIRTHDAY_DATE: new Date(new Date().getFullYear(), 5, 10),

// December 25
BIRTHDAY_DATE: new Date(new Date().getFullYear(), 11, 25),
```

**Remember:** Months are 0-indexed (0 = January, 11 = December)

---

## 🎨 COLOR CUSTOMIZATION

In `styles.css` around line 1-30, edit these:

### Original Colors:
```css
--neon-pink: #ff006e;
--neon-purple: #b5179e;
--neon-blue: #00d4ff;
--soft-lavender: #e0c3fc;
--soft-pink: #ffc8dd;
--soft-peach: #ffb4d1;
--midnight-blue: #0a0e27;
--dark-purple: #1a1a3e;
```

### Alternative Color Schemes:

**Sunset Vibes:**
```css
--neon-pink: #ff6b35;
--neon-purple: #f7931e;
--soft-pink: #fdb833;
--soft-peach: #ffe6b3;
```

**Ocean Dreams:**
```css
--neon-pink: #0096ff;
--neon-purple: #0066ff;
--neon-blue: #00d4ff;
--soft-lavender: #b3e5fc;
```

**Forest Magic:**
```css
--neon-pink: #00b894;
--neon-purple: #0984e3;
--soft-lavender: #a8e6cf;
--soft-pink: #ffd3b6;
```

---

## 🖼️ PHOTO REPLACEMENT

### Replace Emoji with Image:

**Before (in HTML):**
```html
<div class="memory-image placeholder-img">📸</div>
```

**After (with image):**
```html
<div class="memory-image placeholder-img">
    <img src="https://your-photo-url.jpg" 
         alt="Memory description"
         style="width:100%; height:100%; object-fit:cover; border-radius:15px;">
</div>
```

### Where to Get Photo URLs:
1. **Upload to Imgur.com** → Get shareable link
2. **Use Google Photos** → Share link
3. **Upload to Cloudinary** → Get image URL
4. **Use Unsplash/Pexels** → Free stock photos
5. **GitHub** → Upload to repo, get raw URL

---

## 🌈 GRADIENT BACKGROUNDS

### Create Custom Gradients:

**Current:**
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Sunset:**
```css
background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
```

**Ocean:**
```css
background: linear-gradient(135deg, #0096ff 0%, #00d4ff 100%);
```

**Forest:**
```css
background: linear-gradient(135deg, #00b894 0%, #0984e3 100%);
```

Find and replace in `styles.css` for hero section or any gradient.

---

## 📝 HERO SECTION CUSTOMIZE

In `index.html` around line 88-130:

### Change Main Title:
```html
<!-- From -->
<h1 class="glowing-text" id="mainTitle">Happy Birthday<br><span class="betty-name">Betty</span> 🎉</h1>

<!-- To -->
<h1 class="glowing-text" id="mainTitle">Happy Birthday<br><span class="betty-name">BETTY'S NAME</span> 🎉</h1>
```

### Change Subtitle:
```html
<!-- From -->
<p class="hero-subtitle">
    Some people become memories.<br>
    Some become home.<br>
    <span class="highlight">You became both.</span>
</p>

<!-- To -->
<p class="hero-subtitle">
    YOUR CUSTOM SUBTITLE HERE<br>
    SECOND LINE<br>
    <span class="highlight">EMOTIONAL LINE</span>
</p>
```

---

## ✏️ HEARTFELT MESSAGE CUSTOMIZE

Around line 235-260 in `index.html`:

```html
<div class="message-text" id="typewriterText">
    <p>
        YOUR PERSONALIZED MESSAGE HERE. Make it heartfelt, specific to Betty, and emotional.
    </p>
    <p>
        ANOTHER PARAGRAPH. Maybe include specific memories or qualities you love about them.
    </p>
    <p class="signed">
        — YOUR NAME (or "With all my heart")
    </p>
</div>
```

---

## 🎂 CAKE TEXT CUSTOMIZE

Around line 515 in `index.html`:

```html
<!-- Current -->
<p class="cake-text">Make a wish! 🎂</p>

<!-- Change to -->
<p class="cake-text">Make a wish, Betty! 🎂</p>
```

---

## 🎁 SURPRISE MESSAGE CUSTOMIZE

Around line 560-575:

```html
<div class="surprise-message">
    <div class="glowing-heart">
        <span class="heart-text">Betty</span>
    </div>
    <h2 class="surprise-title">You Made It!</h2>
    <p class="surprise-text">
        YOUR CUSTOM MESSAGE. Make it special and emotional. Thank Betty for being in your life.
    </p>
    <p class="surprise-text">
        ANOTHER MESSAGE. Be genuine and heartfelt.
    </p>
</div>
```

---

## 🧪 COMPLIMENTS CUSTOMIZE

In `script.js` around line 42, edit COMPLIMENTS array:

```javascript
COMPLIMENTS: [
    "Your custom compliment 1! 🌟",
    "Your custom compliment 2! 💕",
    "Your custom compliment 3! ✨",
    "Your custom compliment 4! 🎉",
    "Your custom compliment 5! 👑",
    "Your custom compliment 6! 💗",
],
```

---

## 🚀 QUICK COPY-PASTE SECTIONS

### Add More Reasons (in script.js):
```javascript
"You're genuinely kind and it's rare 💛",
"Your perspective makes the world better 🌍",
"You inspire me to be a better friend 👯",
"Your presence is a gift 🎁",
"You're stronger than you know 💪",
"Your dreams matter and you should chase them 🚀",
```

### Add More Compliments (in script.js):
```javascript
"You're absolutely crushing it! 💯",
"Never stop being you! 🦋",
"You're a superstar! ⭐",
"Keep shining, Betty! ✨",
"You're magical! 🌟",
"The world needs more people like you! 💕",
```

---

## 📊 BEFORE & AFTER EXAMPLE

### Before Customization:
Generic website with placeholder text and emojis.

### After Customization:
- Personal photos in memory cards
- Specific memories mentioned
- Custom "Open When" messages about Betty
- Inside jokes and personalized reasons
- Your favorite song playing
- Betty's actual birthday countdown
- Emotional, handcrafted feel
- Unique to Betty specifically

---

## 💡 CUSTOMIZATION TIPS

1. **Be Specific** - Use real memories, inside jokes
2. **Be Emotional** - Don't be afraid to be sincere
3. **Be Detailed** - Small personalized touches matter
4. **Test Often** - Save and refresh in browser as you edit
5. **Keep Backups** - Save original before major changes
6. **Read Aloud** - Make sure text feels natural
7. **Use Emojis** - They add personality ✨
8. **Match Tone** - Everything should feel cohesive
9. **Proofread** - Check for typos and spelling
10. **Mobile Test** - Make sure it looks good on phone

---

## 🎉 YOU'VE GOT THIS!

With these templates, you can customize every section to make it uniquely Betty's. 

Start with the sections that matter most to you and Betty, and build from there.

Happy customizing! 💕

---

**Remember:** The best gift is a gift made with genuine thought and love. Every personalization you add shows how much Betty means to you.
