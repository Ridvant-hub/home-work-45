import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../redux/slices/usersSlice";

const AddUserForm = () => {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    dispatch(addUser({ name, email, role: "User" }));
    setName("");
    setEmail("");
  };

  return (
    <form className="add-user" onSubmit={onSubmit}>
      <div className="add-user__field">
        <span className="add-user__icon">👤</span>
        <input
          className="add-user__input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ім'я"
          required
        />
      </div>
      <div className="add-user__field">
        <span className="add-user__icon">📧</span>
        <input
          className="add-user__input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
      </div>
      <button className="add-user__button" type="submit">
        <span className="add-user__button-icon">➕</span>
        <span className="add-user__button-text">Додати</span>
      </button>
    </form>
  );
};

export default AddUserForm;
