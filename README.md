# Task Management App

A simple task manager built with React, Vite, and CSS Modules.

## Requirements

- Node.js 22.12 or newer
- npm

## Get started

1. Clone the repository and open its folder:

   ```sh
   git clone https://github.com/Vijaykumar308/todo-assignment.git
   cd todo-assignment
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

   Open the local URL printed by Vite in your browser.

## Available commands

- `npm run dev` — start the development server
- `npm run build` — create a production build in `dist`
- `npm run preview` — preview the production build locally

## Features

- Add, edit, complete, and delete tasks
- Filter tasks by all, active, or completed
- Save tasks in browser `localStorage`
- Switch between light and dark themes

## Project structure

- `src/App.jsx` — page layout and filter state
- `src/components/` — task form, filters, list, and task item
- `src/hooks/useTasks.js` — task state and local storage
- `src/styles/` — CSS Modules and global styles
