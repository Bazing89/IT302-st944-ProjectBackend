# iNaturalist Observations

Sahith Thopucherla | st944@njit.edu | December 7, 2026
IT-302 Advanced Internet Applications, Section 451
Phase 5 CUD Node.js Data using React.js Assignment

Run `npm ci` and `npm start` from this directory. Open
`http://localhost:3000/st944/observations`. Run `npm run build` for a production build.

The Axios service uses `REACT_APP_BACKEND_URL`, configured in `.env` for the
existing Render backend. To use a local backend, set it to `http://localhost:5000`
in `.env.local` and restart the frontend. Do not put database credentials in this app.

## Application routes

`App.js` wraps all routes in `BrowserRouter` with basename `/st944`:

- `/st944/observations`: list, species search, and pagination.
- `/st944/observations/:id`: observation details and associated comments.
- `/st944/login`: full name and user ID form.
- `/st944/observations/:id/comment`: add a comment.
- `/st944/observations/:id/comment/:commentId`: edit an existing comment.

The login stores name and ID in React state for the current session; it is the
assignment's demonstration identity form. Refreshing the page clears the session.
Log in again with the same ID to access your own comments.

## Comment operations

The service sends requests to `/api/v1/st944/observations/comments`:

- GET with `observationId` loads comments for the observation's numeric ID.
- POST sends `observationId`, `text`, `userName`, and `userId`.
- PUT sends `commentId`, `text`, and `userId`.
- DELETE sends `commentId` and `userId` in the request body.

MongoDB document IDs in the browser routes and numeric iNaturalist observation
IDs in comment requests are deliberately kept distinct. Only comments matching
the current user ID show edit/delete controls. The edit route also checks the
comment author. The existing backend checks both comment ID and user ID.

Creation and editing display success messages, with a link back to the updated
comments. Deletion asks for confirmation and removes the comment without a page
reload. Empty input is blocked, requests have loading states, and failures show
an error message.

## Deployment and data

Netlify builds this Create React App project using the root `netlify.toml`.
`public/_redirects` sends `/` to `/st944/observations` and serves client routes
through `index.html`. The backend remains on Render.

The repository's `database-export` folder contains full MongoDB Extended JSON
exports of the observations and comments collections from December 7, 2026.

## Validation

The production build passes. Browser checks against the deployed Render API
verified species search, detail display, login, comment creation, comment editing,
and confirmed deletion without reloading. The temporary test comment was deleted;
the existing comment was retained.
