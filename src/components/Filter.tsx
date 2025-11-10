import React from "react";

interface Props {
  category: string;
  setCategory: (c: string) => void;
}

const Filter: React.FC<Props> = ({ category, setCategory }) => (
  <select value={category} onChange={e => setCategory(e.target.value)}>
    <option value="">Tất cả danh mục</option>
    <option>Điện tử</option>
    <option>Quần áo</option>
    <option>Đồ ăn</option>
    <option>Sách</option>
    <option>Khác</option>
  </select>
);

export default Filter;
