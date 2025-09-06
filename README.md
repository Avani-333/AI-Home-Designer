# 🏠 AI Home Designer

A full-stack web application that uses AI to help users design and visualize their living spaces with intelligent recommendations and image processing.

## ✨ Features

### 🎨 Frontend Features
- **📱 Mobile-Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **🏠 6 Space Types** - Kitchen, Living Room, Bedroom, Bathroom, Terrace, Balcony
- **🛒 Shopping Cart System** - Add/remove furniture with real-time pricing
- **💾 Save & Share Projects** - Save designs locally and share via URLs
- **🎨 Color Scheme Generator** - 5 curated color palettes for each space
- **💰 Budget Planning Tools** - Three-tier budget recommendations
- **📊 Manual Design Analysis** - Professional tips when AI processing fails

### ⚙️ Backend Features
- **🔍 AI Image Analysis** - Intelligent brightness and contrast detection
- **⚡ Space-Specific Processing** - Customized enhancements for each room type
- **📊 Pixel-Level Analysis** - Advanced image processing with JIMP
- **🛡️ Error Handling** - Comprehensive error management and user-friendly messages
- **📁 File Upload Management** - Secure image upload and processing

## 🚀 Technology Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Frontend** | HTML5, CSS3, JavaScript | User interface & interactions |
| **Backend** | Node.js + Express.js | Web server & API |
| **Image Processing** | JIMP Library | AI image enhancement |
| **File Handling** | Multer | Upload management |
| **Storage** | localStorage + File System | Project & image persistence |

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Setup
1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-home-design
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3005`

## 🎯 How to Use

### Basic Workflow
1. **🏠 Select Space Type** - Choose from 6 room types
2. **🛒 Browse Furniture** - Add items to your cart
3. **📸 Upload Photo** - Let AI analyze and enhance your space
4. **💾 Save Project** - Store your design for later
5. **🔗 Share Design** - Generate shareable links

### Alternative Features (When AI Fails)
- **📊 Manual Analysis** - Learn design principles
- **💡 Professional Tips** - Get expert advice
- **🎨 Color Suggestions** - Explore color schemes
- **💰 Budget Planning** - Plan your expenses

## 📱 Mobile Experience
- **Responsive Grid Layout** - Adapts to any screen size
- **Touch-Optimized Controls** - Easy mobile navigation
- **Fast Loading** - Optimized for mobile data
- **Thumb-Friendly Design** - All buttons sized for mobile use

## 🛠️ API Endpoints

### `POST /api/transform`
Processes uploaded images with AI enhancement
- **Input**: Image file + space type
- **Output**: Enhanced image + recommendations
- **Features**: Brightness analysis, space-specific processing

## 📂 Project Structure

```
ai-home-design/
├── 📄 index.html          # Main frontend (2,200+ lines)
├── ⚙️ server.js           # Backend API (184 lines)
├── 📦 package.json        # Dependencies
├── 📁 uploads/            # Temporary image storage
├── 📁 node_modules/       # Node.js dependencies
└── 📝 README.md           # This file
```

## 🎨 Supported Spaces

| Space | Features | Furniture Items |
|-------|----------|----------------|
| **🍳 Kitchen** | Work triangle optimization | Island, Cabinets, Backsplash |
| **🛋️ Living Room** | Conversation areas | Sectional, Coffee Table, TV Stand |
| **🛏️ Bedroom** | Sleep optimization | Platform Bed, Nightstands, Dresser |
| **🚿 Bathroom** | Spa-like experience | Vanity, Mirror, Storage |
| **🌿 Terrace** | Outdoor living | Dining Set, Planters, Lighting |
| **🪴 Balcony** | Space maximization | Folding Furniture, Vertical Gardens |

## 💡 Design Philosophy

### AI-First Approach
- Intelligent image processing for real room analysis
- Space-specific recommendations based on room type
- Fallback manual tools when AI processing isn't available

### User Experience Focus
- Mobile-first responsive design
- Progressive enhancement
- Graceful degradation when features fail
- Always provide value regardless of technical issues

## 🔧 Development

### Running in Development
```bash
npm start
```

### Key Files to Modify
- **Frontend**: Edit `index.html` for UI changes
- **Backend**: Edit `server.js` for API modifications
- **Styling**: CSS is embedded in `index.html`
- **Dependencies**: Update `package.json` as needed

## 📊 Performance Features
- **Optimized Images** - JIMP processing for faster loading
- **Mobile-First CSS** - Better performance on mobile devices
- **Local Storage** - Instant project loading
- **Background Processing** - Non-blocking AI operations

## 🤝 Contributing
This project was created as an AI-assisted development showcase. Future enhancements could include:
- Database integration for persistent storage
- User authentication system
- Advanced 3D room visualization
- Integration with real furniture store APIs
- Social sharing features

## 👩‍💻 Author
**Avani Pandey** - AI Home Designer Project 2025
- Created with AI assistance
- Full-stack development
- Mobile-responsive design
- Professional-grade user experience

## 📄 License
This project is created for educational and portfolio purposes.

---

**🏠 Transform your space with AI-powered design recommendations!**
