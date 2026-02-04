import { useContext, useState } from "react";
import { UserContext } from "../../context/UserContext";

const Profile = () => {
  const { user, updateUser } = useContext(UserContext);

  const [form, setForm] = useState(user);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser(form);
    alert("Profile updated successfully!");
  };

  return (
    <div>
      <h1>User Profile</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default Profile;
