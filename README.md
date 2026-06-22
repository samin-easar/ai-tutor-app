**AI Tutor — GenAI Professional Web Application**

---

The AI Tutor platform is a professional, high-performance web application engineered from scratch using modern full-stack web technologies. It provides students and scholars with an immersive, context-aware educational chat workspace driven directly by Google's generative models. The application features secure cryptographic authentication, robust session state management, isolated persistent conversation channels, a dynamic multi-column dashboard panel, live async query pipelines, and a high-contrast dark/light mood toggle interface designed to mimic developer documentation hubs and code dashboards.

## **TARGET AUDIENCE**

- **Primary Audience:** Course instructors, technical evaluators, and university faculty looking to assess full-stack programming, API integration pipelines, and secure data handling capabilities.

- **Secondary Audience:** Academic peers, open-source project collaborators, and students looking for an intuitive utility to streamline complex conceptual studies in engineering, science, and computer logic.

## **CONTENT**

The platform organizes its information architectures seamlessly to ensure professional presentation, navigation speed, and strict security compliance:

- **Gateway Entry (index.ejs):** Provides a clean, engaging introductory screen detailing core capabilities, dynamic learning badges, real-time availability metrics, and prominent action switches to enter auth streams.

- **Authentication Modules (signup.ejs & login.ejs):** Secure portal screens handling inputs cleanly, providing inline password visibility toggles, and presenting explicit single sign-on mockup integrations for alternative identity flows.

- **Master Workspace Console (dashboard.ejs):** Acts as the post-login landing command deck. Features dynamic customized username welcomes, split quick-action cards, responsive topic pill tags, and interactive inspirational learning metrics.

- **Live Chat Workspace (tutor.ejs):** The core live instructional interface rendering structured scrollable communication streams, markdown formatting adapters, contextual fallback bubbles, and an inline asynchronous message delivery action field.

- **Persisted Log Vault (history.ejs):** Renders sequential matrices tracking all active conversation histories, localized timestamp parameters, direct workspace entry anchors, and individual conversation node data-purge utilities.

- **Identity Matrix Card (profile.ejs):** Displays clean tabular matrices showcasing user registry meta-data, account tiered authorization details, and platform registration timelines.

- **Global Error Handler (error.ejs):** Catch-all diagnostic node cleanly isolating system page discrepancies or missing workspace route exceptions.

## **DESIGN**

The application utilizes a sophisticated "dark tech" theme blended with professional minimalist structures to protect users from eye strain during extended study sessions.

- **Dark Mode Theme Mappings:** Main Canvas Background (#040610), Component Card Surfaces (#0a0e22), Translucent Frost Glass Layers (rgba(14, 20, 44, 0.6)), Primary Accent Key (#6322ef - Deep Royal Purple), and Secondary Highlights (#00d4ff - Neon Cyber Blue).

- **Light Mode Theme Mappings:** Main Canvas Background (#f4f5f9), Component Card Surfaces (#ffffff), Frost Glass Layers (rgba(255, 255, 255, 0.75)), and Deep Midnight Charcoal Typography (#111528) maintaining sharp accessibility contrast thresholds.

- **Visual Hierarchy:** Implemented using fluid CSS Flexbox containers, media grid breakpoints, distinct sizing shifts (4rem for major title elements), glowing border accent matrices, and custom floating visual micro-animations.

## **INTERACTIVITY**

- **Immediate Flicker-Free Theme Toggler:** Intercepts incoming requests inside the `<head>` wrapper prior to initial browser DOM paints to evaluate local storage choices, instantly shifting token mapping layouts.

- **Dynamic Quick Topics Pipeline:** Converts static grid subject labels into active routing context triggers, allowing immediate injection of custom search matrices straight into the live chat prompt channel.

- **Asynchronous Message Processing:** Employs async fetch interfaces to append user text strings instantly to viewports while updating active browser history states smoothly without full page reloads.

- **Masked Security Input Modulators:** Native JavaScript toggles updating field attributes instantly to reveal or conceal character code strings inside password structures.

## **WIREFRAME DESIGN & REFERENCES**

The visual layouts are mapped out across computer-aided visual blueprints included within the project repository under the following file names:1-Home, 2-Sign Up, 3-Log In, 4-Dashboard, 5-AI Tutor Page, 6-Chat History Page, 7-Profile page .

![Wireframe](public/wireframe.png)

## **INTERACTION & FUNCTIONALITY**

The execution runtime engine is fully driven by `public/js/main.js` and contains these automated systems:

- **`initThemeToggleEngine()`:** Listens for clicks on any `.globalThemeToggler` element. Toggles the root `data-theme` attribute between `dark` and `light`, flushes state text configurations dynamically, and saves selections inside browser memory (`localStorage.setItem("tutor-theme")`).

- **`initLiveChatEngine()`:** Intercepts text submissions via `event.preventDefault()`. Evaluates parameters, appends a temporary animated loading state indicator bubble, sends payloads to backend routes, and pushes final response blocks back to scroll viewports.

- **`initTopicPillsEngine()`:** Binds click handlers to topic pills. When a pill is selected, it encodes the subject query parameters securely and shifts browser routes to initialize the chat interface instantly.

- **`togglePasswordVisibility()`:** Inspects target text inputs, shifting field types between `password` and `text` properties while swapping structural font icons dynamically.

## **TECHNICAL OVERVIEW**

- **Backend Architecture:** Node.js, Express.js Server Runtime

- **Database Management Layer:** MongoDB Atlas (Cloud Cluster Optimization)

- **Object Mapping Layer:** Mongoose Schemas & Data Pipelines

- **Core API Integration:** Google GenAI Unified Client SDK

- **View Presentation Layer:** EJS Template Framework Components

- **Cryptographic Layer:** Bcryptjs (Salted Password Encrypted Hashing)

- **Session Memory State:** Express-Session Cookie Management Middleware

- **Styling Framework:** Native CSS Custom Properties & Responsive Flexbox

- **External Resource Links:** FontAwesome Icon Library Portal via secure CDN

## DETAILED DATABASE SCHEMA SPECIFICATIONS

### 1. User Document Collection Schema

````javascript
{
  username: { type: String, required: true, unique: true, trim: true },
  email:    { type: String, required: true, unique: true, trim: true, lowercase: true },
  password: { type: String, required: true },
  createdAt:{ type: Date,   default: Date.now }
}```

###2. Chat Conversation Vault Schema

{
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title:     { type: String, required: true, default: 'New Conversation' },
  messages:  [
    {
      sender:    { type: String, enum: ['user', 'ai'], required: true },
      text:      { type: String, required: true },
      timestamp: { type: Date,   default: Date.now }
    }
  ],
  updatedAt: { type: Date,   default: Date.now }
}

## **CORE FEATURES DEVELOPED**

1. Flicker-Free Dark/Light Theme Switching Engine: Integrates a client-side theme engine that reads localStorage before the page paints to eliminate white-screen flashing.

2. Secure Pass-Hash Identity Management: Implements full backend authorization workflows utilizing bcryptjs password salting and hashing alongside express-session token management.

3. Context-Aware Educational Conversations: Built around the new, official @google/genai client library utilizing the high-performance gemini-2.5-flash model engine to preserve multi-turn history.

4. Isolate Route Protection Middleware: Employs modular protectRoute controller logic applied exclusively to secure sub-routes. This ensures external users land cleanly on the Home landing page on any new device.

5. Dynamic Data Filtering & Topic Injection: Seamlessly bridges dashboard topic quick-actions to the live conversation prompt engine via URI query param parsers.

## **INTEGRATED API IDENTITY**

- API Brand Name: Google AI Studio GenAI Service Platform

- SDK Module Name: Official @google/genai Unified Client Library Node Module

- Model Model Name: gemini-2.5-flash


## **PROCEDURE TO RUN THE APP INFRASTRUCTURE**

- Clone the Repository Workspace: Deposit all structural code configuration files inside your local project path directory (ai-tutor-app/).

- Install Application Dependencies: Fire up your local terminal prompt inside the project folder root and run: npm install

- Configure Environment Control Variables: Create a blank .env configuration file directly inside the folder root path and supply valid parameter properties:
1. PORT=3000
2. MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/ai_tutor_db
3. SESSION_SECRET=your_custom_long_cryptographic_secret_string_here
4. GEMINI_API_KEY=your_actual_AQ_or_AIza_google_studio_signature_key

- Initialize Cloud Access Approvals: Ensure your MongoDB Atlas project network access is configured to allow inbound connection targets from anywhere (0.0.0.0/0) so dynamic execution nodes communicate safely.

- Fire Up App Runtime Engine: Start the application server locally by executing: npm start

- Access Local Viewport Portal: Open any active web browser software and enter the target directory address: http://localhost:3000

- Deployed Web App URL: Look at the top left corner of your Render web service window right under your project title—Render provides a public URL that looks like https://ai-tutor-app-cs2g.onrender.com.

## **EXTERNAL RESOURCES**

- GitHub Pages Documentation: https://docs.github.com/en/pages

- FontAwesome Icon Library Portal: https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css

- Google AI Developer Portal Documentation: https://ai.google.dev/gemini-api/docs

- Mongoose ODM Documentation Matrix: https://mongoosejs.com/docs/guide.html

- Render.com Hosting Infrastructure Deploy Guides: https://render.com/docs
````
