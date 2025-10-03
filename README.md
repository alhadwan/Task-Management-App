## Task Management App
    # A simple task management web application built with React, TypeScript, Vite, Bootstrap, and Auth0. Users can log in, manage tasks (add, edit, toggle complete, delete), and securely access their dashboard.

## Features
    # Authentication via Auth0 (login/logout, protected routes).
    # Dashboard with task list, checkboxes, edit/delete buttons.
    # Inline task editing with cancel/save options.
    # Global state management using React Context API.
    # TypeScript types for tasks, context, and props.
    # Bootstrap styling (responsive UI).
    # Built with Vite for fast development.

## Project Structure
src/
 ├── components/        # React components (Auth, Dashboard, Home, Profile, TodoList, etc.)
 ├── context/           # TaskContext (global state provider)
 ├── App.tsx            # Routes setup, Bootstrap
 ├── main.tsx           # BrowserRouter, Auth0ProviderWithNavigate

 ## Tech Stack
    # React + TypeScript
    # Vite (build tool)
    # Bootstrap (UI styling)
    # Auth0 React SDK (authentication)

## Setup & Installation
    # clone the repo, install dependencies & Run the app
        git clone https://github.com/alhadwan/Task-Management-App.git
        cd Task-Management-App
        npm install
        npm run dev
    # Create .env file with following values
        VITE_AUTH0_DOMAIN=your-auth0-domain
        VITE_AUTH0_CLIENT_ID=your-auth0-client-id
        VITE_AUTH0_REDIRECT_URI=http://localhost:5173/callback

## Auth0 Setup
    # Go to your Auth0 dashboard.
    # Create a new Single Page Application.
    # Add the following to Allowed Callback URLs:
     http://localhost:5173/callback
    # Add the following to Allowed Logout URLs:
        http://localhost:5173
    # Copy the Domain and Client ID into your .env.



 
