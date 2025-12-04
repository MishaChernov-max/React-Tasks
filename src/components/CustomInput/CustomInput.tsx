type CustomInputProps = {
  type: string;
  name: string;
  placeholder: string;
};
export function CustomInput({ type, name, placeholder }: CustomInputProps) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      style={{
        minWidth: "622px",
        minHeight: "36px",
        borderRadius: "8px",
        border: 0,
      }}
    />
  );
}
