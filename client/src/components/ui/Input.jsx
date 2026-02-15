
const Input = ({ type = 'text', name, value, onChange, placeholder, disabled = false, required = false, className = '' }) => {
  const baseStyles = "w-full p-2.5 border border-slate-300 rounded-lg bg-slate-50 text-sm transition-all duration-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-200";
  
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      required={required}
      className={`${baseStyles} ${className}`}
    />
  );
};

export default Input;
