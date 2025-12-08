const mongoose = require('mongoose');

const viewerSettingsSchema = new mongoose.Schema(
  {
    backgroundColor: {
      type: String,
      default: '#ffffff',
    },
    wireframeMode: {
      type: Boolean,
      default: false,
    },
    modelUrl: String,
    materialSettings: {
      color: String,
      metalness: { type: Number, default: 0.5 },
      roughness: { type: Number, default: 0.5 },
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('ViewerSettings', viewerSettingsSchema);
