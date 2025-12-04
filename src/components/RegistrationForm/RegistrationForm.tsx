import { CustomInput } from "../CustomInput/CustomInput";
import { Label } from "../Label/Label";
import "../UserProfile/UserProfile.css";
export function RegistrationForm() {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const formData = new FormData(e.currentTarget);
    e.preventDefault();
    console.log(
      "name",
      formData.get("name"),
      "email",
      formData.get("email"),
      "password",
      formData.get("password"),
      "age",
      formData.get("age"),
      "favoriteColor",
      formData.get("favoriteColor")
    );
    e.currentTarget.reset();
  };
  return (
    <form className="p-24 min-w-672 bg-gray radius-14" onSubmit={onSubmit}>
      <div className="flex column g-4 mb-24">
        <Label color="#0A0A0A" text=" Форма регистрации" />
        <Label color="#0A0A0A" text=" Заполните все поля для регистрации" />
      </div>
      <div className="flex column g-16">
        <CustomInput type="text" name="name" placeholder="Name" />
        <CustomInput type="email" name="email" placeholder="Email" />
        <CustomInput type="password" name="password" placeholder="Password" />
        <CustomInput type="number" name="age" placeholder="Age" />
        <select
          name="favoriteColor"
          style={{ minWidth: "622px", padding: "10px", borderRadius: "8px" }}
        >
          <option value="yellow">Желтый</option>
          <option value="red">Красный</option>
          <option value="green">Зеленый</option>
        </select>
        <button type="submit">Зарегистрироваться</button>
      </div>
    </form>
  );
}
