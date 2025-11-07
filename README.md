# URL Shortener - Day 34

A simple and elegant URL shortener application that allows you to shorten long URLs and manage your shortened links.

## Features

- 🔗 **URL Shortening** - Convert long URLs into short, shareable links
- 📋 **Copy to Clipboard** - One-click copy functionality for easy sharing
- 💾 **Local Storage** - All shortened URLs are saved in your browser
- 📱 **Responsive Design** - Works beautifully on all devices
- 🎨 **Elegant UI** - Clean, modern dark theme with smooth animations
- 🗑️ **Manage URLs** - Delete individual URLs or clear all at once
- 🔄 **Auto-redirect** - Clicking shortened URLs redirects to the original URL

## Technologies Used

- HTML5
- CSS3 (with modern features like CSS Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- LocalStorage API

## How to Use

1. Open `index.html` in your web browser
2. Paste a long URL into the input field
3. Click "Shorten" to generate a short URL
4. Click the copy button to copy the short URL to your clipboard
5. View all your shortened URLs in the list below
6. Click on any shortened URL in the list to copy it
7. Use the delete button to remove individual URLs
8. Click "Clear All" to remove all shortened URLs

## How It Works

- Each shortened URL gets a unique 7-character code
- Shortened URLs are stored in your browser's localStorage
- When you visit a shortened URL (with the hash), it automatically redirects to the original URL
- All data persists across browser sessions

## URL Format

Shortened URLs follow this format:
```
[your-domain]#[7-character-code]
```

For example:
```
file:///path/to/index.html#aB3dEfG
```

## Features in Detail

### URL Validation
- Automatically adds `https://` if no protocol is specified
- Validates URLs before shortening

### Duplicate Prevention
- If you try to shorten the same URL twice, it returns the existing short URL
- Each short code is unique

### Click Tracking
- Tracks how many times each shortened URL has been accessed
- (Currently stored but not displayed in UI - can be extended)

## Project Structure

```
url-shortener/
├── index.html      # Main HTML file
├── styles.css      # Styling and layout
├── script.js       # URL shortening logic
└── README.md       # This file
```

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Uses LocalStorage API (available in all modern browsers)

## Limitations

- URLs are stored locally in your browser only
- Shortened URLs only work on the same browser/device
- No server-side persistence (all data is client-side)
- No analytics or advanced tracking features

## Future Enhancements

Possible improvements:
- QR code generation for shortened URLs
- Custom short codes
- Expiration dates for URLs
- Click analytics dashboard
- Export/import functionality
- Share buttons for social media

## Day 34 of 100 Days of Code Challenge

This project demonstrates:
- LocalStorage API usage
- URL manipulation and validation
- Clipboard API integration
- Dynamic DOM manipulation
- Event handling and form management
- Responsive web design
- Modern CSS techniques

---

Happy coding! 🚀

