# Deployment Plan: VALIS Travel & Bags (Free Tier Stack)

Este documento detalla el plan para desplegar tu aplicación utilizando servicios **100% gratuitos**.

## User Review Required

> [!IMPORTANT]
> Revisa la selección de servicios gratuitos a continuación. Si estás de acuerdo con esta combinación (Vercel + Render + Aiven), aprueba este plan y empezaremos con las configuraciones necesarias en tu código.

## Stack 100% Gratuito Recomendado

### 1. Base de Datos (MySQL) -> **Aiven**
- **Aiven** ofrece un plan gratuito (Free Plan) excelente para MySQL (o PostgreSQL). Es ideal para bases de datos que no van a ser muy pesadas. No tiene costos ocultos y te da las credenciales al instante para conectarlo a tu backend.

### 2. Backend (Spring Boot) -> **Render**
- **Render** tiene un plan "Free" para Web Services que soporta Java/Spring Boot nativamente a través de Maven o Docker.
- *Ojo al detalle*: Los servidores gratuitos en Render se "duermen" tras 15 minutos de inactividad. Esto significa que si nadie entra a tu app por un rato, la primera persona que entre tardará unos ~30-50 segundos en cargar, pero luego irá rápido. Para proyectos personales es perfecto.

### 3. Frontend (React + Vite) -> **Vercel** o **Netlify**
- **Vercel** es la opción número 1 para frontends en React. Su plan "Hobby" es gratis de por vida, ofrece una velocidad increíble y cada vez que hagas `git push` a tu repositorio, tu web se actualizará automáticamente.

---

## Pasos de Implementación

### Fase 1: Preparación del Repositorio (Lo haremos juntos)
1. Modificar tu archivo `application.properties` (o `application.yml`) en Spring Boot para que acepte las credenciales de la base de datos de Aiven mediante variables de entorno en lugar de usar `localhost`.
2. Actualizar la configuración de CORS en el backend para permitir la conexión desde la futura URL de Vercel.
3. Asegurarnos de que el Frontend se conecte a la URL de Render (backend) en producción, pero siga usando `localhost` cuando programes.

### Fase 2: Configuración de la Nube (Lo harás tú en sus webs)
1. **GitHub**: Subir tu código si aún no lo has hecho.
2. **Aiven**: Crear cuenta, crear servicio MySQL Free y pasarnos las credenciales.
3. **Render**: Crear cuenta, conectar GitHub, poner las variables de entorno de BD y Cloudinary, y desplegar el Backend.
4. **Vercel**: Crear cuenta, conectar GitHub y desplegar el Frontend.

## Verification Plan

### Manual Verification
- Una vez todo esté subido, probaremos el flujo completo desde la URL de Vercel:
  - Crear un usuario para ver si Aiven (BD) guarda los datos.
  - Subir una imagen para confirmar que Cloudinary sigue conectado.
