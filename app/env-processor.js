#!/usr/bin/env node

/**
 * Environment processor for Mixology Master
 * Injects environment variables into the built application
 */

const fs = require('fs');
const path = require('path');

// Environment variables to inject
const ENV_VARS = {
  VITE_N8N_WEBHOOK_URL: process.env.N8N_WEBHOOK_URL || 'https://your-n8n-domain.com/webhook/chat',
  VITE_APP_NAME: process.env.APP_NAME || 'Mixology Master',
  VITE_APP_VERSION: process.env.APP_VERSION || '1.0.0',
};

function injectEnvVars() {
  try {
    const indexPath = path.join('/usr/share/nginx/html', 'index.html');
    
    if (!fs.existsSync(indexPath)) {
      console.error('index.html not found at:', indexPath);
      return;
    }

    let indexContent = fs.readFileSync(indexPath, 'utf8');

    // Create a script tag with environment variables
    const envScript = `
<script type="module">
  window.ENV = ${JSON.stringify(ENV_VARS, null, 2)};
</script>`;

    // Insert before closing head tag
    indexContent = indexContent.replace(
      '</head>',
      `${envScript}\n</head>`
    );

    // Write back to file
    fs.writeFileSync(indexPath, indexContent);
    
    console.log('✅ Environment variables injected successfully');
    console.log('📋 Injected variables:', Object.keys(ENV_VARS));
  } catch (error) {
    console.error('❌ Failed to inject environment variables:', error);
  }
}

// Run the injection
injectEnvVars();
