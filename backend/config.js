module.exports = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb+srv://tewatiajyoti983_db_user:Jyoti%401710@cluster0.lcas6pt.mongodb.net/todoapp?retryWrites=true&w=majority&appName=Cluster0',
  JWT_SECRET: process.env.JWT_SECRET || 'your_jwt_secret_key_here_change_this_in_production',
  GROQ_API_KEY: process.env.GROQ_API_KEY || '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',
  NODE_ENV: process.env.NODE_ENV || 'development'
};
