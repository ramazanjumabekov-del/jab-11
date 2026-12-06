"author": "Жумабеков Рамазан",
  "main": "electron/main.cjs",
  "build": {
    "appId": "com.ramazan.webrtc.interview",
    "productName": "WebRTC Interview - Ramazan",
    "directories": {
      "output": "release"
    },
    "files": [
      "docs/**/*",
      "electron/**/*"
    ],
    "win": {
      "target": "nsis"
    },
    "nsis": {
      "oneClick": false,
      "allowToChangeInstallationDirectory": true
    }
  }
