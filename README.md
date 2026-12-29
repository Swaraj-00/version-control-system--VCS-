# Version Control System

A MERN based GitHub clone with its own version control system, run from the command line. Commits are stored in a Supabase storage bucket.

## Features

- Custom CLI commands built with Yargs: `init`, `add`, `commit`, `push`, `pull`, `revert`
- Multiple users on a single platform, with a shared list of repositories
- Sharing commits through a common Supabase bucket using `push` and `pull`
- Signup and login with JWT and Bcrypt password hashing
- REST APIs for users, repositories and issues
- Socket.io server set up for real-time features
- React frontend built with Vite

## Tech Stack

| Part | Tools |
| --- | --- |
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express, Socket.io, Yargs |
| Database | MongoDB, Mongoose |
| Storage | Supabase Storage |
| Auth | JWT, Bcrypt (bcryptjs) |
| API testing | Thunder Client |

## Setup

Clone the repository:

```bash
git clone https://github.com/Swaraj-00/version-control-system--VCS-.git
cd version-control-system--VCS-
```

Create `backend-main/.env`:

```env
PORT=3002
MONGODB_URI=your_mongodb_uri
JWT_SECRET_KEY=your_secret
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
SUPABASE_BUCKET=your_bucket_name
```

Start the backend:

```bash
cd backend-main
npm install
node index.js start
```

Start the frontend in a second terminal:

```bash
cd frontend-main
npm install
npm run dev
```

## CLI Usage

Run these inside `backend-main`:

```bash
node index.js init                 # create a .apnaGit folder
node index.js add <file>           # stage a file
node index.js commit "message"     # commit staged files
node index.js push                 # upload commits to Supabase
node index.js pull                 # download commits from Supabase
node index.js revert <commitID>    # restore files from a commit
```

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/signup`, `/login` | Authentication |
| GET | `/allUsers`, `/userProfile/:id` | Get users |
| PUT | `/updateProfile/:id` | Update profile |
| DELETE | `/deleteProfile/:id` | Delete profile |
| POST | `/repo/create` | Create repository |
| GET | `/repo/all`, `/repo/:id`, `/repo/name/:name`, `/repo/user/:userID` | Get repositories |
| PUT | `/repo/update/:id` | Update repository |
| PATCH | `/repo/toggle/:id` | Toggle visibility |
| DELETE | `/repo/delete/:id` | Delete repository |
| POST | `/issue/create` | Create issue |
| GET | `/issue/all`, `/issue/:id` | Get issues |
| PUT | `/issue/update/:id` | Update issue |
| DELETE | `/issue/delete/:id` | Delete issue |