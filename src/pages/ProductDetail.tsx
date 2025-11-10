import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { products } = useContext(ProductContext);
  const product = products.find(p => p.id === Number(id));
  if (!product) return <p>Không tìm thấy sản phẩm</p>;

  return (
    <div className="container">
      <h2>{product.ten}</h2>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()} VND</p>
      <p>Số lượng: {product.soLuong}</p>
      <p>Mô tả: {product.moTa}</p>
      <Link to="/">Quay lại</Link>
    </div>
  );
};

export default ProductDetail;
