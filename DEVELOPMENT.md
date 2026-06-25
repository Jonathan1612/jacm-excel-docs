# JACM Excel Processor - Development Guide

## Project Structure Overview

This is a full-stack application for Excel file analysis and processing. The project is organized into backend (Node.js/Express) and frontend (React/TypeScript) components.

## Quick Start

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

The backend will run on `http://localhost:3001`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will run on `http://localhost:5173`

## Available Commands

### Backend

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run production build
- `npm run lint` - Run ESLint
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data

### Frontend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## File Upload Flow

1. User selects file via drag & drop or file selector
2. Frontend uploads to `/api/files/upload`
3. Backend stores file and extracts metadata using ExcelJS
4. Sheets and columns are analyzed and stored in PostgreSQL
5. File appears in the file list with metadata

## Key Components

### Backend

- **FileService** (`backend/src/modules/files/services/file.service.ts`)
  - Handles file upload processing
  - Extracts metadata and creates database records

- **ExcelAnalyzer** (`backend/src/utils/excel-analyzer.ts`)
  - Analyzes Excel files
  - Detects column types
  - Extracts sheet data

- **RelationshipDetector** (`backend/src/utils/relationship-detector.ts`)
  - Detects relationships between datasets
  - Calculates column similarity

### Frontend

- **Dashboard** (`frontend/src/pages/Dashboard.tsx`)
  - Main page showing file list and details

- **FileUpload** (`frontend/src/components/FileUpload.tsx`)
  - Drag & drop file upload component

- **FileList** (`frontend/src/components/FileList.tsx`)
  - List of uploaded files

- **Store** (`frontend/src/store/app.store.ts`)
  - Zustand state management

## Database Setup

PostgreSQL must be running. Connection details are in `backend/.env`

To create tables automatically, run:
```bash
npm run db:migrate
```

Or with Docker:
```bash
docker-compose up -d postgres
```

## Adding Features

### Adding a New API Endpoint

1. Create service in `backend/src/modules/[feature]/services/`
2. Create controller/router in `backend/src/modules/[feature]/controllers/`
3. Add route to `backend/src/app.ts`
4. Add API client method in `frontend/src/hooks/api.ts`
5. Create React component in `frontend/src/components/`

### Adding a New Page

1. Create page component in `frontend/src/pages/`
2. Import in `frontend/src/App.tsx`
3. Add routing logic

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check credentials in `.env` file
- Verify database name matches

### CORS Error
- Ensure `CORS_ORIGIN` in backend `.env` matches frontend URL
- Check if backend is running on port 3001

### File Upload Fails
- Check `uploads/` directory exists
- Verify file size is under 50MB
- Ensure database connection is working

## Next Steps

1. Implement relationship detection UI
2. Add data processing/transformation features
3. Implement export functionality
4. Add user authentication
5. Create advanced search and filtering
6. Add data visualization charts

## Resources

- [ExcelJS Documentation](https://github.com/exceljs/exceljs)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [TypeORM Documentation](https://typeorm.io/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
