# Task 5 - State Management and Component Lifecycle

This repository contains Edutech Full Stack Development Internship Task 5.

## Task Summary

Build a Todo application using React Hooks to demonstrate:

- stateful UI behavior
- component lifecycle side effects
- handling complex data flow

## Tech Stack

- React
- Vite
- Hooks: useState, useEffect, useMemo

## Implemented Features

- Add, toggle, and delete todo items
- Filter todos: all, active, completed
- Search todos by task title
- Persist todos in localStorage
- Add mock sample data with one click
- Avoid duplicate sample entries when adding mock data repeatedly
- Reset all app state quickly
- Clear completed tasks
- Update browser title with pending count
- Keyboard shortcut for input focus using lifecycle listener and cleanup
- Responsive UI for desktop and mobile

## State and Lifecycle Design

- useState
	- Stores todos, input text, filter, search query, and UI hint visibility
	- Uses lazy initialization to load stored todos from localStorage
- useEffect
	- Syncs todos to localStorage when todos change
	- Updates document title from pending count
	- Adds and removes keyboard listener in FocusHint component to show lifecycle cleanup
- useMemo
	- Computes filtered and searched todo views efficiently
	- Computes completed count for status updates

## Interview Questions

### 1) Purpose of useEffect

useEffect runs side effects in function components, such as data fetching, subscriptions, timers, event listeners, and syncing state with external systems like localStorage. It supports dependency-based re-run behavior and cleanup logic before unmount or before re-running.

### 2) Explain Prop Drilling

Prop drilling is passing data or callbacks down through multiple component levels where intermediate components may not use them directly. It can make code harder to maintain in deeply nested trees. Common alternatives include Context API and global state management patterns.

## Project Structure

- src
	- App.jsx
	- App.css
	- data/sampleTodos.js
- screenshots
	- home.png
	- sample-data.png
	- filters.png
	- mobile-view.png

## Run Locally

1. Install dependencies

	 npm install

2. Start development server

	 npm run dev

## Production Build

npm run build

## Screenshots

Screenshots included in this repository:

- screenshots/home.png
- screenshots/sample-data.png
- screenshots/filters.png
- screenshots/mobile-view.png

## Submission Notes

- Task uses only free tools
- Code is linted and build-verified
- Repository includes source code, mock dataset logic, and README documentation
