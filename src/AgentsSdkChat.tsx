/**
 * Agents SDK Chat Component
 * This component uses Microsoft 365 Agents SDK to connect to your Copilot Studio agent
 */
import React, { useState, useEffect } from 'react';
import { Components } from 'botframework-webchat';
import { 
  CopilotStudioClient, 
  CopilotStudioWebChat, 
  CopilotStudioWebChatConnection 
} from '@microsoft/agents-copilotstudio-client';
import { 
  Button, 
  Text, 
  Card, 
  CardHeader,
  Spinner,
  MessageBar
} from '@fluentui/react-components';
import { agentsSdkSettings } from './agentsSdkSettings';
import { AgentsSdkAuth } from './agentsSdkAuth';

const { BasicWebChat, Composer } = Components;

interface AgentsSdkChatProps {
  onClose: () => void;
}

export const AgentsSdkChat: React.FC<AgentsSdkChatProps> = ({ onClose }) => {
  const [connection, setConnection] = useState<CopilotStudioWebChatConnection | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [authHelper] = useState(() => new AgentsSdkAuth());

  useEffect(() => {
    initializeAgentsSdkConnection();
    
    // Cleanup function to reset auth state
    return () => {
      setConnection(null);
      setError(null);
      setIsLoading(false);
    };
  }, []);

  const initializeAgentsSdkConnection = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Debug logging
      console.log('🔧 Agents SDK Settings:', {
        appClientId: agentsSdkSettings.appClientId,
        tenantId: agentsSdkSettings.tenantId,
        environmentId: agentsSdkSettings.environmentId,
        agentIdentifier: agentsSdkSettings.agentIdentifier
      });

      // Validate settings
      if (!agentsSdkSettings.appClientId || !agentsSdkSettings.tenantId) {
        throw new Error('Azure App Registration not configured. Please update agentsSdkSettings.ts');
      }

      if (!agentsSdkSettings.environmentId || !agentsSdkSettings.agentIdentifier) {
        throw new Error('Copilot Studio agent metadata not configured. Please update agentsSdkSettings.ts');
      }

      // Acquire authentication token
      console.log('🔐 Acquiring authentication token for Agents SDK...');
      const token = await authHelper.acquireToken(agentsSdkSettings);
      console.log('✅ Token acquired successfully');

      // Create CopilotStudioClient
      console.log('🤖 Creating Copilot Studio client...');
      const client = new CopilotStudioClient(agentsSdkSettings, token);
      console.log('✅ CopilotStudioClient created successfully');

      // Create WebChat connection
      console.log('🔗 Creating WebChat connection...');
      try {
        const webChatConnection = CopilotStudioWebChat.createConnection(client, {
          showTyping: true,
        });
        
        console.log('✅ WebChat connection created successfully');
        setConnection(webChatConnection);
        console.log('🎉 Agents SDK chat connection established!');
      } catch (webChatError: any) {
        console.error('❌ WebChat connection failed:', webChatError);
        throw new Error(`WebChat connection failed: ${webChatError?.message || 'Unknown WebChat error'}`);
      }
      
    } catch (error: any) {
      console.error('❌ Failed to initialize Agents SDK connection:', error);
      
      // Enhanced error handling based on Microsoft's patterns
      let errorMessage = 'Failed to connect to Copilot Studio agent via Agents SDK.';
      
      if (error?.message?.includes('AADSTS9002326')) {
        errorMessage = `🔧 CORS Configuration Issue: Your Azure App Registration needs to be configured as a "Single-Page Application" (SPA) platform type, not "Web" platform.

📋 Quick Fix Steps:
1. Go to Azure Portal → App registrations
2. Find your app: ${agentsSdkSettings.appClientId}
3. Go to Authentication → Platform configurations
4. Remove any "Web" platform
5. Add "Single-page application" platform
6. Set redirect URI: ${window.location.origin}
7. Save changes and wait 2-3 minutes

📄 See AZURE_APP_REGISTRATION_FIX.md for detailed instructions.`;
      } else if (error?.message?.includes('WebChat connection failed')) {
        errorMessage = `WebChat connection error: ${error.message}. This might be due to agent configuration or network issues.`;
      } else if (error?.message?.includes('Interaction is currently in progress')) {
        errorMessage = 'Authentication popup already open. Please complete or close the existing authentication window before trying again.';
      } else if (error?.message?.includes('AADSTS')) {
        if (error.message.includes('AADSTS65001')) {
          errorMessage = 'Application not found. Please verify your App Registration ID is correct.';
        } else if (error.message.includes('AADSTS70011')) {
          errorMessage = 'Invalid scope provided. Please check your API permissions in Azure App Registration.';
        } else if (error.message.includes('AADSTS50020')) {
          errorMessage = 'User account from identity provider does not exist in tenant. Please ensure you are signing in with the correct account.';
        } else {
          errorMessage = `Authentication error: ${error.message}`;
        }
      } else if (error?.message?.includes('Network request failed')) {
        errorMessage = 'Network error. Please check your internet connection and try again.';
      } else if (error?.message?.includes('Failed to authenticate')) {
        errorMessage = 'Authentication failed. Please check your Azure App Registration configuration.';
      } else if (error?.message?.includes('Azure App Registration not configured')) {
        errorMessage = 'Please configure your Azure App Registration settings in agentsSdkSettings.ts';
      } else if (error?.message?.includes('Copilot Studio agent metadata not configured')) {
        errorMessage = 'Please configure your Copilot Studio agent settings in agentsSdkSettings.ts';
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = async () => {
    // Clear any existing state and wait a moment before retrying
    setConnection(null);
    setError(null);
    
    // Small delay to allow any existing auth flows to complete
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    initializeAgentsSdkConnection();
  };

  const handleSignOut = async () => {
    try {
      setIsLoading(true);
      await authHelper.signOut();
      setConnection(null);
      setError(null);
      console.log('🔓 Successfully signed out from Agents SDK');
    } catch (error) {
      console.error('Error signing out:', error);
      setError('Failed to sign out properly');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader 
        header={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <Text weight="semibold" size={400}>
              🚀 Agents SDK Chat (Enterprise)
            </Text>
            <div style={{ display: 'flex', gap: '8px' }}>
              {connection && (
                <Button size="small" appearance="subtle" onClick={handleSignOut}>
                  Sign Out
                </Button>
              )}
              <Button size="small" appearance="subtle" onClick={onClose}>
                ✕
              </Button>
            </div>
          </div>
        }
      />

      <div style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column' }}>
        {isLoading && (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            height: '200px',
            gap: '16px'
          }}>
            <Spinner size="medium" />
            <Text>Connecting to your Website Q&A agent via Agents SDK...</Text>
          </div>
        )}

        {error && (
          <div style={{ marginBottom: '16px' }}>
            <MessageBar intent="error">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Text weight="semibold">Connection Failed</Text>
                <Text>{error}</Text>
                <Button size="small" appearance="primary" onClick={handleRetry}>
                  Retry Connection
                </Button>
              </div>
            </MessageBar>
          </div>
        )}

        {connection && !isLoading && !error && (
          <div style={{ flex: 1, border: '1px solid #e5e5e5', borderRadius: '4px' }}>
            <Composer directLine={connection}>
              <BasicWebChat />
            </Composer>
          </div>
        )}

        {!connection && !isLoading && !error && (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            height: '200px',
            gap: '16px'
          }}>
            <Text size={500} weight="semibold">Ready to Connect</Text>
            <Text align="center">
              Configure your Azure App Registration and agent settings to get started.
            </Text>
            <Button appearance="primary" onClick={handleRetry}>
              Connect Now
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};