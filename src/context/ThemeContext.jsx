import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const themes = {
  royal: {
    name: 'Royal Blue Elegance',
    colors: {
      primary: 'from-slate-900 to-blue-900',
      accent: 'blue-600',
      highlight: 'sky-400',
      text: 'white',
      button: {
        primary: 'bg-gradient-to-r from-blue-600 to-sky-400 hover:from-blue-700 hover:to-sky-500',
        secondary: 'bg-white/10 hover:bg-white/20 border-white/20',
        outline: 'border-sky-400 text-sky-400 hover:bg-sky-400 hover:text-white'
      }
    }
  },
  crimson: {
    name: 'Crimson Inferno',
    colors: {
      primary: 'from-red-950 to-red-800',
      accent: 'red-600',
      highlight: 'rose-400',
      text: 'white',
      button: {
        primary: 'bg-gradient-to-r from-red-600 to-rose-400 hover:from-red-700 hover:to-rose-500',
        secondary: 'bg-white/10 hover:bg-white/20 border-white/20',
        outline: 'border-rose-400 text-rose-400 hover:bg-rose-400 hover:text-white'
      }
    }
  },
  mystic: {
    name: 'Mystic Purple Dream',
    colors: {
      primary: 'from-purple-950 to-purple-800',
      accent: 'purple-600',
      highlight: 'purple-400',
      text: 'white',
      button: {
        primary: 'bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-700 hover:to-purple-500',
        secondary: 'bg-white/10 hover:bg-white/20 border-white/20',
        outline: 'border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white'
      }
    }
  }
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('royal');

  const switchTheme = (themeName) => {
    setCurrentTheme(themeName);
  };

  const theme = themes[currentTheme];

  return (
    <ThemeContext.Provider value={{ currentTheme, theme, switchTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};