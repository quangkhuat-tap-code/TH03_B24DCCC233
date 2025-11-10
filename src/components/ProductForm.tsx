import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import { Product } from "../context/productReducer";

export type Category = "Điện tử" | "Quần áo" | "Đồ ăn" | "Sách" | "Khác";

interface FormErrors {
  ten?: string;
  danhMuc?: string;
  gia?: string;
  soLuong?: string;
  moTa?: string;
}

const ProductForm: React.FC = () => {
  const { products, dispatch } = useContext(ProductContext);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const editingProduct = products.find(p => p.id === Number(id));

  const [ten, setTen] = useState(editingProduct?.ten || "");
  const [danhMuc, setDanhMuc] = useState<Category | "">(editingProduct?.danhMuc || "");
  const [gia, setGia] = useState(editingProduct?.gia || 0);
  const [soLuong, setSoLuong] = useState(editingProduct?.soLuong || 0);
  const [moTa, setMoTa] = useState(editingProduct?.moTa || "");
  const [errors, setErrors] = useState<FormErrors>({});

  const mode = editingProduct ? "edit" : "add";

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!ten.trim()) newErrors.ten = "Tên sản phẩm không được để trống";
    if (!danhMuc) newErrors.danhMuc = "Vui lòng chọn danh mục";
    if (gia <= 0) newErrors.gia = "Giá phải lớn hơn 0";
    if (soLuong < 0) newErrors.soLuong = "Số lượng không được âm";
    if (!moTa.trim()) newErrors.moTa = "Mô tả không được để trống";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (mode === "add") {
      const maxId = products.length > 0 
        ? Math.max(...products.map(p => p.id)) 
        : 0;
      const newId = maxId + 1;

      const newProduct: Product = {
        id: newId,  
        ten: ten.trim(),
        danhMuc: danhMuc as Category,
        gia,
        soLuong,
        moTa: moTa.trim(),
      };
      dispatch({ type: "add", payload: newProduct });
    } else if (mode === "edit" && editingProduct) {
      const updated: Product = {
        ...editingProduct,
        ten: ten.trim(),
        danhMuc: danhMuc as Category,
        gia,
        soLuong,
        moTa: moTa.trim(),
      };
      dispatch({ type: "update", payload: updated });
    }

    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>{mode === "add" ? "Thêm sản phẩm mới" : "Chỉnh sửa sản phẩm"}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Tên sản phẩm:</label>
          <input
            type="text"
            value={ten}
            onChange={e => setTen(e.target.value)}
          />
          {errors.ten && <span className="error">{errors.ten}</span>}
        </div>

        <div>
          <label>Danh mục:</label>
          <select
            value={danhMuc}
            onChange={e => setDanhMuc(e.target.value as Category)}
          >
            <option value="">-- Chọn danh mục --</option>
            <option value="Điện tử">Điện tử</option>
            <option value="Quần áo">Quần áo</option>
            <option value="Đồ ăn">Đồ ăn</option>
            <option value="Sách">Sách</option>
            <option value="Khác">Khác</option>
          </select>
          {errors.danhMuc && <span className="error">{errors.danhMuc}</span>}
        </div>

        <div>
          <label>Giá:</label>
          <input
            type="number"
            value={gia}
            onChange={e => setGia(Number(e.target.value))}
          />
          {errors.gia && <span className="error">{errors.gia}</span>}
        </div>

        <div>
          <label>Số lượng:</label>
          <input
            type="number"
            value={soLuong}
            onChange={e => setSoLuong(Number(e.target.value))}
          />
          {errors.soLuong && <span className="error">{errors.soLuong}</span>}
        </div>

        <div>
          <label>Mô tả:</label>
          <textarea
            value={moTa}
            onChange={e => setMoTa(e.target.value)}
          />
          {errors.moTa && <span className="error">{errors.moTa}</span>}
        </div>

        <button type="submit">{mode === "add" ? "Thêm sản phẩm" : "Cập nhật sản phẩm"}</button>
      </form>
    </div>
  );
};

export default ProductForm;