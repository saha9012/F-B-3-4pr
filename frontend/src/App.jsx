import { useEffect, useMemo, useState } from "react";
import { createProduct, deleteProduct, getProducts, updateProduct } from "./api/productsApi";

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const canSubmit = useMemo(() => title.trim() !== "" && price !== "", [title, price]);

  async function load() {
    setError("");
    setLoading(true);
    try {
      const data = await getProducts();
      setItems(data);
    } catch (e) {
      setError(String(e?.message || e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onAdd(e) {
    e.preventDefault();
    if (!canSubmit) return;

    setError("");
    try {
      await createProduct({
        title: title.trim(),
        category: category.trim() || "Без категории",
        description: description.trim(),
        price: Number(price),
        stock: stock !== "" ? Number(stock) : 0,
      });
      setTitle("");
      setCategory("");
      setDescription("");
      setPrice("");
      setStock("");
      await load();
    } catch (e) {
      setError(String(e?.message || e));
    }
  }

  async function onDelete(id) {
    setError("");
    try {
      await deleteProduct(id);
      await load();
    } catch (e) {
      setError(String(e?.message || e));
    }
  }

  async function onPricePlus(id, currentPrice) {
    setError("");
    try {
      await updateProduct(id, { price: Number(currentPrice) + 10 });
      await load();
    } catch (e) {
      setError(String(e?.message || e));
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}>
      <h1>Практика 4 — React + Express API</h1>

      <section style={{ marginTop: 24, padding: 16, border: "1px solid #ddd", borderRadius: 12 }}>
        <h2 style={{ marginTop: 0 }}>Добавить товар</h2>
        <form onSubmit={onAdd} style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-end" }}>
          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            Название
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Название"
              style={{ padding: 10, minWidth: 180 }}
            />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            Категория
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Категория"
              style={{ padding: 10, minWidth: 140 }}
            />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            Описание
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Описание"
              style={{ padding: 10, minWidth: 200 }}
            />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            Цена
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Цена"
              type="number"
              style={{ padding: 10, width: 100 }}
            />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            Остаток
            <input
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              placeholder="Склад"
              type="number"
              style={{ padding: 10, width: 90 }}
            />
          </label>
          <button disabled={!canSubmit} style={{ padding: "10px 14px" }}>
            Добавить
          </button>
          <button type="button" onClick={load} style={{ padding: "10px 14px" }}>
            Обновить список
          </button>
        </form>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Список товаров</h2>

        {loading && <p>Загрузка...</p>}
        {error && (
          <p style={{ color: "crimson" }}>
            Ошибка: {error}
            <br />
            Проверьте, что backend запущен на порту 3000 и CORS настроен.
          </p>
        )}

        <ul style={{ paddingLeft: 0, listStyle: "none" }}>
          {items.map((p) => (
            <li
              key={p.id}
              style={{
                marginBottom: 12,
                padding: 12,
                border: "1px solid #eee",
                borderRadius: 8,
              }}
            >
              <b>{p.title}</b>
              {p.category && <span style={{ color: "#666" }}> · {p.category}</span>}
              <br />
              <span style={{ color: "#444" }}>{p.description || "—"}</span>
              <br />
              <span>
                {p.price} ₽ · на складе: {p.stock ?? 0}
              </span>
              <div style={{ marginTop: 8 }}>
                <button onClick={() => onPricePlus(p.id, p.price)}>+10 ₽</button>
                <button onClick={() => onDelete(p.id)} style={{ marginLeft: 8 }}>
                  Удалить
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
