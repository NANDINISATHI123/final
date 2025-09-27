// For local development only.
// Rename this file to dev-config.js and fill in your keys.
// This file is gitignored to prevent exposing your secret keys.

// --- Google Gemini API Key ---
// Get your key from https://aistudio.google.com/
window.process = {
  env: {
    API_KEY: 'YOUR_GEMINI_API_KEY_HERE'
  }
};

// --- Supabase Project Credentials ---
// Get these from your Supabase project's Settings > API page.
window.SUPABASE_CONFIG = {
  url: 'YOUR_SUPABASE_URL_HERE',
  anonKey: 'YOUR_SUPABASE_ANON_KEY_HERE'
};
