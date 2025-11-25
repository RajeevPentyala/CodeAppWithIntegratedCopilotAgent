/**
 * Configuration settings for Agents SDK connection to Copilot Studio
 * This file contains the settings needed to connect to your "Website Q&A" agent
 * 
 * All sensitive values are loaded from environment variables (.env.local file)
 * See .env.example for the required environment variables
 */
import { ConnectionSettings } from '@microsoft/agents-copilotstudio-client';

// ✅ Configured with environment variables for security
export const agentsSdkSettings = new ConnectionSettings({
  // App ID of the App Registration (from Azure Portal)
  // Set in .env.local as: VITE_APP_CLIENT_ID
  appClientId: import.meta.env.VITE_APP_CLIENT_ID || '',
  
  // Tenant ID (from Azure Portal)
  // Set in .env.local as: VITE_TENANT_ID
  tenantId: import.meta.env.VITE_TENANT_ID || '',
  
  // Environment ID (from Copilot Studio → Settings → Advanced → Metadata)
  // Set in .env.local as: VITE_ENVIRONMENT_ID
  environmentId: import.meta.env.VITE_ENVIRONMENT_ID || '',
  
  // Schema Name (from Copilot Studio → Settings → Advanced → Metadata)
  // Set in .env.local as: VITE_AGENT_IDENTIFIER
  agentIdentifier: import.meta.env.VITE_AGENT_IDENTIFIER || '',
  
  // Authority endpoint for Azure AD login
  authority: 'https://login.microsoftonline.com',
  
  // Optional: Direct connect URL (alternative to environmentId + agentIdentifier)
  // directConnectUrl: '', // Can be used instead of environmentId + agentIdentifier
});

// Note: You'll need to:
// 1. Create an Azure App Registration
// 2. Add CopilotStudio.Copilots.Invoke API permission
// 3. Create a .env.local file with all required environment variables (see .env.example)
// 3. Get your agent's Environment ID and Schema Name from Copilot Studio
// 4. Fill in the values above