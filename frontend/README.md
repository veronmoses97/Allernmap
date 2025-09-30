# AllerMap Frontend

A modern, responsive web application for allergen prediction and analysis, featuring a beautiful geometric design with smooth animations.

## Features

- **Modern Design**: Clean, geometric design inspired by scientific research aesthetics
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Authentication**: Beautiful login and signup pages with form validation
- **Smooth Animations**: CSS animations and transitions for enhanced user experience
- **Accessibility**: Built with accessibility best practices in mind

## Pages

- `index.html` - Homepage with hero section and features overview
- `features.html` - Detailed features page
- `login.html` - User login page with social authentication options
- `signup.html` - User registration page with password strength indicator
- `auth-styles.css` - Dedicated styles for authentication pages
- `styles.css` - Main application styles
- `auth.js` - Authentication functionality and form validation
- `main.js` - Main application JavaScript

## Getting Started

### Option 1: Using Node.js (Recommended)

1. Make sure you have Node.js installed
2. Open terminal in the frontend directory
3. Run the development server:
   ```bash
   npm start
   ```
   This will start a local server at `http://localhost:3000` and open it in your browser.

### Option 2: Using Python

If you have Python installed:
```bash
# For Python 3
python -m http.server 3000

# For Python 2
python -m SimpleHTTPServer 3000
```

### Option 3: Using PHP

If you have PHP installed:
```bash
php -S localhost:3000
```

### Option 4: Direct File Access

You can also open `index.html` directly in your browser, though some features may not work due to CORS restrictions.

## Demo Credentials

For testing the login functionality:
- Email: `demo@allermap.com`
- Password: `demo123`

Or use any valid email format with a password of at least 6 characters.

## Project Structure

```
frontend/
├── index.html          # Homepage
├── features.html       # Features page
├── login.html         # Login page
├── signup.html        # Signup page
├── styles.css         # Main styles
├── auth-styles.css    # Authentication styles
├── main.js           # Main application logic
├── auth.js           # Authentication logic
├── package.json      # Node.js dependencies
└── README.md         # This file
```

## Design Features

- **Geometric Patterns**: Animated cube patterns in the background
- **Color Scheme**: Professional blue and yellow accent colors
- **Typography**: Clean, modern fonts with proper hierarchy
- **Form Design**: Beautiful input fields with icons and validation
- **Animations**: Smooth transitions and hover effects
- **Responsive**: Mobile-first design approach

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Development

The frontend is built with vanilla HTML, CSS, and JavaScript for maximum compatibility and performance. No build process is required.

### Customization

- Colors can be modified in the CSS custom properties (`:root` section)
- Animations can be adjusted in the respective CSS files
- Form validation logic is in `auth.js`

## Backend Integration

The authentication forms are ready for backend integration. Update the API endpoints in `auth.js` to connect with your backend service.

## License

MIT License - see LICENSE file for details.
