# Modular Telegram Bots Framework

A modular, configurable TypeScript framework for creating multiple Telegram introduction bots with the same structure but different content. Supports both single bot (polling) and multi-bot (webhook) modes.

## Features

- ✅ **Modular Design**: Easy to create multiple bots with different configurations
- ✅ **Configuration-Based**: All bot content (texts, links, buttons) defined in JSON files
- ✅ **Media Support**: Support for images and videos
- ✅ **Type-Safe**: Full TypeScript support with type definitions
- ✅ **Multi-Bot Support**: Run multiple bots simultaneously with webhooks
- ✅ **Dual Mode**: Support for both polling (single bot) and webhook (multi-bot) modes
- ✅ **Easy to Extend**: Simple structure for adding new bots

## Project Structure

```
Telegram_Bots/
├── src/
│   ├── bot/
│   │   └── handler.ts          # Bot handler logic
│   ├── manager/
│   │   └── multiBotManager.ts  # Multi-bot manager
│   ├── server/
│   │   └── webhookServer.ts    # Express webhook server
│   ├── types/
│   │   ├── config.ts           # Bot configuration types
│   │   └── botInstance.ts      # Bot instance types
│   ├── utils/
│   │   ├── configLoader.ts     # Configuration file loader
│   │   ├── botsConfigLoader.ts # Multi-bot config loader
│   │   └── messageBuilder.ts   # Message building utilities
│   └── index.ts                # Main entry point
├── configs/
│   ├── bot1.json               # Bot configuration example
│   └── bots.json               # Multi-bot configuration
├── assets/
│   ├── images/                 # Image files (you provide)
│   └── videos/                 # Video files (you provide)
├── dist/                       # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
├── env.example                 # Environment variables example
└── .env                        # Environment variables (create from env.example)
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `env.example`:
```bash
cp env.example .env
```

3. Edit `.env` and configure based on your mode (see below)

## Modes of Operation

### Mode 1: Single Bot (Polling Mode)

Best for development or running a single bot.

**Environment Variables:**
```env
MODE=polling
BOT_TOKEN=your_telegram_bot_token_here
BOT_CONFIG=configs/bot1.json
```

**Run:**
```bash
npm run dev
# or
npm run build && npm start
```

### Mode 2: Multiple Bots (Webhook Mode)

Best for production with multiple bots.

**Environment Variables:**
```env
MODE=webhook
PORT=3000
WEBHOOK_DOMAIN=https://yourdomain.com
BOTS_CONFIG=configs/bots.json
```

**Run:**
```bash
npm run build
npm start
```

**Important:** 
- Your server must be accessible via HTTPS
- Set up reverse proxy (nginx, etc.) if needed
- Each bot will have its own webhook URL: `https://yourdomain.com/webhook/{botId}`

## Configuration

### Single Bot Configuration

Each bot is configured via a JSON file in the `configs/` directory. See `configs/bot1.json` for an example.

### Multi-Bot Configuration

Create `configs/bots.json` with the following structure:

```json
{
  "bots": [
    {
      "id": "bot1",
      "token": "YOUR_BOT1_TOKEN_HERE",
      "configPath": "configs/bot1.json",
      "webhookPath": "/webhook/bot1"
    },
    {
      "id": "bot2",
      "token": "YOUR_BOT2_TOKEN_HERE",
      "configPath": "configs/bot2.json",
      "webhookPath": "/webhook/bot2"
    }
  ]
}
```

### Bot Content Configuration

Each bot configuration file (`configs/bot1.json`, etc.) follows this structure:

```json
{
  "name": "Bot Name",
  "description": "Bot description",
  "consultants": {
    "names": ["Name1", "Name2"],
    "role": "Role description"
  },
  "welcome": {
    "greeting": "⚜️ Merhaba {username}! ⚜️",
    "introduction": "Introduction text with {consultants} placeholder",
    "partnershipInfo": {
      "title": "Partnership title",
      "description": "Partnership description",
      "benefits": [
        "Benefit 1",
        "Benefit 2"
      ]
    },
    "offer": {
      "title": "Offer title",
      "bonus": "Bonus description",
      "freeSpins": "Free spins description (optional)"
    },
    "loginLink": {
      "label": "Login link label",
      "url": "https://example.com"
    },
    "supportMessage": "Support message"
  },
  "media": {
    "image": "assets/images/image.jpg",
    "video": "assets/videos/video.mp4"
  },
  "buttons": [
    {
      "text": "Button Text",
      "url": "https://example.com"
    }
  ]
}
```

### Placeholders

- `{username}` - Replaced with user's first name or username
- `{consultants}` - Replaced with consultant names joined by " ve "

## Creating a New Bot

1. Create a new JSON file in `configs/` directory (e.g., `bot2.json`)
2. Copy the structure from `bot1.json` and modify the content
3. Add media files to `assets/images/` or `assets/videos/` if needed
4. For **polling mode**: Update `.env` to point to your new config
5. For **webhook mode**: Add the bot to `configs/bots.json`

## Webhook Setup

### Prerequisites

1. Your server must have a public HTTPS URL
2. SSL certificate is required (Let's Encrypt recommended)
3. Port must be accessible (default: 3000)

### Steps

1. Deploy your bot to a server with HTTPS
2. Set `WEBHOOK_DOMAIN` in `.env` to your domain
3. Configure `configs/bots.json` with all your bots
4. Start the server - webhooks will be automatically registered
5. Each bot will receive updates at: `https://yourdomain.com/webhook/{botId}`

### Health Check

Visit `https://yourdomain.com/health` to check if all bots are running.

## Media Files

- Place images in `assets/images/`
- Place videos in `assets/videos/`
- Reference them in your config file with relative paths from project root
- Supported formats: JPG, PNG, GIF for images; MP4, MOV for videos

## Development

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Build:
```bash
npm run build
npm start
```

### Watch Mode (auto-compile):
```bash
npm run watch
```

## Getting Bot Tokens

1. Open Telegram and search for [@BotFather](https://t.me/botfather)
2. Send `/newbot` command
3. Follow the instructions to create your bot
4. Copy the token and paste it in your `.env` file (polling) or `configs/bots.json` (webhook)

## Notes

- The bot automatically handles `/start` and `/help` commands
- Buttons are created as inline keyboard buttons with URLs
- Media files are optional - if not provided, only text message will be sent
- All text supports emojis and special characters
- Webhook mode requires HTTPS and a public domain
- Polling mode is simpler but less scalable for multiple bots
