import { useEffect, useState } from "react";
import "./App.css";
import { Modal } from "./components/Modal/Modal";
import { TestComponentForModal } from "./components/TestComponentForModal/TestComponentForModal";
import { Button } from "./components/Button/Button";

function App() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onClick = () => {
      setVisible(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return (
    <>
      <Button
        onClick={(e) => {
          e.stopPropagation();
          setVisible(() => true);
        }}
        text="Открыть модальное окно"
      />
      <Modal
        title="Заголовок модального окна"
        visible={visible}
        onclick={(e) => e.stopPropagation()}
      >
        <TestComponentForModal onClick={() => setVisible(false)} />
      </Modal>
    </>
  );
}

export default App;
