import { ResponseRule } from '../types';

const responseRules: ResponseRule[] = [
  {
    pattern: 'hello|hi|hey|greetings',
    responses: [
      "Hello! How can I assist you today?",
      "Hi there! What can I help you with?",
      "Hey! I'm here to chat with you.",
      "Greetings! How may I help you?"
    ]
  },
  {
    pattern: 'how are you|how do you feel',
    responses: [
      "I'm functioning perfectly, thank you for asking!",
      "I'm doing great! Ready to help you with anything.",
      "All systems operational! How about you?",
      "I'm excellent! Always here to assist."
    ]
  },
  {
    pattern: 'what is your name|who are you',
    responses: [
      "I'm your AI assistant, powered by advanced frontend technology.",
      "You can call me Assistant. I'm here to help you!",
      "I'm a helpful AI chatbot running entirely in your browser.",
      "I'm your virtual assistant, ready to answer your questions."
    ]
  },
  {
    pattern: 'joke|funny|laugh',
    responses: [
      "Why don't scientists trust atoms? Because they make up everything!",
      "I told my computer I needed a break, and it said 'No problem, I'll go to sleep!'",
      "Why do programmers prefer dark mode? Because light attracts bugs!",
      "What's a computer's favorite snack? Microchips!"
    ]
  },
  {
    pattern: 'weather|temperature|forecast',
    responses: [
      "I don't have access to real-time weather data, but I hope it's sunny where you are!",
      "Weather information requires external APIs, but I'm here to chat about anything else!",
      "I can't check the weather, but I'm always here to brighten your day!"
    ]
  },
  {
    pattern: 'help|what can you do|capabilities',
    responses: [
      "I can chat with you, tell jokes, answer questions, and provide information on various topics. What would you like to know?",
      "I'm here to have conversations, share information, and assist with general questions. Feel free to ask me anything!",
      "I can engage in friendly conversation, share knowledge, and help you explore different topics. What interests you?"
    ]
  },
  {
    pattern: 'bye|goodbye|see you|farewell',
    responses: [
      "Goodbye! It was great chatting with you. Come back anytime!",
      "See you later! Feel free to return whenever you need assistance.",
      "Farewell! I'm always here when you need me.",
      "Bye! Have a wonderful day and visit again soon!"
    ]
  },
  {
    pattern: 'thank|thanks|appreciate',
    responses: [
      "You're very welcome! I'm happy to help.",
      "My pleasure! Is there anything else I can assist you with?",
      "You're welcome! I'm always here to help.",
      "No problem at all! What else would you like to know?"
    ]
  },
  {
    pattern: 'python|programming|code',
    responses: [
      "While I can't execute Python code in the browser, I can discuss programming concepts and help you understand coding principles!",
      "I'm great at talking about programming! What specific topic interests you?",
      "Programming is fascinating! What would you like to discuss - algorithms, data structures, or something else?"
    ]
  },
  {
    pattern: 'react|frontend|web development',
    responses: [
      "React is amazing! I'm actually built with React, TypeScript, and Tailwind CSS. Pretty cool, right?",
      "Web development is my specialty! I'm a React app running entirely in your browser.",
      "I love talking about frontend development! React makes building interfaces like me possible."
    ]
  }
];

export const getBotResponse = (userMessage: string): string => {
  const message = userMessage.toLowerCase().trim();
  
  // Try to match patterns
  for (const rule of responseRules) {
    const regex = new RegExp(rule.pattern, 'i');
    if (regex.test(message)) {
      const responses = rule.responses;
      return responses[Math.floor(Math.random() * responses.length)];
    }
  }
  
  // Check for keywords as fallback
  const keywordResponses: { [key: string]: string[] } = {
    'time': [
      "I don't have access to real-time data, but time flies when you're having a good conversation!",
      "Time is relative, especially when you're chatting with me!"
    ],
    'date': [
      "I can't access the current date, but every day is a good day to learn something new!",
      "Dates are important, but our conversation is timeless!"
    ],
    'ai': [
      "Yes, I'm an AI! I'm designed to help and chat with you.",
      "I'm an AI assistant, here to make your day better!"
    ],
    'robot': [
      "You could call me a robot, but I prefer 'digital assistant'!",
      "I'm more of a sophisticated program than a traditional robot!"
    ]
  };
  
  for (const [keyword, responses] of Object.entries(keywordResponses)) {
    if (message.includes(keyword)) {
      return responses[Math.floor(Math.random() * responses.length)];
    }
  }
  
  // Default fallback responses
  const fallbackResponses = [
    "That's interesting! Could you tell me more about that?",
    "I'm still learning about that topic. Could you rephrase or ask something else?",
    "That's a great question! While I don't have specific information on that, I'm here to chat about many other topics.",
    "I'm not sure how to respond to that, but I'm always eager to learn! What else would you like to discuss?",
    "Hmm, that's beyond my current knowledge. Is there something else I can help you with?"
  ];
  
  return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
};