export const profile = {
  name: 'Sachin Gupta',
  role: 'AI/ML Engineer | Software Engineer | Data Science',
  city: 'Jaipur, India',
  email: 'sachinguptadec03@gmail.com',
  github: 'https://github.com/SachinGupta2012',
  linkedin: 'https://www.linkedin.com/in/sachin-gupta-996956256',
}
export const sections = ['Home', 'Projects', 'About', 'Experience', 'Contact']

export type Project = {
  id: string
  title: string
  category: string
  summary: string
  tags: string[]
  metrics: [string, string][]
  stages: [string, string][]
  insight: string
  source: string
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'rag',
    title: 'End-to-End Agentic RAG for Tickets and Documents',
    category: 'AI support systems',
    summary:
      'A support assistant that searches historical tickets and technical documents, then links each answer to its sources.',
    tags: [
      'Python',
      'FastAPI',
      'LangGraph',
      'Qdrant',
      'Groq',
      'Jina',
      'PostgreSQL',
      'React',
      'OpenTelemetry',
      'AWS Lambda',
    ],
    metrics: [
      ['97.4%', 'Precision@5'],
      ['0.971', 'MRR'],
      ['0.754', 'nDCG@5'],
    ],
    stages: [
      [
        'Index',
        'I indexed 3,076 chunks from 63 PDF, DOCX, PPTX, TXT and HTML documents. Source and section metadata let users open the passage behind a citation.',
      ],
      [
        'Retrieve',
        'LangGraph routes questions to tickets, documents or both. Qdrant combines 384-dimensional MiniLM-L6-v2 embeddings and BM25 keyword matches using reciprocal rank fusion (RRF).',
      ],
      [
        'Evaluate',
        'Across 23 LLM-judged queries, hybrid retrieval achieved 97.4% Precision@5, 0.971 MRR and 0.754 nDCG@5. In a separate 15-query human-reviewed pilot, MMR diversification and Jina reranking achieved 77.8% Precision@3.',
      ],
      [
        'Answer',
        'FastAPI and Groq generate answers with clickable citations. Users can replay conversations stored in Neon PostgreSQL for 90 days.',
      ],
    ],
    insight:
      'I set up GitHub Actions to deploy the React and TypeScript frontend to Vercel and two AWS Lambda functions for streaming and background processing. OpenTelemetry and Langfuse provide traces. Two Grafana dashboards and three alert rules track the services.',
    source: profile.github + '/Agentic_RAG_Enterprise_Platform',
    demo: 'https://agentic-rag-enterprise-platform.vercel.app',
  },
  {
    id: 'docs',
    title: 'DocuSense – AI Document Summarizer',
    category: 'LLM fine-tuning',
    summary:
      'A document summarizer with selective OCR, configurable output formats and zero data retention. It runs a fine-tuned Qwen3 model.',
    tags: [
      'Python',
      'PyTorch',
      'Transformers',
      'QLoRA',
      'FastAPI',
      'Next.js',
      'AWS',
      'Docker',
      'GitHub Actions',
    ],
    metrics: [
      ['53.7%', 'Lower validation loss'],
      ['2.27s', 'Warm response'],
      ['107', 'Automated tests'],
    ],
    stages: [
      [
        'Prepare',
        'I selected 41,036 training examples from 356,716 candidates across five datasets. The preprocessing checks found no duplicates, cross-split leakage or sequence-limit violations.',
      ],
      [
        'Train',
        'I fine-tuned Qwen3 with QLoRA on two T4 GPUs. Training 33 million parameters (1.48% of the weights) reduced validation loss from 3.53 to 1.63.',
      ],
      [
        'Compare',
        'On a 500-record benchmark across five datasets, the adapter outperformed the base model by 0.0837 ROUGE-1, 0.0769 ROUGE-2, 0.1062 ROUGE-L and 0.1696 BERTScore.',
      ],
      [
        'Summarize',
        'Next.js accepts PDFs, DOCX files and plain text. FastAPI uses OCR where needed, then sends the text to Qwen3 on Hugging Face ZeroGPU for a paragraph or bullet points.',
      ],
    ],
    insight:
      'I deployed the frontend on Vercel and packaged the FastAPI service with Docker for AWS Lambda, ECR and SAM. GitHub Actions authenticates with AWS OIDC and runs linting, type checks, builds, health checks and 107 automated tests.',
    source: profile.github + '/Text-Summarizer',
    demo: 'https://text-summarizer-six-gold.vercel.app',
  },
  {
    id: 'stocks',
    title: 'Time Series Stock Price Forecasting (LSTM/RNN/GRU)',
    category: 'Time series',
    summary:
      'An interactive dashboard for comparing how three recurrent neural networks forecast stock closing prices.',
    tags: ['Python', 'TensorFlow', 'Keras', 'Streamlit', 'LSTM', 'RNN', 'GRU'],
    metrics: [
      ['1.8%', 'Prediction error'],
      ['5+ years', 'Stock data'],
      ['3', 'Models'],
    ],
    stages: [
      [
        'Prepare',
        'I scaled more than five years of closing prices and built sliding windows of previous trading days.',
      ],
      [
        'Train',
        'I trained SimpleRNN, LSTM and GRU models on price sequences and saved each model with its preprocessing scaler.',
      ],
      [
        'Backtest',
        'The Streamlit dashboard compares observed and predicted prices on the holdout set or the full series.',
      ],
      [
        'Inspect',
        'Users can switch models and inspect residuals, segment errors and RMSE, MAE and MAPE.',
      ],
    ],
    insight:
      'The project recorded 1.8% prediction error on historical data. I included residual plots alongside the headline figure to show where the forecasts missed.',
    source: profile.github + '/Stock-Price-Forecating-using-LSTM-RNN-GRU',
  },
  {
    id: 'voice',
    title: 'Voice-Based Patient Call System',
    category: 'Speech & NLP',
    summary:
      'A voice interface that lets patients ask for help and sends prioritized requests to nurses with the room number attached.',
    tags: [
      'Azure OpenAI',
      'Python',
      'TensorFlow',
      'NLP',
      'React Native',
      'Expo',
      'Node.js',
      'Express',
    ],
    metrics: [['20%', 'Faster response']],
    stages: [
      ['Listen', 'Speech-to-text converts a patient’s spoken request into text.'],
      [
        'Prioritize',
        'Azure OpenAI and NLP analyze the request. AI agents apply priority rules to help flag urgent calls.',
      ],
      [
        'Notify',
        'A React Native app shows nurses incoming requests, room numbers and priority levels in real time.',
      ],
      [
        'Respond',
        'Text-to-speech supports spoken responses. The project also includes an administrative web interface and Node.js services.',
      ],
    ],
    insight:
      'During my Infosys Springboard internship, I worked on data processing and urgency detection for real-time alerts. ML-based prioritization improved response time by 20%.',
    source: profile.github + '/Voice-Based-Patient-Call-System',
  },
  {
    id: 'web',
    title: 'Website RAG Chatbot Using Embeddings',
    category: 'Semantic search',
    summary:
      'A Streamlit chatbot that indexes a website and answers questions using passages retrieved from its pages.',
    tags: ['Python', 'Streamlit', 'FAISS', 'Hugging Face', 'Groq', 'Llama 3.3 70B'],
    metrics: [
      ['1,000', 'Characters per chunk'],
      ['200', 'Character overlap'],
      ['5', 'Exchanges in memory'],
    ],
    stages: [
      [
        'Crawl',
        'The crawler extracts static HTML and can render JavaScript for sites that load their content dynamically.',
      ],
      [
        'Embed',
        'I split text into 1,000-character chunks with 200 characters of overlap. A local all-MiniLM-L6-v2 sentence transformer creates the embeddings.',
      ],
      [
        'Search',
        'FAISS ranks passages by similarity to the question. The index can be saved to disk and loaded again.',
      ],
      [
        'Answer',
        'Groq runs Llama 3.3 70B with the retrieved passages. The chat retains the five most recent exchanges for follow-up questions.',
      ],
    ],
    insight:
      'I separated crawling and indexing from chat so visitors can reuse an existing index. The app asks for a Groq API key to generate answers.',
    source: profile.github + '/Website_Chatbot_Using_Embeddings',
    demo: 'https://web-chatbot-embedding.streamlit.app/',
  },
]

export const skills = [
  ['Languages', 'Python', 'SQL'],
  [
    'AI & machine learning',
    'Machine Learning',
    'Deep Learning',
    'NLP',
    'LLMs',
    'RAG',
    'OCR',
    'Generative AI',
    'Prompt Engineering',
    'Fine-Tuning',
    'MCP',
  ],
  [
    'Frameworks & development',
    'React',
    'FastAPI',
    'Django',
    'PyTorch',
    'TensorFlow',
    'Keras',
    'LangChain',
    'LangGraph',
    'Full Stack',
  ],
  ['Developer tools', 'VS Code', 'Codex', 'Git', 'GitHub Actions', 'CI/CD', 'Docker'],
  [
    'Cloud & observability',
    'AWS EC2',
    'S3',
    'IAM',
    'Lambda',
    'CloudFormation',
    'OpenTelemetry',
    'Grafana',
  ],
  ['Libraries', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
]
export const work = [
  {
    title: 'AI Engineer',
    company: 'Datansh Solutions',
    location: 'Jaipur, India',
    period: 'March 2026 – October 2026',
    points: [
      'I built features for a rental marketplace, a student–university matching platform and a RAG help desk assistant using Python, React, TypeScript, FastAPI and Spring Boot.',
      'I built an OCR pipeline to parse grade sheets and passports, with a limit of three attempts per student to prevent abuse.',
      'I conducted security audits, wrote audit code and implemented role-based access control and protected routes.',
    ],
  },
  {
    title: 'AI Research Intern',
    company: 'Coding Junior',
    location: '',
    period: 'May 2025 – July 2025',
    points: [
      'I compared AI and LLM architectures and wrote reports to guide model recommendations.',
      'I researched trends in coding education and helped develop workshops and tutorials.',
    ],
  },
  {
    title: 'Machine Learning Intern',
    company: 'Infosys Springboard',
    location: '',
    period: 'February 2025 – April 2025',
    points: [
      'I improved response time by 20% with ML-based urgency detection for real-time monitoring and alerts.',
      'I built a voice-based patient call system with Azure OpenAI, NLP, Python and TensorFlow, including speech-to-text and text-to-speech.',
      'I worked with cross-functional teams to define requirements and design data processing and prediction algorithms.',
    ],
  },
]
export const education = [
  {
    school: 'Poornima University',
    location: 'Jaipur, India',
    course: 'B.Tech in Computer Science (AI & Data Science)',
    year: '2026',
    score: '8.0 CGPA',
  },
  {
    school: 'Kendriya Vidyalaya Itarana',
    location: 'Alwar, India',
    course: 'Senior Secondary School (PCM)',
    year: '2021',
    score: '87%',
  },
]
