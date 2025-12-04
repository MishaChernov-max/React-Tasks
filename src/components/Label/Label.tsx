type LabelProps = {
  color: string;
  text: string;
};
export function Label({ color, text }: LabelProps) {
  return <label style={{ color: color }}>{text}</label>;
}
