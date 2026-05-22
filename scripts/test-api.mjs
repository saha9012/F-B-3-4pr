const base = "http://localhost:3000";

async function request(method, path, body) {
  const res = await fetch(`${base}${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }
  return { status: res.status, data };
}

async function main() {
  const log = [];
  const own = [];

  own.push({ name: "GET /", ...(await request("GET", "/")) });
  own.push({ name: "GET /api/products", ...(await request("GET", "/api/products")) });

  const created = await request("POST", "/api/products", {
    title: "Cookie",
    category: "Sweets",
    description: "Test product",
    price: 79,
    stock: 10,
  });
  own.push({ name: "POST /api/products", ...created });

  const id = created.data?.id;
  if (id) {
    own.push({
      name: `PATCH /api/products/${id}`,
      ...(await request("PATCH", `/api/products/${id}`, { price: 199 })),
    });
    own.push({
      name: `DELETE /api/products/${id}`,
      ...(await request("DELETE", `/api/products/${id}`)),
    });
  }

  const externalUrls = [
    "https://jsonplaceholder.typicode.com/posts/1",
    "https://jsonplaceholder.typicode.com/users",
    "https://jsonplaceholder.typicode.com/posts?userId=1",
    "https://jsonplaceholder.typicode.com/posts/1/comments",
    "https://jsonplaceholder.typicode.com/todos/1",
  ];

  const external = [];
  for (const url of externalUrls) {
    const res = await fetch(url);
    const data = await res.json();
    const summary = Array.isArray(data)
      ? { count: data.length, sample: data[0] }
      : data;
    external.push({ url, status: res.status, summary });
  }

  console.log(JSON.stringify({ own, external }, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
