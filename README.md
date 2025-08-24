# Rally

Rally is a modern mobile-first marketplace platform designed to connect buyers and sellers of event tickets—especially for school sports—quickly, securely, and with a seamless user experience. The project consists of a Node.js/Express backend, a React Native frontend (using Expo), and supporting scripts for data management.

## Table of Contents

- [Features](#features)
- [Functionality Overview](#functionality-overview)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [Scripts](#scripts)
- [Contributing](#contributing)
- [License](#license)

## Features

- User authentication and management (sign up, login, JWT-protected routes)
- Browse and search upcoming games and events
- List tickets for sale with price and bid options
- Save favorite tickets and manage your listings
- Secure password handling with bcrypt
- Email notifications for account and ticket activity via nodemailer
- RESTful API with Express and MongoDB (Mongoose)
- Mobile app built with React Native (Expo) for iOS and Android
- Push notifications for bids and purchases
- Data import/export scripts for easy setup and testing

## Functionality Overview

### User Flows

- **Browse Games:**  
  Users can view a list of upcoming games, filter by school, sport, or search by keywords. Each game displays details such as teams, date, time, and venue.

- **Buy Tickets:**  
  Users can browse available tickets for each game, view ticket details, and purchase instantly or place a bid (if allowed by the seller).

- **Sell Tickets:**  
  Sellers can list tickets for upcoming games, set a price, and optionally allow bids. The app guides sellers through the transfer process and enforces rules (e.g., only one pending transfer at a time, max active listings).

- **Save Tickets:**  
  Users can save tickets to their favorites for quick access and notifications.

- **Account Management:**  
  Users can view and manage their profile, saved tickets, selling tickets, and purchase history. All sensitive actions are protected by authentication.

### Ticket & Game Features

- **Game Search & Filtering:**  
  Search by school, sport, or game slug. Filter results to quickly find relevant events.

- **Ticket Listing:**  
  Sellers provide ticket details, price, and bid settings. The backend validates and processes listings, and the frontend provides real-time feedback.

- **Bid System:**  
  Buyers can submit bids on tickets. Sellers receive notifications and can accept or decline bids.

- **Transfer Enforcement:**  
  Sellers must transfer tickets to Rally within a set time window. The system automatically cancels listings if the transfer is not completed.

- **Notifications:**  
  Email and push notifications keep users updated on bids, purchases, and account activity.

- **Security:**  
  All sensitive endpoints are protected by JWT authentication. Passwords are hashed and never stored in plain text.

## Project Structure

```
Rally/
├── frontend/         # React Native (Expo) mobile app
├── server/           # Node.js/Express backend API
│   ├── models/       # Mongoose models
│   ├── data/         # Data import/export scripts
│   └── ...           # Other backend files
├── scripts/          # Utility scripts (RSS, slugify, etc.)
├── run.md            # Quickstart commands
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)
- Expo CLI (`npm install -g expo-cli`)

## Running the Project

See [run.md](./run.md) for quick commands.

### Start the Backend

```bash
cd server
nodemon ./server.js
```

### Start the Frontend

```bash
cd frontend
npm start
```

### Data Management

Import or delete seed data using:

```bash
cd server/data
node writeDB.js --import   # Import data
node writeDB.js --delete   # Delete all data
```

## Scripts

Utility scripts for RSS parsing and slug generation are in the `scripts/` directory.

## Contributing

Contributions are welcome! Please open issues or submit pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/feature-name`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/feature-name`)
5. Open a pull request

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.