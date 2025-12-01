# 🎥 Premium Screen Recorder

A beautiful, feature-rich screen recording application built with Next.js. Record your screen, add camera overlay, and capture voice narration - all 100% free and offline!

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ Features

- 🎬 **Screen Recording** - Capture entire screen, specific window, or browser tab
- 📹 **Camera Overlay** - Toggle webcam picture-in-picture (bottom-right corner)
- 🎤 **Microphone Support** - Record voice narration with audio mixing
- ⏸️ **Pause/Resume** - Full control during recording
- 📥 **Instant Download** - Download recordings as WebM format
- 🎨 **Premium UI** - Modern design with glassmorphism and smooth animations
- 🔒 **100% Offline** - Works completely offline after first load
- 🔐 **Privacy First** - All recording happens locally in your browser

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd screen-recording-app

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the app!

## 📖 How to Use

### Recording Your Screen

1. **Navigate to Recorder** - Click "Start Recording" button
2. **Configure Settings** (optional):
   - Toggle **Camera** ON/OFF for picture-in-picture overlay
   - Toggle **Microphone** ON/OFF for voice narration
3. **Start Recording** - Click "Start Recording" button
4. **Browser Permissions** - Allow the following when prompted:
   - ✅ Screen sharing access
   - ✅ Microphone access (if mic is ON)
   - ✅ Camera access (if camera is ON)
   - ✅ "Share system audio" checkbox (optional, for app sounds)
5. **During Recording**:
   - Use **Pause** to temporarily stop recording
   - Use **Stop** to end recording
6. **Download** - Click "Download Video" to save your recording

### 🎤 Audio Recording Tips

- **For Voice Narration**: Keep **Microphone ON** and speak while recording
- **For System Audio**: Check "Share system audio" in browser dialog (may not work on all systems)
- **Best Results**: Use microphone for hackathon pitches, tutorials, and demos

## 🛠️ Built With

- **[Next.js 16](https://nextjs.org/)** - React framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling
- **[Lucide React](https://lucide.dev/)** - Icons
- **MediaRecorder API** - Browser recording
- **Web Audio API** - Audio mixing

## 🎨 Features Breakdown

### Premium UI Design
- Floating particle animations
- Gradient mesh backgrounds
- Glassmorphism effects
- Smooth micro-interactions
- Responsive design (mobile, tablet, desktop)

### Recording Capabilities
- **Video Quality**: 1920x1080 resolution
- **Codec**: VP9 (WebM)
- **Bitrate**: 2.5 Mbps
- **Frame Rate**: 30 FPS
- **Audio**: Mixed microphone + system audio

## 📱 Browser Compatibility

| Browser | Screen Recording | Microphone | Camera | System Audio |
|---------|-----------------|------------|---------|--------------|
| Chrome 90+ | ✅ | ✅ | ✅ | ✅ |
| Edge 90+ | ✅ | ✅ | ✅ | ✅ |
| Firefox 90+ | ✅ | ✅ | ✅ | ⚠️ Limited |
| Safari 14+ | ✅ | ✅ | ✅ | ❌ |

## 🚧 Known Limitations

- System audio may not work on all operating systems (Windows security restrictions)
- Camera preview not shown during recording (appears in final video)
- Output format is WebM only

## 📄 License

This project is free to use for personal and commercial purposes.

## 🙏 Acknowledgments

- Design inspiration from modern SaaS applications
- Built for hackathon presentations and demos

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

**Made with ❤️ for creators, developers, and presenters**
