# Результаты тестирования API (практики 3–4)

Скриншоты Postman можно сделать по запросам из `backend/api.http`.

## Практика 3 — свой API (localhost:3000)

| Запрос | Метод | Ожидаемый статус |
|--------|-------|------------------|
| Healthcheck | `GET /` | 200 |
| Список товаров | `GET /api/products` | 200 |
| Создать товар | `POST /api/products` | 201 |
| Обновить цену | `PATCH /api/products/:id` | 200 |
| Удалить товар | `DELETE /api/products/:id` | 200 |

Подробные ответы сервера: `api-test-results.json` (сгенерировано скриптом `scripts/test-api.mjs`).

## Практика 3 — внешнее API (JSONPlaceholder, без ключа)

1. `GET https://jsonplaceholder.typicode.com/posts/1`
2. `GET https://jsonplaceholder.typicode.com/users`
3. `GET https://jsonplaceholder.typicode.com/posts?userId=1`
4. `GET https://jsonplaceholder.typicode.com/posts/1/comments`
5. `GET https://jsonplaceholder.typicode.com/todos/1`

## Практика 4 — запуск

```bash
# Терминал 1
cd backend && npm run dev

# Терминал 2
cd frontend && npm run dev
```

- Backend: http://localhost:3000
- Frontend: http://localhost:3001
