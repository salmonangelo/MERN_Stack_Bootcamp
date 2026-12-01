# Campus Records

A React form and Node.js API for creating student records in MongoDB.

## Requirements

- Node.js 20.19+ (or 22.12+)
- MongoDB running locally, or a MongoDB connection string

## Run locally

1. Open a terminal in `Student_api_project`.
2. Install dependencies:

   ```sh
   npm install
   ```

3. If MongoDB is not running at `mongodb://127.0.0.1:27017`, copy `.env.example` to `.env` and set `MONGODB_URI` to your connection string.
4. Start the API and React development server:

   ```sh
   npm run dev
   ```

5. Open `http://localhost:5173`.

The form submits `name`, `course`, and `year` to `POST /api/students`. New records are written to the `students` collection in the `student_api_db` database by default. Optional `profile_image` and `image_public_id` values are preserved when supplied. The directory loads the latest records from `GET /api/students`.

## Production

Build the React app and start the Node server:

```sh
npm run build
npm start
```

The Node server serves the built frontend and API on port `3000` by default. Set `PORT` or `MONGODB_URI` in `.env` to override the defaults.
