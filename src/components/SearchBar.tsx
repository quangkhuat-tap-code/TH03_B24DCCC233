import React from "react";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

const SearchBar: React.FC<Props> = ({ value, onChange }) => {
  return (
    <input
      className="input"
      placeholder="Tìm theo tên..."
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  );
};

export default SearchBar;
