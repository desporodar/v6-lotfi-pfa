const { GoogleGenerativeAI } = require('@google/generative-ai');

// Your API key
const API_KEY = "AIzaSyDf8NUxJ0g3IUbpRnc1ECOj6ipeyuVczBQ";

async function listModels() {
  try {
    console.log('🔍 Listing available models...');
    
    // Initialize the Gemini API client
    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // List available models
    const modelList = await genAI.listModels();
    const models = modelList.response.models;
    
    console.log('\n✨ Available Models:');
    models.forEach(model => {
      console.log(`- ${model.name} (${model.supportedGenerationMethods?.join(', ') || 'no generation methods'})`);
    });
    
  } catch (error) {
    console.error('❌ Error listing models:', error);
  }
}

// Run the function
listModels();
