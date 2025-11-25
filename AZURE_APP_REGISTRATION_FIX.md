# 🔧 Azure App Registration CORS Fix

The error you're seeing (`AADSTS9002326`) indicates that your Azure App Registration needs to be configured correctly for Single-Page Applications (SPA).

## Problem
```
Cross-origin token redemption is permitted only for the 'Single-Page Application' client-type.
```

## Solution Steps

### 1. Open Azure Portal
- Go to [Azure Portal](https://portal.azure.com)
- Navigate to **Azure Active Directory** → **App registrations**
- Find your app registration: `60d1024d-91cf-48f2-af9c-8185fb48f21e`

### 2. Check Platform Configuration
1. Click on your app registration
2. Go to **Authentication** in the left menu
3. Look at the **Platform configurations** section

### 3. Current Problem (likely)
You probably have a **Web** platform configured instead of **Single-page application**

### 4. Fix the Configuration

#### Option A: If you have a "Web" platform configured:
1. **Remove the Web platform**:
   - Click the **Delete** button next to the Web platform
   
2. **Add Single-page application platform**:
   - Click **+ Add a platform**
   - Select **Single-page application**
   - Add redirect URI: `http://localhost:3000`
   - Click **Configure**

#### Option B: If you have no platforms configured:
1. Click **+ Add a platform**
2. Select **Single-page application**
3. Add redirect URI: `http://localhost:3000`
4. Click **Configure**

### 5. Additional Settings to Verify

#### API Permissions:
- Ensure you have: `CopilotStudio.Copilots.Invoke` (Application permission)
- Status should show **Granted for [Your Tenant]**

#### Token Configuration:
- Go to **Token configuration**
- Ensure **Access tokens** is checked
- Ensure **ID tokens** is checked

### 6. After Making Changes
1. **Save** all changes in Azure Portal
2. **Wait 2-3 minutes** for propagation
3. **Clear your browser cache** or use incognito mode
4. **Refresh your app** at `http://localhost:3000`
5. **Try the Agents SDK authentication again**

## Verification
After making these changes, you should see:
- ✅ No CORS errors in console
- ✅ Successful authentication popup
- ✅ Token acquisition success logs
- ✅ WebChat connection established

## Still Having Issues?
If you continue to have problems after these changes:
1. Screenshot your Azure App Registration **Authentication** page
2. Share the console error logs
3. Verify your tenant ID and app ID are correct in `agentsSdkSettings.ts`