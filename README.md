# VALIS — Travel & Bags Store

## Instrucciones para correr el proyecto

### Prerrequisitos
- Java 21+
- Node.js 18+
- Maven
- MySQL 8+

---

## 1. Base de Datos

Asegurate de tener MySQL corriendo. La base de datos `valis_db` se crea automáticamente.

Si necesitás cambiar usuario/contraseña, editá:
`backend/src/main/resources/application.properties`

```properties
spring.datasource.username=root
spring.datasource.password=root
```

---

## 2. Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

→ API disponible en `http://localhost:8080`

**Endpoints:**
- `GET /api/v1/products` — todos los productos
- `GET /api/v1/products?categorySlug=coleccion-principal` — por categoría
- `GET /api/v1/products/{id}` — un producto
- `GET /api/v1/categories` — categorías

---

## 3. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

→ App disponible en `http://localhost:5173`

---

## Número WhatsApp

Para cambiar el número de WhatsApp, editá:
`frontend/src/store/cartStore.ts`

```ts
const WHATSAPP_NUMBER = '543425592327'; // Reemplazá con el número real
```

El formato es: código de país (54 = Argentina) + número sin el 0 ni el 15.

---

## Estructura del Proyecto

```
webapp/
├── frontend/          ← React + Vite + TypeScript
│   └── src/
│       ├── api/       ← Axios calls
│       ├── components/ ← Navbar, CartDrawer, ProductCard, Footer
│       ├── pages/     ← Home, Collection, Essentials, Cart, ProductDetail
│       ├── store/     ← Zustand cart store
│       └── types/     ← TypeScript types
│
└── backend/           ← Spring Boot
    └── src/main/
        ├── java/com/valis/
        │   ├── config/     ← CORS
        │   ├── controller/ ← REST endpoints
        │   ├── model/      ← JPA entities
        │   ├── repository/ ← Data access
        │   └── service/    ← Business logic
        └── resources/
            ├── application.properties
            ├── schema.sql   ← Estructura de tablas
            └── data.sql     ← Datos semilla
```

---

## Próxima versión (Panel Admin)
- Agregar/eliminar/modificar productos
- Gestión de stock por variante
- Carga de imágenes
- Gestión de categorías
