# 💒 Wedding Invitation Website

A beautiful, customizable wedding invitation website that you can easily personalize with your own details, photos, and theme colors.

## 🎉 How to View Your Website

### **Option 1: Open Directly in Browser (Easiest)**
1. Navigate to the folder: `C:\Users\Pranav.Baskaran\.gemini\antigravity\scratch\wedding-invitation`
2. Double-click on `index.html`
3. It will open in your default web browser!

### **Option 2: Using File Explorer**
1. Press `Windows + E` to open File Explorer
2. Navigate to: `C:\Users\Pranav.Baskaran\.gemini\antigravity\scratch\wedding-invitation`
3. Right-click on `index.html`
4. Select "Open with" → Choose your preferred browser (Chrome, Edge, Firefox, etc.)

### **Option 3: Using PowerShell**
```powershell
cd C:\Users\Pranav.Baskaran\.gemini\antigravity\scratch\wedding-invitation
start index.html
```

---

## ✏️ How to Customize Everything

All customization is done through the **`config.js`** file. No coding knowledge required!

### **1. Change Couple Names**
Open `config.js` and edit:
```javascript
couple: {
  groom: {
    firstName: "John",           // Change to groom's first name
    fullName: "John Michael Smith",
    fatherName: "Mr. Robert Smith",
    motherName: "Mrs. Mary Smith"
  },
  bride: {
    firstName: "Sarah",          // Change to bride's first name
    fullName: "Sarah Elizabeth Johnson",
    fatherName: "Mr. David Johnson",
    motherName: "Mrs. Jennifer Johnson"
  }
}
```

### **2. Change Wedding Date & Time**
```javascript
wedding: {
  date: "2026-06-15",                    // Format: YYYY-MM-DD
  displayDate: "Sunday, 15th June 2026", // How it appears on page
  receptionTime: "6:00 PM onwards",
  ceremonyTime: "7:30 AM - 9:00 AM"
}
```

### **3. Update Venue Information**
```javascript
venue: {
  reception: {
    name: "Grand Ballroom",
    address: "123 Celebration Avenue, Downtown, City 12345",
    mapLink: "https://www.google.com/maps/..."  // Your Google Maps link
  },
  ceremony: {
    name: "Sacred Hearts Chapel",
    address: "456 Wedding Lane, Uptown, City 12345",
    mapLink: "https://www.google.com/maps/..."
  }
}
```

**How to get Google Maps link:**
1. Go to Google Maps
2. Search for your venue
3. Click "Share" button
4. Copy the link and paste it in `config.js`

### **4. Customize Messages**
```javascript
message: {
  welcome: "Please join us to celebrate our wedding",
  invitation: "Your custom invitation message here...",
  closing: "With love and excitement,",
  signOff: "John, Sarah and Family"
}
```

### **5. Change Theme Colors**
```javascript
theme: {
  primary: "#d4af37",      // Gold - Main accent color
  secondary: "#8b4789",    // Purple - Secondary color
  accent: "#ff6b9d",       // Pink - Highlight color
  background1: "#1a0a2e",  // Dark purple - Background gradient start
  background2: "#2d1b4e"   // Medium purple - Background gradient end
}
```

**Color Tips:**
- Use hex color codes (e.g., `#ff6b9d`)
- Try [coolors.co](https://coolors.co) for color palette inspiration
- Popular wedding colors: Gold (#d4af37), Rose Gold (#b76e79), Blush (#ffc0cb)

### **6. Add Your Photos**

**Step 1:** Add your photos to the `images` folder
- Recommended size: 800x800 pixels or larger
- Supported formats: JPG, PNG, WEBP
- Name them: `photo1.jpg`, `photo2.jpg`, etc.

**Step 2:** Update the gallery in `config.js`:
```javascript
gallery: {
  photos: [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg",
    "images/photo6.jpg"
  ]
}
```

**To add more photos:** Just add more lines like `"images/photo7.jpg",`
**To remove photos:** Delete the lines you don't want

---

## 🚀 How to Deploy Online (Like Your Friend's Site)

Your friend's site is hosted on **Cloudflare Pages**. Here's how to do the same:

### **Method 1: Cloudflare Pages (Free & Easy)**

1. **Create a GitHub account** (if you don't have one)
   - Go to [github.com](https://github.com)
   - Sign up for free

2. **Upload your files to GitHub**
   - Create a new repository
   - Upload all your wedding-invitation files

3. **Deploy to Cloudflare Pages**
   - Go to [pages.cloudflare.com](https://pages.cloudflare.com)
   - Sign up for free
   - Click "Create a project"
   - Connect your GitHub repository
   - Click "Deploy"
   - Your site will be live at: `your-name.pages.dev`

### **Method 2: Netlify (Alternative, Also Free)**

1. Go to [netlify.com](https://netlify.com)
2. Sign up for free
3. Drag and drop your `wedding-invitation` folder
4. Your site is live instantly!

### **Method 3: GitHub Pages (Free)**

1. Create a GitHub account
2. Create a repository named `username.github.io`
3. Upload your files
4. Your site will be at `username.github.io`

---

## 📁 Project Structure

```
wedding-invitation/
├── index.html          # Main HTML file
├── style.css           # All the beautiful styling
├── script.js           # Interactive features
├── config.js           # ✨ EDIT THIS to customize everything
├── README.md           # This file
└── images/             # Put your photos here
    ├── photo1.jpg
    ├── photo2.jpg
    └── ...
```

---

## 🎨 Features

✅ **Fully Responsive** - Works on mobile, tablet, and desktop
✅ **Live Countdown Timer** - Counts down to your wedding day
✅ **Photo Gallery** - Showcase your beautiful moments
✅ **Google Maps Integration** - Easy directions for guests
✅ **Smooth Animations** - Professional scroll effects
✅ **Easy Customization** - Change everything in config.js
✅ **Modern Design** - Glassmorphism, gradients, and elegant typography
✅ **SEO Optimized** - Ready for search engines

---

## 🛠️ Troubleshooting

**Q: Photos not showing?**
- Make sure photos are in the `images` folder
- Check that filenames in `config.js` match exactly (including .jpg or .png)
- Try refreshing the page (Ctrl + F5)

**Q: Changes not appearing?**
- Save the `config.js` file
- Hard refresh your browser (Ctrl + F5 or Cmd + Shift + R)
- Clear browser cache

**Q: Colors look wrong?**
- Make sure color codes start with `#`
- Use 6-digit hex codes (e.g., `#ff6b9d`)

**Q: Want to change fonts?**
- Edit the Google Fonts link in `index.html`
- Update CSS variables in `style.css`

---

## 💡 Tips for Best Results

1. **Use high-quality photos** - At least 800x800 pixels
2. **Keep messages concise** - Shorter text is more elegant
3. **Test on mobile** - Most guests will view on phones
4. **Share the link early** - Give guests time to save the date
5. **Add to calendar** - Consider adding an "Add to Calendar" button

---

## 📞 Need Help?

If you need assistance customizing your website:
1. Check this README first
2. Make sure all files are in the correct locations
3. Verify your `config.js` syntax (commas, quotes, etc.)

---

## 🎊 Congratulations!

Enjoy your special day! This website will help you share your joy with family and friends in a beautiful, modern way.

**Made with ❤️ using Antigravity**

---

## 📝 Quick Start Checklist

- [ ] Open `index.html` in browser to see the demo
- [ ] Edit `config.js` with your names
- [ ] Update wedding date and time
- [ ] Add venue information and map links
- [ ] Replace photos in `images` folder
- [ ] Customize theme colors
- [ ] Update invitation message
- [ ] Test on mobile device
- [ ] Deploy to Cloudflare Pages or Netlify
- [ ] Share with family and friends! 🎉
