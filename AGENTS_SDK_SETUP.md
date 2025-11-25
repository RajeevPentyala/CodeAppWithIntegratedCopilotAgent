# Agents SDK Setup Instructions

## 🎯 Goal
Connect your "Website Q&A" Copilot Studio agent to your Code App using the Microsoft 365 Agents SDK (enterprise approach).

## 📋 Prerequisites Checklist

### ✅ What You Already Have
- [x] Working Code App deployed to Power Platform
- [x] "Website Q&A" Copilot Studio agent with Microsoft Docs knowledge
- [x] Direct Line integration working
- [x] Agents SDK packages installed

### 🔧 What You Need to Configure

## Step 1: Create Azure App Registration

1. **Go to Azure Portal**: https://portal.azure.com
2. **Navigate to**: Microsoft Entra ID → App registrations → New registration
3. **Configure**:
   - **Name**: `CodeApp-AgentsSDK-Auth`
   - **Supported account types**: Accounts in this organizational directory only (Single tenant)
   - **Redirect URI**: 
     - Type: Single-page application (SPA)
     - URI: `http://localhost:3000` (for development)
4. **Save** and note the **Application (client) ID**

## Step 2: Configure API Permissions

1. **In your App Registration** → API permissions
2. **Add a permission** → APIs my organization uses
3. **Search for**: `PowerApps-Advisor`
4. **Select**: `CopilotStudio.Copilots.Invoke`
5. **Add permissions**
6. **Grant admin consent** (if you have admin rights)

## Step 3: Get Your Agent Metadata

1. **Go to Copilot Studio**: https://copilotstudio.microsoft.com
2. **Open your "Website Q&A" agent**
3. **Navigate to**: Settings → Advanced → Metadata
4. **Copy these values**:
   - **Environment ID**: (looks like: `12345678-abcd-1234-efgh-123456789abc`)
   - **Schema Name**: (looks like: `cr123_websiteqa` or similar)

## Step 4: Update Configuration Files

### File: `src/agentsSdkSettings.ts`
Replace the empty strings with your values:

```typescript
export const agentsSdkSettings = new ConnectionSettings({
  appClientId: 'YOUR_APP_CLIENT_ID_HERE',        // From Step 1
  tenantId: 'YOUR_TENANT_ID_HERE',               // From Azure Portal
  environmentId: 'YOUR_ENVIRONMENT_ID_HERE',     // From Step 3
  agentIdentifier: 'YOUR_SCHEMA_NAME_HERE',      // From Step 3
  authority: 'https://login.microsoftonline.com',
});
```

## Step 5: Test the Integration

1. **Run your Code App**: `npm run dev`
2. **Click "Agents SDK Chat"** button
3. **Authenticate** when prompted
4. **Test the chat** - it should connect to your "Website Q&A" agent

## 🔍 Finding Your Values

### Tenant ID
1. Azure Portal → Microsoft Entra ID → Overview
2. Copy the **Tenant ID**

### Environment ID & Schema Name
1. Copilot Studio → Your Agent → Settings ⚙️
2. Advanced → Metadata
3. Look for:
   - **Environment ID**: Under "Environment Information"
   - **Schema Name**: Under "Agent Information"

## ⚡ Quick Test

After configuration, you should see:
- ✅ **Direct Line Chat**: Anonymous access, works immediately
- ✅ **Agents SDK Chat**: Prompts for Microsoft login, then connects to the same agent

## 🎉 Success Indicators

When working correctly:
1. **Authentication popup** appears for Agents SDK chat
2. **Same responses** from your "Website Q&A" agent in both chats
3. **User identity** visible in Agents SDK approach
4. **No errors** in browser console

## 🚨 Common Issues

### "Azure App Registration not configured"
- Update `agentsSdkSettings.ts` with your App Registration details

### "Failed to authenticate"
- Check API permissions are granted
- Verify tenant ID is correct
- Try private/incognito browser window

### "Copilot Studio agent metadata not configured"
- Get Environment ID and Schema Name from Copilot Studio
- Make sure your agent is published

### Connection fails silently
- Check browser network tab for authentication errors
- Verify your agent has `CopilotStudio.Copilots.Invoke` permission

## 📚 What You're Learning

This setup teaches you:
- **Enterprise authentication** with Microsoft Entra ID
- **OAuth2 flows** for secure API access
- **Agents SDK vs Direct Line** differences
- **Azure App Registration** configuration
- **Token-based authentication** in web applications

Ready to configure? Start with Step 1! 🚀