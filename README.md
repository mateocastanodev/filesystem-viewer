# Filesystem Viewer MVP

A web-based filesystem viewer application that allows users to browse and navigate directories. Built with React/Vite frontend and NestJS backend.

## Features

- Browse filesystem directories
- Navigate through folders by clicking
- Breadcrumb navigation for easy path traversal
- Display file metadata (name, size, type, modified date)
- Security-restricted access (limited to project directory)
- Responsive design with modern UI
- Real-time loading states and error handling

## Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe JavaScript
- **Node.js fs/promises** - Filesystem operations
- **Class-validator** - DTO validation

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Axios** - HTTP client
- **CSS** - Styling

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

## Project Structure

```
filesystem-viewer/
├── backend/
│   ├── src/
│   │   ├── filesystem/
│   │   │   ├── dto/
│   │   │   │   ├── file-item.dto.ts
│   │   │   │   └── list-directory.dto.ts
│   │   │   ├── filesystem.controller.ts
│   │   │   ├── filesystem.service.ts
│   │   │   └── filesystem.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── nest-cli.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── FileExplorer/
│   │   │       ├── FileExplorer.tsx
│   │   │       ├── FileList.tsx
│   │   │       ├── FileItem.tsx
│   │   │       ├── Breadcrumb.tsx
│   │   │       └── styles.css
│   │   ├── services/
│   │   │   └── filesystem.service.ts
│   │   ├── types/
│   │   │   └── filesystem.types.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── index.html
└── README.md
```

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Start the Backend Server

1. Navigate to the backend directory:
```bash
cd backend
```

2. Start the development server:
```bash
npm run start:dev
```

The backend server will start on **http://localhost:3000**

### Start the Frontend Server

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Start the development server:
```bash
npm run dev
```

The frontend will start on **http://localhost:5173**

3. Open your browser and navigate to **http://localhost:5173**

## API Documentation

### Endpoints

#### List Directory Contents
```
GET /api/filesystem/list?path={path}
```

**Query Parameters:**
- `path` (optional) - Directory path to list. Defaults to root directory.

**Response:**
```json
{
  "items": [
    {
      "name": "example.txt",
      "path": "/example.txt",
      "type": "file",
      "size": 1024,
      "modifiedDate": "2025-01-29T10:00:00.000Z",
      "isHidden": false
    }
  ],
  "currentPath": "/"
}
```

#### Get File/Directory Info
```
GET /api/filesystem/info?path={path}
```

**Query Parameters:**
- `path` (required) - File or directory path

**Response:**
```json
{
  "name": "example.txt",
  "path": "/example.txt",
  "type": "file",
  "size": 1024,
  "modifiedDate": "2025-01-29T10:00:00.000Z",
  "isHidden": false
}
```

## Security

The application implements several security measures:

- **Path Restriction**: Access is limited to `/home/user/filesystem-viewer` directory only
- **System Directory Protection**: Blocked access to `/etc`, `/root`, `/sys`, `/proc`, `/var`, `/boot`, `/dev`
- **Path Traversal Prevention**: All paths are normalized and validated
- **CORS**: Configured for local development (http://localhost:5173)

## Usage

1. The application starts at the project root directory (`/home/user/filesystem-viewer`)
2. Click on folder names to navigate into directories
3. Use the breadcrumb navigation at the top to quickly jump to parent directories
4. Files are displayed with their size and modification date
5. Directories are shown with folder icons and are clickable

## Development

### Backend Development
```bash
cd backend
npm run start:dev  # Starts with hot-reload
```

### Frontend Development
```bash
cd frontend
npm run dev  # Starts with hot-reload
```

### Build for Production

#### Backend
```bash
cd backend
npm run build
npm start
```

#### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## Error Handling

The application handles various error scenarios:

- **Path Not Found (404)**: Displayed when directory doesn't exist
- **Access Denied (403)**: Shown when trying to access restricted directories
- **Invalid Path (400)**: Displayed for malformed paths
- **Network Errors**: Connection issues with backend
- **Empty Directories**: Special message for empty folders

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT

## Future Enhancements

Potential features for future versions:

- File upload/download
- File editing capabilities
- File deletion
- Search functionality
- User authentication
- Multi-user support
- File/folder permissions display
- Sorting and filtering options
- Keyboard navigation shortcuts
