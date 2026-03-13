# React Virtualized Social Media Feed

## Project Overview

This project is a **high-performance social media feed application** built using **React**.
It demonstrates advanced frontend techniques such as **UI virtualization, infinite scrolling, optimistic UI updates, and client-side image compression**.

The application fetches posts from a **mock API (json-server)** and displays them in a **virtualized list** to efficiently handle large datasets.

## Features

### Feed Rendering

* Displays posts in a responsive social media feed.
* Uses **react-window** for **UI virtualization** to improve performance.
* Only visible items are rendered in the DOM.

### Infinite Scrolling

* Automatically loads more posts as the user scrolls down.
* Improves user experience by providing seamless content loading.

### Skeleton Loader

* Displays placeholder UI while posts are loading.

### Optimistic Like Button

* Users can like/unlike posts.
* UI updates immediately without waiting for API confirmation.

### Create Post

* Modal form to create a new post.
* Users can add:

  * Image
  * Caption

### Image Upload

* Drag and drop image upload using **react-dropzone**.
* Image preview before submission.

### Image Compression

* Images are compressed on the client side using **browser-image-compression** before uploading.

### Toast Notifications

* Displays success notifications using **react-hot-toast**.

### Mock API

* Backend simulated using **json-server**.
* Provides endpoints for:

  * posts
  * users
  * comments

### Docker Support

The project is containerized using **Docker** and **Docker Compose**.

Running a single command will start:

* React frontend
* Mock API server

## Technologies Used

Frontend:

* React
* Vite
* Tailwind CSS
* react-window
* react-dropzone
* react-hot-toast
* browser-image-compression
* Axios

Backend (Mock):

* json-server

DevOps:

* Docker
* Docker Compose

## Project Structure

```
virtual-feed-app
│
├── api
│   └── db.json
│
├── src
│   ├── components
│   ├── api
│   └── ...
│
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

## Running the Project with Docker

### 1. Clone the repository

```
git clone https://github.com/LakshmiVisalakshi25/VIRTUAL-FEED-APP
cd virtual-feed-app
```

### 2. Start the project

```
docker-compose up --build
```

### 3. Access the application

Frontend:

```
http://localhost:5173
```

API:

```
http://localhost:8000/posts
```

## Environment Variables

Create a `.env` file using `.env.example`.

Example:

```
REACT_APP_API_BASE_URL=http://localhost:8000
```

## Key Learning Outcomes

* Implemented **virtualized lists for performance optimization**
* Built **infinite scrolling UI**
* Applied **optimistic UI updates**
* Implemented **client-side image compression**
* Used **Docker for containerized deployment**

## Author

Lakshmi Visalakshi
B.Tech CSE – Aditya University

## License

This project is created for educational purposes.
