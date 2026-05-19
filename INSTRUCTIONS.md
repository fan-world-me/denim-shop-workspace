# DenimHouse — Инструкция по запуску

## Стек

- **Фронтенд:** React 19 + Vite + TypeScript + Tailwind CSS + shadcn/ui
- **Бэкенд:** Node.js + Express 5 + TypeScript (in-memory хранилище, БД не нужна)
- **Пакетный менеджер:** pnpm workspaces

---

## Быстрый старт (локально)

### 1. Установи Node.js 20+ и pnpm

```bash
npm install -g pnpm
```

### 2. Распакуй архив

```bash
tar -xzf denim-shop.tar.gz
cd /папка-проекта
```

### 3. Установи зависимости

```bash
pnpm install
```

### 4. Запусти бэкенд (API сервер) — Терминал 1

```bash
pnpm --filter @workspace/api-server run dev
# Сервер запустится на порту 8080
```

### 5. Запусти фронтенд — Терминал 2

```bash
pnpm --filter @workspace/denim-shop run dev
# Откроется на http://localhost:5173
```

Открой браузер: **http://localhost:5173**

---

## Структура проекта

```
artifacts/
  api-server/              # Express бэкенд
    src/
      routes/
        products.ts        # 8 тестовых товаров (джинсы)
        auth.ts            # Регистрация / Вход (JWT)
        messages.ts        # Чат с продавцом (авто-ответы)
  denim-shop/              # React фронтенд
    src/
      pages/
        home.tsx           # Главная страница
        catalog.tsx        # Каталог с фильтрами
        product.tsx        # Карточка товара
        cart.tsx           # Корзина
        login.tsx          # Вход
        register.tsx       # Регистрация
        contact.tsx        # Форма вопросов (Web3Forms)
        messages.tsx       # Чат с продавцом
      context/
        CartContext.tsx     # Корзина (localStorage)
        AuthContext.tsx     # Авторизация (localStorage)
lib/
  api-spec/                # OpenAPI спецификация (YAML)
  api-client-react/        # Авто-сгенерированные React Query хуки
  api-zod/                 # Авто-сгенерированные Zod схемы
```

---

## Возможности

| Страница | Функциональность |
|----------|-----------------|
| `/` | Главная: герой-баннер, популярные товары |
| `/catalog` | Поиск, фильтры (теги, размер, цвет, цена, категория, сортировка) |
| `/product/:id` | Детали товара, выбор размера/цвета, добавление в корзину |
| `/cart` | Корзина: количество, итог |
| `/login` | Вход в аккаунт |
| `/register` | Регистрация |
| `/contact` | Форма вопросов → email через Web3Forms |
| `/messages` | Чат с продавцом (требует авторизации) |

**Темы:** переключатель свет/тёмная в шапке.

**Поиск:** по названию, тегам или уникальному ID товара (формат `DNM-XXXXXXXX`).

---

## Добавить новый товар

Открой `artifacts/api-server/src/routes/products.ts`, добавь объект в массив `products`:

```typescript
{
  id: "DNM-" + randomUUID().slice(0, 8).toUpperCase(),
  name: "Название",
  description: "Описание товара...",
  price: 2990,
  oldPrice: null,          // или число — старая цена (будет перечёркнута)
  tags: ["slim", "blue"],
  images: ["https://ссылка-на-фото.jpg"],
  category: "Мужские",     // Мужские / Женские / Унисекс
  sizes: ["S", "M", "L"],
  colors: ["Blue"],
  inStock: true,
  featured: false,         // true — попадёт на главную
  rating: null,
  reviewCount: null,
  createdAt: new Date().toISOString(),
}
```

---

## Форма вопросов (Web3Forms)

Файл: `artifacts/denim-shop/src/pages/contact.tsx`

Ключ уже встроен: `38dda97d-3e9d-4c7f-b44d-e2e99fcac1d1`

Письма приходят на email, привязанный к этому ключу на [web3forms.com](https://web3forms.com).

---

## Регенерация API хуков (после изменения OpenAPI спецификации)

```bash
pnpm --filter @workspace/api-spec run codegen
```

---

## Деплой на Replit

Нажми кнопку **Publish** в Replit — магазин автоматически опубликуется на `.replit.app` домене.
