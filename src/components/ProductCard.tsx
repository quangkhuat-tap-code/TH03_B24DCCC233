import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { Product } from "../context/productReducer";
import { Link } from "react-router-dom";
import "../styles.css"

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const { dispatch } = useContext(ProductContext);

  const handleDelete = () => {
    if (window.confirm(`Xóa sản phẩm "${product.ten}"?`)) {
      dispatch({ type: 'delete', payload: product.id });
    }
  };

  return (
    <div className="card">
      <h3>{product.ten}</h3>
      <p>ID: {product.id}</p> 
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()} VND</p>
      <p>Số lượng: {product.soLuong}</p>
      <div className="card-buttons">
        <Link to={`/products/${product.id}`} className="btn">Chi tiết</Link>
        <Link to={`/edit/${product.id}`} className="btn">Sửa</Link>
        <button onClick={handleDelete} className="btn">Xóa</button>
      </div>
    </div>
  );
};

export default ProductCard;
