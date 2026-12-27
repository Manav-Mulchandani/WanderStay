# WanderStay

WanderStay is a full-stack travel and accommodation listing platform built with Node.js, Express, MongoDB, EJS, Mapbox, and Cloudinary. Users can create accounts, browse listings, view locations on an interactive map, upload property images, and leave reviews.

## Links

- **Live Project:** https://wanderstay-6ry0.onrender.com/
- **LinkedIn:** https://www.linkedin.com/in/manav-mulchandani-28b86b276/

## Features

- User registration and login
- Create, edit, and delete listings
- Listing categories and search
- Cloudinary image uploads
- Mapbox location maps
- Listing owner authorization
- Reviews and ratings
- Responsive EJS interface
- Sample listings for local setup
- Flash success and error messages

## Technology Stack

- Node.js
- Express
- MongoDB and Mongoose
- Passport.js
- EJS and EJS-Mate
- Joi
- Mapbox
- Cloudinary
- Bootstrap
- Express Session
- Multer

## Prerequisites

Install the following before running the project:

- [Node.js 24 or newer](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- A [Mapbox account](https://www.mapbox.com/)
- A [Cloudinary account](https://cloudinary.com/)

Check that Node.js and npm are installed:

```bash
node --version
npm --version
```

## Project Structure

```text
WanderStay/
|-- app.js
|-- cloudConfig.js
|-- controllers/
|-- init/
|   |-- data.js
|   `-- index.js
|-- middleware.js
|-- models/
|-- public/
|-- routes/
|-- schema.js
|-- utils/
`-- views/
```

## 1. Clone the Repository

```bash
git clone https://github.com/Manav-Mulchandani/WanderStay.git
cd WanderStay
```

## 2. Install MongoDB

Install MongoDB Community Server and start the MongoDB service.

The default local database URL used in this guide is:

```text
mongodb://127.0.0.1:27017/wanderstay
```

Confirm MongoDB is running before starting the application.

## 3. Install Project Dependencies

```bash
npm install
```

## 4. Configure Mapbox

1. Create a Mapbox account.
2. Open the Mapbox access-token settings.
3. Copy a public access token.

Public Mapbox tokens normally begin with `pk.`.

## 5. Configure Cloudinary

1. Create a Cloudinary account.
2. Open the Cloudinary dashboard.
3. Copy:
   - Cloud name
   - API key
   - API secret

## 6. Create the Local Environment File

Create a file named `.env` in the project root:

```env
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/wanderstay
MAP_TOKEN=your_mapbox_public_token
SECRET=replace_with_a_long_random_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
PORT=8080
```

Generate a secure local session secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Replace `replace_with_a_long_random_secret` with the generated value.

Do not share or commit `.env`. It is already included in `.gitignore`.

## 7. Optional: Add Sample Listings

The project contains sample listing data in `init/data.js`.

Before seeding, add these values to `.env`:

```env
ALLOW_DATABASE_RESET=true
DEMO_OWNER_PASSWORD=choose_a_local_demo_password
```

Then run:

```bash
node init/index.js
```

The seeding process:

- Refuses to run in production
- Requires `ALLOW_DATABASE_RESET=true`
- Requires `MONGO_URI`
- Requires `MAP_TOKEN`
- Creates a demo user named `wanderstay-demo`
- Deletes existing listings in the selected local database
- Inserts the sample listings

**Warning:** Running the seeder deletes every listing in the database referenced by `MONGO_URI`.

After seeding, set this value in `.env`:

```env
ALLOW_DATABASE_RESET=false
```

## 8. Start the Application

```bash
node app.js
```

Open the application in a browser:

```text
http://localhost:8080
```

To use another port, change `PORT` in `.env`:

```env
PORT=3000
```

Then open:

```text
http://localhost:3000
```

Restart the application after changing `.env`.

## Creating a Local Account

1. Open the application.
2. Click **Sign Up**.
3. Enter a username, email address, and password.
4. Sign in to the local application.
5. Create or manage listings while logged in.

## Environment Variables

| Variable | Required | Purpose |
|---|---:|---|
| `NODE_ENV` | Yes | Set to `development` for local use |
| `MONGO_URI` | Yes | Local MongoDB connection string |
| `MAP_TOKEN` | Yes | Mapbox public access token |
| `SECRET` | Yes | Session encryption secret |
| `CLOUD_NAME` | Yes | Cloudinary cloud name |
| `CLOUD_API_KEY` | Yes | Cloudinary API key |
| `CLOUD_API_SECRET` | Yes | Cloudinary API secret |
| `PORT` | No | Local server port; defaults to `8080` |
| `ALLOW_DATABASE_RESET` | Seeding only | Must be `true` for local seeding |
| `DEMO_OWNER_PASSWORD` | Seeding only | Password for the demo listing owner |

## Troubleshooting

### MongoDB connection fails

- Confirm MongoDB is running.
- Confirm `MONGO_URI` is correct.
- Restart MongoDB and try again.

### Mapbox does not load

- Confirm `MAP_TOKEN` is a public token beginning with `pk.`.
- Restart the server after changing `.env`.

### Images do not upload

- Confirm all Cloudinary variables are correct.
- Confirm the image is a PNG, JPG, or JPEG.
- Restart the server after changing `.env`.

### The server does not start

- Run `npm install` again.
- Confirm Node.js 24 or newer is installed.
- Confirm MongoDB is running.
- Confirm all required variables exist in `.env`.

### Seeder is blocked

The seeder must include:

```env
NODE_ENV=development
ALLOW_DATABASE_RESET=true
MONGO_URI=mongodb://127.0.0.1:27017/wanderstay
MAP_TOKEN=your_mapbox_public_token
```

Then run:

```bash
node init/index.js
```

## Security Notes

- Never commit `.env`.
- Never share MongoDB credentials, Mapbox tokens, or Cloudinary secrets.
- Keep `ALLOW_DATABASE_RESET=false` unless intentionally seeding local data.
- Use a strong, randomly generated `SECRET`.
- Stop and restart the server after changing environment variables.

## Contributing

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature/your-feature-name
```

3. Make and test your changes.
4. Commit and push the branch:

```bash
git add .
git commit -m "Add your feature"
git push origin feature/your-feature-name
```

5. Open a pull request.

## License

This project is open-source and available under the [MIT License](LICENSE).
