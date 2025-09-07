# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Recommended - Free)

1. **Create MongoDB Atlas Account:**
   - Go to https://cloud.mongodb.com
   - Click "Try Free" and create an account
   - Choose "Free" tier (M0)

2. **Create Database:**
   - Click "Build a Database"
   - Choose "FREE" tier
   - Select your preferred cloud provider (AWS/Google Cloud/Azure)
   - Choose a region close to you
   - Click "Create"

3. **Set Up Database Access:**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Username: `videoai_user`
   - Password: Create a strong password
   - Role: "Read and write to any database"
   - Click "Add User"

4. **Set Up Network Access:**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Connection String:**
   - Go to "Database" in the left sidebar
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string

6. **Update .env file:**
   ```env
   MONGODB_URI=mongodb+srv://videoai_user:your_password@cluster.mongodb.net/videoai?retryWrites=true&w=majority
   ```

## Option 2: Local MongoDB Installation

### On Linux (Ubuntu/Debian):
```bash
# Install MongoDB
sudo apt update
sudo apt install mongodb

# Start MongoDB service
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Check status
sudo systemctl status mongodb
```

### On macOS:
```bash
# Install with Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb/brew/mongodb-community
```

### On Windows:
1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Install and start the MongoDB service

### Update .env for local MongoDB:
```env
MONGODB_URI=mongodb://localhost:27017/videoai
```

## Test Connection

After setting up either option, restart your development server:

```bash
npm run dev
```

The app should now connect to the database successfully! 