import "./App.css";
import avatar from "./assets/avatar.svg";
import { type IUser } from "./components/UserProfile/UserProfile";
import { Users } from "./components/Users/Users";

function App() {
  const users: IUser[] = [
    {
      name: "Александра Смирнова",
      email: "anymail@mail.ru",
      avatarUrl: avatar,
      bio: "Frontend разработчик с 5-летним опытом работы. Люблю создавать красивые и функциональные интерфейсы.",
    },
    {
      name: "Дмитрий Иванов",
      email: "dmitry.ivanov@example.com",
      avatarUrl: avatar,
      bio: "UX/UI дизайнер, специализируюсь на мобильных приложениях.",
    },
    {
      name: "Мария Петрова",
      email: "maria.petrova@example.com",
      avatarUrl: avatar,
      bio: "Product Manager в tech стартапе. Увлекаюсь йогой и путешествиями.",
    },
  ];
  return (
    <>
      <Users users={users} />
    </>
  );
}

export default App;
