import { FiSearch } from "react-icons/fi";

const SearchBar = ({
  value,
  onChange,
  placeholder,
}) => {
  return (
    <div className="relative w-full max-w-md">
      <FiSearch
        className="
          absolute
          left-4
          top-1/2
          -translate-y-1/2
          text-slate-400
        "
      />

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full
          rounded-xl
          border
          border-slate-300
          bg-white
          py-3
          pl-11
          pr-4
          text-sm
          outline-none
          focus:border-blue-500
        "
      />
    </div>
  );
};

export default SearchBar;