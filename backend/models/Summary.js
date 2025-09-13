const mongoose = require('mongoose');

const summarySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  completedTasks: [{
    title: String,
    description: String,
    priority: String,
    dueDate: Date,
    completedAt: Date
  }],
  aiSummary: {
    type: String,
    required: true
  },
  taskCount: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

// Index for better query performance
summarySchema.index({ user: 1, date: -1 });

module.exports = mongoose.model('Summary', summarySchema);
