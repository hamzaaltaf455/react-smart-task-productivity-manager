# Smart Task & Productivity Manager - Setup Instructions

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn

## Installation Steps

1. **Navigate to the project directory:**
   ```bash
   cd "C:\Users\xlastera\Desktop\projects\frontend\react\SMART TASK & PRODUCTIVITY MANAGER"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to `http://localhost:3000`

## Build for Production

To create a production build:
```bash
npm run build
```

The optimized files will be in the `dist` directory.

## Features Overview

### 1. **Dashboard**
   - Overview of all tasks and projects
   - Productivity analytics with charts
   - Recent activity feed
   - Quick action buttons

### 2. **Projects**
   - Create, edit, and delete projects
   - Color-coded project cards
   - Project-specific task tracking
   - Progress visualization

### 3. **Tasks**
   - **Kanban Board View**: Drag-and-drop tasks between columns
   - **List View**: Table view with sorting and filtering
   - **Task Details**: Full task information with subtasks
   - Priority levels (Low, Medium, High, Critical)
   - Due dates and tags
   - Subtask management

### 4. **Calendar**
   - Monthly calendar view
   - Tasks organized by due date
   - Quick task creation for specific dates
   - Daily task list

### 5. **Settings**
   - Data export (JSON format)
   - Clear all data
   - Statistics overview
   - Keyboard shortcuts reference

## Usage Tips

### Creating Your First Project
1. Click "Projects" in the sidebar
2. Click "New Project" button
3. Enter project name, description, and choose a color
4. Click "Create Project"

### Creating Tasks
1. Click "Tasks" in the sidebar (opens Kanban board)
2. Click "New Task" button
3. Fill in task details:
   - Title (required)
   - Description
   - Project (required)
   - Status
   - Priority
   - Due date
   - Tags
4. Click "Create Task"

### Using the Kanban Board
- Drag tasks between columns to change their status
- Click on a task card to view details
- Use the three-dot menu for quick actions
- Apply filters to focus on specific tasks

### Managing Subtasks
1. Open a task detail page
2. Scroll to the "Subtasks" section
3. Add subtasks using the input field
4. Check/uncheck to mark completion
5. Double-click subtask to edit
6. Click X to delete

### Data Persistence
- All data is stored in browser localStorage
- No backend required
- Data persists across browser sessions
- Export data regularly as backup

## Keyboard Shortcuts
- `Ctrl + N`: Create new task (coming soon)
- `Ctrl + K`: Search (coming soon)
- `ESC`: Close modal

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, Vite will automatically try the next available port.

### Dependencies Not Installing
Try:
```bash
npm cache clean --force
npm install
```

### Build Errors
Ensure you have the latest Node.js version:
```bash
node --version  # Should be v16+
```

## Technology Stack
- **React 18**: UI framework
- **Vite**: Build tool
- **React Router v6**: Routing
- **Context API**: State management
- **Tailwind CSS**: Styling
- **@dnd-kit**: Drag and drop
- **Recharts**: Charts and analytics
- **Lucide React**: Icons
- **date-fns**: Date manipulation

## Project Structure
```
src/
├── app/              # App configuration and routing
├── pages/            # Page components
│   ├── dashboard/    # Dashboard with analytics
│   ├── projects/     # Project management
│   ├── tasks/        # Task management (Kanban, List, Details)
│   ├── calendar/     # Calendar view
│   └── settings/     # Settings page
├── components/       # Reusable components
│   ├── layout/       # Layout components (Sidebar, Navbar)
│   └── ui/           # UI components (Button, Input, Modal, etc.)
├── context/          # Context providers
├── hooks/            # Custom React hooks
├── data/             # Initial mock data
├── utils/            # Utility functions
└── styles/           # Global styles
```

## Support
This is a frontend-only application with no backend. All data is stored locally in your browser.

For issues or questions, refer to the code comments and React documentation.

## License
MIT License - Feel free to use this project for your portfolio or learning purposes.
