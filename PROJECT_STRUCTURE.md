# AllerMap Project Structure

## 📁 Directory Organization

```
Allermap/
│
├── frontend/                    # Frontend application
│   ├── index.html              # Main landing page
│   ├── index-new.html          # Alternative homepage
│   ├── package.json            # Node dependencies
│   ├── README.md               # Frontend documentation
│   │
│   ├── css/                    # All stylesheets
│   │   ├── styles.css          # Main application styles
│   │   ├── styles-new.css      # Alternative styles
│   │   ├── auth-styles.css     # Authentication page styles
│   │   └── critical.css        # Critical CSS for performance
│   │
│   ├── js/                     # All JavaScript files
│   │   ├── geometric-animations.js  # Feature-specific organic animations
│   │   ├── animations.js       # General animations
│   │   ├── auth.js             # Authentication logic
│   │   ├── auth-check.js       # Auth verification
│   │   ├── main.js             # Main app logic
│   │   └── dashboard.js        # Dashboard functionality
│   │
│   ├── pages/                  # All HTML pages
│   │   ├── login.html          # Login page
│   │   ├── signup.html         # Registration page
│   │   ├── dashboard.html      # User dashboard
│   │   ├── features.html       # Features overview
│   │   ├── protein-analysis.html    # Protein analysis feature
│   │   ├── regional-analysis.html   # Regional analysis feature
│   │   ├── batch-processing.html    # Batch processing feature
│   │   └── community.html      # Community & contributions
│   │
│   └── images/                 # Frontend images and assets
│
├── backend/                    # Backend API (Python/Flask)
│   └── [Backend files]
│
├── docs/                       # Documentation
│   ├── Frontend_idea.md        # Frontend design concepts
│   ├── frontend_design.md      # Detailed frontend design
│   └── project_explanation.md  # Project overview
│
└── assets/                     # Project assets (images, mockups)
    ├── Destiny - Cosmic Web.jpeg
    ├── India by night_.jpeg
    ├── PUNJAB.jpeg
    ├── TAMILNADU.jpeg
    └── [Other images]
```

---

## 🎨 Feature Pages & Animations

### **Protein Analysis** (`pages/protein-analysis.html`)
- **Theme**: DNA & Molecular Visualization
- **Animations**: DNA helix strands, protein chain folding
- **Color**: Yellow (#ffd700)

### **Regional Analysis** (`pages/regional-analysis.html`)
- **Theme**: Geographic Data Flow
- **Animations**: Flowing wave lines, pulsing map markers
- **Color**: Green (#38a169)

### **Batch Processing** (`pages/batch-processing.html`)
- **Theme**: Data Stream Processing
- **Animations**: Traveling data bits, progress bars
- **Color**: Yellow-Green gradient

### **Community** (`pages/community.html`)
- **Theme**: Network Connections
- **Animations**: Breathing nodes, connection lines
- **Color**: Purple (#9f7aea)

---

## 🔧 Key Files

### **CSS Files**
- `css/styles.css` - Main stylesheet with all feature animations
- `css/auth-styles.css` - Login/signup page styles
- `css/critical.css` - Above-the-fold critical CSS

### **JavaScript Files**
- `js/geometric-animations.js` - Creates organic, feature-specific animations
- `js/auth.js` - Handles login/signup/logout functionality
- `js/dashboard.js` - Dashboard interactions and data display
- `js/main.js` - General site functionality

### **HTML Pages**
- `index.html` - Main landing page
- `pages/login.html` - User authentication
- `pages/dashboard.html` - User dashboard after login
- `pages/protein-analysis.html` - Protein sequence analysis tool
- `pages/regional-analysis.html` - Regional allergen data
- `pages/batch-processing.html` - Bulk data processing
- `pages/community.html` - Community contributions

---

## 🚀 Running the Project

### **Frontend Development**
```bash
cd frontend
# Open index.html in browser or use live server
```

### **Backend API**
```bash
cd backend
# Follow backend README for setup
```

---

## 📝 Animation System

All feature pages use a unified animation system:

1. **Floating Particles** - Background ambient particles
2. **Feature-Specific Animations** - Unique to each page:
   - DNA helixes for Protein Analysis
   - Wave lines for Regional Analysis
   - Data streams for Batch Processing
   - Network nodes for Community

3. **Gradient Backgrounds** - Subtle pulsing gradients (no grid lines)
4. **Interactive Elements** - Hover effects on stats and buttons

---

## 🎯 Design Principles

- **Color Palette**: Dark navy (#1a202c), Yellow (#ffd700), Green (#38a169), Purple (#9f7aea)
- **Typography**: Inter font family
- **Animations**: Organic, contextual, subtle (3-8 second cycles)
- **Performance**: GPU-accelerated CSS animations
- **Responsive**: Mobile-first design approach

---

## 📚 Documentation

- `docs/Frontend_idea.md` - Initial design concepts
- `docs/frontend_design.md` - Detailed design specifications
- `docs/project_explanation.md` - Project overview and goals
- `frontend/README.md` - Frontend-specific documentation

---

## 🔄 Recent Updates

- ✅ Removed geometric shapes, replaced with organic animations
- ✅ Removed grid lines from hero sections
- ✅ Organized files into proper folder structure
- ✅ Created feature-specific animation themes
- ✅ Improved code organization and maintainability

---

## 📞 Support

For questions or issues, refer to the documentation in the `docs/` folder.
