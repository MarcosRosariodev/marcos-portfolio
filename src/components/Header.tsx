import { FaMoon, FaSun, FaLanguage } from 'react-icons/fa6';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import './Header.css';

function Header() {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <header className="header">
      <button
        type="button"
        className="header__button"
        onClick={toggleTheme}
        aria-label={t.themeToggleLabel}
        title={t.themeToggleLabel}
      >
        {theme === 'dark' ? <FaSun /> : <FaMoon />}
      </button>
      <button
        type="button"
        className="header__button header__button--language"
        onClick={toggleLanguage}
        aria-label={t.languageToggleLabel}
        title={t.languageToggleLabel}
      >
        <FaLanguage />
        <span>{language === 'en' ? 'EN' : 'PT'}</span>
      </button>
    </header>
  );
}

export default Header;
