# 📊 Ad Metrics Visualization Dashboard

A modern, real-time dashboard for visualizing ad performance metrics including CTR, impressions, fill rate, and revenue. Built with React, TypeScript, and Recharts, featuring a sleek Netflix-inspired dark theme and live WebSocket integration.

![Dashboard Preview](./screenshots/dashboard.png)
*Screenshot placeholder - Add your dashboard screenshot here*

## ✨ Features

- **Real-Time Data Updates**: WebSocket connection to `ws://localhost:8080` for live metric streaming
- **Intelligent Fallback Mode**: Automatically switches to demo mode with realistic dummy data if WebSocket server is unavailable
- **Interactive Visualizations**:
  - Line chart for Click-Through Rate (CTR) tracking
  - Bar chart for impressions over time
  - Circular gauge widget for fill rate monitoring
  - Real-time metric cards with trend indicators
- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Dark Theme UI**: Netflix-inspired dark theme with smooth animations and gradients
- **Type-Safe**: Built with TypeScript for enhanced code quality and developer experience
- **Modular Architecture**: Clean, maintainable component structure

## 🛠️ Tech Stack

- **Framework**: React 18.2
- **Language**: TypeScript 5.2
- **Build Tool**: Vite 5.0
- **Charts**: Recharts 2.10
- **Styling**: CSS3 with modern features (Grid, Flexbox, Animations)
- **WebSocket**: Native WebSocket API
- **Development**: ESLint for code quality

## 📁 Project Structure

```
Ad-Metrics-Visualization/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx         # Main dashboard container
│   │   ├── Dashboard.css         # Dashboard styles
│   │   ├── MetricCard.tsx        # Individual metric card component
│   │   ├── MetricCard.css        # Metric card styles
│   │   ├── CTRChart.tsx          # CTR line chart component
│   │   ├── CTRChart.css          # CTR chart styles
│   │   ├── ImpressionsChart.tsx  # Impressions bar chart
│   │   ├── ImpressionsChart.css  # Impressions chart styles
│   │   ├── FillRateWidget.tsx    # Fill rate gauge widget
│   │   └── FillRateWidget.css    # Fill rate widget styles
│   ├── hooks/
│   │   └── useWebSocket.ts       # Custom WebSocket hook with fallback
│   ├── types/
│   │   └── metrics.ts            # TypeScript type definitions
│   ├── App.tsx                   # Root application component
│   ├── App.css                   # Global styles
│   └── main.tsx                  # Application entry point
├── index.html                    # HTML template
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts               # Vite configuration
└── README.md                     # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Silicon-beep/Ad-Metrics-Visualization.git
   cd Ad-Metrics-Visualization
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Optional: WebSocket Server Setup

The dashboard automatically falls back to demo mode if no WebSocket server is running. To connect to a real WebSocket server:

1. Set up a WebSocket server listening on `ws://localhost:8080`
2. Send messages in the following format:
   ```json
   {
     "type": "metrics",
     "data": {
       "timestamp": 1234567890000,
       "ctr": 4.5,
       "impressions": 7500,
       "fillRate": 85.3,
       "revenue": 450
     }
   }
   ```

**Example WebSocket Server** (Node.js):
```javascript
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('Client connected');
  
  // Send data every 3 seconds
  const interval = setInterval(() => {
    const metrics = {
      type: 'metrics',
      data: {
        timestamp: Date.now(),
        ctr: Math.random() * 5 + 2,
        impressions: Math.floor(Math.random() * 10000) + 5000,
        fillRate: Math.random() * 20 + 75,
        revenue: Math.random() * 500 + 200
      }
    };
    ws.send(JSON.stringify(metrics));
  }, 3000);

  ws.on('close', () => {
    console.log('Client disconnected');
    clearInterval(interval);
  });
});

console.log('WebSocket server running on ws://localhost:8080');
```

## 📸 Screenshots

### Main Dashboard
![Main Dashboard](./screenshots/dashboard-full.png)
*Full dashboard view showing all metrics and charts*

### Metric Cards
![Metric Cards](./screenshots/metric-cards.png)
*Real-time metric cards with trend indicators*

### Charts View
![Charts View](./screenshots/charts.png)
*CTR line chart and impressions bar chart*

### Mobile View
![Mobile View](./screenshots/mobile.png)
*Responsive design on mobile devices*

## 🎨 Key Features Explained

### WebSocket Integration with Fallback
The dashboard intelligently handles WebSocket connections:
- Attempts to connect to `ws://localhost:8080` on mount
- If connection fails or times out after 3 seconds, switches to demo mode
- Generates realistic dummy data every 3 seconds in demo mode
- Shows connection status in the sidebar (Live/Demo/Connecting)

### Responsive Design
- **Desktop**: Full sidebar with navigation and large charts
- **Tablet**: Compact sidebar with icon-only navigation
- **Mobile**: Hidden sidebar, single-column layout

### Real-Time Updates
- Maintains a rolling history of the last 20 data points
- Smooth chart animations and transitions
- Auto-formatted timestamps for easy reading

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## 🌟 Future Improvements

- [ ] Add data export functionality (CSV/JSON)
- [ ] Implement date range selector for historical data
- [ ] Add more chart types (area charts, pie charts)
- [ ] Create comparison views for multiple time periods
- [ ] Implement user authentication and personalized dashboards
- [ ] Add real-time alerts and notifications for threshold breaches
- [ ] Integrate with popular ad platforms (Google Ads, Facebook Ads)
- [ ] Add dark/light theme toggle
- [ ] Implement data filtering and segmentation
- [ ] Add unit and integration tests
- [ ] Create admin panel for configuration
- [ ] Add multi-language support (i18n)
- [ ] Implement advanced analytics (forecasting, trends)
- [ ] Add collaborative features (sharing, comments)
- [ ] Create mobile app version (React Native)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Silicon-beep**
- GitHub: [@Silicon-beep](https://github.com/Silicon-beep)

## 🙏 Acknowledgments

- Design inspiration from Netflix's UI/UX
- Recharts library for beautiful, responsive charts
- React and TypeScript communities for excellent documentation

---

**Built with ❤️ using React + TypeScript + Vite**
