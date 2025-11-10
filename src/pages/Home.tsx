import React, { useContext, useState, useEffect } from "react";
import { ProductContext } from "../context/ProductContext";
import { Product } from "../types";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import Pagination from "../components/Pagination";
import { Link } from "react-router-dom";
import "../styles.css"

const Home: React.FC = () => {
  const { products } = useContext(ProductContext);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = products.filter((p: Product) => {
    if (category && p.danhMuc !== category) return false;
    if (search && !p.ten.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const start = (page - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);

  useEffect(() => setPage(1), [search, category]);

  return (
    <div className="container">
      <h2>Danh sách sản phẩm</h2>

      <Link to="/add" className="btn">
        Thêm sản phẩm mới
      </Link>

      <SearchBar value={search} onChange={setSearch} />
      <Filter category={category} setCategory={setCategory} />

      <div className="card-list">
        {pageItems.length > 0 ? (
          pageItems.map((p: Product) => <ProductCard key={p.id} product={p} />)
        ) : (
          <p>Không có sản phẩm phù hợp</p>
        )}
      </div>

      <Pagination
        total={filtered.length}
        perPage={perPage}
        page={page}
        setPage={setPage}
      />
    </div>
  );
};

export default Home;
