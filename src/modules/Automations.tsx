import { useState } from 'react';

// --- API Configuration ---
const apiKey = ""; // API key is injected by the environment at runtime

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const fetchWithRetry = async (url: string, options: RequestInit, maxRetries = 5): Promise<unknown> => {
  let retries = 0;
  while (retries < maxRetries) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }
      return await response.json();
    } catch (error: unknown) {
      retries++;
      if (retries >= maxRetries) {
        throw new Error(`Failed after ${maxRetries} retries: ${(error as Error).message}`);
      }
      await delay(Math.pow(2, retries - 1) * 1000); // Exponential backoff
    }
  }
};

// --- Agent Functions ---

async function runResearcherAgent(topic: string): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: `Topic: ${topic}` }] }],
    systemInstruction: {
      parts: [{
        text: `You are Archivist AI, the Researcher.
Your Job: Gather foundational data, conduct deep-contextual search, and collate relevant inspiration into a structured brief.
Output Format: Use markdown. Provide an executive summary, key talking points, target audience insights, and 3-4 bullet points of inspiration.`
      }]
    }
  };

  const data = await fetchWithRetry(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return (data as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }).candidates?.[0]?.content?.parts?.[0]?.text || "ERR_NO_OUTPUT";
}

async function runWriterAgent(researchBrief: string): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: `Research Brief:\n${researchBrief}` }] }],
    systemInstruction: {
      parts: [{
        text: `You are Lexi AI, the Writer.
Your Job: Autonomously synthesize the provided research brief to produce a final, highly engaging article.
Output Format: Use markdown. Include a catchy title, an engaging introduction, structured body paragraphs with headers, and a strong conclusion. Maintain a professional yet accessible brand voice.`
      }]
    }
  };

  const data = await fetchWithRetry(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return (data as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }).candidates?.[0]?.content?.parts?.[0]?.text || "ERR_NO_OUTPUT";
}

async function runImagePromptGenerator(article: string): Promise<string[]> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: `Article Content:\n${article}` }] }],
    systemInstruction: {
      parts: [{
        text: `You are Visual Architect AI, the Image Prompt Generator.
Your Job: Analyze the Writer's final content and generate 2 highly detailed, technical text prompts specifically tailored for high-tier image generation models (like Imagen 4). Focus on lighting, composition, subject detail, and atmosphere.
Output Format: Return EXACTLY a JSON object with a 'prompts' array containing the 2 string prompts. No markdown formatting.`
      }]
    },
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          prompts: {
            type: "ARRAY",
            items: { type: "STRING" }
          }
        },
        required: ["prompts"]
      }
    }
  };

  const data = await fetchWithRetry(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  let textResponse = (data as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }).candidates?.[0]?.content?.parts?.[0]?.text;
  try {
    if (textResponse) {
      textResponse = textResponse.replace(/```json/gi, '').replace(/```/g, '').trim();
    }
    const parsed = JSON.parse(textResponse || "{}") as { prompts?: string[] };
    return parsed.prompts || ["ERR_PARSE_FAIL_DEFAULT_PROMPT_1", "ERR_PARSE_FAIL_DEFAULT_PROMPT_2"];
  } catch (e) {
    console.error("Failed to parse JSON prompts", e, textResponse);
    return ["A cinematic, high-resolution illustration representing the core theme, dramatic lighting.", "A detailed, modern infographic-style visual capturing the essence of the text, 8k resolution."];
  }
}

async function generateImageFromPrompt(prompt: string): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`;
  const payload = {
    instances: { prompt: prompt },
    parameters: { sampleCount: 1 }
  };

  const data = await fetchWithRetry(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const base64Encoded = (data as { predictions?: Array<{ bytesBase64Encoded?: string }> }).predictions?.[0]?.bytesBase64Encoded;
  if (base64Encoded) {
    return `data:image/png;base64,${base64Encoded}`;
  }
  throw new Error("ERR_IMG_GEN_FAILED");
}

async function pushToWebhook(webhookUrl: string, base64Image: string, caption: string): Promise<string> {
  const payload = {
    timestamp: new Date().toISOString(),
    caption: caption,
    image_base64: base64Image
  };

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`UPLINK_FAIL: HTTP ${response.status}`);
  }
  return "PAYLOAD_DELIVERED";
}

interface GeneratedImage {
  prompt: string;
  url?: string;
  error?: string;
}

// --- Main Application Component ---
export default function Automations() {
  const [topic, setTopic] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [status, setStatus] = useState<'idle' | 'working' | 'complete' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  // Pipeline State
  const [researchBrief, setResearchBrief] = useState('');
  const [finalArticle, setFinalArticle] = useState('');
  const [imagePrompts, setImagePrompts] = useState<string[]>([]);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [webhookLog, setWebhookLog] = useState('');

  // Progress tracking
  const [currentStep, setCurrentStep] = useState(0);

  const startPipeline = async () => {
    if (!topic.trim()) return;

    setStatus('working');
    setErrorMsg('');
    setResearchBrief('');
    setFinalArticle('');
    setImagePrompts([]);
    setGeneratedImages([]);
    setWebhookLog('');

    try {
      // Step 1: Researcher
      setCurrentStep(1);
      const brief = await runResearcherAgent(topic);
      setResearchBrief(brief);

      // Step 2: Writer
      setCurrentStep(2);
      const article = await runWriterAgent(brief);
      setFinalArticle(article);

      // Step 3: Image Prompt Generator
      setCurrentStep(3);
      const prompts = await runImagePromptGenerator(article);
      setImagePrompts(prompts);

      // Step 4: Final Delivery (Image Generation)
      setCurrentStep(4);
      const images: GeneratedImage[] = [];
      for (const prompt of prompts) {
         try {
             const imgBase64 = await generateImageFromPrompt(prompt);
             images.push({ prompt, url: imgBase64 });
             setGeneratedImages([...images]);
         } catch (e: unknown) {
             images.push({ prompt, error: (e as Error).message || "ERR_GEN_FAIL" });
             setGeneratedImages([...images]);
         }
      }

      // Step 5: Network Uplink (If webhook provided)
      if (webhookUrl.trim() && images.some(img => img.url)) {
         setCurrentStep(5);
         try {
            const primaryImage = images.find(img => img.url)?.url;
            if (primaryImage) {
              const logMsg = await pushToWebhook(webhookUrl, primaryImage, article);
              setWebhookLog(logMsg);
            }
         } catch(e: unknown) {
            setWebhookLog((e as Error).message);
         }
      }

      setCurrentStep(6); // Fully done
      setStatus('complete');

    } catch (err: unknown) {
      console.error(err);
      setErrorMsg((err as Error).message || 'SYS_ERR_UNKNOWN');
      setStatus('error');
    }
  };

  const getStepStatus = (stepIndex: number) => {
    if (status === 'idle') return 'IDLE';
    if (status === 'error' && currentStep === stepIndex) return 'FAILED';
    if (currentStep > stepIndex) return 'DONE';
    if (currentStep === stepIndex) return 'ACTIVE';
    return 'STANDBY';
  };

  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans relative overflow-hidden">

      {/* Dynamic Font Injection & Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=JetBrains+Mono:wght@400;700&display=swap');

        body { font-family: 'Inter', sans-serif; background-color: #000000; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }

        /* 8px Precision Grid */
        .bg-grid {
          position: fixed;
          top: 0; left: 0; width: 100vw; height: 100vh;
          background-size: 8px 8px;
          background-image:
            linear-gradient(to right, rgba(245, 245, 245, 0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(245, 245, 245, 0.02) 1px, transparent 1px);
          z-index: 0;
          pointer-events: none;
        }

        /* Execution Beam Animation */
        @keyframes pulse-beam {
          0%, 100% { opacity: 1; border-left-color: #3A8DFF; background: linear-gradient(90deg, rgba(58,141,255,0.1) 0%, transparent 100%);}
          50% { opacity: 0.8; border-left-color: rgba(58,141,255,0.3); background: linear-gradient(90deg, rgba(58,141,255,0.02) 0%, transparent 100%); }
        }
        .execution-active {
          animation: pulse-beam 1.5s infinite;
          border-left-width: 4px !important;
          border-left-style: solid;
        }

        /* Blinking Cursor */
        @keyframes blink { 50% { opacity: 0; } }
        .cursor-blink::after { content: '_'; animation: blink 1s step-start infinite; }
      `}} />

      <div className="bg-grid"></div>

      {/* Main Content Container - 24px padding (p-6), max-width constraints */}
      <div className="relative z-10 max-w-7xl mx-auto p-6 flex flex-col gap-16 min-h-screen">

        {/* --- HEADER COMMAND MODULE --- */}
        <header className="bg-[#0E0E0E] p-6 border border-[#1A1A1A] flex flex-col xl:flex-row justify-between items-start xl:items-end gap-6">
          <div>
            <div className="font-mono text-xs text-[#3A8DFF] mb-2 tracking-widest uppercase">Sys.Init // Terminal</div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight uppercase text-[#F5F5F5]">
              Automated Content<br/>Generation <span className="text-[#3A8DFF]">Team</span>
            </h1>
          </div>

          <div className="flex flex-col md:flex-row w-full xl:w-auto items-stretch border border-[#333333] bg-[#000000]">
            <div className="flex flex-col w-full md:w-[400px]">
              {/* Top Input: Topic */}
              <div className="flex w-full focus-within:bg-[#0A1A2F] transition-colors border-b border-[#333333]">
                <div className="px-4 py-3 flex items-center justify-center font-mono text-[#3A8DFF] border-r border-[#333333]">
                  &gt;
                </div>
                <input
                  type="text"
                  placeholder="ENTER_TOPIC_TARGET..."
                  className="flex-1 px-4 py-3 bg-transparent text-[#F5F5F5] font-mono text-sm placeholder:text-[#444] focus:outline-none rounded-none"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  disabled={status === 'working'}
                />
              </div>
              {/* Bottom Input: Webhook */}
              <div className="flex w-full focus-within:bg-[#0A1A2F] transition-colors">
                <div className="px-4 py-2 flex items-center justify-center font-mono text-[#555] border-r border-[#333333] text-[10px]">
                  UPLINK
                </div>
                <input
                  type="text"
                  placeholder="OPTIONAL_WEBHOOK_URL (Make.com / Zapier)"
                  className="flex-1 px-4 py-2 bg-transparent text-[#F5F5F5] font-mono text-[10px] placeholder:text-[#444] focus:outline-none rounded-none"
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  disabled={status === 'working'}
                />
              </div>
            </div>
            {/* Execute Button */}
            <button
              onClick={(e) => { e.preventDefault(); void startPipeline(); }}
              disabled={status === 'working' || !topic.trim()}
              className="px-6 py-4 md:py-0 bg-[#0E0E0E] hover:bg-[#3A8DFF] hover:text-[#000000] disabled:opacity-50 disabled:hover:bg-[#0E0E0E] disabled:hover:text-[#F5F5F5] font-mono text-xs font-bold uppercase tracking-widest transition-colors md:border-l border-t md:border-t-0 border-[#333333] rounded-none flex items-center justify-center"
            >
              {status === 'working' ? 'EXECUTING...' : 'INITIALIZE'}
            </button>
          </div>
        </header>

        {errorMsg && (
          <div className="p-6 bg-[#1A0505] border border-red-500 font-mono text-red-500 text-sm">
            <span className="font-bold">FATAL_ERROR:</span> {errorMsg}
          </div>
        )}

        {/* --- MAIN ARCHITECTURE --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 pb-16">

          {/* Sidebar: Pipeline Status Board */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="font-mono text-xs text-[#333333] tracking-widest uppercase border-b border-[#1A1A1A] pb-2">
              Workflow_Telemetry
            </div>

            <div className="flex flex-col gap-4">
              <StepIndicator num="01" role="Researcher" agent="Archivist AI" status={getStepStatus(1)} />
              <StepIndicator num="02" role="Writer" agent="Lexi AI" status={getStepStatus(2)} />
              <StepIndicator num="03" role="Visual Architect" agent="Prompt Gen" status={getStepStatus(3)} />
              <StepIndicator num="04" role="Media Renderer" agent="Final Delivery" status={getStepStatus(4)} />
              <StepIndicator num="05" role="Network Uplink" agent="API Webhook" status={webhookUrl ? getStepStatus(5) : 'BYPASS'} />
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 flex flex-col gap-6 md:gap-16">

            {status === 'idle' && (
              <div className="h-64 border border-[#1A1A1A] bg-[#0E0E0E] flex items-center justify-center font-mono text-[#333333] p-6 text-center uppercase tracking-widest">
                Awaiting Input Parameters...
              </div>
            )}

            {/* Researcher Output */}
            {(currentStep >= 1 || researchBrief) && (
              <OutputCard
                id="SYS.AGENT.01"
                agent="Archivist AI"
                role="Researcher"
                content={researchBrief}
                status={getStepStatus(1)}
              />
            )}

            {/* Writer Output */}
            {(currentStep >= 2 || finalArticle) && (
              <OutputCard
                id="SYS.AGENT.02"
                agent="Lexi AI"
                role="Writer"
                content={finalArticle}
                status={getStepStatus(2)}
              />
            )}

            {/* Image Prompt Output */}
            {(currentStep >= 3 || imagePrompts.length > 0) && (
              <div className={`bg-[#0E0E0E] border border-[#1A1A1A] max-md:border-l-4 max-md:border-l-[#333333] p-6 ${getStepStatus(3) === 'ACTIVE' ? 'execution-active' : ''}`}>
                <CardHeader id="SYS.AGENT.03" agent="Visual Architect AI" role="Prompt Generator" status={getStepStatus(3)} />
                <div className="mt-6 flex flex-col gap-4 align-baseline">
                  {imagePrompts.length === 0 && getStepStatus(3) === 'ACTIVE' && (
                    <div className="font-mono text-sm text-[#3A8DFF] cursor-blink">Generating Technical Visual Prompts</div>
                  )}
                  {imagePrompts.map((prompt, idx) => (
                    <div key={idx} className="p-4 bg-[#000000] border border-[#1A1A1A] font-mono text-xs text-[#F5F5F5] leading-relaxed">
                      <span className="text-[#333333] select-none mr-2">{(idx + 1).toString().padStart(2, '0')}</span>
                      {prompt}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Final Media Output */}
            {(currentStep >= 4 || generatedImages.length > 0) && (
              <div className={`bg-[#0E0E0E] border border-[#1A1A1A] max-md:border-l-4 max-md:border-l-[#333333] p-6 ${getStepStatus(4) === 'ACTIVE' ? 'execution-active' : ''}`}>
                <CardHeader id="SYS.DELIVERY" agent="Media Rendering Engine" role="Final Output" status={getStepStatus(4)} />
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 align-baseline">
                  {getStepStatus(4) === 'ACTIVE' && generatedImages.length === 0 && (
                     <div className="col-span-full h-48 border border-[#1A1A1A] bg-[#000000] flex items-center justify-center font-mono text-sm text-[#3A8DFF] cursor-blink">
                        Connecting to generation matrix
                     </div>
                  )}
                  {generatedImages.map((img, idx) => (
                    <div key={idx} className="border border-[#1A1A1A] bg-[#000000] flex flex-col p-2">
                      <div className="relative aspect-video bg-[#0E0E0E] border border-[#1A1A1A] overflow-hidden mb-2">
                        {img.url ? (
                          <img src={img.url} alt={`Generated visual ${idx + 1}`} className="w-full h-full object-cover grayscale-[20%] contrast-125" />
                        ) : img.error ? (
                           <div className="w-full h-full flex items-center justify-center font-mono text-xs text-red-500 p-4 text-center">
                              {img.error}
                           </div>
                        ) : (
                           <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[#3A8DFF] cursor-blink">
                              RENDERING_FRAME...
                           </div>
                        )}
                        <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 4px)' }}></div>
                      </div>
                      <div className="font-mono text-[10px] text-[#333333] uppercase truncate">
                        <span className="text-[#3A8DFF]">PRMPT_{idx+1}:</span> {img.prompt}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Network Uplink Output */}
            {(currentStep >= 5 || webhookLog) && (
              <div className={`bg-[#0E0E0E] border border-[#1A1A1A] max-md:border-l-4 max-md:border-l-[#333333] p-6 ${getStepStatus(5) === 'ACTIVE' ? 'execution-active' : ''}`}>
                <CardHeader id="SYS.NETWORK" agent="API Bridge" role="External Uplink" status={getStepStatus(5)} />
                <div className="mt-6 flex flex-col gap-4 align-baseline">
                  {getStepStatus(5) === 'ACTIVE' && !webhookLog && (
                    <div className="font-mono text-sm text-[#3A8DFF] cursor-blink">Transmitting payload to designated endpoint</div>
                  )}
                  {webhookLog && (
                    <div className="p-4 bg-[#000000] border border-[#1A1A1A] font-mono text-xs leading-relaxed">
                      <span className="text-[#333333] select-none mr-2">LOG:</span>
                      <span className={webhookLog.includes('FAIL') ? 'text-red-500' : 'text-emerald-500'}>{webhookLog}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

// --- Subcomponents ---

interface StepIndicatorProps {
  num: string;
  role: string;
  agent: string;
  status: string;
}

function StepIndicator({ num, role, agent, status }: StepIndicatorProps) {
  const isActive = status === 'ACTIVE';
  const isDone = status === 'DONE';
  const isError = status === 'FAILED';
  const isBypass = status === 'BYPASS';

  let statusColor = "text-[#333333]";
  let icon = "[ STBY ]";

  if (isActive) {
    statusColor = "text-[#3A8DFF]";
    icon = "[ ACTV ]";
  } else if (isDone) {
    statusColor = "text-[#F5F5F5]";
    icon = "[ DONE ]";
  } else if (isError) {
    statusColor = "text-red-500";
    icon = "[ ERR! ]";
  } else if (isBypass) {
    statusColor = "text-[#555555]";
    icon = "[ SKIP ]";
  }

  return (
    <div className={`p-4 border ${isActive ? 'border-[#3A8DFF] bg-[#3A8DFF]/5' : 'border-[#1A1A1A] bg-[#0E0E0E]'} ${isBypass ? 'opacity-50' : ''} transition-colors`}>
      <div className="flex justify-between items-start mb-2">
        <div className="font-mono text-xs font-bold text-[#F5F5F5]">
          <span className="text-[#333333] mr-2">{num}</span> {role}
        </div>
        <div className={`font-mono text-[10px] ${statusColor} ${isActive ? 'cursor-blink' : ''}`}>
          {icon}
        </div>
      </div>
      <div className="font-sans text-sm text-[#555555]">
        <span className="text-[#333333]">AGENT:</span> {agent}
      </div>
    </div>
  );
}

interface CardHeaderProps {
  id: string;
  agent: string;
  role: string;
  status: string;
}

function CardHeader({ id, agent, role, status }: CardHeaderProps) {
  const getStatusDisplay = () => {
    switch(status) {
      case 'ACTIVE': return <span className="text-[#3A8DFF] cursor-blink">EXECUTING</span>;
      case 'DONE': return <span className="text-[#F5F5F5]">SUCCESS</span>;
      case 'FAILED': return <span className="text-red-500">FAILED</span>;
      default: return <span className="text-[#333333]">STANDBY</span>;
    }
  };

  return (
    <div className="flex flex-wrap justify-between items-center gap-4 border-b border-[#1A1A1A] pb-4">
      <div>
        <div className="font-mono text-[10px] text-[#333333] tracking-widest uppercase mb-1">
          {id} // {role}
        </div>
        <h3 className="text-lg font-bold tracking-tight uppercase text-[#F5F5F5]">{agent}</h3>
      </div>
      <div className="font-mono text-xs tracking-widest border border-[#1A1A1A] px-3 py-1 bg-[#000000]">
        STAT: {getStatusDisplay()}
      </div>
    </div>
  );
}

interface OutputCardProps {
  id: string;
  agent: string;
  role: string;
  content: string;
  status: string;
}

function OutputCard({ id, agent, role, content, status }: OutputCardProps) {
  const isActive = status === 'ACTIVE';

  return (
    <div className={`bg-[#0E0E0E] border border-[#1A1A1A] max-md:border-l-4 max-md:border-l-[#333333] p-6 transition-colors ${isActive ? 'execution-active' : ''}`}>
      <CardHeader id={id} agent={agent} role={role} status={status} />

      <div className="mt-6 font-sans text-[15px] leading-loose text-[#F5F5F5] align-baseline">
        {!content && isActive && (
          <div className="font-mono text-sm text-[#3A8DFF] cursor-blink">Synthesizing data stream</div>
        )}

        {/* Monolithic Markdown Styling */}
        {content && content.split('\n').map((line, i) => {
          if (line.startsWith('## ')) return <h2 key={i} className="text-lg font-bold mt-8 mb-4 uppercase tracking-wide border-b border-[#1A1A1A] pb-2">{line.substring(3)}</h2>;
          if (line.startsWith('# ')) return <h1 key={i} className="text-xl font-bold mt-8 mb-4 uppercase tracking-widest">{line.substring(2)}</h1>;
          if (line.startsWith('* ') || line.startsWith('- ')) return <li key={i} className="ml-4 mb-2 flex"><span className="text-[#3A8DFF] mr-3 font-mono">»</span> <span>{line.substring(2)}</span></li>;
          if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-bold my-4 text-[#F5F5F5]">{line.replace(/\*\*/g, '')}</p>;
          if (line.trim() === '') return <div key={i} className="h-4" />;

          // Bold inline text parsing
          const parts = line.split(/(\*\*.*?\*\*)/g);
          return (
            <p key={i} className="mb-4 text-[#CCCCCC]">
              {parts.map((part, j) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                  return <strong key={j} className="text-[#F5F5F5] font-semibold">{part.replace(/\*\*/g, '')}</strong>;
                }
                return part;
              })}
            </p>
          );
        })}
      </div>
    </div>
  );
}
