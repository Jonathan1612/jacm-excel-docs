# 🚀 QUICK START - JACM Excel Processor

## Instalación Rápida en 5 minutos

### Requisitos Previos

- Node.js 18+ (https://nodejs.org/)
- PostgreSQL 12+ (https://www.postgresql.org/)
- npm o yarn
- Git (para clonar el proyecto)

### 1️⃣ Clonar/Descargar el Proyecto

```bash
# El proyecto ya está en:
# /Users/jennymartinez-colin/Documents/Jonathan/GitProyects/Container/jacm-excel-docs
cd jacm-excel-docs
```

### 2️⃣ Instalar Dependencias

#### Opción A: Script Automático (recomendado)

**En macOS/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

**En Windows:**
```bash
setup.bat
```

#### Opción B: Manual

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
```

**Frontend:**
```bash
cd frontend
npm install
```

### 3️⃣ Configurar Base de Datos

**Crear la base de datos:**
```bash
psql -U postgres -c "CREATE DATABASE jacm_excel_db;"
```

**Configurar conexión en backend/.env:**
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=jacm_excel_db
```

### 4️⃣ Ejecutar la Aplicación

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Debería ver:
```
✓ Database connected
✓ Server running on http://localhost:3001
✓ API available at http://localhost:3001/api
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Debería ver:
```
VITE v5.0.8  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### 5️⃣ Acceder a la Aplicación

Abra su navegador en:
```
http://localhost:5173
```

¡Listo! La aplicación está corriendo.

---

## ✨ Primeros Pasos

### 1. Probar la Carga de Archivos

1. Ve a la aplicación
2. Usa drag & drop o haz click para seleccionar un archivo
3. Prueba con los archivos en la carpeta `ejemplo/`

### 2. Ver Metadatos

1. Después de subir un archivo, haz click en él
2. Verás:
   - Número de hojas
   - Número de filas
   - Información de columnas
   - Tipos de datos detectados

### 3. API Testing

Prueba los endpoints con curl:

**Health check:**
```bash
curl http://localhost:3001/api/health
```

**Listar archivos:**
```bash
curl http://localhost:3001/api/files
```

**Información de API:**
```bash
curl http://localhost:3001/api
```

---

## 🐳 Con Docker (Opcional)

Si tienes Docker instalado:

```bash
docker-compose up
```

Esto levanta:
- PostgreSQL
- Backend
- Frontend

Accede en: http://localhost:5173

---

## 📁 Estructura de Directorios

```
jacm-excel-docs/
├── backend/
│   ├── src/
│   │   ├── modules/
│   │   │   ├── files/        ← Carga y análisis
│   │   │   ├── relationships/← Detección de relaciones
│   │   │   ├── processing/   ← Procesamiento (próximo)
│   │   │   └── exports/      ← Exportación (próximo)
│   │   ├── core/
│   │   ├── utils/
│   │   ├── config/
│   │   └── app.ts
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/  ← Componentes reutilizables
│   │   ├── pages/       ← Páginas principales
│   │   ├── hooks/       ← Lógica personalizada
│   │   ├── store/       ← Estado (Zustand)
│   │   └── App.tsx
│   ├── index.html
│   └── package.json
│
├── ejemplo/             ← Archivos de prueba
├── README.md
├── ARCHITECTURE.md      ← Documentación técnica
└── DEVELOPMENT.md       ← Guía de desarrollo
```

---

## 🔧 Configuración Ambiente

### Backend (.env)

```env
# Server
PORT=3001
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=jacm_excel_db

# File Upload
MAX_FILE_SIZE=52428800
UPLOAD_DIR=./uploads

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Frontend (vite.config.ts)

Ya configurado para proxy a `http://localhost:3001`

---

## 🧪 Testing

### Backend
```bash
cd backend
npm run lint
```

### Frontend
```bash
cd frontend
npm run lint
```

---

## 🐛 Troubleshooting

### Error: "Cannot find module 'typescript'"
```bash
npm install -g typescript
npm install
```

### Error: "Database connection failed"
```bash
# Verificar que PostgreSQL está corriendo
pg_isready

# Verificar credenciales en .env
# Crear base de datos
createdb jacm_excel_db
```

### Error: "Port 3001 already in use"
```bash
# Cambiar puerto en backend/.env
PORT=3002
```

### Error: "Port 5173 already in use"
```bash
# Cambiar puerto en frontend/vite.config.ts
server: {
  port: 5174
}
```

---

## 📚 Documentación Adicional

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Arquitectura completa del sistema
- **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Guía de desarrollo
- **[README.md](./README.md)** - Descripción del proyecto

---

## 🎯 Próximas Características

Fase 2 (próximas semanas):
- ✨ Detección automática de relaciones
- ✨ Creación manual de relaciones
- ✨ Visualización de relaciones

Fase 3:
- 📊 JOIN de datos
- 🔍 Filtrado
- 🔄 Transformaciones

Fase 4:
- 💾 Export a Excel
- 📄 Export a CSV
- 📋 Export a JSON

---

## 💡 Tips

1. **En desarrollo**: Los cambios en `src/` se detectan automáticamente
2. **Frontend**: Usa React DevTools Chrome Extension
3. **Backend**: Usa Thunder Client o Postman para probar API
4. **Database**: Usa pgAdmin o DBeaver para visualizar

---

## 📞 Soporte

Para ayuda:
1. Consulta [DEVELOPMENT.md](./DEVELOPMENT.md)
2. Revisa [ARCHITECTURE.md](./ARCHITECTURE.md)
3. Verifica los logs en la terminal
4. Revisita este archivo para troubleshooting

---

## ✅ Checklist de Instalación

- [ ] Node.js 18+ instalado
- [ ] PostgreSQL instalado
- [ ] Dependencias instaladas (`npm install`)
- [ ] Base de datos creada
- [ ] `.env` configurado
- [ ] Backend corriendo en puerto 3001
- [ ] Frontend corriendo en puerto 5173
- [ ] Navegador abierto en http://localhost:5173
- [ ] Archivos de prueba en carpeta `ejemplo/`
- [ ] Primeros archivos subidos exitosamente

---

¡Listo para comenzar! 🎉
