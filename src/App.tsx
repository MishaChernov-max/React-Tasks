import "./App.css";
import avatar from "./assets/avatar.svg";
import { UserProfile, type IUser } from "./components/UserProfile/UserProfile";

function App() {
  const user: IUser = {
    name: "Александра Смирнова",
    email: "alexandra.smirnova@example.com",
    avatarUrl: avatar,
    bio: "Frontend разработчик с 5-летним опытом работы. Люблю создавать красивые и функциональные интерфейсы.",
  };
  return (
    <>
      <UserProfile user={user} />
    </>
  );
}

export default App;
