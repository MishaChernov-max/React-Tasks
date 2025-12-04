import { Button } from "../Button/Button";
import "../UserProfile/UserProfile.css";
type TestComponentForModalProps = {
  onClick: () => void;
};

export function TestComponentForModal({ onClick }: TestComponentForModalProps) {
  return (
    <div className="flex column g-16 p-24">
      <h4>Это переиспользуемый компонент модального окна.</h4>
      <h5>Компонент принимает пропсы title и children .</h5>
      <h6>Вы можете передать любое содержимое через children.</h6>
      <div className="flex g-6">
        <Button
          text="Подтвердить"
          background="blue"
          color="white"
          onClick={onClick}
        />
        <Button
          text="Отмена"
          background="gray"
          color="white"
          onClick={onClick}
        />
      </div>
    </div>
  );
}
