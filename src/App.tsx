import React, { useState } from 'react';
import { 
  Text, 
  makeStyles, 
  shorthands, 
  tokens, 
  FluentProvider, 
  webLightTheme,
  Card,
  Badge,
  Button,
  Dialog,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@fluentui/react-components';
import { CodeRegular, HeartRegular, ChatRegular, DismissRegular, ShieldCheckmarkRegular } from '@fluentui/react-icons';
import ReactWebChat, { createDirectLine } from 'botframework-webchat';
import { AgentsSdkChat } from './AgentsSdkChat';

import './App.css';

const useStyles = makeStyles({
  root: {
    height: '100vh',
    width: '100vw',
    backgroundColor: tokens.colorNeutralBackground1,
    ...shorthands.padding('20px'),
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'center',
    overflowY: 'auto',
    overflowX: 'auto',
    boxSizing: 'border-box',
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    maxWidth: '600px',
    width: '100%',
    minHeight: '100%',
    ...shorthands.gap('32px'),
    ...shorthands.padding('20px', '0'),
  },
  card: {
    width: '100%',
    ...shorthands.padding('40px'),
    textAlign: 'center',
    backgroundColor: tokens.colorNeutralBackground1,
  },
  heroText: {
    fontSize: tokens.fontSizeHero900,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    lineHeight: tokens.lineHeightHero900,
    marginBottom: '16px',
    '@media (max-width: 768px)': {
      fontSize: tokens.fontSizeHero700,
    },
  },
  heartIcon: {
    color: tokens.colorPaletteRedForeground1,
    fontSize: '1.2em',
    verticalAlign: 'middle',
    ...shorthands.margin('0', '8px'),
  },
  subtitle: {
    fontSize: tokens.fontSizeBase400,
    color: tokens.colorNeutralForeground2,
    lineHeight: tokens.lineHeightBase400,
    marginBottom: '24px',
    '@media (max-width: 768px)': {
      fontSize: tokens.fontSizeBase300,
    },
  },
  badgeContainer: {
    display: 'flex',
    justifyContent: 'center',
    ...shorthands.gap('12px'),
    marginBottom: '32px',
    flexWrap: 'wrap',
  },
  buttonContainer: {
    display: 'flex',
    ...shorthands.gap('16px'),
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  button: {
    minWidth: '120px',
  },
  footer: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground3,
    textAlign: 'center',
  },
  // Floating chat button styles
  floatingChatButton: {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    zIndex: 1000,
    boxShadow: tokens.shadow16,
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    '&:hover': {
      transform: 'scale(1.1)',
      boxShadow: tokens.shadow28,
    },
    '&:active': {
      transform: 'scale(0.95)',
    },
  },
  chatDialog: {
    width: '500px',
    height: '600px',
    maxWidth: '90vw',
    maxHeight: '80vh',
  },
  chatContainer: {
    height: '500px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  chatWidget: {
    height: '100%',
    width: '100%',
  },
  placeholderChat: {
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    ...shorthands.gap('16px'),
    backgroundColor: tokens.colorNeutralBackground2,
    ...shorthands.border('2px', 'dashed', tokens.colorNeutralStroke2),
    ...shorthands.borderRadius('8px'),
  },
});

const App: React.FC = () => {
  const styles = useStyles();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatType, setChatType] = useState<'directline' | 'agentsdk' | null>(null);
  
  // Configure your Copilot Studio Agent connection here
  // Use environment variable for Direct Line secret (set in .env.local file)
  // Format: VITE_DIRECTLINE_SECRET=your_secret_here
  const DIRECTLINE_SECRET = import.meta.env.VITE_DIRECTLINE_SECRET || '';
  
  // Create Direct Line connection to your Copilot Studio Agent
  const directLine = createDirectLine({ secret: DIRECTLINE_SECRET });
  
  // Handler for opening chat dialogs
  const openChat = (type: 'directline' | 'agentsdk') => {
    setChatType(type);
    setIsChatOpen(true);
  };
  
  // Handler for closing chat dialog
  const closeChat = () => {
    setIsChatOpen(false);
    setChatType(null);
  };

  return (
    <FluentProvider theme={webLightTheme}>
      <div className={styles.root}>
        <div className={styles.container}>
          <Card className={styles.card}>
            <Text className={styles.heroText}>
              Power Platform
              <HeartRegular className={styles.heartIcon} />
              Code
            </Text>            
            <Text className={styles.subtitle}>
              Build modern business applications with the power of code and the simplicity of Power Platform—a secure, scalable, and fully managed platform designed to accelerate innovation.
            </Text>            
            <div className={styles.badgeContainer}>
              <Badge appearance="filled" color="brand">
                Power Apps Code Apps
              </Badge>
              <Badge appearance="outline" color="success">
                Fluent UI v9
              </Badge>
              <Badge appearance="outline" color="important">
                React + TypeScript
              </Badge>
            </div>

            <div className={styles.buttonContainer}>
              <Button 
                appearance="primary" 
                icon={<CodeRegular />}
                className={styles.button}
                onClick={() => window.open('https://aka.ms/codeapps', '_blank')}
              >
                Get Started
              </Button>
            </div>
            
            {/* Chat Options Section */}
            <Card className={styles.card} style={{ marginTop: '20px', padding: '24px' }}>
              <Text style={{ fontSize: '18px', fontWeight: 'semibold', marginBottom: '16px', display: 'block', textAlign: 'center' }}>
                🤖 Choose Your Chat Experience
              </Text>
              
              <div className={styles.buttonContainer}>
                <Button 
                  appearance="outline" 
                  icon={<ChatRegular />}
                  className={styles.button}
                  onClick={() => openChat('directline')}
                  style={{ borderColor: tokens.colorBrandStroke1 }}
                >
                  Direct Line Chat
                </Button>
                <Button 
                  appearance="outline" 
                  icon={<ShieldCheckmarkRegular />}
                  className={styles.button}
                  onClick={() => openChat('agentsdk')}
                  style={{ borderColor: tokens.colorStatusSuccessBorder1 }}
                >
                  Agents SDK Chat
                </Button>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '12px', color: tokens.colorNeutralForeground3 }}>
                <Text style={{ textAlign: 'center', width: '48%' }}>
                  ✅ Anonymous • Simple • Working Now
                </Text>
                <Text style={{ textAlign: 'center', width: '48%' }}>
                  🔐 Authenticated • Enterprise • Ready to Configure!
                </Text>
              </div>
            </Card>
          </Card>

          <Text className={styles.footer}>
            Ready to build amazing applications? Start coding with Power Platform today!
          </Text>
        </div>
        
        {/* Chat Dialog */}
        <Dialog open={isChatOpen} onOpenChange={(_, data) => setIsChatOpen(data.open)}>
          <DialogSurface className={styles.chatDialog}>
            <DialogBody>
              <DialogTitle>
                {chatType === 'directline' ? (
                  <>
                    <ChatRegular style={{ marginRight: '8px' }} />
                    Direct Line Chat - Anonymous
                  </>
                ) : (
                  <>
                    <ShieldCheckmarkRegular style={{ marginRight: '8px' }} />
                    Agents SDK Chat - Authenticated
                  </>
                )}
              </DialogTitle>
              <DialogContent>
                <div className={styles.chatContainer}>
                  {chatType === 'directline' ? (
                    <div className={styles.chatWidget}>
                      <ReactWebChat 
                        directLine={directLine}
                        styleOptions={{
                          botAvatarInitials: 'AI',
                          userAvatarInitials: 'YOU',
                          primaryFont: 'Segoe UI, sans-serif',
                          hideUploadButton: true,
                          backgroundColor: tokens.colorNeutralBackground1,
                          bubbleBackground: tokens.colorBrandBackground2,
                          bubbleFromUserBackground: tokens.colorBrandBackground,
                        }}
                      />
                    </div>
                  ) : (
                    <AgentsSdkChat onClose={closeChat} />
                  )}
                </div>
              </DialogContent>
              <DialogActions>
                <Button 
                  appearance="secondary" 
                  onClick={closeChat}
                  icon={<DismissRegular />}
                >
                  Close
                </Button>
              </DialogActions>
            </DialogBody>
          </DialogSurface>
        </Dialog>
        
        {/* Floating Chat Button */}
        <Button 
          appearance="primary"
          shape="circular"
          icon={<ChatRegular style={{ fontSize: '24px' }} />}
          className={styles.floatingChatButton}
          onClick={() => openChat('directline')}
          title="Quick Chat (Direct Line)"
        />
      </div>
    </FluentProvider>
  );
};

export default App;
