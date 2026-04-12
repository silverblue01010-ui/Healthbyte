export default function InputField({
  placeholder,
  type = "text",
  name,
  onChange,
}) {
  return (
    <div className="border-2 border-green-600 rounded-xl px-4 py-3">
      <input
        type={type}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none"
      />
    </div>
  );
}