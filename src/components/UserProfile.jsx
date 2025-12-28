import { useDispatch } from "react-redux";
import { removeUser } from "../redux/slices/usersSlice";

const UserProfile = ({ user }) => {
  const dispatch = useDispatch();

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (name) => {
    const colors = [
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
    ];
    const index = name.length % colors.length;
    return colors[index];
  };

  const getRoleIcon = (role) => {
    const icons = {
      Admin: "👑",
      Moderator: "🛡️",
      User: "👤",
    };
    return icons[role] || "👤";
  };

  return (
    <li className="user-card">
      <div className="user-card__content">
        <div
          className="user-card__avatar"
          style={{ background: getAvatarColor(user.name) }}
        >
          <span className="user-card__initials">{getInitials(user.name)}</span>
        </div>
        <div className="user-card__info">
          <div className="user-card__top">
            <h3 className="user-card__name">{user.name}</h3>
            <button
              className="user-card__remove"
              onClick={() => dispatch(removeUser(user.id))}
              title="Видалити користувача"
              aria-label="Видалити користувача"
            >
              <span className="user-card__remove-icon">✕</span>
            </button>
          </div>
          <div className="user-card__detail">
            <span className="user-card__icon">📧</span>
            <span className="user-card__email">{user.email}</span>
          </div>
          <div className="user-card__detail">
            <span className="user-card__icon">{getRoleIcon(user.role)}</span>
            <span className="user-card__role">{user.role}</span>
          </div>
        </div>
      </div>
    </li>
  );
};

export default UserProfile;
