
import { useEffect, useState } from "react";
import {
  getProducts,
} from "../services/productService";

import type { Product } from "../services/productService";

function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const result = await getProducts();
        setProducts(result.products);
      } catch (err) {
        console.error("Error mengambil produk:", err);
        setError("Gagal mengambil data produk.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p>Memuat data produk...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div style={{ padding: "24px" }}>
      <h1>Arkatama Product Management</h1>
      <h2>Daftar Produk</h2>

      {products.length === 0 ? (
        <p>Belum ada produk.</p>
      ) : (
        products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "16px",
              marginBottom: "12px",
              borderRadius: "8px",
            }}
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              width="100"
            />

            <h3>{product.title}</h3>
            <p>Kategori: {product.category}</p>
            <p>Harga: ${product.price}</p>
            <p>Stok: {product.stock}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default ProductsPage;
