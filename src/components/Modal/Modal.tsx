import type { ReactNode } from "react";
import "../Modal/Modal.css";

export type ModalType = {
  title: string;
  children: ReactNode;
  visible: boolean;
  onclick?: (...args: any[]) => void;
};
export function Modal({ title, children, visible, onclick }: ModalType) {
  if (!visible) {
    return null;
  }
  return (
    <div className="backdrop">
      <div className="modal" onClick={onclick}>
        <h3>{title}</h3>
        <hr />
        {children}
      </div>
    </div>
  );
}
