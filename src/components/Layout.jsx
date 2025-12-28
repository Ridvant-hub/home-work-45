import { useSelector } from "react-redux";
import ThemeSwitcher from "./ThemeSwitcher.jsx";
import UserSection from "./UserSection.jsx";

const Layout = () => {
  const theme = useSelector((state) => state.theme.theme);

  return (
    <div className={`app app--${theme}`}>
      <header className="app__header">
        <div className="app__header-content">
          <div className="app__logo">🔷</div>
          <h1 className="app__title">Redux Toolkit Demo</h1>
          <p className="app__subtitle">Демонстрація використання Redux Toolkit</p>
        </div>
      </header>

      <main className="app__main">
        <ThemeSwitcher />
        <UserSection />
      </main>
    </div>
  );
};

export default Layout;
