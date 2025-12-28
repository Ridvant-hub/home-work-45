import AddUserForm from "./AddUserForm.jsx";
import UserList from "./UserList.jsx";

const UserSection = () => {
  return (
    <section className="user-section">
      <h2>Користувачі</h2>
      <AddUserForm />
      <UserList />
    </section>
  );
};

export default UserSection;
