# 📊 JACM Excel Processor

> Una aplicación web profesional para **analizar, procesar y transformar archivos Excel** con detección automática de relaciones y visualización interactiva.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Status](https://img.shields.io/badge/status-MVP%20Ready-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

---

## 🚀 Comienza en 5 Minutos

```bash
# 1. Instalar (automático)
chmod +x setup.sh && ./setup.sh

# 2. Ejecutar backend
cd backend && npm run dev

# 3. Ejecutar frontend (en otra terminal)
cd frontend && npm run dev

# 4. Abrir navegador
# http://localhost:5173
```

**¿Problemas en la instalación?** → Ver [QUICK_START.md](./QUICK_START.md)

## 🎯 Features

- **File Management**
  - Upload Excel (.xlsx, .xls) and CSV files
  - Drag & drop interface
  - Automatic metadata extraction
  - File history and versioning

- **Data Analysis**
  - Automatic column type detection
  - Metadata extraction (sheets, rows, columns)
  - Statistical analysis of data

- **Relationship Detection**
  - Automatic detection of relationships between datasets
  - Manual relationship configuration
  - Support for one-to-one, one-to-many, and many-to-many relationships

- **Data Processing**
  - Join operations between datasets
  - Filtering and transformations
  - Aggregations and calculations
  - Custom processing pipelines

- **Visualization & Export**
  - Interactive data tables
  - Export to Excel with formatting
  - Export to CSV and JSON

## 🏗️ Architecture

```
jacm-excel-app/
├── backend/              # Node.js + Express backend
│   ├── src/
│   │   ├── modules/
│   │   │   ├── files/           # File upload and analysis
│   │   │   ├── relationships/   # Relationship management
│   │   │   ├── processing/      # Data processing
│   │   │   └── exports/         # Export functionality
│   │   ├── core/                # Core types and interfaces
│   │   ├── utils/               # Utility functions
│   │   └── app.ts               # Application entry point
│   └── package.json
│
├── frontend/             # React + TypeScript frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── store/       # Zustand state management
│   │   ├── types/       # TypeScript interfaces
│   │   └── App.tsx      # Root component
│   └── package.json
│
└── ejemplo/            # Sample Excel files
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Excel Processing**: ExcelJS
- **ORM**: TypeORM

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **UI Components**: Lucide React
- **Tables**: TanStack Table
- **File Upload**: react-dropzone

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- npm or yarn

### Installation

#### Backend
```bash
cd backend
npm install
cp .env.example .env
# Configure database connection in .env
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

## 📝 Environment Variables

### Backend (.env)
```
PORT=3001
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=jacm_excel_db
CORS_ORIGIN=http://localhost:5173
```

## 📚 API Endpoints

### Files
- `POST /api/files/upload` - Upload a file
- `GET /api/files` - Get all files
- `GET /api/files/:id` - Get file details
- `GET /api/files/:id/sheets` - Get file sheets
- `DELETE /api/files/:id` - Delete file

### Relationships (Coming Soon)
- `GET /api/relationships` - Get all relationships
- `POST /api/relationships` - Create relationship
- `DELETE /api/relationships/:id` - Delete relationship

### Processing (Coming Soon)
- `POST /api/processing` - Create processing job
- `GET /api/processing/:id` - Get job status
- `GET /api/processing/:id/results` - Get job results

## 🔄 Data Flow

1. **Upload** → File is uploaded and analyzed
2. **Analyze** → Metadata is extracted and stored
3. **Detect** → Relationships are automatically detected
4. **Configure** → User can manually adjust relationships
5. **Process** → Data transformation is applied
6. **Export** → Results are exported in desired format

## 📊 Database Schema

```sql
CREATE TABLE files (
  id UUID PRIMARY KEY,
  name VARCHAR(255),
  originalName VARCHAR(255),
  mimeType VARCHAR(50),
  size BIGINT,
  filePath VARCHAR(500),
  metadata JSONB,
  status VARCHAR(50),
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);

CREATE TABLE sheets (
  id UUID PRIMARY KEY,
  fileId UUID REFERENCES files(id),
  name VARCHAR(255),
  rowCount INT,
  columnCount INT,
  columns JSONB,
  createdAt TIMESTAMP
);
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm run test

# Frontend tests
cd frontend
npm run test
```

## 📦 Build

```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

## 🤝 Contributing

This project is part of JACM's data processing initiative.

## 📄 License

MIT License - See LICENSE file for details
