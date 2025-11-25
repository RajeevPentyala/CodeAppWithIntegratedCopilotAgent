# Hello World - Power Apps Code App Sample 🚀

A comprehensive starter application demonstrating Power Platform Code Apps with React, TypeScript, Fluent UI v9, and integrated chat capabilities using both Direct Line and Agents SDK.

## Overview

This sample showcases:
- **Modern UI**: Built with Fluent UI v9 components and responsive design
- **Dual Chat Integration**: Demonstrates both anonymous (Direct Line) and authenticated (Agents SDK) chat experiences
- **Power Platform Integration**: Seamless deployment to Power Apps
- **Professional Architecture**: TypeScript, React, and modern development practices

## Features

✅ **Direct Line Chat** - Anonymous, simple integration with Copilot Studio agents  
🔐 **Agents SDK Chat** - Enterprise-ready authenticated chat experience  
🎨 **Fluent UI Components** - Modern Microsoft design system  
📱 **Responsive Design** - Works on desktop and mobile devices  
💬 **Floating Chat Button** - Quick access to chat functionality  

## Prerequisites

- Node.js (v18 or higher)
- Power Platform CLI (PAC CLI)
- A Power Platform environment
- (Optional) Copilot Studio agent for chat functionality

## Getting Started

### 1. Clone this repository

```bash
git clone https://github.com/microsoft/PowerAppsCodeApps.git
cd PowerAppsCodeApps/samples/HelloWorld
```

### 2. Authenticate with Power Platform

```bash
pac auth create --environment {environment-id}
```

### 3. Install dependencies

```bash
npm install
pac code init
```

### 4. Run locally

```bash
npm run dev
```

This command will:
- Start the Vite development server
- Launch the PAC code runtime
- Open the app in your default browser

### 5. Configure Chat (Optional)

To enable chat functionality:

**For Direct Line Chat:**
1. Create a Copilot Studio agent
2. Get your Direct Line secret from Copilot Studio
3. Update `DIRECTLINE_SECRET` in `src/App.tsx`

**For Agents SDK Chat:**
1. Follow the setup guide in `AGENTS_SDK_SETUP.md`
2. Configure Azure App Registration
3. Update settings in `src/agentsSdkSettings.ts`

### 6. Deploy to Power Apps

```bash
npm run build
pac code push
```

If successful, this command will return a Power Apps URL. You can also navigate to [Power Apps Maker Portal](https://make.powerapps.com) to manage, share, and configure your app.

## Testing the Application

### Testing Direct Line Chat

1. Launch the application locally using `npm run dev`
2. Click on the **Direct Line Chat** button or the floating chat button (bottom-right corner)
3. The chat dialog will open with an anonymous connection to your Copilot Studio agent
4. No authentication required - works immediately

### Testing Agents SDK Chat (Authenticated)

1. Ensure you've completed the Agents SDK setup in `AGENTS_SDK_SETUP.md`
2. Click on the **Agents SDK Chat** button
3. You'll be prompted to sign in with your Microsoft account (if not already authenticated)
4. After successful authentication, the chat interface will load

### Sample Test Scenario

**Test Prompt**: `What are the latest features of 'Power Apps Code Apps'`

**Expected Behavior**:
- The agent should respond with information about Power Apps Code Apps features
- Response should include details such as:
  - AI-Native App Development capabilities
  - Code Apps in Integrated Developer Environments (IDEs)
  - Integration with Visual Studio Code and other development tools
  - Automated workflows and data source integration
- The chat should display timestamps for each message
- You should see "Sign Out" option when using Agents SDK Chat

**Example Response Elements**:
```
1. AI-Native App Development: Build solutions using AI, including requirements, 
   data, and full apps with generated code. Automate workflows and integrate 
   data sources seamlessly, even without extensive coding knowledge.

2. Code Apps in Integrated Developer Environments (IDEs): Developers can create 
   custom web apps in code-first IDEs like Visual Studio Code, using modern 
   frameworks and tools...
```

### Verification Checklist

- [ ] App loads successfully at `http://localhost:5173` (or assigned port)
- [ ] Both chat buttons are visible and clickable
- [ ] Direct Line Chat opens without authentication
- [ ] Agents SDK Chat prompts for Microsoft sign-in
- [ ] Chat messages send and receive properly
- [ ] Floating chat button is visible in bottom-right corner
- [ ] UI is responsive and matches Fluent UI v9 design
- [ ] No console errors in browser developer tools

## Project Structure

```
HelloWorld/
├── src/
│   ├── App.tsx                    # Main application component
│   ├── AgentsSdkChat.tsx          # Agents SDK chat implementation
│   ├── PowerProvider.tsx          # Power Platform integration
│   ├── agentsSdkAuth.ts           # MSAL authentication
│   └── agentsSdkSettings.ts       # Agent SDK configuration
├── public/                        # Static assets
├── package.json                   # Dependencies and scripts
├── vite.config.ts                 # Vite configuration
└── power.config.json              # Power Platform configuration
```

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type-safe development
- **Fluent UI v9** - Microsoft's design system
- **Vite** - Fast build tool and dev server
- **Bot Framework WebChat** - Direct Line integration
- **Agents SDK** - Enterprise chat with authentication
- **MSAL** - Azure Active Directory authentication

## Troubleshooting

### App shows "fetching your app" loading screen
1. Ensure you ran `npm run build` before `pac code push`
2. Check for errors in `PowerProvider.tsx`
3. Verify your environment authentication

### Chat not working
1. Check your Direct Line secret or Agents SDK configuration
2. Review `AGENTS_SDK_SETUP.md` for authentication setup
3. Ensure your Copilot Studio agent is published and accessible

### Build errors
1. Run `npm install` to ensure all dependencies are installed
2. Check TypeScript errors with `npm run lint`
3. Verify Node.js version (v18+ required)

## Learn More

- [Power Apps Code Apps Documentation](https://aka.ms/codeapps)
- [Fluent UI v9](https://react.fluentui.dev/)
- [Copilot Studio](https://copilotstudio.microsoft.com/)
- [Power Platform CLI](https://learn.microsoft.com/power-platform/developer/cli/introduction)

## Contributing

This sample is part of the [PowerAppsCodeApps](https://github.com/microsoft/PowerAppsCodeApps) repository. Contributions are welcome!

---

**Ready to build amazing applications?** Start coding with Power Platform today! 💜
