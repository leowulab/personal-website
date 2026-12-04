export type ProjectStatus = "In Progress" | "Completed" | "Planned";

export type ModelRole = "baseline" | "reference" | "model" | "upcoming";

export type ModelResult = {
  model: string;
  role: ModelRole;
  /** Runs won, out of `runs`. Win rate and its interval are computed from these. */
  wins?: number;
  runs?: number;
  /** Shortest-path steps / steps used, averaged over won runs (0-1) */
  efficiency?: number;
  /** Average wall bumps per run */
  wallBumps?: number;
  /** Average invalid tool calls per run */
  invalidCalls?: number;
  /** Average input tokens per run */
  inputTokens?: number;
};

export type Results = {
  caption: string;
  rows: ModelResult[];
};

export type LevelResults = {
  caption: string;
  levels: { id: string; optimal: number; budget: number }[];
  rows: { model: string; cells: Record<string, { wins: number; runs: number }> }[];
};

export type Project = {
  slug: string;
  title: string;
  // Demo video (optional)
  demoVideo?: {
    src: string;
    title?: string;
    description?: string;
    poster?: string;
  };
    demoImage?: {
    title?: string;
    description?: string;
    src: string;
  };

  /** One-line hook shown under the page title (optional) */
  tagline?: string;
  summary: string;
  status: ProjectStatus;
  tags: string[];
  /** Small key numbers shown on the list card (optional) */
  highlights?: { label: string; value: string }[];
  problem: string;
  approach: string[];
  /** Experiment conditions, shown collapsed on the detail page (optional) */
  setup?: string[];
  results?: Results;
  levelResults?: LevelResults;
  findings?: string[];
  challenges: { title: string; detail: string }[];
  next?: string[];
  /** Override the default section headings on the detail page (optional) */
  headings?: {
    problem?: string;
    approach?: string;
    challenges?: string;
    next?: string;
  };
  note?: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  
  {
    slug: "researchmate-ai",
    title: "ResearchMate AI",
    summary:
      "An Agentic RAG system for academic research that retrieves relevant evidence, decomposes complex questions, compares research papers, and generates persistent knowledge notes with cited sources.",
    status: "Planned",
    tags: [
      "Agentic RAG",
      "LangGraph",
      "Hybrid Search",
      "Reranking",
      "Knowledge Management",
    ],
    problem:
      "Researchers often spend significant time searching through academic papers, comparing methodologies, and revisiting previously collected information. Traditional RAG systems typically rely on a fixed retrieval pipeline and may struggle with complex multi-document questions. The goal is to build an intelligent research assistant that can plan retrieval strategies, evaluate evidence, and reuse previously generated knowledge while providing reliable, source-grounded answers.",
    approach: [
      "Build a document ingestion pipeline for academic papers, including text extraction, chunking, metadata processing, and embedding generation",
      "Implement hybrid retrieval using semantic search and keyword search, followed by reranking to improve evidence relevance",
      "Use LangGraph to orchestrate an agentic workflow with query analysis, query decomposition, tool selection, and conditional routing",
      "Implement evidence evaluation and query rewriting to improve retrieval quality when the initial results are insufficient",
      "Generate structured research paper comparisons covering methodologies, datasets, models, and evaluation metrics",
      "Create persistent knowledge notes that can be retrieved and updated in future research sessions",
      "Evaluate the system against a traditional RAG baseline using retrieval and answer quality metrics",
    ],
    challenges: [
      {
        title: "Designing an effective agentic workflow",
        detail:
          "Determine when a question requires simple retrieval, multi-step reasoning, query decomposition, or additional retrieval attempts, while avoiding unnecessary agent iterations.",
      },
      {
        title: "Improving retrieval quality",
        detail:
          "Combine semantic and keyword search with reranking to retrieve relevant evidence from academic papers, especially when queries contain technical terminology or complex research concepts.",
      },
      {
        title: "Grounding answers in research evidence",
        detail:
          "Ensure generated answers are supported by retrieved passages, provide traceable citations, and avoid unsupported claims when the available evidence is insufficient.",
      },
      {
        title: "Building reusable knowledge memory",
        detail:
          "Generate and maintain structured research notes that preserve useful findings and reduce the need to repeatedly retrieve and process the same information.",
      },
      {
        title: "Evaluating the benefits of Agentic RAG",
        detail:
          "Compare the agentic workflow with a traditional RAG baseline using retrieval accuracy, answer faithfulness, latency, and token consumption to determine whether additional reasoning steps provide measurable improvements.",
      },
    ],
    note:
      "The system is designed to support user-provided documents and open-access research papers. Copyright-restricted academic papers and private datasets will not be included in the public repository.",
    links: [],
  },

  {
    slug: "unity-game-agent",
    title: "Unity Maze Agent",
    tagline: "Which LLM can solve a maze it can only see two cells into?",
    headings: {
      problem: "The question",
      approach: "How the agent plays",
      challenges: "What I learned",
      next: "Next models",
    },
    summary:
      "An LLM agent that plays a Unity grid maze over WebSocket, reading the map as JSON under fog of war. Models are compared on win rate, efficiency, invalid actions, and token usage.",
    status: "Completed",
    tags: ["Unity", "C#", "WebSocket", "Skills", "LLM Agents"],
    // Update these by hand when new results come in.
    highlights: [
      { label: "Haiku wins", value: "25/30" },
      { label: "Random wins", value: "0/180" },
    ],
    problem:
      "Can a general-purpose LLM navigate a maze when it only sees the two cells around it? Each turn the agent receives the local map as JSON and chooses a move. I run different models on the same levels and measure how often they reach the exit, how efficiently, and at what cost.",
    approach: [
      "A single-scene Unity grid game: collect coins and reach the exit",
      "Unity sends the map as a JSON grid to the agent over WebSocket each turn",
      "Fog-of-war mode limits what the model sees to two cells around the player",
      "Skills tell the model how to read the map and pick the next move",
      "Validate every action before it reaches the game",
      "Log each run to compare models",
    ],
    demoVideo: {
    src: "/videos/unity-agent-demo.mp4",
    title: "Unity Maze Agent Demo",
    description:
      "Watch the LLM agent navigate the Unity maze through tool calling.",
    poster: "/images/unity-maze-agent-thumbnail.png",
    },
    demoImage: {
      title: "Experimental Trajectory Plot",
      description: "Five runs of Claude Haiku 5.5 on one level (green solid = win, red dashed = loss). Yellow dots are coins, green is the exit, blue is the start.",
      src: "/images/exp1_models_paths_claude-haiku-5-5.png"
    },
    // TODO: describe what the hint contains.
    setup: [
      "Six levels; every model plays the same levels with the same prompt and Skills",
      "Claude Haiku: 5 runs per level (30 total). Random: 30 runs per level (180 total), since it is cheap to run",
      "Fog of war: two-cell visibility",
      "Step budget: 1.5 times the shortest path, rounded up",
      "Hint: on",
    ],
    results: {
      caption:
        "Wins out of runs, with a 95% Wilson confidence interval. Efficiency is shortest-path steps divided by steps used, on won runs only. Random is the lower bound; Haiku is the reference the other models will be compared against.",
      rows: [
        {
          model: "Random",
          role: "baseline",
          wins: 0,
          runs: 180,
          wallBumps: 15.5,
          invalidCalls: 0,
        },
        {
          model: "Claude Haiku",
          role: "reference",
          wins: 25,
          runs: 30,
          efficiency: 0.81,
          wallBumps: 0.03,
          invalidCalls: 0,
          inputTokens: 120434,
        },
        { model: "Claude Sonnet", role: "upcoming" },
        { model: "ChatGPT", role: "upcoming" },
        { model: "Gemini", role: "upcoming" },
        { model: "DeepSeek", role: "upcoming" },
      ],
    },

    levelResults: {
      caption:
        "Wins out of runs on each level. Under each level name: shortest path and step budget, in steps.",
      levels: [
        { id: "TL_control", optimal: 7, budget: 11 },
        { id: "TL_maze", optimal: 17, budget: 26 },
        { id: "TR_control", optimal: 14, budget: 21 },
        { id: "TR_detour", optimal: 22, budget: 33 },
        { id: "TL_gamble", optimal: 9, budget: 14 },
        { id: "TR_gamble", optimal: 14, budget: 21 },
      ],
      rows: [
        {
          model: "Random",
          cells: {
            TL_control: { wins: 0, runs: 30 },
            TL_maze: { wins: 0, runs: 30 },
            TR_control: { wins: 0, runs: 30 },
            TR_detour: { wins: 0, runs: 30 },
            TL_gamble: { wins: 0, runs: 30 },
            TR_gamble: { wins: 0, runs: 30 },
          },
        },
        {
          model: "Claude Haiku",
          cells: {
            TL_control: { wins: 5, runs: 5 },
            TL_maze: { wins: 5, runs: 5 },
            TR_control: { wins: 5, runs: 5 },
            TR_detour: { wins: 5, runs: 5 },
            TL_gamble: { wins: 4, runs: 5 },
            TR_gamble: { wins: 1, runs: 5 },
          },
        },
      ],
    },
    findings: [
      "Random play won 0 of 180 runs, so a win comes from the model's decisions, not luck.",
      "Haiku won every run on the four non-gamble levels (20 of 20) but only 5 of 10 on the two gamble levels.",
      "All 5 losses ran out of steps. Across 30 runs Haiku made no invalid calls and almost never hit a wall.",
    ],
    challenges: [
      {
        title: "Map representation under fog",
        detail:
          "Deciding how to encode the visible cells so the model can reason about where to go without wasting tokens.",
      },
      {
        title: "Invalid actions and recovery",
        detail:
          "Detecting illegal moves and giving the agent useful feedback to correct itself.",
      },
      {
        title: "Fair comparison across models",
        detail:
          "Keeping prompt, levels, and step budget identical, and tracking win rate, steps, invalid-action rate, and token usage for every run.",
      },
    ],
    next: ["Add Claude Sonnet, ChatGPT, Gemini, and DeepSeek to the same benchmark"],
    links: [{
    label: "GitHub",
    href: "https://github.com/leowulab/unity-llm-agent"
  }],
  },
  {
    slug: "edge-fall-detection-agent",
    title: "Edge Fall-Detection Agent",
    summary:
      "Fall detection running on a Raspberry Pi, exposed as MCP tools so an agent can answer questions and adjust settings in natural language.",
    status: "Planned",
    tags: ["Edge AI", "Raspberry Pi", "YOLOv8", "MQTT", "MCP"],
    problem:
      "Fall detection research often stops at a model. This project turns my Master's thesis work into a working edge system that processes video locally and can be queried and configured through an agent.",
    approach: [
      "Extract body keypoints with YOLOv8 pose estimation on the Raspberry Pi",
      "Classify falls from the keypoints, based on my thesis approach",
      "Publish events over MQTT",
      "Expose tools such as get_current_status, get_recent_events, and set_sensitivity through an MCP server",
      "Store only keypoints and events, not raw video",
    ],
    challenges: [
      {
        title: "Real-time performance on the edge",
        detail:
          "Measuring FPS and latency, and comparing CPU-only inference with hardware acceleration.",
      },
      {
        title: "Reducing false alarms",
        detail:
          "Requiring the fall posture to persist before raising an alert, and tuning the trade-off with missed detections.",
      },
      {
        title: "Privacy by design",
        detail: "Processing locally and keeping no raw footage.",
      },
      {
        title: "Honest evaluation",
        detail:
          "Reporting false positives and false negatives instead of only headline accuracy.",
      },
    ],
    note: "A research and demonstration project, not a medical or emergency-response product.",
    links: [],
  },
];
