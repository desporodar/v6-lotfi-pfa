import { GoogleGenerativeAI } from "@google/generative-ai";

// Your API key
const API_KEY = "AIzaSyDf8NUxJ0g3IUbpRnc1ECOj6ipeyuVczBQ";

async function listModels() {
  try {
    console.log('🔍 Listing available models...');
    
    // Initialize the Gemini API client
    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // List available models
    const result = await genAI.listModels();
    const models = result.response.models;
    
    console.log('\n✨ Available Models:');
    models.forEach((model: any) => {
      console.log(`- ${model.name} (${model.supportedGenerationMethods?.join(', ') || 'no generation methods'})`);
    });
    
  } catch (error) {
    console.error('❌ Error listing models:');
    if (error instanceof Error) {
      console.error(error.message);
      if (error.stack) {
        console.error(error.stack);
      }
    } else {
      console.error(error);
    }
  }
}

// Run the function
listModels();
