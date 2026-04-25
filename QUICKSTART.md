# 🚀 Quick Start Guide

## 1️⃣ Start Development Server
```bash
npm run dev
```
Open http://localhost:3000 in your browser

## 2️⃣ Build for Production
```bash
npm run build
```
Creates optimized app in `dist/` folder

## 3️⃣ Deploy Instantly

### **Vercel (Recommended - 1 click deploy)**
```bash
npm install -g vercel
vercel
```

### **Netlify (Drag & Drop)**
1. Run: `npm run build`
2. Go to: https://app.netlify.com/drop
3. Drag & drop the `dist/` folder
4. Done! 🎉

### **GitHub Pages**
```bash
git push to github
# Enable GitHub Pages in repo settings
```

## 4️⃣ Features

✅ Vote for 7 positions  
✅ 6 leadership candidates  
✅ Real-time results  
✅ Mobile responsive  
✅ No backend needed  
✅ Instant deployment  

## 5️⃣ Admin Panel

Click **⚙️** button in top-right corner:
- View voting statistics
- Export results as JSON
- Clear all data (if needed)

## 6️⃣ Browser Console Commands

### View all votes
```javascript
localStorage.getItem('biryani_basket_results')
```

### View voting history
```javascript
localStorage.getItem('biryani_basket_votes')
```

### Export data
```javascript
JSON.parse(localStorage.getItem('biryani_basket_results'))
```

### Clear everything (admin)
```javascript
localStorage.removeItem('biryani_basket_results')
localStorage.removeItem('biryani_basket_votes')
location.reload()
```

## 7️⃣ Customization

### Change Candidates
Edit `src/components/PollingContainer.jsx` - Update `CANDIDATES` array

### Change Positions
Edit `src/components/PollingContainer.jsx` - Update `POSITIONS` array

### Change Colors
Edit any file in `src/styles/` - Look for `#667eea` or `#764ba2`

### Change App Title
Edit `src/App.jsx` - Update header text

## 8️⃣ Production Checklist

- ✅ No API keys required
- ✅ No database needed
- ✅ No authentication needed
- ✅ Works offline
- ✅ Fast loading
- ✅ Mobile ready

## 🆘 Troubleshooting

**App won't start?**
```bash
npm install
npm run dev
```

**Port 3000 in use?**
```bash
# Use different port
npm run dev -- --port 3001
```

**Build errors?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Browser shows blank page?**
- Clear browser cache
- Hard refresh (Ctrl+Shift+R)
- Check browser console for errors

---

**Questions?** Check DEPLOYMENT.md for detailed deployment options.
