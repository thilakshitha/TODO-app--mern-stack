# MERN TODO Application

A full-stack TODO application built using the MERN stack (MongoDB, Express, React, Node.js).

## Project Structure

This is a monorepo containing two main directories:
- `/client`: The React frontend application (built with Vite).
- `/server`: The Node.js/Express backend API.

## Prerequisites
- Node.js installed
- MongoDB URI (already configured in `.env` for demo purposes)

## Setup & Installation

1. Install all dependencies for both frontend and backend from the root directory:
   ```bash
   npm run install:all
   ```

2. Start the application concurrently:
   ```bash
   npm start
   ```

Alternatively, you can run them separately:
- **Backend:** `npm run server`
- **Frontend:** `npm run dev`
