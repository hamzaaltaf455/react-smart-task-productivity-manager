# Smart Task & Productivity Manager

A complete, production-ready task management application built with React, featuring project management, Kanban boards, analytics, and more.

## Features

- **Project Management**: Create, edit, and organize projects with color coding
- **Task Management**: Comprehensive task creation with priorities, due dates, tags, and descriptions
- **Subtasks**: Break down tasks into manageable subtasks with progress tracking
- **Kanban Board**: Drag-and-drop interface with multiple workflow stages
- **Multiple Views**: Switch between Kanban, List, and Calendar views
- **Analytics Dashboard**: Track productivity with charts and statistics
- **Advanced Filtering**: Search and filter by project, priority, status, tags, and dates
- **Local Storage**: All data persists locally in your browser
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## Tech Stack

- React 18
- Vite
- React Router v6
- Context API for state management
- Tailwind CSS for styling
- @dnd-kit for drag-and-drop
- Recharts for analytics
- Lucide React for icons
- date-fns for date handling

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:3000`

## Project Structure

- `/src/app` - Main app configuration and routing
- `/src/pages` - Page components for each route
- `/src/components` - Reusable UI and layout components
- `/src/context` - Context providers for state management
- `/src/hooks` - Custom React hooks
- `/src/data` - Initial mock data
- `/src/utils` - Utility functions and constants
- `/src/styles` - Global styles

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

MIT
