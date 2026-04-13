# Chat Web App

A modern React chat application similar to Telegram with real-time messaging capabilities.

## Features

- **User Authentication**: Register and login with persistent sessions
- **Real-time Messaging**: Socket.io powered instant messaging
- **Dark Mode**: Toggle between light and dark themes
- **File Sharing**: Upload and share files in conversations
- **Emoji Support**: Built-in emoji picker for expressive messaging
- **Search**: Find conversations quickly with search functionality
- **Online Status**: See who's online with status indicators
- **Responsive Design**: Works seamlessly on desktop and mobile

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install client dependencies:**
   ```bash
   npm install
   ```

2. **Install server dependencies:**
   ```bash
   npm install express socket.io cors nodemon
   ```

3. **Start the server:**
   ```bash
   node server.js
   ```

4. **Start the client (in a new terminal):**
   ```bash
   npm start
   ```

5. **Open your browser to:**
   ```
   http://localhost:3000
   ```

## Usage

1. **Register**: Create a new account with username, email, and password
2. **Login**: Sign in with your credentials
3. **Start Chatting**: Select a user from the sidebar to begin messaging
4. **Send Messages**: Type messages, add emojis, or share files
5. **Toggle Theme**: Use the moon/sun icon to switch between light and dark modes
6. **Search**: Use the search bar to find specific conversations
7. **Logout**: Click the logout button to end your session

## Project Structure

```
Web_Chat_App/
├── public/
├── src/
│   ├── components/
│   │   ├── ChatSidebar.js
│   │   └── ChatWindow.js
│   ├── context/
│   │   ├── ThemeContext.js
│   │   └── SocketContext.js
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── Chat.js
│   ├── styles/
│   └── utils/
├── server.js
└── package.json
```

## Technologies Used

- **Frontend**: React, React Router, Socket.io Client
- **Backend**: Node.js, Express, Socket.io
- **Styling**: CSS3 with dark mode support
- **Icons**: React Icons
- **Emojis**: emoji-picker-react

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is open source and available under the MIT License.