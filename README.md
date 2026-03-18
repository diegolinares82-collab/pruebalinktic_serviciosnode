# Plataforma E-Commerce Backend - NestJS

## Descripción
Proyecto de prueba técnica para Linktic.  
Plataforma e-commerce simplificada con **microservicios** desarrollados en **NestJS** y persistencia en base de datos relacional (PostgreSQL).  

Microservicios incluidos:  
- **products-service**: gestión de catálogo de productos  
- **orders-service**: gestión de órdenes  

---

## Arquitectura
- Base de datos: PostgreSQL  
- Cada microservicio es independiente y tiene su propia lógica.  
- Comunicación entre servicios vía REST (podría extenderse a eventos en producción).  
- Arquitectura escalable y mantenible: fácil de agregar nuevos microservicios, separar responsabilidades y testear individualmente.

Products Service ←→ Orders Service
\ /
\ /
Base de datos (PostgreSQL)

---

## Instalación y ejecución usando Docker

### 1️⃣ Clonar el repositorio
```bash
git clone https://github.com/diegolinares82-collab/pruebalinktic_serviciosnode.git
cd e_commerce_linktic

2️⃣ Levantar la base de datos
docker-compose -f docker-compose.db.yml up -d

3️⃣ Levantar los microservicios
docker-compose -f docker-compose.ms.yml up --build -d

Los microservicios estarán disponibles en:

Products Service → http://localhost:3001

Orders Service → http://localhost:3002

4️⃣ Detener los contenedores
docker-compose -f docker-compose.ms.yml down
docker-compose -f docker-compose.db.yml down

Reiniciar un microservicio específico
docker-compose -f docker-compose.ms.yml restart products
docker-compose -f docker-compose.ms.yml restart orders
