# Dummy Secretary App (PostgreSQL Version)

A secretary app that lets you:
- Add tasks with name, duration, and priority
- View task list
- Suggest optimal work order (Critical > High > Medium > Low, then shortest duration)
- Store tasks in PostgreSQL (persistent storage)

## Run Locally
1. Install dependencies:
```bash
npm install
```
2. Set up PostgreSQL locally and set the DATABASE_URL env variable, e.g.:
```bash
export DATABASE_URL=postgres://user:password@localhost:5432/mydb
```
3. Start server:
```bash
npm start
```
Then open `http://localhost:3000` in your browser.

## Deploy on Render
1. Push this project to GitHub
2. Create new PostgreSQL database on Render
3. Add DATABASE_URL environment variable in Render web service
4. Build command: `npm install`
5. Start command: `npm start`
