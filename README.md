# Filesystem Viewer MVP

A web-based filesystem viewer application that allows users to browse and navigate directories. Built with React/Vite frontend and NestJS backend.

## 🚀 Quick Start (No Configuration Required)

```bash
# 1. Install dependencies
./setup.sh        # Linux/macOS
setup.bat         # Windows

# 2. Start the application
./start.sh        # Linux/macOS
start.bat         # Windows

# 3. Open http://localhost:5173 in your browser
```

That's it! You don't need to configure anything else to get started.

📖 **First time using the project?** Read the [Quick Start Guide](GETTING_STARTED.md)

## Features

- 📁 Browse filesystem directories
- 🖱️ Navigate through folders by clicking
- 🧭 Breadcrumb navigation for easy path traversal
- 📊 Display file metadata (name, size, type, modified date)
- 🔒 Security-restricted access (configurable root directory)
- 🎨 Responsive design with modern UI
- ⚡ Real-time loading states and error handling
- 🌐 Cross-platform support (Windows, Linux, macOS)
- 🛠️ Zero configuration required to start
- ⚙️ Optional custom root directory configuration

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

## Quick Start

To start the project from scratch, you just need to install dependencies and run both servers. **No additional configuration required**.

### Option 1: Use the Automatic Setup Script

**Linux/macOS:**
```bash
./setup.sh
```

**Windows:**
```cmd
setup.bat
```

### Option 2: Manual Installation

```bash
# 1. Install backend dependencies
cd backend
npm install

# 2. Start the backend (in one terminal)
npm run start:dev

# 3. In another terminal, install frontend dependencies
cd frontend
npm install

# 4. Start the frontend
npm run dev

# 5. Open browser at http://localhost:5173
```

**Note:** By default, the application browses the project directory. If you want to browse a different directory, see the [Configuration](#configuration) section.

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
│   ├── .env.example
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
├── setup.sh          # Installation script (Linux/macOS)
├── setup.bat         # Installation script (Windows)
├── start.sh          # Start script (Linux/macOS)
├── start.bat         # Start script (Windows)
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

## Configuration

### Environment Variables (Optional)

⚠️ **Note:** Environment variable configuration is **completely optional**. If you don't configure anything, the application will work using the project directory as root.

The backend supports the following environment variables:

- `FILESYSTEM_ROOT` - Root directory for filesystem browsing (optional)
  - If not set, defaults to the current working directory (`process.cwd()`)
  - Example: `FILESYSTEM_ROOT=/home/user/documents`

**Linux/macOS:**
```bash
export FILESYSTEM_ROOT=/path/to/your/directory
cd backend
npm run start:dev
```

**Windows (PowerShell):**
```powershell
$env:FILESYSTEM_ROOT="C:\path\to\your\directory"
cd backend
npm run start:dev
```

**Windows (CMD):**
```cmd
set FILESYSTEM_ROOT=C:\path\to\your\directory
cd backend
npm run start:dev
```

### Cross-Platform Support

The application automatically adapts to different operating systems:

- **Linux/macOS**: Blocks system directories like `/etc`, `/root`, `/sys`, `/proc`, `/var`, `/boot`, `/dev`
- **Windows**: Blocks system directories like `C:\Windows`, `C:\Program Files`, `C:\Program Files (x86)`

## Running the Application

### Option 1: Use the Automatic Start Script (Recommended)

Start both servers with a single command:

**Linux/macOS:**
```bash
./start.sh
```

**Windows:**
```cmd
start.bat
```

### Option 2: Manual Start

#### Start the Backend Server

1. Navigate to the backend directory:
```bash
cd backend
```

2. Start the development server:
```bash
npm run start:dev
```

The backend server will start on **http://localhost:3000**

#### Start the Frontend Server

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

- **Path Restriction**: Access is limited to the configured root directory (defaults to project directory)
- **System Directory Protection**: 
  - **Linux/macOS**: Blocks `/etc`, `/root`, `/sys`, `/proc`, `/var`, `/boot`, `/dev`
  - **Windows**: Blocks `C:\Windows`, `C:\Program Files`, `C:\Program Files (x86)`
- **Path Traversal Prevention**: All paths are normalized and validated
- **CORS**: Configured for local development (http://localhost:5173)
- **Configurable Root**: Use `FILESYSTEM_ROOT` environment variable to set a custom root directory

## Usage

1. The application starts at the configured root directory (defaults to project directory)
2. Click on folder names to navigate into directories
3. Use the breadcrumb navigation at the top to quickly jump to parent directories
4. Files are displayed with their size and modification date
5. Directories are shown with folder icons and are clickable

### Setting a Custom Root Directory

To browse a different directory, set the `FILESYSTEM_ROOT` environment variable before starting the backend:

```bash
# Linux/macOS
FILESYSTEM_ROOT=/home/user/documents npm run start:dev

# Windows PowerShell
$env:FILESYSTEM_ROOT="C:\Users\Documents"; npm run start:dev
```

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
