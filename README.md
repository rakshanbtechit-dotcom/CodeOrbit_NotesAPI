# Notes REST API

A simple REST API built using **Node.js** and **Express.js** to create, view, update, and delete notes.

## Technologies Used
- Node.js
- Express.js
- File System (fs) module
- JSON file for data storage
- Postman for API testing

## Project Structure

```text
notes-api/
├── data/
│   └── notes.json
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

1. Clone this repository:

```bash
git clone https://github.com/rakshanbtechit-dotcom/CodeOrbit_NotesAPI.git
```

2. Open the project folder:

```bash
cd CodeOrbit_NotesAPI
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node app.js
```

Server runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notes` | View all notes |
| POST | `/api/notes` | Create a new note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## Data Storage

Notes are stored in the `data/notes.json` file. No database is required.

## API Testing

All API endpoints were tested using Postman.

## Author

Developed as part of the CodeOrbitTech Backend Development Internship.