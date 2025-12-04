export type ButtonType = {
  text: string;
  color?: string;
  background?: string;
  onClick?: (...arg: any[]) => void;
};
export function Button({ text, color, background, onClick }: ButtonType) {
  return (
    <button style={{ color: color, background: background }} onClick={onClick}>
      {text}
    </button>
  );
}
