import * as fs from 'fs';
import * as path from 'path';
import { BotsConfig, BotInstance } from '../types/botInstance';

/**
 * Load bots configuration from JSON file
 */
export function loadBotsConfig(configPath: string): BotsConfig {
  const fullPath = path.resolve(process.cwd(), configPath);
  
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Bots configuration file not found: ${fullPath}`);
  }

  const configContent = fs.readFileSync(fullPath, 'utf-8');
  const config: BotsConfig = JSON.parse(configContent);

  // Validate configuration
  validateBotsConfig(config);

  return config;
}

/**
 * Validate bots configuration
 */
function validateBotsConfig(config: BotsConfig): void {
  if (!config.bots || !Array.isArray(config.bots) || config.bots.length === 0) {
    throw new Error('Bots configuration must include at least one bot');
  }

  config.bots.forEach((bot, index) => {
    if (!bot.id) {
      throw new Error(`Bot at index ${index} must have an id`);
    }
    if (!bot.token) {
      throw new Error(`Bot at index ${index} must have a token`);
    }
    if (!bot.configPath) {
      throw new Error(`Bot at index ${index} must have a configPath`);
    }
  });

  // Check for duplicate IDs
  const ids = config.bots.map(bot => bot.id);
  const uniqueIds = new Set(ids);
  if (ids.length !== uniqueIds.size) {
    throw new Error('Bot IDs must be unique');
  }
}

