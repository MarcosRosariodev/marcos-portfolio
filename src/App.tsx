import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Profile from './components/Profile';
import Projects from './components/Projects';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Header />
        <main className="app">
          <Profile />
          <Projects />
        </main>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
