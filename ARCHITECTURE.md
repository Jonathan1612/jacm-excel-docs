# 📐 ARQUITECTURA COMPLETA - JACM Excel Processor

## 1. PROPUESTA ARQUITECTÓNICA GENERAL

### 1.1 Visión General

La aplicación JACM Excel Processor es una solución empresarial de análisis y procesamiento de datos para archivos Excel y otros formatos tabulares. La arquitectura está diseñada para ser:

- **Escalable**: Capaz de procesar múltiples archivos simultáneamente
- **Modular**: Componentes independientes que pueden evolucionar
- **Mantenible**: Código limpio con patrones establecidos
- **Performante**: Optimizado para archivos grandes
- **Seguro**: Validaciones en frontend y backend

### 1.2 Stack Tecnológico Seleccionado

#### Backend: Node.js + Express

**Ventajas:**
- ✅ Excelente ecosistema de librerías para Excel (ExcelJS, XLSX)
- ✅ Procesamiento asíncrono nativo
- ✅ Rendimiento superior en I/O
- ✅ Despliegue simple (un solo runtime)
- ✅ Comunidad activa en data processing

**Alternativas consideradas:**
- Python (FastAPI): Bueno para ML, pero más lento en producción
- .NET (C#): Más overhead, necesita más recursos
- Java: Más complejo para este tipo de aplicación

#### Frontend: React 18 + TypeScript + Vite

**Ventajas:**
- ✅ Alto rendimiento en tablas grandes
- ✅ Ecosistema maduro y comunidad
- ✅ TypeScript para type-safety
- ✅ Vite para desarrollo rápido
- ✅ Excelente experiencia de desarrollador

#### Base de Datos: PostgreSQL

**Ventajas:**
- ✅ Soporte nativo de JSON (para metadatos)
- ✅ ACID transactions
- ✅ Escalabilidad horizontal
- ✅ Excelente para datos relacionales complejos
- ✅ Open source

**Almacenamiento**: Sistema de archivos local (upgradeable a S3)

---

## 2. ARQUITECTURA DE CAPAS

```
┌─────────────────────────────────────────┐
│         Frontend (React + TS)           │
│  ┌──────────────────────────────────┐   │
│  │    UI Components & Pages         │   │
│  ├──────────────────────────────────┤   │
│  │    Zustand Store (State)         │   │
│  ├──────────────────────────────────┤   │
│  │    API Layer (HTTP Client)       │   │
│  └──────────────────────────────────┘   │
└─────────────────────────────────────────┘
              ↓ HTTP/REST ↓
┌─────────────────────────────────────────┐
│      Backend (Node.js + Express)        │
│  ┌──────────────────────────────────┐   │
│  │    Controllers/Routes            │   │
│  ├──────────────────────────────────┤   │
│  │    Services (Business Logic)     │   │
│  ├──────────────────────────────────┤   │
│  │    Data Access Layer (TypeORM)   │   │
│  ├──────────────────────────────────┤   │
│  │    Utilities & Helpers           │   │
│  └──────────────────────────────────┘   │
└─────────────────────────────────────────┘
              ↓ TCP ↓
┌─────────────────────────────────────────┐
│    Database (PostgreSQL)                │
│  ┌──────────────────────────────────┐   │
│  │  - Files                         │   │
│  │  - Sheets                        │   │
│  │  - Relationships                 │   │
│  │  - Processing Jobs               │   │
│  │  - Results                       │   │
│  └──────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

---

## 3. DISEÑO DE MÓDULOS BACKEND

### 3.1 Módulo de Archivos (Files)

**Responsabilidades:**
- Gestión de carga de archivos
- Análisis de estructura
- Extracción de metadatos
- Almacenamiento seguro

**Estructura:**
```
modules/files/
├── entities/
│   ├── file.entity.ts       # Modelo de archivo
│   ├── sheet.entity.ts      # Modelo de hoja
│   └── index.ts
├── controllers/
│   ├── files.controller.ts  # Rutas
│   └── index.ts
├── services/
│   ├── file.service.ts      # Lógica de negocio
│   └── index.ts
└── index.ts
```

**Endpoints:**
```
POST   /api/files/upload             # Subir archivo
GET    /api/files                    # Listar archivos
GET    /api/files/:id                # Detalle del archivo
GET    /api/files/:id/sheets         # Hojas del archivo
DELETE /api/files/:id                # Eliminar archivo
```

### 3.2 Módulo de Relaciones (Relationships)

**Responsabilidades:**
- Detectar relaciones automáticamente
- Crear/editar relaciones manuales
- Validar integridad de relaciones

**Estructura:**
```
modules/relationships/
├── entities/
│   └── relationship.entity.ts
├── controllers/
│   └── relationships.controller.ts
├── services/
│   └── relationship.service.ts
└── index.ts
```

**Endpoints:**
```
GET    /api/relationships              # Listar relaciones
POST   /api/relationships              # Crear relación
PUT    /api/relationships/:id          # Actualizar relación
DELETE /api/relationships/:id          # Eliminar relación
GET    /api/files/:id/relationships    # Relaciones de un archivo
```

### 3.3 Módulo de Procesamiento (Processing)

**Responsabilidades:**
- Ejecutar transformaciones de datos
- Gestionar trabajos de procesamiento
- Almacenar resultados

**Estructura:**
```
modules/processing/
├── entities/
│   ├── processing-job.entity.ts
│   ├── execution.entity.ts
│   └── result.entity.ts
├── controllers/
│   └── processing.controller.ts
├── services/
│   └── processing.service.ts
└── index.ts
```

**Tipos de procesamiento:**
1. **JOIN**: Combinar datos de múltiples fuentes
2. **FILTER**: Filtrar datos por condiciones
3. **TRANSFORM**: Transformar valores
4. **AGGREGATE**: Agrupar y sumarizar

### 3.4 Módulo de Exportación (Exports)

**Responsabilidades:**
- Generar archivos de salida
- Soportar múltiples formatos
- Gestionar descargas

**Formatos soportados:**
- Excel (.xlsx) con formato
- CSV plano
- JSON estructurado

---

## 4. ESQUEMA DE BASE DE DATOS

```sql
-- Archivos
CREATE TABLE files (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    originalName VARCHAR(255) NOT NULL,
    mimeType VARCHAR(50),
    size BIGINT,
    filePath VARCHAR(500),
    metadata JSONB,
    status VARCHAR(50),
    createdAt TIMESTAMP DEFAULT NOW(),
    updatedAt TIMESTAMP DEFAULT NOW()
);

-- Hojas de cálculo
CREATE TABLE sheets (
    id UUID PRIMARY KEY,
    fileId UUID REFERENCES files(id) ON DELETE CASCADE,
    name VARCHAR(255),
    rowCount INT,
    columnCount INT,
    columns JSONB,
    createdAt TIMESTAMP DEFAULT NOW()
);

-- Relaciones entre datasets
CREATE TABLE relationships (
    id UUID PRIMARY KEY,
    fromSheetId UUID REFERENCES sheets(id) ON DELETE CASCADE,
    toSheetId UUID REFERENCES sheets(id) ON DELETE CASCADE,
    fromColumn VARCHAR(255),
    toColumn VARCHAR(255),
    type VARCHAR(50), -- ONE_TO_ONE, ONE_TO_MANY, MANY_TO_MANY
    isManual BOOLEAN DEFAULT false,
    similarity DECIMAL(3,2),
    metadata JSONB,
    createdAt TIMESTAMP DEFAULT NOW()
);

-- Trabajos de procesamiento
CREATE TABLE processing_jobs (
    id UUID PRIMARY KEY,
    name VARCHAR(255),
    description TEXT,
    config JSONB,
    createdAt TIMESTAMP DEFAULT NOW(),
    updatedAt TIMESTAMP DEFAULT NOW()
);

-- Ejecuciones
CREATE TABLE executions (
    id UUID PRIMARY KEY,
    processingId UUID REFERENCES processing_jobs(id),
    status VARCHAR(50), -- PENDING, RUNNING, COMPLETED, FAILED
    startedAt TIMESTAMP,
    completedAt TIMESTAMP,
    errorMessage TEXT,
    createdAt TIMESTAMP DEFAULT NOW()
);

-- Resultados
CREATE TABLE results (
    id UUID PRIMARY KEY,
    executionId UUID REFERENCES executions(id),
    data JSONB,
    rowCount INT,
    exportedAt TIMESTAMP,
    createdAt TIMESTAMP DEFAULT NOW()
);

-- Exportaciones
CREATE TABLE exports (
    id UUID PRIMARY KEY,
    resultId UUID REFERENCES results(id),
    format VARCHAR(50), -- xlsx, csv, json
    fileName VARCHAR(255),
    fileSize BIGINT,
    filePath VARCHAR(500),
    downloadCount INT DEFAULT 0,
    expiresAt TIMESTAMP,
    createdAt TIMESTAMP DEFAULT NOW()
);

-- Índices para optimización
CREATE INDEX idx_files_createdAt ON files(createdAt DESC);
CREATE INDEX idx_sheets_fileId ON sheets(fileId);
CREATE INDEX idx_relationships_sheets ON relationships(fromSheetId, toSheetId);
CREATE INDEX idx_executions_processingId ON executions(processingId);
CREATE INDEX idx_results_executionId ON results(executionId);
```

---

## 5. FLUJO DE DATOS PRINCIPAL

```
┌─────────────┐
│ User Upload │
└──────┬──────┘
       │
       ▼
┌──────────────────────┐
│ Frontend: FileUpload │──► Validation (size, type)
└──────┬───────────────┘
       │
       ▼
┌─────────────────────┐
│ POST /api/files     │
│ upload (multipart)  │
└──────┬──────────────┘
       │
       ▼
┌──────────────────────────┐
│ Backend: FileService     │
│ - Save to disk           │
│ - Extract metadata       │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ ExcelAnalyzer            │
│ - Analyze sheets         │
│ - Detect column types    │
│ - Extract sample data    │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Database: Save Records   │
│ - FileEntity             │
│ - SheetEntity            │
│ - ColumnInfo             │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Frontend: Update UI      │
│ - Show in file list      │
│ - Display metadata       │
└──────────────────────────┘
```

---

## 6. FLUJO DE DETECCIÓN DE RELACIONES

```
┌──────────────────────────┐
│ User selects 2 files     │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ GET /api/files/:id       │
│ (Get columns info)       │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ RelationshipDetector     │
│ - Compare column names   │
│ - Compare data types     │
│ - Calculate similarity   │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Score & Rank             │
│ relationships by         │
│ probability              │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Return suggestions       │
│ to frontend              │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ User confirms/adjusts    │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ POST /api/relationships  │
│ Create relationship      │
└──────────────────────────┘
```

---

## 7. ANÁLISIS DE ALGORITMOS CLAVE

### 7.1 Detección de Tipo de Columna

**Algoritmo:**
```typescript
Analizar primeras 100 filas
Para cada valor:
  - Si es booleano → BOOLEAN
  - Si es número → NUMBER
  - Si es fecha válida → DATE
  - Si es texto → STRING

Si hay contradicciones → STRING (tipo más flexible)
```

**Complejidad:** O(n) donde n = filas analizadas (máx 100)

### 7.2 Detección de Relaciones

**Similitud de columnas:**
```
Similitud = 0.4 * simNombres + 0.4 * matchTipo + 0.2 * overlapValores

Donde:
- simNombres: distancia Levenshtein normalizada
- matchTipo: 1 si tipos coinciden, 0 si no
- overlapValores: Jaccard index de valores únicos
```

**Complejidad:** O(m*n*k) donde:
- m = columnas archivo 1
- n = columnas archivo 2
- k = valores únicos para overlap

**Umbral:** Similitud > 0.6 para sugerir relación

### 7.3 Inferencia de Tipo de Relación

```
Si ambas columnas tienen alta unicidad → ONE_TO_ONE
Si una tiene alta unicidad → ONE_TO_MANY
Si ambas tienen baja unicidad → MANY_TO_MANY
```

---

## 8. SEGURIDAD

### 8.1 Validaciones Frontend

```typescript
✓ Validar tipo de archivo
✓ Validar tamaño (máx 50MB)
✓ Mostrar preview antes de subir
✓ Validar entrada en formularios
```

### 8.2 Validaciones Backend

```typescript
✓ Verificar tipo MIME
✓ Sanitizar nombres de archivo
✓ Limitar tamaño en multer
✓ Validar estructura de Excel
✓ Rate limiting
✓ CORS configurado
```

### 8.3 Almacenamiento de Archivos

```typescript
✓ Usar UUID como nombre
✓ Guardar fuera de web root
✓ Usar path.join() para evitar traversal
✓ Validar archivo existe antes de servir
✓ Limpiar archivos temporales
```

---

## 9. PERFORMANCE

### 9.1 Optimizaciones Frontend

- ✅ Virtualización de tablas (TanStack Table)
- ✅ Lazy loading de datos
- ✅ Debouncing en búsquedas
- ✅ Memoización de componentes

### 9.2 Optimizaciones Backend

- ✅ Índices en base de datos
- ✅ Caché de metadatos
- ✅ Procesamiento en streaming
- ✅ Pool de conexiones

### 9.3 Límites Recomendados

```
Tamaño máximo de archivo: 50 MB
Filas máximas para análisis: 100,000
Columnas máximas: 500
Relaciones por archivo: 100
```

---

## 10. PLAN DE DESARROLLO (FASES)

### Fase 1: MVP (2-3 semanas)
- ✅ Carga de archivos
- ✅ Análisis de estructura
- ✅ Visualización de metadatos
- ✅ Listado de archivos

### Fase 2: Relaciones (1-2 semanas)
- Detección automática
- Creación manual
- Visualización de relaciones

### Fase 3: Procesamiento (2-3 semanas)
- JOIN de datos
- Filtrado
- Transformaciones básicas

### Fase 4: Exportación (1-2 semanas)
- Export a Excel
- Export a CSV
- Formato personalizado

### Fase 5: Avanzado (Futuro)
- Agregaciones
- Reportes
- Visualizaciones gráficas
- Autenticación
- Análisis de datos con estadísticas

---

## 11. ESCALABILIDAD

### Horizontal Scaling

```
┌──────────────────┐
│  Load Balancer   │
└────────┬─────────┘
         │
    ┌────┴────┬─────────┐
    ▼         ▼         ▼
┌────────┐ ┌────────┐ ┌────────┐
│Backend │ │Backend │ │Backend │
│ Node 1 │ │ Node 2 │ │ Node 3 │
└────────┘ └────────┘ └────────┘
         │
         ▼
    ┌──────────────┐
    │ PostgreSQL   │
    │ Primary      │
    └──────┬───────┘
           │
    ┌──────┴──────┐
    ▼             ▼
┌────────┐   ┌────────┐
│Replica1│   │Replica2│
└────────┘   └────────┘
```

### Base de Datos: Replicación

- Master-Slave para lectura
- Backups automáticos
- WAL archiving

### Almacenamiento de Archivos

- S3 para producción
- CDN para downloads
- Lifecycle policies

---

## 12. MONITOREO Y LOGGING

```typescript
// Backend
- Winston para logs
- Nivel DEBUG en desarrollo
- Nivel INFO en producción
- Sentry para error tracking

// Frontend
- Console en desarrollo
- Error boundaries
- Sentry para usuario reportes
```

---

## 13. PRÓXIMOS PASOS

1. **Instalar dependencias**
   ```bash
   cd backend && npm install
   cd frontend && npm install
   ```

2. **Configurar base de datos**
   ```bash
   # Crear base de datos
   createdb jacm_excel_db
   ```

3. **Ejecutar en desarrollo**
   ```bash
   # Terminal 1
   cd backend && npm run dev
   
   # Terminal 2
   cd frontend && npm run dev
   ```

4. **Acceder a la aplicación**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001/api

---

## 14. REFERENCIAS TÉCNICAS

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [TypeORM Guide](https://typeorm.io/)
- [ExcelJS Library](https://github.com/exceljs/exceljs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Vite Documentation](https://vitejs.dev/)
