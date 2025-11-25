/**
 * Authentication helper for Agents SDK using MSAL (Microsoft Authentication Library)
 * Based on the official Microsoft Agents SDK samples
 */
import { PublicClientApplication, InteractionRequiredAuthError } from '@azure/msal-browser';
import { ConnectionSettings } from '@microsoft/agents-copilotstudio-client';

export class AgentsSdkAuth {
  private pca: PublicClientApplication | null = null;
  private authInProgress = false;

  /**
   * Acquire token for Copilot Studio access - following official Microsoft sample pattern
   */
  async acquireToken(settings: ConnectionSettings): Promise<string> {
    // Prevent concurrent authentication attempts
    if (this.authInProgress) {
      throw new Error('Authentication already in progress. Please wait for the current attempt to complete.');
    }

    try {
      this.authInProgress = true;
      console.log('🔐 Starting authentication with settings:', {
        clientId: settings.appClientId,
        tenantId: settings.tenantId
      });

      // Get the current redirect URI dynamically based on environment
      const getRedirectUri = () => {
        // For development
        if (window.location.hostname === 'localhost') {
          return 'http://localhost:3000';
        }
        // For Power Platform production
        if (window.location.hostname === 'apps.powerapps.com') {
          return window.location.origin + window.location.pathname;
        }
        // For other custom domains
        return window.location.origin;
      };

      const redirectUri = getRedirectUri();
      console.log('🌐 Using redirect URI:', redirectUri);

      // Initialize MSAL following the exact pattern from Microsoft's sample
      const msalInstance = new PublicClientApplication({
        auth: {
          clientId: settings.appClientId,
          authority: `https://login.microsoftonline.com/${settings.tenantId}`,
          redirectUri: redirectUri,
          navigateToLoginRequestUrl: false
        },
        cache: {
          cacheLocation: 'localStorage',
          storeAuthStateInCookie: false
        },
        system: {
          loggerOptions: {
            loggerCallback: (level, message, containsPii) => {
              if (containsPii) return;
              console.log(`MSAL ${level}: ${message}`);
            }
          }
        }
      });

      console.log('⏳ Initializing MSAL...');
      await msalInstance.initialize();
      console.log('✅ MSAL initialized successfully');

      // Token request with official Microsoft scope
      const loginRequest = {
        scopes: ['https://api.powerplatform.com/.default'],
        redirectUri: window.location.origin,
      };

      console.log('🔍 Checking for existing accounts...');
      // Try silent token acquisition first, fallback to interactive
      try {
        const accounts = await msalInstance.getAllAccounts();
        console.log(`Found ${accounts.length} accounts`);
        
        if (accounts.length > 0) {
          console.log('🔄 Attempting silent token acquisition...');
          const response = await msalInstance.acquireTokenSilent({
            ...loginRequest,
            account: accounts[0],
          });
          console.log('✅ Silent token acquisition successful');
          return response.accessToken;
        }
      } catch (e) {
        if (!(e instanceof InteractionRequiredAuthError)) {
          console.error('❌ Unexpected error during silent token acquisition:', e);
          throw e;
        }
        console.log('⚠️ Silent token acquisition failed, falling back to popup');
      }

      console.log('🔐 Starting interactive authentication...');
      const response = await msalInstance.loginPopup(loginRequest);
      console.log('✅ Interactive token acquisition successful');
      return response.accessToken;

    } catch (error: any) {
      console.error('❌ Error acquiring token for Agents SDK:', error);
      
      // Enhanced error messages for common CORS and configuration issues
      if (error?.message?.includes('AADSTS9002326')) {
        throw new Error('CORS Error: Please ensure your Azure App Registration is configured as a "Single-page application (SPA)" platform type, not "Web" platform.');
      } else if (error?.message?.includes('Interaction is currently in progress')) {
        throw new Error('Authentication popup already open. Please complete or close the existing authentication before trying again.');
      }
      
      throw new Error(`Authentication failed: ${error?.message || 'Unknown error'}. Please check your Azure App Registration configuration.`);
    } finally {
      this.authInProgress = false;
    }
  }

  /**
   * Sign out the user
   */
  async signOut(): Promise<void> {
    if (this.pca) {
      await this.pca.logoutPopup();
    }
  }
}