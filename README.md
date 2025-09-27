# CivicLens: Report, Track, Resolve

CivicLens is a modern, responsive web application designed to empower citizens by providing a direct channel to report civic issues to local authorities. From potholes and broken streetlights to illegal dumping, users can quickly submit reports with photos and precise locations. Administrators have access to a comprehensive dashboard to manage, track, and resolve these issues efficiently.

The application leverages AI to provide insights, check for duplicate reports, and estimate resolution times, creating a smarter and more transparent civic engagement process.

## ✨ Key Features

- **📱 User-Friendly Reporting**: Citizens can easily submit detailed reports with categories, descriptions, images, and geolocation.
- **🗺️ Interactive Live Map**: View all reported issues on a real-time map, color-coded by their current status.
- **📊 Citizen Dashboard**: Users can track the status of their submitted reports from "Pending" to "Resolved".
- **⚙️ Admin Management Dashboard**: A powerful interface for administrators to view all reports, update their status, assign workers, and add internal notes.
- **🧠 AI-Powered Insights**:
  - **Overall Analysis**: Admins can get an AI-generated summary of all reports, highlighting urgent issues and common themes.
  - **Duplicate Detection**: AI checks for potentially duplicate reports during submission to reduce redundancy.
  - **Estimated Time to Resolution (ETR)**: Users receive an AI-based estimate for how long an issue might take to resolve.
  - **AI Geocoding**: Converts user-entered addresses into precise map coordinates.
- **🎨 Responsive & Themed**: A clean, mobile-first design with both light and dark modes for a comfortable viewing experience on any device.
- **🔔 Real-time Updates**: The live map and report lists update in real-time as new issues are submitted or statuses are changed.

## 🚀 Tech Stack

- **Frontend**: React, JavaScript (ESM), Tailwind CSS
- **Backend & Database**: Supabase (PostgreSQL, Auth, Storage)
- **AI Integration**: Google Gemini API (`@google/genai`)
- **Mapping**: Leaflet.js & Leaflet.markercluster

## 🏁 Getting Started

### Prerequisites

You need a simple local web server to run the project. If you have Node.js installed, you can use the `serve` package.

- [Node.js](https://nodejs.org/) (which includes `npx`)

### API Key Configuration

Before running the application, you need to configure API keys for **Supabase** and the **Google Gemini API**. Please follow the specific instructions in the "Running Locally" and "Deployment to Netlify" sections below.

- **Supabase Keys:** You will need your Project URL and public anon key from your Supabase project's **Settings > API** page.
- **Google Gemini API Key:** You can obtain an API key from [Google AI Studio](https://aistudio.google.com/).

## 💻 Running Locally

The application is designed to run without a complex build setup.

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/your-username/civic-lens.git
    cd civic-lens
    ```

2.  **Configure API Keys for Local Development**

    a. In the project root, find the file `dev-config.example.js`.

    b. **Rename** or **copy** this file to `dev-config.js`.

    c. Open `dev-config.js` and replace the placeholder values with your actual keys from Supabase and Google AI Studio.
       ```javascript
       // dev-config.js
       
       // --- Google Gemini API Key ---
       window.process = {
         env: {
           API_KEY: 'PASTE_YOUR_GEMINI_API_KEY_HERE'
         }
       };
       
       // --- Supabase Project Credentials ---
       window.SUPABASE_CONFIG = {
         url: 'PASTE_YOUR_SUPABASE_URL_HERE',
         anonKey: 'PASTE_YOUR_SUPABASE_ANON_KEY_HERE'
       };
       ```
    **IMPORTANT:** The `dev-config.js` file is already listed in `.gitignore` to prevent you from accidentally committing your secret keys.

3.  **Enable the Local Config Script**
    Open `index.html` and uncomment the script tag for `dev-config.js`. This will load your local API keys.
    ```html
    <!-- index.html -->
    <body>
      <div id="root"></div>
      
      <!-- 
        UNCOMMENT THE SCRIPT TAG BELOW FOR LOCAL DEVELOPMENT.
        This file allows you to set your API keys locally.
        See dev-config.example.js and README.md for more info.
      -->
      <script src="dev-config.js"></script>
      
      <script type="module" src="index.js"></script>
    </body>
    ```
    **Note:** Remember to comment this line out again before deployment. For Netlify deployment, this line should remain commented.

4.  **Run the Local Server**
    Navigate to the project's root directory in your terminal and run a simple local server.
    ```bash
    npx serve
    ```
    This will serve the files, usually at `http://localhost:3000`.

## 🚀 Deployment to Netlify

Deploying this application is simple, but requires a few mandatory configuration steps to handle API keys securely and prevent common errors.

### Step 1: Create `netlify.toml` (Fixes 404 Errors)

This file is critical. It tells Netlify how to deploy your site and fixes "Page Not Found" errors.

1.  In the root of your project, create a file named `netlify.toml`.
2.  Paste this exact content into it:
    ```toml
    [build]
      # Tell Netlify to serve files from the root of your project
      publish = "."
    
    # Redirect all routes to index.html (SPA fix)
    [[redirects]]
      from = "/*"
      to = "/index.html"
      status = 200
    ```

### Step 2: Deploy to Netlify

You can now deploy your project. The recommended way is to connect a Git repository, but Drag and Drop also works. Ensure your `netlify.toml` file is included.

### Step 3: Configure API Keys in the Netlify Dashboard

After your site is created on Netlify, you must configure your secret keys.

1.  **Add Environment Variables**
    Go to **Site Settings → Build & deploy → Environment → Environment variables** and click **Create variables**. Add the following three:
    -   `API_KEY`: Your Google Gemini API key.
    -   `SUPABASE_URL`: Your Supabase project URL.
    -   `SUPABASE_ANON_KEY`: Your Supabase anon key.

2.  **Inject Variables into Your App (Snippet Injection)**
    This securely passes your keys from Netlify's backend to your frontend code.
    Go to **Site Settings → Build & deploy → Post processing → Snippet injection**. Click **Add snippet** and configure it as follows:
    -   **Insert before `</head>`**
    -   Paste this code into the **HTML** box:
        ```html
        <script>
          window.process = {
            env: {
              API_KEY: "{{env.API_KEY}}"
            }
          };
        
          window.SUPABASE_CONFIG = {
            url: "{{env.SUPABASE_URL}}",
            anonKey: "{{env.SUPABASE_ANON_KEY}}"
          };
        </script>
        ```

### Step 4: Re-deploy

Go to the "Deploys" tab for your site and trigger a new deploy to apply the environment variables and snippet. Your site should now be live and fully functional.


## 📁 Project Structure
```
.
├── components/         # Reusable React components
│   ├── ui/             # Generic UI components (Button, Card, Input)
│   └── ...
├── pages/              # Top-level page components for each view
├── services/           # API logic, database interactions, and AI calls
├── supabase/           # Supabase client configuration
├── index.html          # The main HTML entry point
├── index.js            # The main React application entry point
├── App.js              # Root component with routing logic
├── types.js            # Core type definitions (as const objects)
├── netlify.toml        # Netlify deployment configuration
└── README.md           # This file
```

## License

This project is licensed under the MIT License.