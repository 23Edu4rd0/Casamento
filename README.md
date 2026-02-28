# Wedding Website

A clean, modern wedding website built with HTML, CSS, and vanilla JavaScript. Ready for backend integration.

## Features

- 📱 Fully responsive design
- ⏱️ Live countdown timer to the wedding date
- 📝 RSVP form (ready for backend integration)
- 🖼️ Photo gallery section
- 🎨 Clean architecture with separated concerns

## Project Structure

```
site-luanna/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles
├── js/
│   └── app.js          # JavaScript logic
├── assets/
│   └── images/         # Image assets (add your photos here)
└── README.md
```

## Customization

### Update Wedding Details

1. **Names**: Edit the hero section in `index.html` (lines with "Bride" and "Groom")
2. **Date**: Update `WEDDING_DATE` in `js/app.js` (format: 'YYYY-MM-DDTHH:MM:SS')
3. **Event Details**: Update the ceremony and reception cards in `index.html`
4. **Story**: Edit the "Our Story" section content
5. **Colors**: Modify CSS variables in `:root` section of `styles.css`

### Add Photos

1. Place images in `assets/images/` folder
2. Update gallery section in `index.html` or use the `renderGallery()` function when backend is ready

## Backend Integration

The project is structured for easy backend integration:

### API Configuration

In `js/app.js`, set the `API_CONFIG` object:

```javascript
const API_CONFIG = {
    baseURL: 'https://your-api.com',
    endpoints: {
        rsvp: '/api/rsvp',
        gallery: '/api/gallery'
    }
};
```

### RSVP Endpoint

Expected POST request to `/api/rsvp`:

```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "attending": "yes",
    "guests": 2,
    "message": "Looking forward to it!"
}
```

### Gallery Endpoint

Expected GET response from `/api/gallery`:

```json
[
    {
        "url": "https://...",
        "alt": "Description"
    }
]
```

## Running Locally

Simply open `index.html` in a web browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Free to use for personal projects.
