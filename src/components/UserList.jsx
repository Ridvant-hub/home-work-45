import { useSelector } from "react-redux";
import UserProfile from "./UserProfile.jsx";

const UserList = () => {
  const users = useSelector((state) => state.users.users);

  return (
    <ul className="user-list">
      {users.map((user) => (
        <UserProfile key={user.id} user={user} />
      ))}
    </ul>
  );
};

export default UserList;
