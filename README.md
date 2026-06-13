# Recipe Finder React App

A modern, responsive Recipe Finder application built with React, React Router, React Bootstrap, and Tailwind CSS. Browse through a collection of recipes, search for specific dishes, and save your favorites locally.

## Features

- 🍳 **Recipe Collection**: Browse through 50 delicious recipes
- 🔍 **Search Functionality**: Search recipes by keywords (debounced with 300ms delay)
- 📄 **Pagination**: Navigate through recipes (10 per page) with URL-synced pagination
- ❤️ **Favorites**: Save your favorite recipes to localStorage
- 📱 **Responsive Design**: Mobile-first design that works on all screen sizes
- ♿ **Accessible**: Built with accessibility in mind (ARIA labels, keyboard navigation)
- 🎨 **Modern UI**: Beautiful interface using React Bootstrap and Tailwind CSS

## Tech Stack

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **React Bootstrap** - UI components
- **Tailwind CSS** - Utility-first styling
- **SCSS** - Custom styles and variables
- **Vite** - Build tool and dev server
- **DummyJSON API** - Recipe data source

## Project Structure

```
recipe-finder-react-app/
├── public/
│   └── assets/
├── src/
│   ├── api/
│   │   └── recipes.js          # API functions
│   ├── components/
│   │   ├── FavoriteButton.jsx  # Toggle favorite button
│   │   ├── Header.jsx          # Navigation header
│   │   ├── PaginationControl.jsx # Pagination component
│   │   ├── RecipeCard.jsx      # Recipe card component
│   │   ├── RecipeGrid.jsx      # Recipe grid layout
│   │   └── SearchBar.jsx       # Search input component
│   ├── hooks/
│   │   ├── useFetch.js         # Data fetching hook
│   │   └── useLocalStorage.js  # LocalStorage hook
│   ├── pages/
│   │   ├── Home.jsx            # Recipe listing page
│   │   └── RecipeDetail.jsx    # Recipe detail page
│   ├── styles/
│   │   ├── custom.scss         # Custom styles
│   │   └── _variables.scss     # SCSS variables
│   ├── utils/
│   │   └── localFavorites.js   # Favorites utility functions
│   ├── App.jsx                 # Main app component
│   ├── index.jsx               # Entry point
│   └── tailwind.css            # Tailwind imports
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Setup & Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   The app will be available at `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

### Browsing Recipes

- Visit the home page to see all available recipes
- Use pagination controls at the bottom to navigate through pages
- Click on any recipe card to view detailed information

### Searching Recipes

- Type in the search bar (minimum 2 characters)
- Search is debounced (300ms) and automatically triggers
- Or press Enter to search immediately
- Clear the search to return to all recipes

### Managing Favorites

- Click the heart icon on any recipe card or detail page
- Favorites are saved to localStorage
- Favorites persist across browser sessions and tabs
- View favorite count in the header

### Recipe Details

- View full recipe information including:
  - Ingredients list
  - Step-by-step instructions
  - Preparation and cooking times
  - Serving size
  - Cuisine type and difficulty level
  - Tags and meal types

## API

This app uses the [DummyJSON Recipes API](https://dummyjson.com/docs/recipes):

- **All Recipes**: `https://dummyjson.com/recipes?limit=50`
- **Single Recipe**: `https://dummyjson.com/recipes/{id}`
- **Search**: `https://dummyjson.com/recipes/search?q={query}`

## Accessibility

- All interactive elements have proper ARIA labels
- Keyboard navigation support
- Images have descriptive alt text
- Color contrast meets WCAG AA standards
- Focus indicators for keyboard users

## Performance

- Lazy loading for images
- Debounced search to reduce API calls
- Client-side pagination for fast navigation
- Optimized bundle size with Vite

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- The app uses localStorage key `rf_favorites_v1` for favorites
- Search requires minimum 2 characters
- Pagination syncs with URL query parameters (`?page=N`)
- Search queries are stored in URL (`?q=query`)
- Error handling includes retry functionality
- Loading states are shown during data fetching

## License

This project is open source and available for educational purposes.

