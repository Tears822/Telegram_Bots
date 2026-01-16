import * as fs from 'fs';
import * as path from 'path';
import { BotConfig } from '../types/config';

/**
 * Load bot configuration from JSON file
 */
export function loadBotConfig(configPath: string): BotConfig {
  const fullPath = path.resolve(process.cwd(), configPath);
  
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Configuration file not found: ${fullPath}`);
  }

  const configContent = fs.readFileSync(fullPath, 'utf-8');
  const config: BotConfig = JSON.parse(configContent);

  // Validate required fields
  validateConfig(config);

  return config;
}

/**
 * Validate bot configuration
 */
function validateConfig(config: BotConfig): void {
  if (!config.consultants || !config.consultants.names || config.consultants.names.length === 0) {
    throw new Error('Configuration must include at least one consultant name');
  }

  if (!config.welcome) {
    throw new Error('Configuration must include welcome message');
  }

  if (!config.buttons || config.buttons.length === 0) {
    throw new Error('Configuration must include at least one button');
  }

  // Validate buttons
  config.buttons.forEach((button, index) => {
    if (!button.text || !button.url) {
      throw new Error(`Button at index ${index} must have both text and url`);
    }
  });
}

