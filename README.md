# KnowledgeGraph AI — Living Company Brain

KnowledgeGraph AI is a high-fidelity, premium mobile and web SaaS application built using **Expo React Native**. It solves the critical enterprise challenge of corporate memory loss (due to employee turnover, outdated wikis, or scattered archives) by dynamically indexing conversations, documents, people, and codebases into an intelligent, interactive Knowledge Graph.

## 🚀 Key Features

* **Sleek Glassmorphic Dark UI**: Premium visual aesthetics styled with vibrant gradients, custom glass borders, and smooth sliding transitions.
* **Interactive Physics-Driven SVG Graph**: Zoomable, draggable node-link map showing relationships between Employees, Projects, Documents, Databases, and APIs. Tap any node to inspect details or run audit paths.
* **ChatGPT-Like AI Copilot**: Ask questions about infrastructure or teams. Receives responses with confidence metrics, citations, employee contacts, and follow-up paths.
* **OCR Document Center**: Upload simulator showing OCR conversion, semantic summaries, tags extraction, and duplicate detection.
* **Meeting Intelligence**: Live voice recording simulator showing waveform audio, real-time transcription, and auto-compiling of action items.
* **Employee Knowledge Profiles**: Detects Single Point of Failure (SPOF) engineers (e.g. only one dev knows a core gateway).
* **Integrations & Settings**: Toggle integrations (Slack, GitHub, Jira) and inspect commit syncing logs. Configure credentials (Neo4j AuraDB, Firebase, Sarvam AI).

---

## 📁 Codebase Directory Structure

All files have been written directly to your workspace:
* [package.json](file:///c:/Users/sjado/OneDrive/Desktop/project/package.json) & [app.json](file:///c:/Users/sjado/OneDrive/Desktop/project/app.json): App packages and configurations.
* [App.js](file:///c:/Users/sjado/OneDrive/Desktop/project/App.js): Root entry point.
* [src/theme/theme.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/theme/theme.js): Custom glassmorphism variables, palettes, and shadows.
* [src/data/mockData.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/data/mockData.js): Corporate database engine featuring SPOF metrics.
* **Reusable UI Components**:
  * [GlassCard.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/components/GlassCard.js): Semi-transparent layout container.
  * [WaveformVisualizer.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/components/WaveformVisualizer.js): Core soundwave generator.
  * [InteractiveGraph.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/components/InteractiveGraph.js): Pan, Zoom, and Verlet-physics SVG Graph engine.
* [src/navigation/AppNavigation.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/navigation/AppNavigation.js): Transition manager, sidebar drawer, and footer tabs.
* **Screens**:
  * [SplashAndAuth.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/SplashAndAuth.js): Authentication (Google, Microsoft, Email).
  * [DashboardScreen.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/DashboardScreen.js): Home view with search and risks.
  * [AIChatScreen.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/AIChatScreen.js): Chat interface with Voice simulator.
  * [DocumentCenterScreen.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/DocumentCenterScreen.js): OCR Uploader.
  * [MeetingIntelScreen.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/MeetingIntelScreen.js): Transcripts generator.
  * [EmployeeProfileScreen.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/EmployeeProfileScreen.js): Personnel list.
  * [ProjectDashboardScreen.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/ProjectDashboardScreen.js): Project metrics.
  * [ConnectedAppsScreen.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/ConnectedAppsScreen.js): Integrations toggle.
  * [AIInsightsScreen.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/AIInsightsScreen.js): Analytical charts.
  * [AdminPanelScreen.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/AdminPanelScreen.js): Governance rules.
  * [NotificationScreen.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/NotificationScreen.js): Risk notifications.
  * [ProfileScreen.js](file:///c:/Users/sjado/OneDrive/Desktop/project/src/screens/ProfileScreen.js): Endpoint config.

---

## 🛠️ Step-by-Step Launch Guide

### 1. Install Dependencies
Navigate to the directory in your local console and install npm packages:
```bash
npm install
```

### 2. Launch Developer Server
To start the metro server and preview the app:
```bash
# Run on web browser (recommended for instant inspection)
npm run web

# Or run on Android emulator / connected device
npm run android

# Or run on iOS simulator
npm run ios
```
*Note: To preview on your physical phone, install the **Expo Go** app from the Google Play / iOS App Store and scan the QR code displayed in your terminal.*

---

## 📦 Compiling to Standalone Android APK

To generate a standalone APK that can be side-loaded onto physical Android devices:

### 1. Set Up EAS CLI
Install the Expo Application Services (EAS) CLI globally:
```bash
npm install -g eas-cli
```

### 2. Log In to Expo Account
Log in to your Expo developer account (create one at [expo.dev](https://expo.dev) if needed):
```bash
eas login
```

### 3. Initialize EAS Project
Configure your local project with your EAS credentials:
```bash
eas project:init
```

### 4. Create Build Configurations (`eas.json`)
Run the configuration setup command, which will automatically create an `eas.json` file in your root:
```bash
eas build:configure
```
Ensure your `eas.json` contains a `preview` profile targeting APK outputs:
```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {}
  }
}
```

### 5. Start the APK Build Process
Run the build command:
```bash
eas build -p android --profile preview
```
*The EAS CLI will bundle your assets, sign the build configurations, and queue the compilation in the cloud. Once completed, a download URL pointing to the final `.apk` file will be generated. You can scan the final QR code on your phone to install the APK directly!*
