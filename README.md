# SaaS Playable Ads Backend

This project is a backend prototype for a SaaS platform that handles playable ads. It includes a REST API, a job queue for processing rendering jobs, and analytics logging for tracking events.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Job Queue](#job-queue)
- [Analytics Logging](#analytics-logging)
- [Contributing](#contributing)
- [License](#license)

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/saas-playable-ads-backend.git
   ```

2. Navigate to the project directory:
   ```
   cd saas-playable-ads-backend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and configure your environment variables.

## Usage

To start the application, run:
```
npm start
```

The server will start on the specified port (default is 3000).

## API Endpoints

- `POST /api/ads`: Create a new ad project.
- `POST /api/ads/upload`: Upload assets for an ad project.
- `POST /api/ads/render`: Enqueue a rendering job for an ad project.
- `GET /api/ads/status/:jobId`: Check the status of a rendering job.

## Job Queue

This project uses BullMQ for managing the job queue. Rendering jobs are processed asynchronously to ensure efficient handling of requests.

## Analytics Logging

Analytics events are logged to track user interactions and ad performance. The logger records events with associated project IDs and event types.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License. See the LICENSE file for details.