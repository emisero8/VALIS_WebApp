# VALIS — Travel & Bags Store

Aplicación web e-commerce full-stack para **VALIS** (equipaje, bolsos, mochilas y accesorios de viaje), con tienda pública responsive, carrito persistente con checkout vía WhatsApp y panel administrativo protegido con JWT.

🌐 **Demo en vivo:** [https://valis-web-app.vercel.app/](https://valis-web-app.vercel.app/)

---

## Funcionalidades principales

### Tienda pública
- Catálogo filtrable por categorías (`/coleccion/:categorySlug`) y vista de detalle de producto (`/producto/:id`).
- Selección de variantes (color/talle) con control de stock y galería de imágenes.
- Carrito de compras persistente (`localStorage` con Zustand) accesible desde drawer lateral o página dedicada (`/carrito`).
- Generación automática de resumen de pedido para finalizar la compra por **WhatsApp**.

### Panel de Administración (`/admin`)
- Autenticación con usuario/contraseña y **JWT** (`/admin/login`).
- **Dashboard** con resumen del catálogo (`/admin/dashboard`).
- **Gestión de productos** (`/admin/productos`): alta, edición, eliminación y activación/desactivación rápida (`PATCH`).
- **Gestión de stock y variantes** (`/admin/stock`): creación, edición y eliminación de variantes por producto.
- **Carga de imágenes** integrada con **Cloudinary**.
- Diseño adaptable para escritorio y dispositivos móviles.

---

## Stack Tecnológico

- **Frontend:** React 19, TypeScript, Vite, React Router 7, Zustand, Axios, Lucide React.
- **Backend:** Java 21, Spring Boot 3.2.5, Spring Web, Spring Data JPA, Spring Security, JJWT (`0.12.6`), Lombok.
- **Base de datos:** MySQL 8+.
- **Almacenamiento de imágenes:** Cloudinary SDK.

---

## Estructura del Proyecto

```text
VALIS_WebApp/
├── frontend/                  # React + Vite + TypeScript
│   └── src/
│       ├── admin/             # Panel administrativo (Login, Dashboard, Productos, Stock)
│       │   ├── api/           # Cliente HTTP para endpoints /api/admin
│       │   ├── pages/         # Vistas del panel admin
│       │   └── store/         # Estado de autenticación (Zustand)
│       ├── api/               # Cliente Axios para la tienda pública (/api/v1)
│       ├── components/        # Navbar, Footer, CartDrawer, CartFab, ProductCard, PageTransition
│       ├── hooks/             # Hooks reutilizables (scroll reveal)
│       ├── pages/             # Home, Collection, ProductDetail, Cart
│       ├── store/             # Zustand cart store + checkout WhatsApp
│       └── types/             # Tipos TypeScript
│
└── backend/                   # Spring Boot API
    └── src/main/
        ├── java/com/valis/
        │   ├── config/        # Security, CORS y Cloudinary
        │   ├── controller/    # REST controllers públicos y admin
        │   ├── model/         # Entidades JPA (Product, ProductVariant, ProductImage, Category)
        │   ├── repository/    # Repositorios Spring Data JPA
        │   ├── security/      # Filtro y utilidades JWT
        │   └── service/       # Lógica de negocio y Cloudinary
        └── resources/
            ├── application.properties
            ├── schema.sql     # Estructura de tablas
            └── data.sql       # Datos semilla
```

---

## Endpoints de la API

### Públicos (`/api/v1`)
- `GET /api/v1/products` — lista productos activos (admite `?categoryId=` o `?categorySlug=`)
- `GET /api/v1/products/{id}` — detalle de un producto
- `GET /api/v1/categories` — todas las categorías
- `GET /api/v1/categories/{id}` | `GET /api/v1/categories/slug/{slug}` — categoría por ID o slug

### Administración (`/api/admin`, requieren Bearer JWT excepto login)
- `POST /api/admin/auth/login` — autenticación y emisión de token JWT
- `GET /api/admin/products` | `GET /api/admin/products/{id}` — listado completo y detalle para admin
- `POST /api/admin/products` — crear producto
- `PUT /api/admin/products/{id}` — editar producto
- `PATCH /api/admin/products/{id}/toggle` — activar/desactivar producto
- `DELETE /api/admin/products/{id}` — eliminar producto
- `POST /api/admin/products/{productId}/variants` — agregar variante
- `PUT /api/admin/variants/{id}` | `DELETE /api/admin/variants/{id}` — editar o eliminar variante
- `POST /api/admin/images/upload` — subir imagen a Cloudinary

---

## Cómo correr el proyecto en local

### Prerrequisitos
- Java 21+
- Maven
- Node.js 18+
- MySQL 8+

### 1. Base de datos y variables de entorno (Backend)
La base `valis_db` se crea automáticamente al iniciar si usás la URL por defecto. Podés configurar las credenciales mediante variables de entorno o directamente en `backend/src/main/resources/application.properties`:

- `DB_URL` (por defecto `jdbc:mysql://localhost:3306/valis_db?...`)
- `DB_USER` (por defecto `root`) / `DB_PASSWORD`
- `ADMIN_USER` / `ADMIN_PASSWORD` (credenciales de acceso a `/admin`)
- `JWT_SECRET`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`

### 2. Backend (Spring Boot)
```bash
cd backend
mvn spring-boot:run
```
API disponible en `http://localhost:8080`.

### 3. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
App disponible en `http://localhost:5173`. Si el backend corre en otra URL, definí `VITE_API_URL` (ej. `http://localhost:8080/api`).

### Número de WhatsApp
Para cambiar el número receptor de pedidos, editá `WHATSAPP_NUMBER` en `frontend/src/store/cartStore.ts` (formato `54` + código de área y número sin `0` ni `15`).

---

## Próximas mejoras
- Gestión (ABM) de categorías desde el panel administrativo.
