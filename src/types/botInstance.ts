/**
 * Bot Instance Types for Multi-Bot Management
 */

export interface BotInstance {
  id: string; // Unique identifier for the bot
  token: string; // Telegram bot token
  configPath: string; // Path to bot configuration JSON
  webhookPath?: string; // Webhook path (e.g., "/webhook/bot1")
}

export interface BotsConfig {
  bots: BotInstance[];
}

