import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/slices/themeSlice";

const ThemeSwitcher = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.theme);

  return (
    <section className="theme-switcher">
      <div className="theme-switcher__info">
        <span className="theme-switcher__icon">
          {theme === "light" ? "☀️" : "🌙"}
        </span>
        <p className="theme-switcher__text">
          Поточна тема: <strong>{theme === "light" ? "Світла" : "Темна"}</strong>
        </p>
      </div>
      <button
        className={`theme-switcher__button theme-switcher__button--${theme}`}
        onClick={() => dispatch(toggleTheme())}
        aria-label="Переключити тему"
      >
        <span className="theme-switcher__button-icon">
          {theme === "light" ? "🌙" : "☀️"}
        </span>
        <span className="theme-switcher__button-text">Змінити тему</span>
      </button>
    </section>
  );
};

export default ThemeSwitcher;
