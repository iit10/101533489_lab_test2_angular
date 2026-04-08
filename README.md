# 101533489-lab-test2-comp3133

COMP 3133 Lab Test 2a Angular application based on the SpaceX Mission theme.

## Student Information

- Name: Omar Romero Garcia
- Student ID: 101533489

## Project Description

This application uses the SpaceX REST API to display missions, filter by launch year, and view mission details by route.

## Features

- Fetch all missions from SpaceX REST API
- Filter missions by launch year
- Mission cards using Angular Material (`mat-card`)
- Mission details page with route parameter
- Angular signals for component state
- Angular control flow syntax (`@for`, `@if`, `@switch`)
- Responsive layout for desktop and mobile

## API Endpoints

- All launches: `https://api.spacexdata.com/v3/launches`
- Filter by year: `https://api.spacexdata.com/v3/launches?launch_year=YEAR`

## How To Run

1. Install dependencies:

```bash
npm install
```

2. Run the app:

```bash
ng serve
```

3. Open browser:

`http://localhost:4200/missions`

## Build For Deployment

```bash
ng build
```

Build output is generated in `dist/` and is ready for static hosting platforms.

## Deployment Notes (Vercel / Render)

- Set build command: `npm run build`
- Publish directory: `dist/101533489-lab-test2-comp3133/browser`
- Ensure SPA fallback to `index.html` is enabled
