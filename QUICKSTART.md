# 🚀 QUICK START GUIDE

## Start the Application

### Method 1: Double-Click (Easiest!)
Simply double-click the file: **`start-dev.bat`**

### Method 2: Command Line
```bash
npm run dev
```

## First Time Setup (Already Done!)
✅ Dependencies installed
✅ Project configured
✅ Ready to run!

## What to Do Next

1. **Start the server** using one of the methods above
2. **Open your browser** to `http://localhost:3000`
3. **Explore the features**:
   - View the Dashboard
   - Create a new Project
   - Create Tasks
   - Drag tasks on the Kanban board
   - View the Calendar
   - Check the Settings

## Sample Data Included

The app comes with:
- 3 sample projects
- 8 sample tasks
- Various priorities and statuses
- Sample subtasks

Feel free to modify or delete them!

## Key Pages

| Page | URL | Description |
|------|-----|-------------|
| Dashboard | `/` | Overview & analytics |
| Projects | `/projects` | All projects |
| Kanban | `/tasks` | Drag & drop board |
| List View | `/tasks/list` | Table view |
| Calendar | `/calendar` | Calendar view |
| Settings | `/settings` | Data management |

## Quick Tips

💡 **Create a Task**: Click "New Task" button anywhere
💡 **Drag Tasks**: Use the Kanban board
💡 **Filter Tasks**: Use the filter bar on task pages
💡 **Add Subtasks**: Open a task and scroll to subtasks section
💡 **Export Data**: Go to Settings → Export Data

## Troubleshooting

**Port 3000 in use?**
- Vite will automatically use the next available port

**Can't see data?**
- Data is in localStorage - check browser console

**Need to reset?**
- Settings → Clear All Data

## Build for Production

When ready to deploy:
```bash
npm run build
```

Files will be in the `dist` folder.

---

**Enjoy your new Task Management System! 🎉**
