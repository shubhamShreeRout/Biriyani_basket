# 🔐 Admin Portal - Complete Guide

## Access Instructions

### How to Access Admin Portal

1. Click the **⚙️** button in the top-right corner of the app header
2. A PIN keypad will appear
3. Enter PIN: **996969**
4. Click **SUBMIT** button
5. Admin Portal will open with full access

## PIN Security

- **PIN Code**: `996969`
- **Authentication**: 6-digit numeric PIN
- **Failed Attempts**: 3 attempts allowed
- **Lockout**: After 3 failed attempts, admin access locks for 60 seconds
- **Indicators**: 
  - ✓ Dots show PIN entry
  - ✓ Error messages show failed attempts
  - 🔒 Locked state prevents access

## Admin Portal Features

### 📊 Dashboard Tab

Real-time voting statistics:

- **Total Votes**: Overall vote count across all positions
- **Voting Sessions**: Number of users who have voted
- **Positions**: Number of leadership positions (7)
- **Total Candidates**: Total candidate slots available (42 = 7 × 6)

Quick Stats Section:
- Last updated timestamp
- Voting start time
- Average votes per position

### 📈 Results Tab

Detailed voting breakdown by position:

For each position shows:
- **Position Name** with emoji
- **Ranking** (#1, #2, #3, etc.)
- **Candidate Names**
- **Vote Count** (number of votes)
- **Percentage** (% of votes)
- **Visual Bar Chart** showing vote distribution
- **Total Votes** for that position

Features:
- Sorted by highest votes first
- Color-coded bars
- Real-time updates

### 🏆 Winners Tab

Visual podium showing top 3 for each position:

**Display Format:**
```
        🥇 1st Place
   🥈 2nd        🥉 3rd
   Place         Place
```

Each podium shows:
- Candidate name
- Vote count
- Medal emoji
- Color-coded backgrounds (Gold, Silver, Bronze)

### 📥 Export Tab

Export voting data in multiple formats:

**Export Options:**

1. **📄 Export as JSON**
   - Exports complete voting data
   - Includes results, winners, timestamps
   - Use for backup or analysis
   - File: `voting-results-[timestamp].json`

2. **📊 Export as CSV**
   - Position, Candidate, Votes, Percentage
   - Open in Excel/Sheets
   - Good for spreadsheet analysis
   - File: `voting-results-[timestamp].csv`

3. **📋 Copy to Clipboard**
   - Copy results as JSON
   - Paste anywhere
   - Shows "✓ Copied!" confirmation

**Data Preview:**
- Live JSON preview of current results
- Syntax-highlighted code
- Scrollable preview

### ⚙️ Settings Tab

**Data Management:**
- 🔄 Refresh Data button
- Updates all stats in real-time
- Useful to see latest votes

**Danger Zone:**
- 🗑️ **Clear All Voting Data** button
- ⚠️ Requires double confirmation
- Cannot be undone!
- Asks user to type "CONFIRM"

**About Section:**
- App version
- Build date
- Storage method

## Security Features

✅ **PIN-Protected Access**
- Only one admin with PIN access
- Secure keypad interface
- 3-strike lockout system

✅ **Failed Attempt Protection**
- Tracks failed PIN attempts
- Automatically locks after 3 failures
- 60-second auto-unlock
- Clear feedback messages

✅ **Visual Feedback**
- PIN dots (● for entered, ○ for empty)
- Real-time error messages
- Lock indicator when restricted
- Success animations

✅ **Data Integrity**
- All votes stored securely
- Double-confirmation for destructive actions
- Cannot accidentally clear data
- Export for backup

## Usage Examples

### Viewing Live Results

1. Open admin portal (⚙️ → PIN: 996969)
2. Go to **Results** tab
3. See all positions and vote counts
4. Votes update in real-time as people vote

### Checking Winners

1. Open admin portal
2. Go to **Winners** tab
3. See podium for each position
4. Gold/Silver/Bronze medals show top 3

### Exporting Data

1. Open admin portal
2. Go to **Export** tab
3. Choose export format:
   - JSON for backup
   - CSV for analysis
   - Copy for quick access
4. File downloads automatically

### Resetting Votes

1. Open admin portal
2. Go to **Settings** tab
3. Click **Clear All Voting Data**
4. Confirm twice (safety measure)
5. All data cleared and app reloads

## PIN Keypad Controls

| Button | Function |
|--------|----------|
| 0-9 | Enter digit |
| CLEAR | Clear all digits |
| ← DEL | Delete last digit |
| SUBMIT | Submit PIN |

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| 0-9 | Type digits |
| Backspace | Delete digit |
| Escape | Close portal |

## Tips & Best Practices

### 💡 Best Practices

1. **Backup Regularly**
   - Export data weekly as JSON
   - Keep backups safe
   - Useful if data is cleared

2. **Monitor in Real-Time**
   - Check Results tab during voting
   - Refresh Data for latest counts
   - Watch for patterns

3. **Secure the PIN**
   - Don't share PIN 996969
   - Keep it private
   - Change if needed (edit AdminAuth.jsx)

4. **Before Clearing Data**
   - Always export first
   - Confirm you want to clear
   - It cannot be undone

### ⚠️ Common Tasks

**Task: Change Admin PIN**
```
Edit: src/components/AdminAuth.jsx
Line: const ADMIN_PIN = '996969'
Change to your new PIN
Rebuild: npm run build
```

**Task: View All Votes with Details**
```
1. Go to Export tab
2. Click Export as JSON
3. Open downloaded file in text editor
4. See all vote details
```

**Task: See Who's Winning**
```
1. Go to Winners tab
2. Check podium for each position
3. See leader immediately
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Forgot PIN? | Default is `996969` |
| Locked out? | Wait 60 seconds for auto-unlock |
| Data not updating? | Click Refresh Data button |
| Export not working? | Check browser's download folder |
| Portal won't open? | Clear browser cache and try again |

## Keyboard Navigation

Inside Keypad:
- **Numbers**: Click buttons or type 0-9
- **Clear**: Click button or press C
- **Backspace**: Click DEL or press Backspace
- **Submit**: Click button or press Enter

Inside Portal:
- **Tab Tabs**: Click tab names
- **Buttons**: Click to perform actions
- **Scroll**: Scroll for more data

## Data Export Formats

### JSON Format
```json
{
  "exportedAt": "2026-04-25T...",
  "totalVotes": 42,
  "results": {
    "ceo": { "1": 5, "2": 3, "3": 2, ... },
    ...
  },
  "winners": [...]
}
```

### CSV Format
```
Position,Candidate ID,Vote Count,Percentage
ceo,1,5,35.7%
ceo,2,3,21.4%
...
```

## Support & FAQ

**Q: How do I access the admin portal?**  
A: Click ⚙️ button → Enter PIN 996969 → Click SUBMIT

**Q: What if I enter wrong PIN?**  
A: You get 3 attempts. After 3 failures, locked for 60 seconds.

**Q: Can I change the PIN?**  
A: Yes, edit AdminAuth.jsx constant ADMIN_PIN

**Q: Is my data safe?**  
A: Yes, stored locally in browser. No external servers.

**Q: Can I recover deleted data?**  
A: Only if you exported it as JSON before deletion

**Q: How do I export results?**  
A: Go to Export tab → Choose format → Download

---

**Admin Portal is fully password-protected and ready for production use!** 🔒
