import { useState } from "react";
import { Counter } from "./components/Counter";
import { UserList } from "./components/UserList";
import { AddUser } from "./components/AddUser";

export default function App() {
  const [users, setUsers] = useState<string[]>([]);

  const addUser = (name: string) => {
    if (name) setUsers([...users, name]);
  };

  return (
    <div>
      <h2>User Dashboard</h2>
      <Counter />
      <AddUser onAdd={addUser} />
      <ul>
        {users.map((user) => (
          <li key={user}>{user}</li>
        ))}
      </ul>
      <UserList userId={4} />
    </div>
  );
}
