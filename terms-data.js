// AIP-C01 reviewer data. Load with <script src="terms-data.js"></script> (works on file://).
window.AIP_C01_DATA = {
  "meta": {
    "exam": "AIP-C01",
    "title": "AWS Certified Generative AI Developer - Professional",
    "generatedAt": "2026-12-17",
    "sources": [
      "udemy-test1.md",
      "service-cheatsheet.md",
      "mistake-rules.md",
      "AIP-C01 exam guide",
      "udemy-test2.md",
      "udemy-test3.md",
      "udemy-test4.md",
      "udemy-test5.md",
      "udemy-test6.md"
    ]
  },
  "systems": [
    {
      "id": "bedrock",
      "name": "Amazon Bedrock (Core Platform)",
      "shortName": "Bedrock",
      "color": "#f59e0b",
      "summary": "Ready-made foundation models served by API, plus Bedrock's own RAG, agents, flows, guardrails, prompts, evaluation and throughput options.",
      "toolIds": [
        "bedrock-runtime",
        "converse-api",
        "converse-stream",
        "invoke-model",
        "latency-optimized-inference",
        "bedrock-knowledge-bases",
        "kb-metadata-sidecar",
        "hierarchical-chunking",
        "semantic-chunking",
        "kb-custom-transformation",
        "kb-ingestion-jobs",
        "retrieve-api",
        "retrieve-and-generate",
        "kb-reranking",
        "bedrock-agents",
        "agent-action-groups",
        "return-control",
        "agent-trace",
        "bedrock-flows",
        "bedrock-guardrails",
        "guardrail-content-filters",
        "guardrail-denied-topics",
        "guardrail-word-filters",
        "guardrail-sensitive-info",
        "guardrail-contextual-grounding",
        "guardrail-automated-reasoning",
        "apply-guardrail",
        "guardrail-tag-suffix",
        "prompt-management",
        "intelligent-prompt-routing",
        "prompt-caching",
        "model-evaluation",
        "eval-automatic",
        "eval-human",
        "eval-llm-judge",
        "rag-evaluation",
        "model-customization",
        "model-distillation",
        "custom-model-import",
        "on-demand-throughput",
        "provisioned-throughput",
        "cross-region-inference",
        "batch-inference",
        "model-invocation-logging",
        "request-metadata",
        "count-tokens",
        "bedrock-data-automation",
        "bedrock-marketplace",
        "bedrock-structured-outputs",
        "flows-iterator-collector",
        "guardrail-trace",
        "kb-implicit-filtering",
        "kb-query-decomposition",
        "kb-data-source-connectors",
        "list-foundation-models",
        "kb-structured-data",
        "start-async-invoke",
        "prompt-cache-checkpoints",
        "kb-include-for-embedding",
        "kb-advanced-parsing",
        "global-cross-region-inference",
        "bedrock-service-tiers",
        "extended-thinking-reasoning",
        "kb-ingestion-logs",
        "kb-override-search-type",
        "kb-chunking-new-data-source",
        "eval-bring-your-own-responses",
        "converse-additional-fields"
      ]
    },
    {
      "id": "agentcore",
      "name": "Amazon Bedrock AgentCore",
      "shortName": "AgentCore",
      "color": "#a855f7",
      "summary": "Modular building blocks (Runtime, Gateway, Memory, Identity, Observability, tools, Evaluations) for agents written in any framework. Separate from Bedrock Agents.",
      "toolIds": [
        "agentcore",
        "agentcore-runtime",
        "agentcore-gateway",
        "agentcore-memory",
        "agentcore-identity",
        "agentcore-observability",
        "agentcore-code-interpreter",
        "agentcore-browser",
        "agentcore-evaluations",
        "strands-agents",
        "agentcore-batch-evaluations"
      ]
    },
    {
      "id": "sagemaker",
      "name": "Amazon SageMaker AI",
      "shortName": "SageMaker AI",
      "color": "#14b8a6",
      "summary": "Build, train and host your own or custom models on infrastructure you manage; endpoints bill hourly.",
      "toolIds": [
        "sagemaker-ai",
        "sagemaker-jumpstart",
        "sagemaker-real-time-endpoint",
        "sagemaker-serverless-inference",
        "sagemaker-async-inference",
        "sagemaker-batch-transform",
        "sagemaker-lmi",
        "sagemaker-clarify",
        "sagemaker-model-monitor",
        "sagemaker-pipelines",
        "sagemaker-hyperpod",
        "sagemaker-ground-truth",
        "sagemaker-feature-store",
        "sagemaker-model-registry",
        "sagemaker-guarded-deployments",
        "sagemaker-model-cards",
        "sagemaker-studio",
        "sagemaker-processing",
        "sagemaker-data-wrangler",
        "sagemaker-inference-health-checks",
        "sagemaker-fmeval",
        "sagemaker-endpoint-autoscaling"
      ]
    },
    {
      "id": "rag",
      "name": "RAG, Search & Data Stores",
      "shortName": "RAG & Data",
      "color": "#22c55e",
      "summary": "Vector and search stores, data preparation, and AI services that turn documents, audio and images into text for RAG.",
      "toolIds": [
        "opensearch-serverless",
        "opensearch-neural-search",
        "amazon-kendra",
        "aurora-pgvector",
        "amazon-neptune",
        "s3-vectors",
        "amazon-s3",
        "aws-glue",
        "amazon-textract",
        "amazon-comprehend",
        "comprehend-detect-pii",
        "comprehend-contains-pii",
        "comprehend-toxic",
        "amazon-transcribe",
        "amazon-polly",
        "amazon-rekognition",
        "comprehend-detect-entities",
        "comprehend-pii-jobs",
        "s3-lifecycle",
        "opensearch-knn-indexing",
        "titan-embeddings-v2",
        "titan-v2-binary-embeddings"
      ]
    },
    {
      "id": "orch",
      "name": "Orchestration, Integration & Compute",
      "shortName": "Orchestration",
      "color": "#3b82f6",
      "summary": "Workflows, compute, queues and APIs that connect and run generative AI applications.",
      "toolIds": [
        "dynamodb",
        "step-functions",
        "callback-task-token",
        "step-functions-distributed-map",
        "lambda",
        "lambda-response-streaming",
        "sqs",
        "eventbridge",
        "api-gateway",
        "lambda-proxy",
        "appsync",
        "appconfig",
        "ecs-eks",
        "fargate",
        "amplify-ui",
        "step-functions-task-timeout",
        "eventbridge-api-destinations",
        "api-gateway-stage-variables",
        "api-gateway-response-streaming",
        "codepipeline-queued-rollback",
        "circuit-breaker-pattern",
        "eventbridge-putevents-validation",
        "sdk-retry-backoff",
        "sfn-bedrock-optimized-integration",
        "sqs-partial-batch-response",
        "codebuild-test-reports",
        "amplify-studio-figma",
        "api-gateway-request-validation"
      ]
    },
    {
      "id": "sec",
      "name": "Security, Governance & Compliance",
      "shortName": "Security",
      "color": "#ef4444",
      "summary": "Access control, encryption, private networking, audit and data permissions around generative AI.",
      "toolIds": [
        "iam",
        "iam-identity-center",
        "scp",
        "kms",
        "privatelink-bedrock-runtime",
        "aws-outposts",
        "aws-waf",
        "amazon-macie",
        "cloudtrail",
        "secrets-manager",
        "amazon-cognito",
        "lake-formation",
        "aws-wavelength",
        "aws-config",
        "well-architected-genai-lens",
        "amazon-q-developer-reviews",
        "org-bedrock-policies",
        "iam-guardrail-condition-key",
        "converse-iam-permissions",
        "iam-passrole",
        "audit-manager-genai-framework",
        "macie-automated-discovery",
        "macie-discovery-job",
        "aws-config-custom-rule"
      ]
    },
    {
      "id": "obs",
      "name": "Observability, Evaluation & Cost",
      "shortName": "Observability",
      "color": "#eab308",
      "summary": "Metrics, logs, traces, alarms and cost tools for monitoring generative AI apps.",
      "toolIds": [
        "cloudwatch",
        "cloudwatch-bedrock-metrics",
        "otps-alarm",
        "token-throttling",
        "xray",
        "adot",
        "cloudwatch-transaction-search",
        "cost-anomaly-detection",
        "aws-budgets",
        "application-signals",
        "cloudwatch-logs-insights",
        "cloudwatch-synthetics"
      ]
    },
    {
      "id": "genai",
      "name": "GenAI Concepts & Patterns",
      "shortName": "GenAI Concepts",
      "color": "#ec4899",
      "summary": "Patterns and ideas behind generative AI: RAG, search, chunking, agents, safety and sampling.",
      "toolIds": [
        "rag",
        "hybrid-search",
        "embeddings",
        "reranking",
        "fixed-size-chunking",
        "tool-use",
        "react-pattern",
        "mcp",
        "multi-agent-collaboration",
        "prompt-injection",
        "jailbreak",
        "hallucination-grounding",
        "temperature-top-p",
        "context-window",
        "semantic-caching",
        "ttft",
        "model-cascading",
        "agent-squad",
        "few-shot-prompting"
      ]
    }
  ],
  "terms": [
    {
      "id": "bedrock-runtime",
      "term": "Amazon Bedrock Runtime (bedrock-runtime endpoint)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "The Bedrock data-plane endpoint your app calls to run models (Converse, InvokeModel and their streaming versions).",
      "examTrigger": "If the question says private, no-internet inference traffic, pick a PrivateLink interface endpoint for bedrock-runtime.",
      "howItWorks": "The bedrock control-plane endpoint manages resources; bedrock-runtime is where inference calls go.",
      "confusedWith": [
        {
          "termId": "privatelink-bedrock-runtime",
          "term": "AWS PrivateLink interface endpoint for bedrock-runtime",
          "difference": "The control-plane \"bedrock\" endpoint is not the one inference calls use."
        }
      ],
      "inMock": true,
      "tags": [
        "inference",
        "security"
      ]
    },
    {
      "id": "converse-api",
      "term": "Converse API",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "One chat request format that works across Bedrock chat models: messages with roles and content blocks, multi-turn history, tool use and guardrails.",
      "examTrigger": "If the question says same request structure across providers plus model-specific fields, pick Converse (common settings in inferenceConfig, provider fields in additionalModelRequestFields).",
      "howItWorks": "You send prior turns in messages, shared settings like maxTokens in inferenceConfig, and provider-only tuning in additionalModelRequestFields.",
      "confusedWith": [
        {
          "termId": "invoke-model",
          "term": "InvokeModel / InvokeModelWithResponseStream",
          "difference": "InvokeModel needs each provider's own request body; Converse is shared."
        },
        {
          "termId": "converse-stream",
          "term": "ConverseStream",
          "difference": "Converse waits for the full answer; ConverseStream sends tokens as they are generated."
        }
      ],
      "inMock": true,
      "tags": [
        "inference",
        "chat"
      ]
    },
    {
      "id": "converse-stream",
      "term": "ConverseStream",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "The streaming version of Converse that returns tokens as events while the model is still generating.",
      "examTrigger": "If the question says users must see tokens appear quickly or during the same request, pick ConverseStream.",
      "howItWorks": "The app reads stream events and can show partial text right away, which lowers time to first visible output.",
      "confusedWith": [
        {
          "termId": "converse-api",
          "term": "Converse API",
          "difference": "Converse returns the whole answer only when it is finished."
        }
      ],
      "inMock": true,
      "tags": [
        "inference",
        "streaming"
      ]
    },
    {
      "id": "invoke-model",
      "term": "InvokeModel / InvokeModelWithResponseStream",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "The lower-level Bedrock inference call where you send each model provider's native request body.",
      "examTrigger": "If the question says provider-native payload or an existing InvokeModelWithResponseStream integration that must stay, keep InvokeModel.",
      "howItWorks": "The app builds and parses a different JSON body per provider, which adds adapter code when switching models.",
      "confusedWith": [
        {
          "termId": "converse-api",
          "term": "Converse API",
          "difference": "Converse is the model-agnostic choice for chat apps that may switch models."
        }
      ],
      "inMock": true,
      "tags": [
        "inference"
      ]
    },
    {
      "id": "latency-optimized-inference",
      "term": "Latency-optimized inference (performanceConfig.latency = optimized)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A Bedrock request setting that serves supported models from faster capacity to cut response time.",
      "examTrigger": "If the question says make responses faster or improve perceived responsiveness with the same model, pick performanceConfig.latency optimized (plus streaming).",
      "howItWorks": "It is set per request and best combined with ConverseStream so the first tokens show sooner.",
      "confusedWith": [
        {
          "termId": "prompt-caching",
          "term": "Prompt caching",
          "difference": "Prompt caching only helps when the prompt prefix repeats; dynamic prompts gain little."
        },
        {
          "termId": "provisioned-throughput",
          "term": "Provisioned Throughput",
          "difference": "Provisioned Throughput is an hourly commitment, not a per-request speed setting."
        }
      ],
      "inMock": true,
      "tags": [
        "inference",
        "latency"
      ]
    },
    {
      "id": "bedrock-knowledge-bases",
      "term": "Amazon Bedrock Knowledge Bases",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Managed RAG: Bedrock parses, chunks and embeds your documents into a vector store and retrieves them for answers with citations.",
      "examTrigger": "If the question says managed parsing, chunking and embedding, or citations, pick Knowledge Bases.",
      "howItWorks": "You connect a data source such as S3, choose a vector store, sync, then call Retrieve or RetrieveAndGenerate.",
      "confusedWith": [
        {
          "termId": "opensearch-neural-search",
          "term": "OpenSearch Service neural search (ML Commons connector to Bedrock)",
          "difference": "Neural search in OpenSearch is search you build and query yourself, not Bedrock-managed RAG."
        },
        {
          "termId": "amazon-kendra",
          "term": "Amazon Kendra",
          "difference": "Kendra is enterprise search; Knowledge Bases is built for RAG answers with a foundation model."
        }
      ],
      "inMock": true,
      "tags": [
        "rag"
      ]
    },
    {
      "id": "kb-metadata-sidecar",
      "term": "Knowledge Bases S3 metadata sidecar files (.metadata.json)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Small JSON files next to each S3 document that give Knowledge Bases filterable and displayable metadata, with the least custom code.",
      "examTrigger": "If the question says filter retrieved chunks by tenant or date from S3 documents with least ingestion code, pick metadata sidecar files.",
      "howItWorks": "Each document gets a matching .metadata.json with attributes; retrieval filters then use those attributes.",
      "confusedWith": [
        {
          "termId": "amazon-s3",
          "term": "Amazon S3",
          "difference": "S3 object tags used for lifecycle rules are not read as Knowledge Bases metadata."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "metadata"
      ]
    },
    {
      "id": "hierarchical-chunking",
      "term": "Hierarchical chunking",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Chunking that searches small child chunks but returns the larger parent chunk so the answer keeps surrounding context.",
      "examTrigger": "If the question says finds the small detail (like a fault code) but misses the surrounding warnings or steps, pick hierarchical chunking.",
      "howItWorks": "Documents are split into parent chunks and smaller child chunks; a child match returns its parent.",
      "confusedWith": [
        {
          "termId": "semantic-chunking",
          "term": "Semantic chunking",
          "difference": "Semantic chunking splits by topic; it does not return a bigger parent."
        },
        {
          "termId": "fixed-size-chunking",
          "term": "Fixed-size chunking",
          "difference": "Fixed-size chunks can find a small detail but cut off the surrounding context."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "chunking"
      ]
    },
    {
      "id": "semantic-chunking",
      "term": "Semantic chunking",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Chunking where an embedding model finds topic or meaning breakpoints so each chunk holds one coherent idea.",
      "examTrigger": "If the question says split by topic or meaning, pick semantic chunking.",
      "howItWorks": "Sentence embeddings are compared; a big change in meaning starts a new chunk. It is not built to keep table captions with rows.",
      "confusedWith": [
        {
          "termId": "hierarchical-chunking",
          "term": "Hierarchical chunking",
          "difference": "Hierarchical keeps surrounding context by returning parent chunks."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "chunking"
      ]
    },
    {
      "id": "kb-custom-transformation",
      "term": "Custom transformation Lambda (chunkingStrategy NONE)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A Lambda that Knowledge Bases calls during ingestion to pre-process or split documents your own way, using intermediate S3 storage.",
      "examTrigger": "If the question says token chunks split table captions from rows and answers must trace to chapter or section IDs, pick chunkingStrategy NONE with a custom transformation Lambda.",
      "howItWorks": "You set chunking to NONE, and your Lambda outputs the final chunks, which Bedrock then embeds.",
      "confusedWith": [
        {
          "termId": "hierarchical-chunking",
          "term": "Hierarchical chunking",
          "difference": "Hierarchical relies on parent replacement, which may not keep table or section boundaries."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "chunking"
      ]
    },
    {
      "id": "kb-ingestion-jobs",
      "term": "Knowledge Bases sync (StartIngestionJob, IngestKnowledgeBaseDocuments, clientToken)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "APIs that keep a Knowledge Bases index in sync with S3: full sync jobs or direct document ingestion.",
      "examTrigger": "If the question says S3 stays the source of truth, deletions must be caught, and Lambda retries happen, pick a queued StartIngestionJob with clientToken and check GetIngestionJob.",
      "howItWorks": "StartIngestionJob rescans the data source; IngestKnowledgeBaseDocuments pushes single changes; clientToken makes retries idempotent.",
      "confusedWith": [
        {
          "termId": "eventbridge",
          "term": "Amazon EventBridge",
          "difference": "EventBridge only schedules or routes the sync; the sync itself is the ingestion job."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "operations"
      ]
    },
    {
      "id": "retrieve-api",
      "term": "Retrieve API",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "The Knowledge Bases API that returns matching chunks and metadata without generating an answer.",
      "examTrigger": "If the question says get source chunks to check grounding yourself, pick Retrieve.",
      "howItWorks": "Your app sends a query and gets ranked chunks with scores and sources, then decides what to do with them.",
      "confusedWith": [
        {
          "termId": "retrieve-and-generate",
          "term": "RetrieveAndGenerate API",
          "difference": "RetrieveAndGenerate also calls a model to write the answer with citations."
        }
      ],
      "inMock": true,
      "tags": [
        "rag"
      ]
    },
    {
      "id": "retrieve-and-generate",
      "term": "RetrieveAndGenerate API",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "The Knowledge Bases API that retrieves chunks and has a model write an answer with citations in one call.",
      "examTrigger": "If the question says trace each answer to source chunks and keep an AWS audit record of retrieval and generation, store citations and enable CloudTrail data events for the Knowledge Base.",
      "howItWorks": "Bedrock does retrieval plus generation together and returns the answer plus citation references.",
      "confusedWith": [
        {
          "termId": "retrieve-api",
          "term": "Retrieve API",
          "difference": "Retrieve returns chunks only."
        },
        {
          "termId": "cloudtrail",
          "term": "AWS CloudTrail",
          "difference": "RetrieveAndGenerate calls are recorded by CloudTrail data events, not model invocation logging."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "audit"
      ]
    },
    {
      "id": "kb-reranking",
      "term": "Managed Knowledge Base with hybrid retrieval and reranking",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A fully Bedrock-managed Knowledge Base where Bedrock owns the vector store and can combine keyword and vector search and rerank results.",
      "examTrigger": "If the question says no vector store to manage and hybrid retrieval with reranking, a Bedrock managed Knowledge Base fits.",
      "howItWorks": "Bedrock stores and indexes the vectors for you; a reranker reorders retrieved chunks by relevance.",
      "confusedWith": [
        {
          "termId": "opensearch-serverless",
          "term": "Amazon OpenSearch Serverless (vector search collection)",
          "difference": "OpenSearch Serverless gives you control of access policies and index fields, but is a store you configure."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "search"
      ]
    },
    {
      "id": "bedrock-agents",
      "term": "Amazon Bedrock Agents (Agents Classic)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A managed agent where Bedrock runs the reasoning loop: it reads instructions, calls action groups and Knowledge Bases, and returns an answer.",
      "examTrigger": "If the question says existing Agents Classic customer or an agent that infers actions from natural language with least code, think Bedrock Agents.",
      "howItWorks": "You give instructions, attach action groups (Lambda, OpenAPI schema or return control) and Knowledge Bases; Bedrock orchestrates.",
      "confusedWith": [
        {
          "termId": "agentcore",
          "term": "Amazon Bedrock AgentCore",
          "difference": "AgentCore is a set of building blocks to run agents written in any framework; Bedrock Agents is one managed agent loop."
        }
      ],
      "inMock": true,
      "tags": [
        "agents"
      ]
    },
    {
      "id": "agent-action-groups",
      "term": "Agent action groups",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "The actions a Bedrock agent can take, defined by a Lambda function or an OpenAPI schema.",
      "examTrigger": "If the question says the agent should call the API itself, pick a Lambda-backed action group.",
      "howItWorks": "The agent picks the action and parameters; with Lambda, Bedrock runs the function and gives the result back to the agent.",
      "confusedWith": [
        {
          "termId": "return-control",
          "term": "Return control (RETURN_CONTROL)",
          "difference": "Return control hands the chosen action to your app instead of running Lambda."
        }
      ],
      "inMock": true,
      "tags": [
        "agents"
      ]
    },
    {
      "id": "return-control",
      "term": "Return control (RETURN_CONTROL)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "An action group setting where the agent chooses the action and parameters, then hands them back to your app to run and return the result.",
      "examTrigger": "If the question says calls must go through the existing app or middleware, or the app must make the call, pick Return control.",
      "howItWorks": "The agent responds with the action details; your application calls the system (for example existing middleware) and sends the result back.",
      "confusedWith": [
        {
          "termId": "agent-action-groups",
          "term": "Agent action groups",
          "difference": "A Lambda action group runs the call inside AWS, bypassing the app or middleware path."
        }
      ],
      "inMock": true,
      "tags": [
        "agents"
      ]
    },
    {
      "id": "agent-trace",
      "term": "Agent trace (enableTrace) and Knowledge Bases citations",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "enableTrace returns the agent's step-by-step reasoning, Knowledge Base queries and action calls for troubleshooting.",
      "examTrigger": "If the question says reviewers must see why the agent chose a query or action, set enableTrace true; show applicants the Knowledge Bases citations.",
      "howItWorks": "Traces are kept for internal review; citations show users the source passages without exposing raw reasoning.",
      "confusedWith": [
        {
          "termId": "model-invocation-logging",
          "term": "Bedrock model invocation logging",
          "difference": "Invocation logging records prompts and responses, not agent reasoning steps."
        }
      ],
      "inMock": true,
      "tags": [
        "agents",
        "observability"
      ]
    },
    {
      "id": "bedrock-flows",
      "term": "Amazon Bedrock Flows (Prompt Flows)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A visual builder that links nodes (Input, Prompt, Knowledge Base, Lambda, Condition, Inline code, Output) into a generative AI workflow.",
      "examTrigger": "If the question says analysts change a multi-step FM workflow without code, or route among models with condition and Lambda scoring nodes, pick Bedrock Flows.",
      "howItWorks": "You build the flow, publish a numbered version, and the app invokes it through an alias so integration stays the same.",
      "confusedWith": [
        {
          "termId": "step-functions",
          "term": "AWS Step Functions (Standard vs Express, Distributed Map, Wait states)",
          "difference": "Step Functions is general workflow orchestration with retries, history, human callbacks and large S3 inputs."
        },
        {
          "termId": "intelligent-prompt-routing",
          "term": "Intelligent Prompt Routing (prompt routers)",
          "difference": "A prompt router picks one model per request; it cannot call two models and combine outputs."
        }
      ],
      "inMock": true,
      "tags": [
        "orchestration"
      ]
    },
    {
      "id": "bedrock-guardrails",
      "term": "Amazon Bedrock Guardrails",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Configurable safety policies for Bedrock apps: content filters, denied topics, word filters, sensitive information filters, contextual grounding and Automated Reasoning checks.",
      "examTrigger": "If the question says denied topics, PII masking or harmful content with least custom filtering code, pick Guardrails (unless PII must be removed before reaching Bedrock).",
      "howItWorks": "A guardrail can be attached to model calls or run on its own with ApplyGuardrail; it blocks or masks based on its policies.",
      "confusedWith": [
        {
          "termId": "amazon-comprehend",
          "term": "Amazon Comprehend",
          "difference": "Comprehend runs outside Bedrock, so it can remove PII before a request reaches Bedrock."
        },
        {
          "termId": "amazon-macie",
          "term": "Amazon Macie",
          "difference": "Macie finds sensitive data stored in S3; it does not filter live prompts."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "safety"
      ]
    },
    {
      "id": "guardrail-content-filters",
      "term": "Guardrails content filters (incl. Prompt Attack)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Filters that detect harmful categories such as hate, violence, sexual content and prompt attacks in inputs and outputs.",
      "examTrigger": "If the question says block harmful content or prompt injection with a managed control, pick content filters.",
      "howItWorks": "Each category has a strength; content above it is blocked.",
      "confusedWith": [
        {
          "termId": "guardrail-denied-topics",
          "term": "Guardrails denied topics",
          "difference": "Denied topics block subjects you define, not harm categories."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "safety"
      ]
    },
    {
      "id": "guardrail-denied-topics",
      "term": "Guardrails denied topics",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A guardrail policy that blocks conversations about topics you define in plain language.",
      "examTrigger": "If the question says legal requires denied topic controls, pick Guardrails denied topics.",
      "howItWorks": "You describe topics with examples; matching inputs or outputs are blocked.",
      "confusedWith": [
        {
          "termId": "guardrail-word-filters",
          "term": "Guardrails word filters",
          "difference": "Word filters block exact words or phrases, not whole topics."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "safety"
      ]
    },
    {
      "id": "guardrail-word-filters",
      "term": "Guardrails word filters",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A guardrail policy that blocks exact words or phrases, including profanity from a managed list.",
      "examTrigger": "If the question says block specific words or competitor names, pick word filters.",
      "howItWorks": "Matching text is blocked regardless of context.",
      "confusedWith": [
        {
          "termId": "guardrail-denied-topics",
          "term": "Guardrails denied topics",
          "difference": "Denied topics understand meaning; word filters match literal text."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "safety"
      ]
    },
    {
      "id": "guardrail-sensitive-info",
      "term": "Guardrails sensitive information filters (PII, ANONYMIZE)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A guardrail policy that detects PII and either blocks or masks (anonymizes) it in prompts and responses.",
      "examTrigger": "If the question says PII masking inside Bedrock with least code, pick sensitive information filters; if PII must be removed BEFORE reaching Bedrock, pick Comprehend DetectPiiEntities.",
      "howItWorks": "Detected entities are replaced with placeholders like {NAME}; tool arguments and tool results may need extra app-level redaction.",
      "confusedWith": [
        {
          "termId": "comprehend-detect-pii",
          "term": "Comprehend DetectPiiEntities",
          "difference": "Comprehend can redact before the request ever reaches Bedrock and returns offsets and confidence."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "pii"
      ]
    },
    {
      "id": "guardrail-contextual-grounding",
      "term": "Guardrails contextual grounding checks",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A guardrail check that scores whether a response is grounded in the source and relevant to the query, and blocks it if scores are too low.",
      "examTrigger": "If the question says a runtime check that blocks ungrounded answers, pick contextual grounding; to diagnose retrieval quality offline, pick retrieve-only RAG evaluation.",
      "howItWorks": "You give the grounding source, the query and the response; the check returns grounding and relevance scores.",
      "confusedWith": [
        {
          "termId": "rag-evaluation",
          "term": "Bedrock RAG evaluation: retrieve-only vs retrieve-and-generate",
          "difference": "RAG evaluation measures retrieval and answer quality offline; grounding checks act on live responses."
        }
      ],
      "inMock": true,
      "tags": [
        "safety",
        "eval"
      ]
    },
    {
      "id": "guardrail-automated-reasoning",
      "term": "Guardrails Automated Reasoning checks",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A guardrail check that validates responses against rules extracted from your policy documents using formal logic.",
      "examTrigger": "If the question says verify answers against policy rules with provable logic, pick Automated Reasoning checks.",
      "howItWorks": "It reports findings such as valid or invalid against the encoded rules.",
      "confusedWith": [
        {
          "termId": "guardrail-contextual-grounding",
          "term": "Guardrails contextual grounding checks",
          "difference": "Contextual grounding compares to retrieved text by score; Automated Reasoning checks logical rules."
        }
      ],
      "inMock": true,
      "tags": [
        "safety",
        "compliance"
      ]
    },
    {
      "id": "apply-guardrail",
      "term": "ApplyGuardrail API",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Runs a Bedrock guardrail on any text by itself, without calling a model.",
      "examTrigger": "If the question says check text without invoking an FM, or screen drafts or tool results, pick ApplyGuardrail (source INPUT before, OUTPUT after).",
      "howItWorks": "It returns action (for example NONE or GUARDRAIL_INTERVENED) and outputs, so the app can block, mask or pass the text.",
      "confusedWith": [
        {
          "termId": "bedrock-guardrails",
          "term": "Amazon Bedrock Guardrails",
          "difference": "Attaching a guardrail to a model call checks input and final output, not text between steps like tool results."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "safety"
      ]
    },
    {
      "id": "guardrail-tag-suffix",
      "term": "Guardrail input tagging (tagSuffix)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Marks which part of a prompt the guardrail should evaluate, using XML-style tags with a suffix.",
      "examTrigger": "If the question says a user can inject the closing tag to skip the guardrail in a streaming call, use a new random suffix per request and set amazon-bedrock-guardrailConfig.tagSuffix.",
      "howItWorks": "A random, unpredictable suffix stops users from closing the tagged section early.",
      "confusedWith": [
        {
          "termId": "guardrail-content-filters",
          "term": "Guardrails content filters (incl. Prompt Attack)",
          "difference": "Prompt Attack filtering does not stop tag injection by itself if the suffix is guessable."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "streaming"
      ]
    },
    {
      "id": "prompt-management",
      "term": "Amazon Bedrock Prompt Management",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Stores prompts with variables, variants and reviewed versions so apps call a prompt ARN instead of embedding prompt text.",
      "examTrigger": "If the question says reusable prompts, reviewed prompt releases or promote tested prompt changes, pick Prompt Management.",
      "howItWorks": "You create a prompt with {{variables}}, save versions, test and compare variants, and invoke a version's ARN with promptVariables.",
      "confusedWith": [
        {
          "termId": "bedrock-flows",
          "term": "Amazon Bedrock Flows (Prompt Flows)",
          "difference": "Flows orchestrate steps; Prompt Management stores and versions the prompts those steps use."
        }
      ],
      "inMock": true,
      "tags": [
        "prompts",
        "governance"
      ]
    },
    {
      "id": "intelligent-prompt-routing",
      "term": "Intelligent Prompt Routing (prompt routers)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A Bedrock router that sends each request to one of two models in the same family based on predicted response quality, to balance quality and cost.",
      "examTrigger": "If the question says automatically pick between models in one family by response quality, pick a prompt router.",
      "howItWorks": "You call the router ARN as modelId; default routers exist per family, and configured routers set the models and responseQualityDifference.",
      "confusedWith": [
        {
          "termId": "bedrock-flows",
          "term": "Amazon Bedrock Flows (Prompt Flows)",
          "difference": "If routing depends on your own metadata, or needs two models combined, use Flows or Step Functions instead."
        }
      ],
      "inMock": true,
      "tags": [
        "inference",
        "cost"
      ]
    },
    {
      "id": "prompt-caching",
      "term": "Prompt caching",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Reuses a repeated, unchanged prompt prefix so later requests pay less and start faster.",
      "examTrigger": "If the question says a large stable prefix repeats across requests, pick prompt caching; if most prompt content is dynamic, it helps little.",
      "howItWorks": "Supported models cache the prefix up to a checkpoint; cache reads are cheaper than normal input tokens.",
      "confusedWith": [
        {
          "termId": "semantic-caching",
          "term": "Semantic caching",
          "difference": "Semantic caching stores whole answers for similar questions in your own cache layer."
        },
        {
          "termId": "latency-optimized-inference",
          "term": "Latency-optimized inference (performanceConfig.latency = optimized)",
          "difference": "Latency-optimized inference speeds up requests even when prompts are dynamic."
        }
      ],
      "inMock": true,
      "tags": [
        "cost",
        "latency"
      ]
    },
    {
      "id": "model-evaluation",
      "term": "Amazon Bedrock model evaluation",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Bedrock jobs that score model or prompt outputs: automatic, human-based, LLM-as-a-judge, and RAG evaluation.",
      "examTrigger": "If the question says compare prompts or models before release with scored results, pick a Bedrock model evaluation job.",
      "howItWorks": "Datasets are in S3 as JSONL; reports are written back to S3.",
      "confusedWith": [
        {
          "termId": "agentcore-evaluations",
          "term": "AgentCore Evaluations",
          "difference": "AgentCore Evaluations scores live agent behavior such as tool and skill selection."
        }
      ],
      "inMock": true,
      "tags": [
        "eval"
      ]
    },
    {
      "id": "eval-automatic",
      "term": "Automatic model evaluation",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Evaluation where Bedrock runs the model on a dataset and computes metrics like accuracy, robustness and toxicity.",
      "examTrigger": "If the question says gate a release automatically on SME reference responses without human reviewers, pick automatic evaluation with the SME JSONL in S3.",
      "howItWorks": "Built-in datasets or your own prompts with references are used; the model is invoked during the job.",
      "confusedWith": [
        {
          "termId": "eval-llm-judge",
          "term": "LLM-as-a-judge evaluation",
          "difference": "LLM-as-a-judge can score saved outputs without invoking the generator again."
        }
      ],
      "inMock": true,
      "tags": [
        "eval"
      ]
    },
    {
      "id": "eval-human",
      "term": "Human-based model evaluation",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Evaluation where human workers rate outputs with metrics such as ThumbsUpDown, Likert scales or ComparisonChoice.",
      "examTrigger": "If the question says human preference ratings, or raters choose which saved response is better, pick human-based evaluation.",
      "howItWorks": "Bring-your-own inference lets you supply saved outputs (two modelResponses per prompt) so generators are not invoked again.",
      "confusedWith": [
        {
          "termId": "eval-llm-judge",
          "term": "LLM-as-a-judge evaluation",
          "difference": "LLM-as-a-judge uses a model as the rater, not people."
        }
      ],
      "inMock": true,
      "tags": [
        "eval"
      ]
    },
    {
      "id": "eval-llm-judge",
      "term": "LLM-as-a-judge evaluation",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Evaluation where a judge model scores responses on built-in metrics like Builtin.Correctness, Builtin.Harmfulness or Builtin.Stereotyping.",
      "examTrigger": "If the question says automated bias or stereotyping check on already generated responses without invoking the generator again, pick LLM-as-a-judge with Builtin.Stereotyping.",
      "howItWorks": "You supply responses; the judge scores them and writes a detailed report to S3.",
      "confusedWith": [
        {
          "termId": "eval-automatic",
          "term": "Automatic model evaluation",
          "difference": "Automatic evaluation invokes the generator model during the job."
        }
      ],
      "inMock": true,
      "tags": [
        "eval",
        "responsible-ai"
      ]
    },
    {
      "id": "rag-evaluation",
      "term": "Bedrock RAG evaluation: retrieve-only vs retrieve-and-generate",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Evaluation jobs for Knowledge Bases: retrieve-only scores the search step; retrieve-and-generate scores the final answer.",
      "examTrigger": "If the question says find whether retrieval, not generation, is the cause, pick retrieve-only (Builtin.ContextRelevance, Builtin.ContextCoverage).",
      "howItWorks": "Retrieve-and-generate uses metrics like Builtin.Faithfulness and Builtin.Correctness on generated answers and citations.",
      "confusedWith": [
        {
          "termId": "guardrail-contextual-grounding",
          "term": "Guardrails contextual grounding checks",
          "difference": "Grounding checks block ungrounded live responses; RAG evaluation scores retrieval or answers offline."
        }
      ],
      "inMock": true,
      "tags": [
        "eval",
        "rag"
      ]
    },
    {
      "id": "model-customization",
      "term": "Bedrock fine-tuning and continued pre-training",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Trains a Bedrock model on your data: fine-tuning uses labeled prompt-response pairs; continued pre-training uses unlabeled domain text.",
      "examTrigger": "If the question says teach a model your domain's language from unlabeled text, pick continued pre-training; labeled examples for a task means fine-tuning.",
      "howItWorks": "Custom models are then used with Provisioned Throughput.",
      "confusedWith": [
        {
          "termId": "rag",
          "term": "Retrieval-Augmented Generation (RAG)",
          "difference": "RAG adds knowledge at query time without training."
        },
        {
          "termId": "model-distillation",
          "term": "Amazon Bedrock Model Distillation",
          "difference": "Distillation trains a smaller student model from a larger teacher."
        }
      ],
      "inMock": true,
      "tags": [
        "customization"
      ]
    },
    {
      "id": "model-distillation",
      "term": "Amazon Bedrock Model Distillation",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Creates a smaller, faster, cheaper student model that learns from a larger teacher model for a use case.",
      "examTrigger": "If the question says keep most of the quality at lower cost and latency, pick distillation.",
      "howItWorks": "Bedrock generates teacher responses (optionally from your prompts) and trains the student.",
      "confusedWith": [
        {
          "termId": "model-customization",
          "term": "Bedrock fine-tuning and continued pre-training",
          "difference": "Fine-tuning adapts a model with your labeled data; distillation transfers a teacher's behavior."
        }
      ],
      "inMock": false,
      "tags": [
        "customization",
        "cost"
      ]
    },
    {
      "id": "custom-model-import",
      "term": "Custom Model Import",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Imports supported open model weights you customized elsewhere into Bedrock to serve them serverless.",
      "examTrigger": "If the question says bring your own fine-tuned open-weights model into Bedrock, pick Custom Model Import.",
      "howItWorks": "Weights in a supported architecture are imported from S3 and invoked through Bedrock APIs.",
      "confusedWith": [
        {
          "termId": "sagemaker-ai",
          "term": "Amazon SageMaker AI",
          "difference": "SageMaker hosts custom models or containers on endpoints you manage."
        }
      ],
      "inMock": true,
      "tags": [
        "customization"
      ]
    },
    {
      "id": "on-demand-throughput",
      "term": "On-Demand throughput",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Pay-per-token Bedrock usage with no commitment, ideal for idle, spiky or unpredictable traffic.",
      "examTrigger": "If the question says available on Bedrock on demand plus idle or spiky traffic plus lowest cost, pick Bedrock on demand (called from Lambda).",
      "howItWorks": "Requests share Bedrock capacity within quotas; no hourly charge when idle.",
      "confusedWith": [
        {
          "termId": "provisioned-throughput",
          "term": "Provisioned Throughput",
          "difference": "Provisioned Throughput is paid hourly whether used or not."
        },
        {
          "termId": "sagemaker-real-time-endpoint",
          "term": "SageMaker real-time endpoint",
          "difference": "SageMaker endpoints bill every hour, even idle."
        }
      ],
      "inMock": true,
      "tags": [
        "inference",
        "cost"
      ]
    },
    {
      "id": "provisioned-throughput",
      "term": "Provisioned Throughput",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Reserved Bedrock model capacity bought for a term and billed by time, for steady heavy traffic or custom models.",
      "examTrigger": "If the question says guaranteed throughput for steady high volume, or using a custom model, pick Provisioned Throughput.",
      "howItWorks": "You commit to model units; custom models from fine-tuning or continued pre-training need it for inference.",
      "confusedWith": [
        {
          "termId": "on-demand-throughput",
          "term": "On-Demand throughput",
          "difference": "On-demand costs nothing when idle."
        }
      ],
      "inMock": true,
      "tags": [
        "inference",
        "cost"
      ]
    },
    {
      "id": "cross-region-inference",
      "term": "Cross-Region inference (inference profiles)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "An inference profile ID used as modelId so Bedrock routes requests across Regions in a geography (for example EU) for resilience and throughput.",
      "examTrigger": "If the question says regional disruptions or demand spikes while processing must stay in the EU, pick the EU Geographic Cross-Region Inference profile.",
      "howItWorks": "Set modelId to the profile ID or ARN, use GetInferenceProfile to see destination Regions, and allow all listed destination Regions in IAM.",
      "confusedWith": [
        {
          "termId": "provisioned-throughput",
          "term": "Provisioned Throughput",
          "difference": "Cross-Region inference needs no provisioned-capacity commitment."
        }
      ],
      "inMock": true,
      "tags": [
        "inference",
        "resilience"
      ]
    },
    {
      "id": "batch-inference",
      "term": "Bedrock batch inference",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Runs a large set of model requests offline: input JSONL in S3, processed in the background, results written to S3 with recordId.",
      "examTrigger": "If the question says millions of records, no interactive response, and least custom orchestration, pick batch inference.",
      "howItWorks": "You submit a job with S3 input and output locations; each output record matches its input by recordId.",
      "confusedWith": [
        {
          "termId": "on-demand-throughput",
          "term": "On-Demand throughput",
          "difference": "On-demand is for interactive requests."
        },
        {
          "termId": "sagemaker-batch-transform",
          "term": "SageMaker Batch Transform",
          "difference": "Batch Transform runs batch jobs on SageMaker models."
        }
      ],
      "inMock": true,
      "tags": [
        "inference",
        "cost"
      ]
    },
    {
      "id": "model-invocation-logging",
      "term": "Bedrock model invocation logging",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Records Bedrock requests and responses (including prompts, completions, token counts) to CloudWatch Logs and/or S3 in the account and Region.",
      "examTrigger": "If the question says investigate prompt and response content or group calls by requestMetadata, pick model invocation logging.",
      "howItWorks": "It is off by default; once enabled it captures supported runtime calls and any requestMetadata you add.",
      "confusedWith": [
        {
          "termId": "cloudtrail",
          "term": "AWS CloudTrail",
          "difference": "CloudTrail records who called which API, not prompt and response bodies."
        },
        {
          "termId": "cloudwatch-bedrock-metrics",
          "term": "AWS/Bedrock metrics (InvocationLatency, TimeToFirstToken, token counts, InvocationThrottles)",
          "difference": "Metrics are aggregate numbers, not prompt text."
        }
      ],
      "inMock": true,
      "tags": [
        "observability",
        "audit"
      ]
    },
    {
      "id": "request-metadata",
      "term": "requestMetadata",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Key-value pairs you attach to a Bedrock runtime call that are written into invocation logs to group or correlate requests.",
      "examTrigger": "If the question says correlate calls with tenant, workflow, QA run, prompt version or release without changing prompt text, add requestMetadata.",
      "howItWorks": "Values appear in the invocation log records so Logs Insights or Athena can filter by them.",
      "confusedWith": [
        {
          "termId": "model-invocation-logging",
          "term": "Bedrock model invocation logging",
          "difference": "requestMetadata only helps if invocation logging is enabled."
        }
      ],
      "inMock": true,
      "tags": [
        "observability"
      ]
    },
    {
      "id": "count-tokens",
      "term": "CountTokens API",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Counts the input tokens of a Converse or InvokeModel request before sending it.",
      "examTrigger": "If the question says reduce token spend or check why long requests throttle, pick CountTokens to prune history and set maxTokens.",
      "howItWorks": "It returns the token count for the given input; max_tokens is also reserved against token quotas.",
      "confusedWith": [
        {
          "termId": "token-throttling",
          "term": "Token-based throttling (InvocationThrottles, EstimatedTPMQuotaUsage)",
          "difference": "Throttling is the symptom; CountTokens is the tool to measure and control token use."
        }
      ],
      "inMock": true,
      "tags": [
        "cost",
        "throttling"
      ]
    },
    {
      "id": "bedrock-data-automation",
      "term": "Amazon Bedrock Data Automation (BDA)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Turns documents, images, audio and video in S3 into structured output for generative AI, with standard output or custom blueprints.",
      "examTrigger": "If the question says extract a fixed set of fields from forms, photos or audio with least pipeline code, pick BDA blueprints; standard scene summaries use standard output.",
      "howItWorks": "Standard output gives summaries and full text; blueprints define the exact fields to extract per modality.",
      "confusedWith": [
        {
          "termId": "amazon-textract",
          "term": "Amazon Textract",
          "difference": "Textract extracts text and forms from documents only."
        },
        {
          "termId": "amazon-transcribe",
          "term": "Amazon Transcribe",
          "difference": "Transcribe is for speech; BDA can process audio too but Transcribe adds custom vocabularies."
        }
      ],
      "inMock": true,
      "tags": [
        "data",
        "multimodal"
      ]
    },
    {
      "id": "bedrock-marketplace",
      "term": "Amazon Bedrock Marketplace",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A catalog of third-party models you can deploy in Bedrock through SageMaker endpoints.",
      "examTrigger": "If the question says block unapproved Marketplace-backed models before first use, deny them by model ARN with IAM or SCPs, not only Marketplace subscribe actions.",
      "howItWorks": "Marketplace models are subscribed and deployed as endpoints, so access control is by model ARN.",
      "confusedWith": [
        {
          "termId": "sagemaker-jumpstart",
          "term": "SageMaker JumpStart",
          "difference": "JumpStart is the SageMaker model catalog."
        }
      ],
      "inMock": true,
      "tags": [
        "governance"
      ]
    },
    {
      "id": "agentcore",
      "term": "Amazon Bedrock AgentCore",
      "systemId": "agentcore",
      "systemName": "Amazon Bedrock AgentCore",
      "shortDef": "A set of modular services to deploy and operate agents built with any framework (Strands, LangGraph, CrewAI) at enterprise scale.",
      "examTrigger": "If the question says run your own agent framework, MCP tools, agent memory or agent traces, think AgentCore.",
      "howItWorks": "Its parts are Runtime, Gateway, Memory, Identity, Observability, Code Interpreter, Browser and Evaluations, usable together or separately.",
      "confusedWith": [
        {
          "termId": "bedrock-agents",
          "term": "Amazon Bedrock Agents (Agents Classic)",
          "difference": "Bedrock Agents is one managed agent with Bedrock's own reasoning loop."
        }
      ],
      "inMock": true,
      "tags": [
        "agents"
      ]
    },
    {
      "id": "agentcore-runtime",
      "term": "AgentCore Runtime",
      "systemId": "agentcore",
      "systemName": "Amazon Bedrock AgentCore",
      "shortDef": "A serverless runtime that hosts agent or tool code from any framework, with session isolation.",
      "examTrigger": "If the question says host an agent written in Strands or LangGraph without managing servers, pick AgentCore Runtime.",
      "howItWorks": "You package the agent and deploy it; Runtime scales it and isolates sessions.",
      "confusedWith": [
        {
          "termId": "agentcore-gateway",
          "term": "AgentCore Gateway",
          "difference": "Gateway exposes tools over MCP; Runtime runs agent code."
        }
      ],
      "inMock": true,
      "tags": [
        "agents",
        "compute"
      ]
    },
    {
      "id": "agentcore-gateway",
      "term": "AgentCore Gateway",
      "systemId": "agentcore",
      "systemName": "Amazon Bedrock AgentCore",
      "shortDef": "Turns APIs, Lambda functions and existing MCP servers into MCP-compatible tools behind one MCP URL with one consolidated tools/list.",
      "examTrigger": "If the question says one MCP URL for all tools, or expose an existing ECS MCP server or Lambda as a tool, pick AgentCore Gateway.",
      "howItWorks": "You add targets (Lambda target with a tool schema, MCP server target, OpenAPI, and others) and set inbound and outbound auth such as OAuth.",
      "confusedWith": [
        {
          "termId": "agentcore-runtime",
          "term": "AgentCore Runtime",
          "difference": "An existing MCP server can be added as an MCP server target without redeploying to Runtime."
        },
        {
          "termId": "api-gateway",
          "term": "Amazon API Gateway (REST vs HTTP APIs)",
          "difference": "API Gateway is a general HTTP API front door, not an MCP tool gateway."
        }
      ],
      "inMock": true,
      "tags": [
        "agents",
        "mcp"
      ]
    },
    {
      "id": "agentcore-memory",
      "term": "AgentCore Memory",
      "systemId": "agentcore",
      "systemName": "Amazon Bedrock AgentCore",
      "shortDef": "Managed agent memory: short-term raw events per session and long-term memories extracted by strategies such as summaries, semantic facts and user preferences.",
      "examTrigger": "If the question says remember client preferences across sessions for a year while raw events expire after 30 days, pick a USER_PREFERENCE long-term strategy.",
      "howItWorks": "Raw events have their own retention; long-term records extracted from them can be kept longer.",
      "confusedWith": [
        {
          "termId": "agentcore-gateway",
          "term": "AgentCore Gateway",
          "difference": "Gateway sessions are for tool connections, not stored user preferences."
        }
      ],
      "inMock": true,
      "tags": [
        "agents",
        "memory"
      ]
    },
    {
      "id": "agentcore-identity",
      "term": "AgentCore Identity",
      "systemId": "agentcore",
      "systemName": "Amazon Bedrock AgentCore",
      "shortDef": "Manages agent identities and credentials so agents can securely call AWS and third-party services with OAuth or API keys.",
      "examTrigger": "If the question says agents need credentials for external tools without hardcoding secrets, pick AgentCore Identity.",
      "howItWorks": "It handles inbound authentication of callers and outbound tokens for tools.",
      "confusedWith": [
        {
          "termId": "secrets-manager",
          "term": "AWS Secrets Manager",
          "difference": "Secrets Manager stores secrets; Identity manages agent sign-in and token flows."
        }
      ],
      "inMock": false,
      "tags": [
        "agents",
        "security"
      ]
    },
    {
      "id": "agentcore-observability",
      "term": "AgentCore Observability",
      "systemId": "agentcore",
      "systemName": "Amazon Bedrock AgentCore",
      "shortDef": "Tracing and metrics for agents: shows the invocation sequence, LLM calls, tool results and errors in CloudWatch.",
      "examTrigger": "If the question says see agent steps and tool failures with minimal custom tracing code, enable AgentCore observability with X-Ray, Transaction Search and ADOT.",
      "howItWorks": "Agents emit OpenTelemetry data through ADOT; CloudWatch GenAI Observability dashboards and Transaction Search show traces.",
      "confusedWith": [
        {
          "termId": "model-invocation-logging",
          "term": "Bedrock model invocation logging",
          "difference": "Invocation logs show model prompts and responses, not agent tool sequences."
        },
        {
          "termId": "xray",
          "term": "AWS X-Ray",
          "difference": "Plain X-Ray SDK tracing of the caller misses agent-internal steps."
        }
      ],
      "inMock": true,
      "tags": [
        "agents",
        "observability"
      ]
    },
    {
      "id": "agentcore-code-interpreter",
      "term": "AgentCore Code Interpreter",
      "systemId": "agentcore",
      "systemName": "Amazon Bedrock AgentCore",
      "shortDef": "A managed sandbox where an agent can run code safely, for example for calculations or data analysis.",
      "examTrigger": "If the question says the agent must run generated code securely, pick Code Interpreter.",
      "howItWorks": "The agent sends code to an isolated session and gets the output back.",
      "confusedWith": [
        {
          "termId": "lambda",
          "term": "AWS Lambda",
          "difference": "Lambda runs your deployed functions, not ad hoc agent-generated code in a sandbox."
        }
      ],
      "inMock": false,
      "tags": [
        "agents",
        "tools"
      ]
    },
    {
      "id": "agentcore-browser",
      "term": "AgentCore Browser Tool",
      "systemId": "agentcore",
      "systemName": "Amazon Bedrock AgentCore",
      "shortDef": "A managed, isolated browser that agents use to navigate and interact with websites.",
      "examTrigger": "If the question says the agent must click through web pages, pick the Browser tool.",
      "howItWorks": "The agent controls a cloud browser session and reads page content.",
      "confusedWith": [
        {
          "termId": "agentcore-code-interpreter",
          "term": "AgentCore Code Interpreter",
          "difference": "Code Interpreter runs code; Browser drives websites."
        }
      ],
      "inMock": false,
      "tags": [
        "agents",
        "tools"
      ]
    },
    {
      "id": "agentcore-evaluations",
      "term": "AgentCore Evaluations",
      "systemId": "agentcore",
      "systemName": "Amazon Bedrock AgentCore",
      "shortDef": "Scores agent behavior (such as correct tool or skill selection and instruction following) with on-demand, batch or online evaluations.",
      "examTrigger": "If the question says continuously score live agent traffic with sampling and filters and no added request latency, pick an online evaluation configuration.",
      "howItWorks": "It reads agent telemetry and runs evaluators; online mode samples live traffic, batch mode scores exported sessions later.",
      "confusedWith": [
        {
          "termId": "model-evaluation",
          "term": "Amazon Bedrock model evaluation",
          "difference": "Bedrock model evaluation scores model outputs on datasets before release."
        }
      ],
      "inMock": true,
      "tags": [
        "agents",
        "eval"
      ]
    },
    {
      "id": "strands-agents",
      "term": "Strands Agents",
      "systemId": "agentcore",
      "systemName": "Amazon Bedrock AgentCore",
      "shortDef": "An open-source SDK for building agents model-first, often deployed on AgentCore Runtime.",
      "examTrigger": "If the question says a Strands-based agent, think an agent framework that can run on or outside AgentCore.",
      "howItWorks": "It defines the agent's model, tools and loop in code and can emit OpenTelemetry telemetry.",
      "confusedWith": [
        {
          "termId": "agentcore-runtime",
          "term": "AgentCore Runtime",
          "difference": "Runtime hosts the agent; Strands is the framework used to write it."
        }
      ],
      "inMock": true,
      "tags": [
        "agents",
        "framework"
      ]
    },
    {
      "id": "sagemaker-ai",
      "term": "Amazon SageMaker AI",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "The AWS service to build, train and host your own models on infrastructure you choose; endpoints bill hourly, even when idle.",
      "examTrigger": "If the question says custom model or custom container, or self-hosted model, pick SageMaker; for ready-made models with spiky traffic, pick Bedrock on demand.",
      "howItWorks": "You deploy model artifacts and containers to endpoints or jobs and manage instances.",
      "confusedWith": [
        {
          "termId": "bedrock-runtime",
          "term": "Amazon Bedrock Runtime (bedrock-runtime endpoint)",
          "difference": "Bedrock serves ready-made foundation models pay-per-use with no servers."
        }
      ],
      "inMock": true,
      "tags": [
        "inference"
      ]
    },
    {
      "id": "sagemaker-jumpstart",
      "term": "SageMaker JumpStart",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "A SageMaker hub of pre-trained models and solutions you can deploy or fine-tune, still on SageMaker endpoints.",
      "examTrigger": "If the question says custom model or fine-tune an open model monthly and serve a real-time API, JumpStart on SageMaker fits; it is not the lowest-cost idle option.",
      "howItWorks": "Deploying from JumpStart creates a SageMaker endpoint that runs continuously.",
      "confusedWith": [
        {
          "termId": "bedrock-marketplace",
          "term": "Amazon Bedrock Marketplace",
          "difference": "Bedrock gives serverless access to many foundation models."
        }
      ],
      "inMock": true,
      "tags": [
        "inference"
      ]
    },
    {
      "id": "sagemaker-real-time-endpoint",
      "term": "SageMaker real-time endpoint",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "An always-on endpoint for low-latency inference on models you host.",
      "examTrigger": "If the question says lowest cost for idle or spiky traffic, a real-time endpoint is usually wrong because it bills hourly.",
      "howItWorks": "Instances run continuously behind the endpoint.",
      "confusedWith": [
        {
          "termId": "sagemaker-serverless-inference",
          "term": "SageMaker Serverless Inference",
          "difference": "Serverless Inference scales down when idle."
        },
        {
          "termId": "on-demand-throughput",
          "term": "On-Demand throughput",
          "difference": "Bedrock on demand charges per token."
        }
      ],
      "inMock": true,
      "tags": [
        "inference",
        "cost"
      ]
    },
    {
      "id": "sagemaker-serverless-inference",
      "term": "SageMaker Serverless Inference",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Endpoint option that scales with traffic and has no instance to manage, for intermittent traffic and smaller models.",
      "examTrigger": "If the question says intermittent traffic on a self-hosted model, pick Serverless Inference.",
      "howItWorks": "It can have cold starts and is not meant for very large LLMs.",
      "confusedWith": [
        {
          "termId": "sagemaker-real-time-endpoint",
          "term": "SageMaker real-time endpoint",
          "difference": "Real-time keeps instances running."
        }
      ],
      "inMock": true,
      "tags": [
        "inference"
      ]
    },
    {
      "id": "sagemaker-async-inference",
      "term": "SageMaker Asynchronous Inference",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Queues inference requests with large payloads or long processing, stores results in S3, and can scale to zero.",
      "examTrigger": "If the question says large payloads and results can come later, pick Asynchronous Inference.",
      "howItWorks": "Requests go to a queue; the endpoint processes them and writes output to S3.",
      "confusedWith": [
        {
          "termId": "sagemaker-batch-transform",
          "term": "SageMaker Batch Transform",
          "difference": "Batch Transform processes a whole dataset offline, not queued requests."
        }
      ],
      "inMock": true,
      "tags": [
        "inference"
      ]
    },
    {
      "id": "sagemaker-batch-transform",
      "term": "SageMaker Batch Transform",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Runs inference on an entire dataset in S3 offline, then shuts down.",
      "examTrigger": "If the question says score a whole dataset on a schedule with a hosted model, pick Batch Transform.",
      "howItWorks": "A transform job reads S3 input, runs the model and writes S3 output.",
      "confusedWith": [
        {
          "termId": "batch-inference",
          "term": "Bedrock batch inference",
          "difference": "Bedrock batch inference is the Bedrock version for foundation models."
        }
      ],
      "inMock": false,
      "tags": [
        "inference"
      ]
    },
    {
      "id": "sagemaker-lmi",
      "term": "SageMaker LMI containers (Large Model Inference)",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "AWS containers optimized for serving large language models on SageMaker, with options to load big uncompressed model shards from S3.",
      "examTrigger": "If the question says host a large open-source LLM with uncompressed shards and LLM-serving optimizations, pick an LMI container with ModelDataSource, CompressionType None, and larger VolumeSizeInGB.",
      "howItWorks": "ModelDataSource can stream uncompressed files from an S3 prefix; big models need enough storage volume and startup timeout.",
      "confusedWith": [
        {
          "termId": "sagemaker-serverless-inference",
          "term": "SageMaker Serverless Inference",
          "difference": "Serverless Inference is not suited to very large LLMs."
        }
      ],
      "inMock": true,
      "tags": [
        "inference"
      ]
    },
    {
      "id": "sagemaker-clarify",
      "term": "SageMaker Clarify",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Detects bias in data and models and explains model predictions.",
      "examTrigger": "If the question says measure bias or explain predictions for a SageMaker model, pick Clarify.",
      "howItWorks": "It computes bias metrics and feature attributions.",
      "confusedWith": [
        {
          "termId": "eval-llm-judge",
          "term": "LLM-as-a-judge evaluation",
          "difference": "LLM-as-a-judge checks bias in generated text inside Bedrock."
        }
      ],
      "inMock": true,
      "tags": [
        "responsible-ai",
        "eval"
      ]
    },
    {
      "id": "sagemaker-model-monitor",
      "term": "SageMaker Model Monitor",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Watches deployed SageMaker models for data quality, model quality, bias and feature drift.",
      "examTrigger": "If the question says detect drift on a SageMaker endpoint over time, pick Model Monitor.",
      "howItWorks": "It compares live traffic to a baseline and raises alerts.",
      "confusedWith": [
        {
          "termId": "cloudwatch-bedrock-metrics",
          "term": "AWS/Bedrock metrics (InvocationLatency, TimeToFirstToken, token counts, InvocationThrottles)",
          "difference": "CloudWatch Bedrock metrics track latency and tokens, not model drift."
        }
      ],
      "inMock": true,
      "tags": [
        "observability"
      ]
    },
    {
      "id": "sagemaker-pipelines",
      "term": "SageMaker Pipelines",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Builds and runs ML workflows (processing, training, evaluation, registration) as repeatable steps.",
      "examTrigger": "If the question says automate an ML training and release workflow, pick Pipelines.",
      "howItWorks": "Steps run in order and can register models to the Model Registry.",
      "confusedWith": [
        {
          "termId": "step-functions",
          "term": "AWS Step Functions (Standard vs Express, Distributed Map, Wait states)",
          "difference": "Step Functions orchestrates general AWS workflows."
        }
      ],
      "inMock": false,
      "tags": [
        "mlops"
      ]
    },
    {
      "id": "sagemaker-hyperpod",
      "term": "SageMaker HyperPod",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Managed clusters for large-scale distributed training of foundation models, with automatic recovery.",
      "examTrigger": "If the question says train a large model across many GPUs, pick HyperPod.",
      "howItWorks": "It keeps long training jobs running by replacing faulty nodes.",
      "confusedWith": [
        {
          "termId": "sagemaker-pipelines",
          "term": "SageMaker Pipelines",
          "difference": "Pipelines orchestrates steps; HyperPod is training compute."
        }
      ],
      "inMock": false,
      "tags": [
        "training"
      ]
    },
    {
      "id": "sagemaker-ground-truth",
      "term": "SageMaker Ground Truth",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Data labeling service using human workers, with optional automated labeling.",
      "examTrigger": "If the question says label training data with humans, pick Ground Truth.",
      "howItWorks": "Workers label images, text or other data through a managed workflow.",
      "confusedWith": [
        {
          "termId": "eval-human",
          "term": "Human-based model evaluation",
          "difference": "Human model evaluation rates model outputs, not labels training data."
        }
      ],
      "inMock": false,
      "tags": [
        "data"
      ]
    },
    {
      "id": "sagemaker-feature-store",
      "term": "SageMaker Feature Store",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Stores, shares and serves ML features for training and inference.",
      "examTrigger": "If the question says reuse engineered features across models, pick Feature Store.",
      "howItWorks": "It has online storage for low latency and offline storage for training.",
      "confusedWith": [
        {
          "termId": "aws-glue",
          "term": "AWS Glue (ETL, Data Catalog, Data Quality)",
          "difference": "Glue prepares and catalogs data; Feature Store serves ML features."
        }
      ],
      "inMock": false,
      "tags": [
        "data"
      ]
    },
    {
      "id": "sagemaker-model-registry",
      "term": "SageMaker Model Registry (Model Package Groups)",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Catalogs model versions as model packages in groups, with approval status for deployment.",
      "examTrigger": "If the question says register each tuned model and manually approve the candidate, pick the Model Registry.",
      "howItWorks": "Approved versions are deployed to endpoints with guarded rollout options.",
      "confusedWith": [
        {
          "termId": "sagemaker-model-cards",
          "term": "SageMaker Model Cards",
          "difference": "Model Cards document models; the Registry manages versions for deployment."
        }
      ],
      "inMock": true,
      "tags": [
        "mlops",
        "governance"
      ]
    },
    {
      "id": "sagemaker-guarded-deployments",
      "term": "SageMaker guarded endpoint deployments (blue/green, canary, linear)",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Updates an endpoint safely: canary sends a small share of traffic to the new version first, then shifts the rest, and rolls back on CloudWatch alarms.",
      "examTrigger": "If the question says send a small canary of traffic first, then shift the rest without custom routing, and auto rollback on alarms, pick blue/green canary deployment guardrails.",
      "howItWorks": "Linear moves traffic in several increments; rolling replaces capacity in batches without a separate fleet.",
      "confusedWith": [
        {
          "termId": "sagemaker-model-registry",
          "term": "SageMaker Model Registry (Model Package Groups)",
          "difference": "The Registry approves a version; guarded deployments control how it rolls out."
        }
      ],
      "inMock": true,
      "tags": [
        "mlops"
      ]
    },
    {
      "id": "sagemaker-model-cards",
      "term": "SageMaker Model Cards",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Standardized documents that record a model's intended use, training details, evaluation and risk, exportable as PDF.",
      "examTrigger": "If the question says one AWS governance artifact with model-level details for models in and outside SageMaker, pick a separate Model Card per model.",
      "howItWorks": "Cards can describe external models in their JSON content and be exported for auditors.",
      "confusedWith": [
        {
          "termId": "sagemaker-model-registry",
          "term": "SageMaker Model Registry (Model Package Groups)",
          "difference": "The Registry tracks deployable versions, not governance documents."
        }
      ],
      "inMock": true,
      "tags": [
        "governance"
      ]
    },
    {
      "id": "sagemaker-studio",
      "term": "SageMaker Studio / SageMaker Unified Studio",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "The web IDE and workspace for building, training and deploying ML and generative AI apps.",
      "examTrigger": "If the question says a single development environment for data and AI teams, pick Studio.",
      "howItWorks": "It brings notebooks, jobs, models and data tools into one interface.",
      "confusedWith": [
        {
          "termId": "sagemaker-jumpstart",
          "term": "SageMaker JumpStart",
          "difference": "JumpStart is a model hub available inside Studio."
        }
      ],
      "inMock": false,
      "tags": [
        "tooling"
      ]
    },
    {
      "id": "sagemaker-processing",
      "term": "SageMaker Processing",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Runs data processing or evaluation code in containers as jobs, without persistent compute.",
      "examTrigger": "If the question says custom Python validation of large files without persistent compute, pick SageMaker Processing.",
      "howItWorks": "A job starts containers, reads S3 input, runs your script and writes S3 output.",
      "confusedWith": [
        {
          "termId": "aws-glue",
          "term": "AWS Glue (ETL, Data Catalog, Data Quality)",
          "difference": "Glue is for managed ETL and data quality rules."
        },
        {
          "termId": "lambda",
          "term": "AWS Lambda",
          "difference": "Lambda has time and size limits that big files can exceed."
        }
      ],
      "inMock": true,
      "tags": [
        "data"
      ]
    },
    {
      "id": "opensearch-serverless",
      "term": "Amazon OpenSearch Serverless (vector search collection)",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "A serverless OpenSearch vector store where you control access policies and filterable text and metadata fields; supports hybrid search.",
      "examTrigger": "If the question says control vector-store access policies and index fields, avoid capacity planning, and use Bedrock Retrieve with hybrid search, pick an OpenSearch Serverless vector collection.",
      "howItWorks": "It stores embeddings and metadata, scales automatically, and is a common Knowledge Bases vector store.",
      "confusedWith": [
        {
          "termId": "aurora-pgvector",
          "term": "Amazon Aurora PostgreSQL with pgvector",
          "difference": "Aurora pgvector is best when you must join vectors with relational data."
        },
        {
          "termId": "opensearch-neural-search",
          "term": "OpenSearch Service neural search (ML Commons connector to Bedrock)",
          "difference": "Neural search is a feature of OpenSearch Service clusters you manage."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "vector"
      ]
    },
    {
      "id": "opensearch-neural-search",
      "term": "OpenSearch Service neural search (ML Commons connector to Bedrock)",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Lets a managed OpenSearch Service cluster call a Bedrock embedding model during ingestion and queries, keeping your own indexes.",
      "examTrigger": "If the question says OpenSearch should create embeddings itself and keep topic-based indexes, with no separate embedding service, pick neural search with an ML Commons connector.",
      "howItWorks": "Ingestion pipelines embed documents and neural queries embed the query inside OpenSearch.",
      "confusedWith": [
        {
          "termId": "opensearch-serverless",
          "term": "Amazon OpenSearch Serverless (vector search collection)",
          "difference": "Serverless collections are used as a Knowledge Bases vector store with managed ingestion."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "search"
      ]
    },
    {
      "id": "amazon-kendra",
      "term": "Amazon Kendra",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Managed intelligent enterprise search with connectors to many content sources and semantic ranking.",
      "examTrigger": "If the question says enterprise search across many repositories with connectors, pick Kendra.",
      "howItWorks": "It indexes documents and returns ranked passages; it can act as a retriever for generative AI.",
      "confusedWith": [
        {
          "termId": "bedrock-knowledge-bases",
          "term": "Amazon Bedrock Knowledge Bases",
          "difference": "Knowledge Bases manages RAG chunking, embeddings and citations."
        }
      ],
      "inMock": false,
      "tags": [
        "search"
      ]
    },
    {
      "id": "aurora-pgvector",
      "term": "Amazon Aurora PostgreSQL with pgvector",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "A relational database that stores vectors with the pgvector extension, so retrieval can join metadata with existing tables.",
      "examTrigger": "If the question says join retrieval metadata with existing entitlement tables in Aurora and avoid a search cluster, pick Aurora PostgreSQL with pgvector.",
      "howItWorks": "Vectors sit in tables next to business data; Knowledge Bases can use it as its vector store (with the RDS Data API).",
      "confusedWith": [
        {
          "termId": "opensearch-serverless",
          "term": "Amazon OpenSearch Serverless (vector search collection)",
          "difference": "OpenSearch Serverless is a search engine, not a relational database."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "vector"
      ]
    },
    {
      "id": "amazon-neptune",
      "term": "Amazon Neptune (GraphRAG)",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "A graph database; with Knowledge Bases it supports GraphRAG, which uses relationships between entities to improve answers.",
      "examTrigger": "If the question says answers need relationships across connected entities, pick GraphRAG on Neptune.",
      "howItWorks": "Bedrock builds a graph from documents and traverses it during retrieval.",
      "confusedWith": [
        {
          "termId": "aurora-pgvector",
          "term": "Amazon Aurora PostgreSQL with pgvector",
          "difference": "Aurora stores vectors in tables, not entity graphs."
        }
      ],
      "inMock": false,
      "tags": [
        "rag",
        "graph"
      ]
    },
    {
      "id": "s3-vectors",
      "term": "Amazon S3 Vectors",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "S3 storage built for vectors, a low-cost vector store option for large, less frequently queried embedding sets.",
      "examTrigger": "If the question says lowest-cost vector storage at very large scale, pick S3 Vectors.",
      "howItWorks": "Vector buckets and indexes store embeddings and support similarity queries.",
      "confusedWith": [
        {
          "termId": "opensearch-serverless",
          "term": "Amazon OpenSearch Serverless (vector search collection)",
          "difference": "OpenSearch Serverless offers richer search features like hybrid search."
        }
      ],
      "inMock": true,
      "tags": [
        "vector",
        "cost"
      ]
    },
    {
      "id": "amazon-s3",
      "term": "Amazon S3",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Object storage for big files: Knowledge Bases sources, batch inference input and output, evaluation datasets and logs.",
      "examTrigger": "If the question says store large files, datasets or logs cheaply, pick S3.",
      "howItWorks": "Objects live in buckets; other services read and write them.",
      "confusedWith": [
        {
          "termId": "s3-vectors",
          "term": "Amazon S3 Vectors",
          "difference": "S3 Vectors is the vector-specific S3 option for storing embeddings."
        }
      ],
      "inMock": true,
      "tags": [
        "storage"
      ]
    },
    {
      "id": "aws-glue",
      "term": "AWS Glue (ETL, Data Catalog, Data Quality)",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Serverless data integration: ETL jobs, a Data Catalog of tables, and Data Quality rules such as EvaluateDataQuality.",
      "examTrigger": "If the question says block malformed records in an ETL job, quarantine them and alert with least custom code, pick Glue EvaluateDataQuality with CloudWatch metrics and an alarm.",
      "howItWorks": "Glue jobs transform data; Data Quality checks rules and publishes metrics.",
      "confusedWith": [
        {
          "termId": "sagemaker-processing",
          "term": "SageMaker Processing",
          "difference": "Processing runs custom containers; Glue has built-in data quality."
        }
      ],
      "inMock": true,
      "tags": [
        "data"
      ]
    },
    {
      "id": "amazon-textract",
      "term": "Amazon Textract",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Extracts text, handwriting, forms and tables from scanned documents and images.",
      "examTrigger": "If the question says OCR scanned PDFs, pick Textract.",
      "howItWorks": "It returns detected text and structured key-value pairs and tables.",
      "confusedWith": [
        {
          "termId": "bedrock-data-automation",
          "term": "Amazon Bedrock Data Automation (BDA)",
          "difference": "BDA handles documents plus images, audio and video with structured outputs."
        }
      ],
      "inMock": true,
      "tags": [
        "data",
        "ocr"
      ]
    },
    {
      "id": "amazon-comprehend",
      "term": "Amazon Comprehend",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "A natural language service for entities, sentiment, PII detection and custom classification, used outside Bedrock.",
      "examTrigger": "If the question says detect entities or classify intent before prompting, or mask PII in the final body with offsets, pick Comprehend.",
      "howItWorks": "Its APIs return labels with offsets and confidence scores.",
      "confusedWith": [
        {
          "termId": "bedrock-guardrails",
          "term": "Amazon Bedrock Guardrails",
          "difference": "Guardrails run inside Bedrock; Comprehend can process text before it reaches Bedrock."
        }
      ],
      "inMock": true,
      "tags": [
        "nlp",
        "pii"
      ]
    },
    {
      "id": "comprehend-detect-pii",
      "term": "Comprehend DetectPiiEntities",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Finds PII in text and returns entity type, begin and end offsets, and confidence score.",
      "examTrigger": "If the question says remove PII before it reaches Bedrock, or audit needs entity type, offsets and confidence, pick DetectPiiEntities.",
      "howItWorks": "Your code uses the offsets to replace values with type labels.",
      "confusedWith": [
        {
          "termId": "comprehend-contains-pii",
          "term": "Comprehend ContainsPiiEntities",
          "difference": "ContainsPiiEntities only says whether PII exists; it gives no offsets."
        },
        {
          "termId": "guardrail-sensitive-info",
          "term": "Guardrails sensitive information filters (PII, ANONYMIZE)",
          "difference": "Guardrails mask PII inside Bedrock."
        }
      ],
      "inMock": true,
      "tags": [
        "pii"
      ]
    },
    {
      "id": "comprehend-contains-pii",
      "term": "Comprehend ContainsPiiEntities",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Returns labels showing which PII types are present, without offsets.",
      "examTrigger": "If the question needs offsets to mask exact values, ContainsPiiEntities is not enough.",
      "howItWorks": "It is a yes/which-types check.",
      "confusedWith": [
        {
          "termId": "comprehend-detect-pii",
          "term": "Comprehend DetectPiiEntities",
          "difference": "DetectPiiEntities returns offsets for masking."
        }
      ],
      "inMock": true,
      "tags": [
        "pii"
      ]
    },
    {
      "id": "comprehend-toxic",
      "term": "Comprehend DetectToxicContent",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Detects toxic content such as hate speech or insults in text.",
      "examTrigger": "If the question says screen inbound messages for toxicity outside Bedrock, pick DetectToxicContent.",
      "howItWorks": "It returns toxicity labels and scores per segment.",
      "confusedWith": [
        {
          "termId": "guardrail-content-filters",
          "term": "Guardrails content filters (incl. Prompt Attack)",
          "difference": "Content filters check toxicity inside Bedrock guardrails."
        }
      ],
      "inMock": true,
      "tags": [
        "safety"
      ]
    },
    {
      "id": "amazon-transcribe",
      "term": "Amazon Transcribe",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Speech-to-text with custom vocabularies and PII redaction.",
      "examTrigger": "If the question says call transcripts must use insurance vocabulary and redact PII, pick Transcribe.",
      "howItWorks": "It converts audio to text and can apply custom vocabulary and redact PII.",
      "confusedWith": [
        {
          "termId": "bedrock-data-automation",
          "term": "Amazon Bedrock Data Automation (BDA)",
          "difference": "BDA can transcribe audio but Transcribe offers custom vocabulary."
        }
      ],
      "inMock": true,
      "tags": [
        "data",
        "audio"
      ]
    },
    {
      "id": "amazon-polly",
      "term": "Amazon Polly",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Text-to-speech that turns text into natural-sounding audio.",
      "examTrigger": "If the question says speak the assistant's answer aloud, pick Polly.",
      "howItWorks": "It synthesizes speech from text in many voices.",
      "confusedWith": [
        {
          "termId": "amazon-transcribe",
          "term": "Amazon Transcribe",
          "difference": "Transcribe is speech to text; Polly is text to speech."
        }
      ],
      "inMock": false,
      "tags": [
        "audio"
      ]
    },
    {
      "id": "amazon-rekognition",
      "term": "Amazon Rekognition",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Image and video analysis: objects, scenes, faces, text in images and content moderation.",
      "examTrigger": "If the question says detect objects or moderate images, pick Rekognition.",
      "howItWorks": "It returns labels and moderation labels for images and videos.",
      "confusedWith": [
        {
          "termId": "bedrock-data-automation",
          "term": "Amazon Bedrock Data Automation (BDA)",
          "difference": "BDA produces structured multimodal outputs for FM prompts."
        }
      ],
      "inMock": false,
      "tags": [
        "data",
        "vision"
      ]
    },
    {
      "id": "dynamodb",
      "term": "Amazon DynamoDB",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Serverless key-value database, often used for chat turn history with TTL expiry.",
      "examTrigger": "If the question says auditable 30-day record of exact turns, pick one item per turn with a numeric TTL.",
      "howItWorks": "Each item is a turn; TTL deletes old items automatically.",
      "confusedWith": [
        {
          "termId": "agentcore-memory",
          "term": "AgentCore Memory",
          "difference": "AgentCore Memory is managed agent memory with short- and long-term strategies."
        }
      ],
      "inMock": true,
      "tags": [
        "storage",
        "state"
      ]
    },
    {
      "id": "step-functions",
      "term": "AWS Step Functions (Standard vs Express, Distributed Map, Wait states)",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Runs multi-step workflows and records every step; Standard runs up to a year and supports callbacks, Express runs up to 5 minutes.",
      "examTrigger": "If the question says per-step retries, execution history, large inputs via S3, or human review over days, pick Step Functions Standard.",
      "howItWorks": "State machines chain tasks such as optimized Bedrock invokeModel integrations; large data passes through S3 locations. Distributed Map runs the same steps over many items in parallel, and Wait states pause for a set time.",
      "confusedWith": [
        {
          "termId": "bedrock-flows",
          "term": "Amazon Bedrock Flows (Prompt Flows)",
          "difference": "Flows is Bedrock-native visual orchestration for prompt workflows."
        },
        {
          "termId": "callback-task-token",
          "term": "Callback task token (.waitForTaskToken)",
          "difference": "The callback token is the Step Functions pattern for waiting on a person or external system."
        }
      ],
      "inMock": true,
      "tags": [
        "orchestration"
      ]
    },
    {
      "id": "callback-task-token",
      "term": "Callback task token (.waitForTaskToken)",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Pauses a Step Functions task until an outside party, like a human reviewer, sends the token back with a result.",
      "examTrigger": "If the question says reviewers take days and approve through an HTTPS endpoint, pick a Standard workflow with a callback task token.",
      "howItWorks": "The workflow waits; API Gateway and Lambda call SendTaskSuccess or SendTaskFailure with the token.",
      "confusedWith": [
        {
          "termId": "step-functions",
          "term": "AWS Step Functions (Standard vs Express, Distributed Map, Wait states)",
          "difference": "Express workflows do not support the callback pattern for long waits."
        }
      ],
      "inMock": true,
      "tags": [
        "orchestration",
        "human-review"
      ]
    },
    {
      "id": "step-functions-distributed-map",
      "term": "Step Functions Distributed Map",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Runs the same steps over thousands of items in parallel, for example objects in S3.",
      "examTrigger": "If the question says process a large dataset in parallel with orchestration, pick Distributed Map.",
      "howItWorks": "It reads items from S3 or other sources and runs child executions concurrently.",
      "confusedWith": [
        {
          "termId": "batch-inference",
          "term": "Bedrock batch inference",
          "difference": "Batch inference is a Bedrock job for model calls over JSONL files."
        }
      ],
      "inMock": true,
      "tags": [
        "orchestration"
      ]
    },
    {
      "id": "lambda",
      "term": "AWS Lambda",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Small code that runs only when invoked; it calls the model, it is not AI itself.",
      "examTrigger": "If the question says lowest cost and overhead for spiky Bedrock traffic, call Bedrock on demand from Lambda.",
      "howItWorks": "Lambda can pre-process, call Bedrock, post-process, and return results to API Gateway.",
      "confusedWith": [
        {
          "termId": "sagemaker-real-time-endpoint",
          "term": "SageMaker real-time endpoint",
          "difference": "Endpoints bill hourly even when idle."
        }
      ],
      "inMock": true,
      "tags": [
        "compute"
      ]
    },
    {
      "id": "lambda-response-streaming",
      "term": "Lambda response streaming",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Lets a Lambda function send response data to the client in pieces as it is produced.",
      "examTrigger": "If the question says stream Bedrock tokens to the browser, check which API Gateway type supports streaming from Lambda.",
      "howItWorks": "The function writes chunks to the response stream instead of returning one buffered payload.",
      "confusedWith": [
        {
          "termId": "api-gateway",
          "term": "Amazon API Gateway (REST vs HTTP APIs)",
          "difference": "API Gateway REST APIs have transfer modes; streaming support differs by API type."
        }
      ],
      "inMock": true,
      "tags": [
        "streaming"
      ]
    },
    {
      "id": "sqs",
      "term": "Amazon SQS",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "A managed queue that buffers requests so bursts are not lost and workers can retry.",
      "examTrigger": "If the question says absorb bursts, low idle cost and reliable retries, pick SQS with a Lambda event source mapping and idempotent processing.",
      "howItWorks": "Producers send messages; Lambda polls and processes them; failed messages can be retried.",
      "confusedWith": [
        {
          "termId": "step-functions",
          "term": "AWS Step Functions (Standard vs Express, Distributed Map, Wait states)",
          "difference": "Step Functions orchestrates steps; SQS buffers work."
        }
      ],
      "inMock": true,
      "tags": [
        "integration"
      ]
    },
    {
      "id": "eventbridge",
      "term": "Amazon EventBridge",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "An event bus and scheduler that routes events or runs schedules to targets.",
      "examTrigger": "If the question says run on a schedule or react to change events, pick EventBridge.",
      "howItWorks": "Rules match events and send them to targets like Lambda or Step Functions.",
      "confusedWith": [
        {
          "termId": "sqs",
          "term": "Amazon SQS",
          "difference": "SQS queues messages for workers; EventBridge routes and schedules events."
        }
      ],
      "inMock": true,
      "tags": [
        "integration"
      ]
    },
    {
      "id": "api-gateway",
      "term": "Amazon API Gateway (REST vs HTTP APIs)",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Gives an HTTPS URL that forwards requests to backends like Lambda; REST APIs add usage plans, request validation and API keys.",
      "examTrigger": "If the question says keep usage plans and request validation, use a REST API.",
      "howItWorks": "REST APIs support request validators with JSON schema models; HTTP APIs are simpler and cheaper.",
      "confusedWith": [
        {
          "termId": "lambda-proxy",
          "term": "API Gateway Lambda proxy integration",
          "difference": "Lambda proxy integration requires a specific response format from Lambda."
        }
      ],
      "inMock": true,
      "tags": [
        "integration"
      ]
    },
    {
      "id": "lambda-proxy",
      "term": "API Gateway Lambda proxy integration",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Passes the request to Lambda and returns Lambda's response as is; Lambda must return JSON with statusCode, headers and body.",
      "examTrigger": "If the question says 502 Bad Gateway and missing CORS header on a proxy integration, make Lambda return statusCode, headers (including Access-Control-Allow-Origin) and body.",
      "howItWorks": "Because API Gateway does not transform the response, missing fields or headers cause errors.",
      "confusedWith": [
        {
          "termId": "api-gateway",
          "term": "Amazon API Gateway (REST vs HTTP APIs)",
          "difference": "Non-proxy integrations can map responses instead."
        }
      ],
      "inMock": true,
      "tags": [
        "integration"
      ]
    },
    {
      "id": "appsync",
      "term": "AWS AppSync",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Managed GraphQL API service with real-time subscriptions, usable to stream generative AI responses to clients.",
      "examTrigger": "If the question says GraphQL or real-time subscriptions for AI responses, pick AppSync.",
      "howItWorks": "Clients query GraphQL and subscribe to updates pushed from resolvers.",
      "confusedWith": [
        {
          "termId": "api-gateway",
          "term": "Amazon API Gateway (REST vs HTTP APIs)",
          "difference": "API Gateway serves REST and HTTP APIs."
        }
      ],
      "inMock": false,
      "tags": [
        "integration"
      ]
    },
    {
      "id": "appconfig",
      "term": "AWS AppConfig",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Stores and rolls out configuration safely, with validation, so apps change settings like model routing without redeploying.",
      "examTrigger": "If the question says switch models or inference profiles per tenant and stage without redeploying Lambda, with validated centralized rollout, pick AppConfig (with the AppConfig Agent Lambda extension).",
      "howItWorks": "Lambda reads the active configuration at runtime through the extension's local cache.",
      "confusedWith": [
        {
          "termId": "dynamodb",
          "term": "Amazon DynamoDB",
          "difference": "DynamoDB can store rules but has no built-in validated rollout."
        }
      ],
      "inMock": true,
      "tags": [
        "configuration"
      ]
    },
    {
      "id": "ecs-eks",
      "term": "Amazon ECS / Amazon EKS",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Container services: ECS runs containers the AWS way; EKS runs Kubernetes. Both can host MCP servers or AI apps.",
      "examTrigger": "If the question says an existing MCP server on ECS, keep it and add it to AgentCore Gateway as an MCP server target.",
      "howItWorks": "Containers run on EC2 or Fargate.",
      "confusedWith": [
        {
          "termId": "fargate",
          "term": "AWS Fargate",
          "difference": "Fargate is the serverless compute option for ECS and EKS."
        }
      ],
      "inMock": true,
      "tags": [
        "compute",
        "containers"
      ]
    },
    {
      "id": "fargate",
      "term": "AWS Fargate",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Serverless compute for containers, so you run ECS or EKS tasks without managing servers.",
      "examTrigger": "If the question says run containers without managing EC2 instances, pick Fargate.",
      "howItWorks": "You define CPU and memory; AWS runs the containers.",
      "confusedWith": [
        {
          "termId": "ecs-eks",
          "term": "Amazon ECS / Amazon EKS",
          "difference": "ECS and EKS orchestrate containers; Fargate is where they run."
        }
      ],
      "inMock": true,
      "tags": [
        "compute",
        "containers"
      ]
    },
    {
      "id": "amplify-ui",
      "term": "AWS Amplify UI",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Prebuilt, accessible React UI components for web apps, including chat-style components.",
      "examTrigger": "If the question says the web portal must meet common accessibility expectations, pick Amplify UI primitives.",
      "howItWorks": "Components follow accessibility practices out of the box.",
      "confusedWith": [
        {
          "termId": "api-gateway",
          "term": "Amazon API Gateway (REST vs HTTP APIs)",
          "difference": "Amplify UI is front-end; API Gateway is back-end."
        }
      ],
      "inMock": true,
      "tags": [
        "frontend"
      ]
    },
    {
      "id": "iam",
      "term": "AWS IAM (roles, policies, resource-based policies)",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Controls who can call which AWS actions on which resources through roles and policies.",
      "examTrigger": "If the question says allow only approved models, attach policies that allow only approved model ARNs.",
      "howItWorks": "Identity-based policies attach to roles; explicit denies override allows.",
      "confusedWith": [
        {
          "termId": "scp",
          "term": "AWS Organizations service control policies (SCPs)",
          "difference": "SCPs set maximum permissions for accounts in an organization."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "access"
      ]
    },
    {
      "id": "iam-identity-center",
      "term": "AWS IAM Identity Center",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Federates corporate users to AWS accounts with temporary credentials through permission sets.",
      "examTrigger": "If the question says employees must use the corporate identity provider and temporary credentials, pick Identity Center federation to IAM roles.",
      "howItWorks": "Permission sets define the roles users get in each account.",
      "confusedWith": [
        {
          "termId": "iam",
          "term": "AWS IAM (roles, policies, resource-based policies)",
          "difference": "IAM roles and policies are what Identity Center hands out."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "access"
      ]
    },
    {
      "id": "scp",
      "term": "AWS Organizations service control policies (SCPs)",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Organization-wide guardrails that set the maximum permissions accounts can have, even for admins.",
      "examTrigger": "If the question says block unapproved models across accounts, use an SCP that explicitly denies invocation of unapproved model ARNs.",
      "howItWorks": "SCPs do not grant permissions; they limit what IAM policies can allow.",
      "confusedWith": [
        {
          "termId": "iam",
          "term": "AWS IAM (roles, policies, resource-based policies)",
          "difference": "IAM policies grant or deny within an account."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "governance"
      ]
    },
    {
      "id": "kms",
      "term": "AWS KMS (customer managed keys)",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Manages encryption keys; customer managed keys let you control key policies and rotation for data like vectors and logs.",
      "examTrigger": "If the question says encrypt data with your own key, pick a KMS customer managed key.",
      "howItWorks": "Services encrypt data at rest with the chosen key.",
      "confusedWith": [
        {
          "termId": "secrets-manager",
          "term": "AWS Secrets Manager",
          "difference": "Secrets Manager stores secrets, encrypted with KMS."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "encryption"
      ]
    },
    {
      "id": "privatelink-bedrock-runtime",
      "term": "AWS PrivateLink interface endpoint for bedrock-runtime",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Lets private subnets call Bedrock inference over the AWS network with no internet path.",
      "examTrigger": "If the question says no internet path for inference traffic, create a bedrock-runtime interface endpoint with Private DNS.",
      "howItWorks": "The endpoint gets private IPs in your VPC; endpoint policies can restrict which models are invoked.",
      "confusedWith": [
        {
          "termId": "bedrock-runtime",
          "term": "Amazon Bedrock Runtime (bedrock-runtime endpoint)",
          "difference": "An endpoint for the bedrock control plane does not carry runtime inference calls."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "network"
      ]
    },
    {
      "id": "aws-outposts",
      "term": "AWS Outposts",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "AWS infrastructure installed on premises so apps run near local systems.",
      "examTrigger": "If the question says run near the plant network with private access to Bedrock, use Outposts with the local gateway, a bedrock-runtime interface endpoint with private DNS, and an EU inference profile.",
      "howItWorks": "Traffic goes from the Outposts local gateway to the parent Region privately.",
      "confusedWith": [
        {
          "termId": "privatelink-bedrock-runtime",
          "term": "AWS PrivateLink interface endpoint for bedrock-runtime",
          "difference": "PrivateLink endpoints are how Outposts workloads reach Bedrock privately."
        }
      ],
      "inMock": true,
      "tags": [
        "network",
        "edge"
      ]
    },
    {
      "id": "aws-waf",
      "term": "AWS WAF",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "A web firewall that filters HTTP requests to APIs by rules such as IP, rate and patterns.",
      "examTrigger": "If the question says block malicious web requests at the edge, pick WAF; for prompt content safety, pick Guardrails.",
      "howItWorks": "It inspects requests before they reach API Gateway or other front ends.",
      "confusedWith": [
        {
          "termId": "bedrock-guardrails",
          "term": "Amazon Bedrock Guardrails",
          "difference": "WAF does not understand prompt meaning or denied topics."
        }
      ],
      "inMock": true,
      "tags": [
        "security"
      ]
    },
    {
      "id": "amazon-macie",
      "term": "Amazon Macie",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Discovers and reports sensitive data such as PII stored in S3.",
      "examTrigger": "If the question says find PII sitting in S3 buckets, pick Macie.",
      "howItWorks": "It scans S3 and produces findings.",
      "confusedWith": [
        {
          "termId": "comprehend-detect-pii",
          "term": "Comprehend DetectPiiEntities",
          "difference": "Comprehend detects PII in text you send it at runtime."
        },
        {
          "termId": "bedrock-guardrails",
          "term": "Amazon Bedrock Guardrails",
          "difference": "Guardrails filter PII in live prompts and responses."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "pii"
      ]
    },
    {
      "id": "cloudtrail",
      "term": "AWS CloudTrail",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Records AWS API calls: who called what, when, from where. Data events can record data-plane calls such as Knowledge Base retrieval.",
      "examTrigger": "If the question says audit who invoked prompts, or an ongoing audit record of RetrieveAndGenerate calls, pick CloudTrail (data events for Knowledge Bases).",
      "howItWorks": "Management events are on by default; data events must be enabled.",
      "confusedWith": [
        {
          "termId": "model-invocation-logging",
          "term": "Bedrock model invocation logging",
          "difference": "Invocation logging stores prompt and response content; CloudTrail stores API metadata."
        }
      ],
      "inMock": true,
      "tags": [
        "audit"
      ]
    },
    {
      "id": "secrets-manager",
      "term": "AWS Secrets Manager",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Stores and rotates secrets such as API keys and database passwords.",
      "examTrigger": "If the question says no credentials in configuration, store secrets in Secrets Manager.",
      "howItWorks": "Apps fetch secrets at runtime with IAM permissions.",
      "confusedWith": [
        {
          "termId": "kms",
          "term": "AWS KMS (customer managed keys)",
          "difference": "KMS manages encryption keys."
        }
      ],
      "inMock": false,
      "tags": [
        "security"
      ]
    },
    {
      "id": "amazon-cognito",
      "term": "Amazon Cognito",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "User sign-up, sign-in and access control for web and mobile apps.",
      "examTrigger": "If the question says authenticate app end users, pick Cognito.",
      "howItWorks": "User pools issue tokens that APIs verify.",
      "confusedWith": [
        {
          "termId": "iam-identity-center",
          "term": "AWS IAM Identity Center",
          "difference": "Identity Center is for workforce access to AWS accounts."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "access"
      ]
    },
    {
      "id": "lake-formation",
      "term": "AWS Lake Formation",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Fine-grained permissions on data lake tables, including row and column filters for Athena and Glue.",
      "examTrigger": "If the question says analysts must see only permitted rows and columns, turn off Use only IAM access control and grant SELECT with data filters.",
      "howItWorks": "Data filters restrict rows and columns per user or group.",
      "confusedWith": [
        {
          "termId": "iam",
          "term": "AWS IAM (roles, policies, resource-based policies)",
          "difference": "IAM alone cannot filter rows and columns inside tables."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "data"
      ]
    },
    {
      "id": "cloudwatch",
      "term": "Amazon CloudWatch (Logs, Metrics, Alarms, Logs Insights)",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "Collects metrics and logs, builds dashboards, and alarms on thresholds or anomalies.",
      "examTrigger": "If the question says near real-time alerts or ad hoc queries on logs, pick CloudWatch alarms or Logs Insights.",
      "howItWorks": "Logs Insights queries log groups; alarms notify on metric conditions.",
      "confusedWith": [
        {
          "termId": "cloudtrail",
          "term": "AWS CloudTrail",
          "difference": "CloudTrail is the API audit trail."
        }
      ],
      "inMock": true,
      "tags": [
        "observability"
      ]
    },
    {
      "id": "cloudwatch-bedrock-metrics",
      "term": "AWS/Bedrock metrics (InvocationLatency, TimeToFirstToken, token counts, InvocationThrottles)",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "Built-in Bedrock metrics for latency, token use, throttles and errors, without storing prompt text.",
      "examTrigger": "If the question says find why answers got slower without storing prompt or response text, dashboard InvocationLatency, TimeToFirstToken, OutputTokenCount and output tokens per second.",
      "howItWorks": "Metrics are aggregate numbers per model.",
      "confusedWith": [
        {
          "termId": "model-invocation-logging",
          "term": "Bedrock model invocation logging",
          "difference": "Invocation logs include prompt and response text."
        }
      ],
      "inMock": true,
      "tags": [
        "observability",
        "latency"
      ]
    },
    {
      "id": "otps-alarm",
      "term": "Output tokens per second (OTPS) metric math alarm",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "A metric math expression that measures streaming generation speed; an anomaly alarm on it catches slow streaming.",
      "examTrigger": "If the question says the first token arrives on time but the rest of the streamed answer slows down, alarm on OTPS with anomaly detection.",
      "howItWorks": "It tracks how fast tokens are produced after the first token.",
      "confusedWith": [
        {
          "termId": "cloudwatch-bedrock-metrics",
          "term": "AWS/Bedrock metrics (InvocationLatency, TimeToFirstToken, token counts, InvocationThrottles)",
          "difference": "InvocationLatency covers the whole call and can hide streaming slowdowns."
        }
      ],
      "inMock": true,
      "tags": [
        "observability",
        "streaming"
      ]
    },
    {
      "id": "token-throttling",
      "term": "Token-based throttling (InvocationThrottles, EstimatedTPMQuotaUsage)",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "Bedrock rejects requests that exceed tokens-per-minute or requests-per-minute quotas.",
      "examTrigger": "If the question says throttled even though few requests are accepted, or long requests, think tokens, not request count: use CountTokens with max_tokens plus token metrics and InvocationThrottles.",
      "howItWorks": "Long prompts and large max_tokens consume token quota quickly.",
      "confusedWith": [
        {
          "termId": "count-tokens",
          "term": "CountTokens API",
          "difference": "CountTokens measures a request's tokens before calling."
        }
      ],
      "inMock": true,
      "tags": [
        "throttling",
        "cost"
      ]
    },
    {
      "id": "xray",
      "term": "AWS X-Ray",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "Distributed tracing that shows requests across services as traces and service maps.",
      "examTrigger": "If the question says trace requests across services, pick X-Ray; for agent-internal steps, use AgentCore observability with X-Ray integration.",
      "howItWorks": "Traces contain segments and subsegments with timing.",
      "confusedWith": [
        {
          "termId": "agentcore-observability",
          "term": "AgentCore Observability",
          "difference": "AgentCore observability shows LLM and tool steps inside the agent."
        }
      ],
      "inMock": true,
      "tags": [
        "observability",
        "tracing"
      ]
    },
    {
      "id": "adot",
      "term": "AWS Distro for OpenTelemetry (ADOT)",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "AWS's supported OpenTelemetry distribution that collects and exports traces and metrics.",
      "examTrigger": "If the question says propagate trace context for custom spans or agents emit OpenTelemetry, pick ADOT.",
      "howItWorks": "It sends telemetry to CloudWatch and X-Ray.",
      "confusedWith": [
        {
          "termId": "xray",
          "term": "AWS X-Ray",
          "difference": "X-Ray is the tracing backend; ADOT is the collector and instrumentation."
        }
      ],
      "inMock": true,
      "tags": [
        "observability",
        "tracing"
      ]
    },
    {
      "id": "cloudwatch-transaction-search",
      "term": "CloudWatch Transaction Search",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "Lets you search and analyze all ingested trace spans, used with agent observability.",
      "examTrigger": "If the question says investigate agent traces in CloudWatch, pick Transaction Search.",
      "howItWorks": "Spans are stored as structured logs that can be queried.",
      "confusedWith": [
        {
          "termId": "cloudwatch",
          "term": "Amazon CloudWatch (Logs, Metrics, Alarms, Logs Insights)",
          "difference": "Transaction Search is a CloudWatch tracing feature."
        }
      ],
      "inMock": true,
      "tags": [
        "observability",
        "tracing"
      ]
    },
    {
      "id": "cost-anomaly-detection",
      "term": "AWS Cost Anomaly Detection",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "Uses machine learning to spot unusual spend and alert finance.",
      "examTrigger": "If the question says separate spend anomaly alerts for finance, pick Cost Anomaly Detection.",
      "howItWorks": "It monitors cost patterns and reports anomalies.",
      "confusedWith": [
        {
          "termId": "aws-budgets",
          "term": "AWS Budgets / Cost Explorer",
          "difference": "Budgets alert when spend crosses limits you set."
        }
      ],
      "inMock": true,
      "tags": [
        "cost"
      ]
    },
    {
      "id": "aws-budgets",
      "term": "AWS Budgets / Cost Explorer",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "Cost Explorer analyzes spend; Budgets alerts when cost or usage passes thresholds you set.",
      "examTrigger": "If the question says alert when monthly spend exceeds a set amount, pick Budgets.",
      "howItWorks": "Budgets track actual or forecast cost against a limit.",
      "confusedWith": [
        {
          "termId": "cost-anomaly-detection",
          "term": "AWS Cost Anomaly Detection",
          "difference": "Anomaly Detection finds unusual patterns without a fixed limit."
        }
      ],
      "inMock": false,
      "tags": [
        "cost"
      ]
    },
    {
      "id": "application-signals",
      "term": "CloudWatch Application Signals",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "Application performance monitoring with service maps and standard metrics for services.",
      "examTrigger": "If the question mentions existing Application Signals instrumentation, it covers the app, not Bedrock prompt content.",
      "howItWorks": "It shows latency and errors of application services.",
      "confusedWith": [
        {
          "termId": "model-invocation-logging",
          "term": "Bedrock model invocation logging",
          "difference": "Prompt and response details come from invocation logging."
        }
      ],
      "inMock": true,
      "tags": [
        "observability"
      ]
    },
    {
      "id": "rag",
      "term": "Retrieval-Augmented Generation (RAG)",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "Finds relevant documents at query time and adds them to the prompt so the model answers from your data.",
      "examTrigger": "If the question says answers must use current company documents with citations, pick RAG.",
      "howItWorks": "Documents are chunked and embedded; the query retrieves top chunks; the model answers with that context.",
      "confusedWith": [
        {
          "termId": "model-customization",
          "term": "Bedrock fine-tuning and continued pre-training",
          "difference": "Fine-tuning changes model weights; RAG changes the prompt context."
        }
      ],
      "inMock": true,
      "tags": [
        "rag"
      ]
    },
    {
      "id": "hybrid-search",
      "term": "Hybrid search (keyword BM25 + vector)",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "Combines keyword matching for exact terms with vector similarity for meaning.",
      "examTrigger": "If the question says users search exact defined terms and clause names but also expect semantic matches, pick hybrid retrieval.",
      "howItWorks": "Keyword and vector results are merged and ranked.",
      "confusedWith": [
        {
          "termId": "embeddings",
          "term": "Embeddings",
          "difference": "Embeddings alone can miss exact keyword matches."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "search"
      ]
    },
    {
      "id": "embeddings",
      "term": "Embeddings",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "Numeric vectors that represent the meaning of text so similar texts are close together.",
      "examTrigger": "If the question says semantic search or vector store, embeddings are the vectors being compared.",
      "howItWorks": "An embedding model such as Titan Text Embeddings turns chunks and queries into vectors.",
      "confusedWith": [
        {
          "termId": "hybrid-search",
          "term": "Hybrid search (keyword BM25 + vector)",
          "difference": "Hybrid search adds keyword matching to embeddings."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "vector"
      ]
    },
    {
      "id": "reranking",
      "term": "Reranking",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "A second scoring step that reorders retrieved results by relevance, often with a reranker model.",
      "examTrigger": "If the question says improve relevance of top retrieved chunks, pick reranking.",
      "howItWorks": "Initial retrieval gets candidates; the reranker sorts them more accurately.",
      "confusedWith": [
        {
          "termId": "hybrid-search",
          "term": "Hybrid search (keyword BM25 + vector)",
          "difference": "Hybrid search merges two retrieval methods; reranking reorders results afterward."
        }
      ],
      "inMock": true,
      "tags": [
        "rag"
      ]
    },
    {
      "id": "fixed-size-chunking",
      "term": "Fixed-size chunking",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "Splits text into chunks of a set token size, optionally with overlap.",
      "examTrigger": "If the question says fixed chunks find a small code but lose surrounding context, switch to hierarchical chunking.",
      "howItWorks": "Simple and predictable, but can cut tables, sections or context.",
      "confusedWith": [
        {
          "termId": "hierarchical-chunking",
          "term": "Hierarchical chunking",
          "difference": "Hierarchical returns a larger parent chunk for context."
        }
      ],
      "inMock": true,
      "tags": [
        "chunking"
      ]
    },
    {
      "id": "tool-use",
      "term": "Tool use (function calling)",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "The model asks to call a tool you defined, your app runs it, and returns the tool result to the model.",
      "examTrigger": "If the question says tool results may contain unsafe text or PII before the model sees them, check tool results with ApplyGuardrail or app redaction.",
      "howItWorks": "Converse supports toolConfig; the model returns toolUse blocks and you reply with toolResult blocks.",
      "confusedWith": [
        {
          "termId": "mcp",
          "term": "Model Context Protocol (MCP)",
          "difference": "MCP is a standard protocol for exposing tools to models and agents."
        }
      ],
      "inMock": true,
      "tags": [
        "agents",
        "tools"
      ]
    },
    {
      "id": "react-pattern",
      "term": "ReAct (reason and act)",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "An agent loop that alternates reasoning, taking an action or tool call, and observing the result until done.",
      "examTrigger": "If the question describes an agent planning steps and calling tools, it is using a ReAct-style loop.",
      "howItWorks": "Bedrock Agents runs a managed version of this loop.",
      "confusedWith": [
        {
          "termId": "bedrock-agents",
          "term": "Amazon Bedrock Agents (Agents Classic)",
          "difference": "Bedrock Agents is the managed service that runs the loop."
        }
      ],
      "inMock": false,
      "tags": [
        "agents"
      ]
    },
    {
      "id": "mcp",
      "term": "Model Context Protocol (MCP)",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "An open standard for connecting AI models and agents to tools and data sources through MCP servers and clients.",
      "examTrigger": "If the question says MCP server or one MCP URL and tools/list, think MCP and AgentCore Gateway.",
      "howItWorks": "MCP servers list tools and run tool calls; clients such as agents discover and call them.",
      "confusedWith": [
        {
          "termId": "agentcore-gateway",
          "term": "AgentCore Gateway",
          "difference": "Gateway turns services into MCP tools behind one endpoint."
        }
      ],
      "inMock": true,
      "tags": [
        "agents",
        "mcp"
      ]
    },
    {
      "id": "multi-agent-collaboration",
      "term": "Multi-agent collaboration (supervisor and collaborators)",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "A supervisor agent routes work to specialized collaborator agents and combines their results.",
      "examTrigger": "If the question says existing Agents Classic supervisor with collaborator agents, that is multi-agent collaboration; new builds may use Flows.",
      "howItWorks": "The supervisor decides which specialist handles each part.",
      "confusedWith": [
        {
          "termId": "bedrock-flows",
          "term": "Amazon Bedrock Flows (Prompt Flows)",
          "difference": "Flows orchestrates fixed steps with condition and Lambda nodes."
        }
      ],
      "inMock": true,
      "tags": [
        "agents"
      ]
    },
    {
      "id": "prompt-injection",
      "term": "Prompt injection / prompt attack",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "Malicious instructions hidden in user input or retrieved or tool content that try to override the app's instructions.",
      "examTrigger": "If the question says users enter malicious instructions and rejected requests must not invoke an FM, screen input first with ApplyGuardrail in a workflow.",
      "howItWorks": "Defenses include guardrail prompt attack filters, input tagging and checking tool results.",
      "confusedWith": [
        {
          "termId": "jailbreak",
          "term": "Jailbreak",
          "difference": "Jailbreaks try to bypass safety rules; injection tries to change instructions."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "safety"
      ]
    },
    {
      "id": "jailbreak",
      "term": "Jailbreak",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "A prompt crafted to make a model ignore its safety rules.",
      "examTrigger": "If the question says users try to bypass safety policies, guardrail content filters and prompt attack filters help.",
      "howItWorks": "Guardrails and system instructions reduce jailbreak success.",
      "confusedWith": [
        {
          "termId": "prompt-injection",
          "term": "Prompt injection / prompt attack",
          "difference": "Injection inserts new instructions; jailbreak breaks restrictions."
        }
      ],
      "inMock": true,
      "tags": [
        "security",
        "safety"
      ]
    },
    {
      "id": "hallucination-grounding",
      "term": "Hallucination and grounding",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "A hallucination is confident output not supported by facts; grounding ties answers to source data.",
      "examTrigger": "If the question says confident answers that conflict with retrieved sources, check grounding with RAG evaluation, contextual grounding and traces.",
      "howItWorks": "RAG, citations, grounding checks and evaluation reduce hallucinations.",
      "confusedWith": [
        {
          "termId": "guardrail-contextual-grounding",
          "term": "Guardrails contextual grounding checks",
          "difference": "Contextual grounding is the runtime check for it."
        }
      ],
      "inMock": true,
      "tags": [
        "safety",
        "eval"
      ]
    },
    {
      "id": "temperature-top-p",
      "term": "Temperature, Top-P and Top-K",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "Sampling settings: temperature controls randomness, Top-P limits choices to a cumulative probability, Top-K limits to the K most likely tokens.",
      "examTrigger": "If the question says make output more deterministic or focused, lower temperature or Top-P.",
      "howItWorks": "Lower values give more predictable output; higher values give more variety.",
      "confusedWith": [
        {
          "termId": "count-tokens",
          "term": "CountTokens API",
          "difference": "Token settings control length and cost, not randomness."
        }
      ],
      "inMock": true,
      "tags": [
        "inference"
      ]
    },
    {
      "id": "context-window",
      "term": "Context window and token limits",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "The maximum tokens a model can take in and produce; long histories and retrieved notes use it up and cost more.",
      "examTrigger": "If the question says long conversations raise cost or throttle, prune or summarize older messages and set maxTokens.",
      "howItWorks": "Tokens are pieces of text; input and output tokens are counted and billed.",
      "confusedWith": [
        {
          "termId": "count-tokens",
          "term": "CountTokens API",
          "difference": "CountTokens measures how much of the window a request uses."
        }
      ],
      "inMock": true,
      "tags": [
        "cost",
        "inference"
      ]
    },
    {
      "id": "semantic-caching",
      "term": "Semantic caching",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "An application-level cache that returns a stored answer when a new question is similar in meaning to an earlier one.",
      "examTrigger": "If the question says reuse answers for similar questions, semantic caching is the app pattern; prompt caching reuses identical prefixes.",
      "howItWorks": "Questions are embedded and compared to cached ones.",
      "confusedWith": [
        {
          "termId": "prompt-caching",
          "term": "Prompt caching",
          "difference": "Prompt caching is a Bedrock feature for repeated identical prefixes."
        }
      ],
      "inMock": false,
      "tags": [
        "cost"
      ]
    },
    {
      "id": "ttft",
      "term": "Time to first token (TTFT)",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "How long until the first output token arrives; streaming improves perceived responsiveness.",
      "examTrigger": "If the question says the UI must begin showing an answer quickly, measure TTFT and use streaming.",
      "howItWorks": "Later tokens are measured by output tokens per second.",
      "confusedWith": [
        {
          "termId": "otps-alarm",
          "term": "Output tokens per second (OTPS) metric math alarm",
          "difference": "OTPS measures speed after the first token."
        }
      ],
      "inMock": true,
      "tags": [
        "latency"
      ]
    },
    {
      "id": "bedrock-structured-outputs",
      "term": "Bedrock structured outputs (JSON Schema constrained output)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Makes a supported Bedrock model return output that follows a JSON Schema you supply, instead of relying on prompt wording.",
      "examTrigger": "If the question says responses must be parseable JSON matching a schema, downstream parsers fail on extra prose, and least custom validation code, pick structured outputs with JSON Schema.",
      "howItWorks": "You attach the schema to the request (supported models and APIs); the model output conforms to it. Putting the schema only in the instructions is weaker, and a Lambda validation gate adds code.",
      "confusedWith": [
        {
          "termId": "prompt-management",
          "term": "Amazon Bedrock Prompt Management",
          "difference": "Prompt Management stores and versions prompts; it does not by itself constrain the output format."
        },
        {
          "termId": "bedrock-data-automation",
          "term": "Amazon Bedrock Data Automation (BDA)",
          "difference": "BDA extracts structured fields from documents, images, audio and video; structured outputs constrain a model's generated reply."
        }
      ],
      "inMock": true,
      "tags": [
        "output",
        "json",
        "test2"
      ]
    },
    {
      "id": "flows-iterator-collector",
      "term": "Bedrock Flows Iterator and Collector nodes",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Iterator splits an array into items that run through the next nodes one by one; Collector gathers those per-item results back into one array.",
      "examTrigger": "If the question says apply the same prompt to each item of an array and return one consolidated array, pick an Iterator before the Prompt node and a Collector after it.",
      "howItWorks": "Iterator output feeds the loop body; without a Collector the per-item outputs are not combined into a single array. No Lambda or inline code loop is needed.",
      "confusedWith": [
        {
          "termId": "bedrock-flows",
          "term": "Amazon Bedrock Flows (Prompt Flows)",
          "difference": "Flows is the whole workflow builder; Iterator and Collector are the nodes for looping over arrays and recombining results."
        }
      ],
      "inMock": true,
      "tags": [
        "flows",
        "arrays",
        "test2"
      ]
    },
    {
      "id": "guardrail-trace",
      "term": "Guardrail trace (per-interaction assessments)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Returns detailed guardrail assessments with the model response, showing which policy (for example PII masking, content filter, denied topic) acted and how.",
      "examTrigger": "If the question says dashboards count masked-PII events as blocked answers, or reviewers need detailed evidence of which guardrail policy fired, enable the guardrail trace and log selected trace records to a restricted log group.",
      "howItWorks": "The high-level guardrail action alone cannot separate blocks from masking; the trace lists each assessment. Invocation logs can hold prompt and response bodies, but the trace names the guardrail decisions.",
      "confusedWith": [
        {
          "termId": "model-invocation-logging",
          "term": "Bedrock model invocation logging",
          "difference": "Invocation logging stores request and response content; it does not explain which guardrail policy acted."
        },
        {
          "termId": "agent-trace",
          "term": "Agent trace (enableTrace) and Knowledge Bases citations",
          "difference": "Agent trace shows an agent's reasoning and tool steps, not guardrail assessments."
        }
      ],
      "inMock": true,
      "tags": [
        "guardrails",
        "observability",
        "test2"
      ]
    },
    {
      "id": "kb-implicit-filtering",
      "term": "Knowledge Bases implicit metadata filtering",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Lets a model infer metadata filters from the user's natural-language question, instead of the application passing explicit filters.",
      "examTrigger": "If the question says the application receives trusted constraints (such as customer, team or date) from authenticated requests and must enforce them, pass explicit retrieval filters; implicit filtering lets the query text decide.",
      "howItWorks": "Explicit filters are set in the retrieval request's filter. Implicit filtering uses a metadata schema so the model builds filters from the query, which is not an enforcement control.",
      "confusedWith": [
        {
          "termId": "kb-metadata-sidecar",
          "term": "Knowledge Bases S3 metadata sidecar files (.metadata.json)",
          "difference": "Sidecar files supply the metadata; explicit versus implicit filtering decides who sets the filter."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "metadata",
        "test2"
      ]
    },
    {
      "id": "kb-query-decomposition",
      "term": "Knowledge Bases query decomposition",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Breaks a complex question into sub-queries, retrieves for each, and combines the results for the answer.",
      "examTrigger": "If the question says compound questions comparing several people, dates or topics get only partial context from one retrieval, pick query decomposition.",
      "howItWorks": "Configured on the Knowledge Base retrieval settings; the sub-queries and their results can be observed in traces. Hybrid search alone still runs one query.",
      "confusedWith": [
        {
          "termId": "hybrid-search",
          "term": "Hybrid search (keyword BM25 + vector)",
          "difference": "Hybrid search merges keyword and vector results for one query; decomposition splits the question into several queries."
        },
        {
          "termId": "retrieve-api",
          "term": "Retrieve API",
          "difference": "Retrieve returns chunks for the query it is given; decomposition changes how the query is split first."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "retrieval",
        "test2"
      ]
    },
    {
      "id": "kb-data-source-connectors",
      "term": "Knowledge Bases data source connectors (Confluence, SharePoint, S3, web)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Managed connectors that crawl sources such as Confluence Cloud, SharePoint Online, Salesforce, web pages and S3 into a Knowledge Base.",
      "examTrigger": "If the question says approved content sits in Confluence and SharePoint plus S3 and wants citations with the least custom ingestion code, pick a Knowledge Base with those data source connectors.",
      "howItWorks": "Bedrock syncs the connector sources, chunks and embeds them; your existing invocation layer can call Retrieve for chunks and keep its own prompts.",
      "confusedWith": [
        {
          "termId": "bedrock-knowledge-bases",
          "term": "Amazon Bedrock Knowledge Bases",
          "difference": "Knowledge Bases is the managed RAG feature; connectors are how it pulls from each source type."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "ingestion",
        "test2"
      ]
    },
    {
      "id": "list-foundation-models",
      "term": "ListFoundationModels API",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Control-plane API that lists Bedrock foundation models and their capabilities, such as input/output modalities, streaming support and inference types.",
      "examTrigger": "If the question says shortlist models that support response streaming before running evaluations, call ListFoundationModels and filter on streaming support first.",
      "howItWorks": "Use it to narrow candidates by capability, then run evaluation jobs on the shortlist.",
      "confusedWith": [
        {
          "termId": "model-evaluation",
          "term": "Amazon Bedrock model evaluation",
          "difference": "Evaluation scores candidate models; ListFoundationModels only lists models and capabilities."
        }
      ],
      "inMock": true,
      "tags": [
        "models",
        "test2"
      ]
    },
    {
      "id": "model-cascading",
      "term": "Model cascading (small model first, escalate on low confidence)",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "Application pattern: call a smaller, cheaper model first, then send low-confidence or high-risk requests to a larger model.",
      "examTrigger": "If the question says the app already computes confidence after the first response and wants to cut cost without hurting hard cases, pick application-level cascading with Lambda or Bedrock Flows.",
      "howItWorks": "You control the confidence threshold and escalation rules. Intelligent prompt routing instead picks one of two same-family models up front by predicted quality, without your confidence check.",
      "confusedWith": [
        {
          "termId": "intelligent-prompt-routing",
          "term": "Intelligent Prompt Routing (prompt routers)",
          "difference": "Prompt routing chooses between two same-family models before answering; cascading tries a small model first and escalates based on the result."
        }
      ],
      "inMock": true,
      "tags": [
        "routing",
        "cost",
        "test2"
      ]
    },
    {
      "id": "comprehend-detect-entities",
      "term": "Amazon Comprehend DetectEntities",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Finds named entities in text (people, places, organizations, dates, quantities) and returns entity text, type, offsets and confidence.",
      "examTrigger": "If the question says standard entity categories are enough, there is no labeled data, and inputs must be consistent with low overhead, call DetectEntities and pass the entities into the prompt.",
      "howItWorks": "It is a synchronous API for documents up to the service size limit; regex rules or prompt-based extraction are less consistent.",
      "confusedWith": [
        {
          "termId": "comprehend-detect-pii",
          "term": "Comprehend DetectPiiEntities",
          "difference": "DetectPiiEntities finds personal data to mask; DetectEntities finds general entities such as places, dates and organizations."
        }
      ],
      "inMock": true,
      "tags": [
        "nlp",
        "entities",
        "test2"
      ]
    },
    {
      "id": "comprehend-pii-jobs",
      "term": "Amazon Comprehend asynchronous PII jobs (batch detection and redaction)",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Asynchronous jobs that detect or redact PII across many documents stored in S3, writing results back to S3.",
      "examTrigger": "If the question says redact PII in an S3 corpus before indexing with entity-type labels and least custom text processing, pick a Comprehend managed PII redaction job; for near-real-time single submissions, use DetectPiiEntities.",
      "howItWorks": "Batch jobs suit large offline corpora; a redaction job with ONLY_REDACTION writes masked files. Macie reports where sensitive data sits in S3 but does not rewrite text.",
      "confusedWith": [
        {
          "termId": "comprehend-detect-pii",
          "term": "Comprehend DetectPiiEntities",
          "difference": "DetectPiiEntities is synchronous and returns offsets for your code to replace; jobs process S3 files in batch."
        },
        {
          "termId": "amazon-macie",
          "term": "Amazon Macie",
          "difference": "Macie discovers sensitive data in S3 and reports findings; it does not produce redacted text."
        }
      ],
      "inMock": true,
      "tags": [
        "pii",
        "batch",
        "test2"
      ]
    },
    {
      "id": "sagemaker-data-wrangler",
      "term": "SageMaker Data Wrangler (Data Quality and Insights Report)",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Visual data preparation tool; its Data Quality and Insights Report profiles a dataset for invalid values, feature types, outliers and high-severity warnings.",
      "examTrigger": "If the question says an exploratory quality report across all rows before any validation rules exist, with least setup, pick the Data Wrangler Data Quality and Insights Report with \"Entire dataset\".",
      "howItWorks": "It explores data quality without predefined rules; Glue Data Quality evaluates rulesets you define or recommend for catalog tables.",
      "confusedWith": [
        {
          "termId": "aws-glue",
          "term": "AWS Glue (ETL, Data Catalog, Data Quality)",
          "difference": "Glue Data Quality runs rulesets on Data Catalog tables; Data Wrangler reports explore data before rules exist."
        },
        {
          "termId": "sagemaker-processing",
          "term": "SageMaker Processing",
          "difference": "Processing runs your own validation script; Data Wrangler gives a built-in report."
        }
      ],
      "inMock": true,
      "tags": [
        "data",
        "quality",
        "test2"
      ]
    },
    {
      "id": "sagemaker-inference-health-checks",
      "term": "SageMaker endpoint container health checks and startup timeout",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Endpoint deployment health depends on the container's /ping responding only after the model is loaded and healthy, within the startup health-check timeout.",
      "examTrigger": "If the question says the container starts its web server before loading weights and early requests fail after updates, make GET /ping verify model load and GPU resources and raise the startup health-check timeout.",
      "howItWorks": "A /ping that only checks the web server reports healthy too early. Inference components can host multiple model copies on an endpoint.",
      "confusedWith": [
        {
          "termId": "sagemaker-lmi",
          "term": "SageMaker LMI containers (Large Model Inference)",
          "difference": "LMI containers provide LLM serving features such as tensor parallelism and continuous batching; health checks decide when the endpoint accepts traffic."
        }
      ],
      "inMock": true,
      "tags": [
        "hosting",
        "test2"
      ]
    },
    {
      "id": "step-functions-task-timeout",
      "term": "Step Functions task timeout (TimeoutSeconds, States.Timeout)",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "A timeout set in the workflow definition that stops a task after a set time and raises the States.Timeout error, which Catch can route.",
      "examTrigger": "If the question says a time limit per model attempt must be visible in the workflow definition for auditors, set TimeoutSeconds on the task and catch States.Timeout.",
      "howItWorks": "HeartbeatSeconds instead fails a task that stops sending heartbeats; timeouts inside Lambda code are not visible to auditors. ResultPath can keep the original input beside error details.",
      "confusedWith": [
        {
          "termId": "step-functions",
          "term": "AWS Step Functions (Standard vs Express, Distributed Map, Wait states)",
          "difference": "Step Functions is the workflow service; TimeoutSeconds is the per-task time limit in its definition."
        }
      ],
      "inMock": true,
      "tags": [
        "orchestration",
        "timeouts",
        "test2"
      ]
    },
    {
      "id": "eventbridge-api-destinations",
      "term": "EventBridge API destinations (with input transformer and DLQ)",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Sends events to external HTTPS endpoints directly from an EventBridge rule, with connection credentials, payload transformation and a dead-letter queue for failed deliveries.",
      "examTrigger": "If the question says call a partner HTTPS API from events with transformation and no code, API destinations fit; if events must be durably buffered while the target is paused or throttled, buffer in SQS.",
      "howItWorks": "The rule's input transformer reshapes the event, the connection holds the API key or auth, and failed deliveries can go to a DLQ.",
      "confusedWith": [
        {
          "termId": "eventbridge",
          "term": "Amazon EventBridge",
          "difference": "EventBridge routes events; API destinations are its target type for external HTTPS APIs."
        },
        {
          "termId": "sqs",
          "term": "Amazon SQS",
          "difference": "SQS durably buffers events during pauses and lets workers control concurrency."
        }
      ],
      "inMock": true,
      "tags": [
        "integration",
        "test2"
      ]
    },
    {
      "id": "api-gateway-stage-variables",
      "term": "API Gateway stage variables",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Per-stage name/value settings, such as the backend Lambda name, referenced in the integration so each stage routes differently without code changes.",
      "examTrigger": "If the question says dev, test and prod stages must each call a different Lambda adapter and routing changes happen at release time without code changes, pick a stage variable in the integration URI.",
      "howItWorks": "Works with Lambda proxy integrations on REST and HTTP APIs; changing the variable changes the target for that stage only.",
      "confusedWith": [
        {
          "termId": "appconfig",
          "term": "AWS AppConfig",
          "difference": "AppConfig rolls out configuration that app code reads at runtime; stage variables are set on the API stage and used by the integration."
        }
      ],
      "inMock": true,
      "tags": [
        "api",
        "test2"
      ]
    },
    {
      "id": "api-gateway-response-streaming",
      "term": "API Gateway REST API response streaming",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Lets a REST API stream a Lambda response to the client in chunks over the same HTTPS request.",
      "examTrigger": "If the question says browser clients use one HTTPS request per chat turn and must see the first tokens quickly, pick REST API response streaming with Lambda response streaming and a Bedrock streaming call.",
      "howItWorks": "WebSocket APIs can push chunks but need connection management; buffered integrations wait for the full answer; polling adds round trips.",
      "confusedWith": [
        {
          "termId": "lambda-response-streaming",
          "term": "Lambda response streaming",
          "difference": "Lambda response streaming produces chunks from the function; API Gateway response streaming is what forwards them to the client over HTTPS."
        }
      ],
      "inMock": true,
      "tags": [
        "api",
        "streaming",
        "test2"
      ]
    },
    {
      "id": "codepipeline-queued-rollback",
      "term": "CodePipeline V2 queued execution mode and stage rollback",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Queued mode runs every execution in order without superseding approved changes; native stage rollback returns a stage to its last successful execution.",
      "examTrigger": "If the question says every approved change must reach production in approval order, deployments must not overlap, and failed deployments must return to the last passing execution, pick CodePipeline V2 queued executions with stage rollback.",
      "howItWorks": "The default superseded mode can skip executions; manual reruns and custom EventBridge/Lambda rollback add orchestration.",
      "confusedWith": [
        {
          "termId": "sagemaker-guarded-deployments",
          "term": "SageMaker guarded endpoint deployments (blue/green, canary, linear)",
          "difference": "Guarded deployments shift endpoint traffic gradually and roll back on alarms; pipeline stage rollback restores a deployment stage."
        }
      ],
      "inMock": true,
      "tags": [
        "cicd",
        "test2"
      ]
    },
    {
      "id": "s3-lifecycle",
      "term": "Amazon S3 Lifecycle rules",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Rules that transition or expire objects automatically after a set time, including noncurrent versions in versioned buckets.",
      "examTrigger": "If the question says remove log objects after 90 days, configure Lifecycle expiration for current versions and noncurrent version expiration.",
      "howItWorks": "Expiration deletes objects; versioning keeps older versions until noncurrent expiration removes them.",
      "confusedWith": [
        {
          "termId": "amazon-s3",
          "term": "Amazon S3",
          "difference": "S3 stores the objects; Lifecycle rules automate their expiry."
        }
      ],
      "inMock": true,
      "tags": [
        "storage",
        "retention",
        "test2"
      ]
    },
    {
      "id": "opensearch-knn-indexing",
      "term": "OpenSearch k-NN indexing health (graph memory, circuit breakers, vector dimension)",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Vector writes on OpenSearch k-NN indexes can fail when k-NN graph memory hits circuit breakers, or when embedding length does not match the vector field dimension.",
      "examTrigger": "If the question says vector writes fail during ingestion peaks or batches used the wrong embedding length, monitor k-NN graph memory and circuit breaker metrics, validate embedding length against the index dimension, and retry bulk writes with backoff to a DLQ.",
      "howItWorks": "Generic domain health metrics can miss k-NN memory pressure; reindexing refreshes layout but does not stop bad-dimension writes.",
      "confusedWith": [
        {
          "termId": "opensearch-serverless",
          "term": "Amazon OpenSearch Serverless (vector search collection)",
          "difference": "OpenSearch Serverless is the managed serverless vector store; these metrics concern k-NN indexing on managed domains."
        }
      ],
      "inMock": true,
      "tags": [
        "vectors",
        "test2"
      ]
    },
    {
      "id": "titan-embeddings-v2",
      "term": "Titan Text Embeddings V2 (flexible dimensions, binary vectors)",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Bedrock embedding model that can output smaller floating point vectors (for example 256 or 512 instead of 1024) or binary vectors to cut storage.",
      "examTrigger": "If the question says embedding storage is the largest cost and the existing store uses normalized floating point vectors that must stay, re-embed with lower-dimensional float vectors from Titan Text Embeddings V2.",
      "howItWorks": "Binary vectors save more space but need an index that supports binary vectors; smaller float dimensions keep the same float retrieval path.",
      "confusedWith": [
        {
          "termId": "embeddings",
          "term": "Embeddings",
          "difference": "Embeddings is the general concept; Titan Text Embeddings V2 is the model with configurable dimensions."
        },
        {
          "termId": "s3-vectors",
          "term": "Amazon S3 Vectors",
          "difference": "S3 Vectors lowers storage cost by changing the store; smaller dimensions lower it by changing the vectors."
        }
      ],
      "inMock": true,
      "tags": [
        "embeddings",
        "cost",
        "test2"
      ]
    },
    {
      "id": "aws-wavelength",
      "term": "AWS Wavelength",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Runs compute in telecom carrier 5G networks so mobile users on that carrier reach the app with very low latency.",
      "examTrigger": "If the question says users on a carrier network need the lowest latency and traffic must avoid the public internet, deploy in a Wavelength subnet with a carrier gateway, and reach Bedrock through a bedrock-runtime interface endpoint in the parent Region.",
      "howItWorks": "Wavelength extends a parent Region; Bedrock stays in the Region and is reached privately over the AWS network.",
      "confusedWith": [
        {
          "termId": "aws-outposts",
          "term": "AWS Outposts",
          "difference": "Outposts puts AWS hardware on premises; Wavelength puts compute inside carrier networks."
        },
        {
          "termId": "privatelink-bedrock-runtime",
          "term": "AWS PrivateLink interface endpoint for bedrock-runtime",
          "difference": "The interface endpoint keeps Bedrock calls private from the parent Region."
        }
      ],
      "inMock": true,
      "tags": [
        "edge",
        "network",
        "test2"
      ]
    },
    {
      "id": "aws-config",
      "term": "AWS Config (custom rules)",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Records resource configurations and evaluates them against managed or custom rules for compliance.",
      "examTrigger": "If the question says automatic compliance checks of each deployed application's configuration, pick AWS Config rules, such as a custom Lambda rule that reports missing approved references.",
      "howItWorks": "Config checks configuration state; CloudTrail records API calls; invocation logging stores prompt content.",
      "confusedWith": [
        {
          "termId": "cloudtrail",
          "term": "AWS CloudTrail",
          "difference": "CloudTrail records who called which API; Config checks whether resource configuration complies with rules."
        }
      ],
      "inMock": true,
      "tags": [
        "governance",
        "test2"
      ]
    },
    {
      "id": "well-architected-genai-lens",
      "term": "AWS Well-Architected Framework Generative AI Lens",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Guidance and review questions for designing, building and operating generative AI workloads against Well-Architected best practices.",
      "examTrigger": "If the question says several teams keep their own prompt, guardrail and RAG patterns and need consistent standards and repeatable reviews while keeping delivery ownership, use the Well-Architected Generative AI Lens with reusable IaC patterns.",
      "howItWorks": "It gives shared standards without taking release ownership away from teams.",
      "confusedWith": [
        {
          "termId": "sagemaker-model-cards",
          "term": "SageMaker Model Cards",
          "difference": "Model Cards document one model; the Generative AI Lens sets workload-level standards."
        }
      ],
      "inMock": true,
      "tags": [
        "governance",
        "test2"
      ]
    },
    {
      "id": "amazon-q-developer-reviews",
      "term": "Amazon Q Developer code reviews",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "IDE reviews that scan code for secrets, SAST findings, IaC issues, code quality, deployment risks and dependencies; can review recent changes in the local workspace.",
      "examTrigger": "If the question says review only the changed code in a local workspace with generated files before opening a pull request, start a Q Developer code review for recent changes.",
      "howItWorks": "A full project review also scans unchanged generated files and libraries; inline chat reviews one file at a time.",
      "confusedWith": [],
      "inMock": true,
      "tags": [
        "security",
        "developer-tools",
        "test2"
      ]
    },
    {
      "id": "org-bedrock-policies",
      "term": "AWS Organizations Bedrock policies (org-wide guardrail enforcement)",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "An AWS Organizations policy type that enforces a chosen Bedrock guardrail (by ARN and numeric version) on model invocations in every attached account and Region.",
      "examTrigger": "If the question says many workload accounts, one standard guardrail in the management account, central consistent enforcement with minimal app changes, pick Bedrock policies in AWS Organizations.",
      "howItWorks": "Create the guardrail, publish a numeric version, reference it in a Bedrock policy and attach the policy to OUs or accounts per active Region. SCPs only allow or deny API calls; Audit Manager only assesses.",
      "confusedWith": [
        {
          "termId": "scp",
          "term": "AWS Organizations service control policies (SCPs)",
          "difference": "SCPs allow or deny actions; they cannot apply a guardrail to the content of a model call."
        },
        {
          "termId": "audit-manager-genai-framework",
          "term": "AWS Audit Manager - Generative AI Best Practices Framework v2",
          "difference": "Audit Manager collects compliance evidence; it does not enforce a guardrail at runtime."
        }
      ],
      "inMock": true,
      "tags": [
        "guardrails",
        "governance",
        "test3",
        "tests3-6"
      ]
    },
    {
      "id": "kb-structured-data",
      "term": "Knowledge Bases structured data store (GenerateQuery, TEXT_TO_SQL)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A knowledge base connected to a structured store (for example Amazon Redshift with Glue Data Catalog tables) that turns natural-language questions into SQL.",
      "examTrigger": "If the question says users ask analytical questions about tables (counts, totals, filters) and wants managed query handling with minimal custom code, pick a structured-data knowledge base; GenerateQuery with TEXT_TO_SQL returns the SQL without running it.",
      "howItWorks": "RetrieveAndGenerate generates and runs SQL against the structured store and grounds the answer on the results. GenerateQuery in TEXT_TO_SQL mode only returns the generated SQL so the app can review or run it. Vector chunking of CSV exports is the wrong path for aggregate questions.",
      "confusedWith": [
        {
          "termId": "bedrock-knowledge-bases",
          "term": "Amazon Bedrock Knowledge Bases",
          "difference": "A vector knowledge base retrieves text chunks by similarity; a structured-data knowledge base generates SQL over tables."
        },
        {
          "termId": "kb-query-decomposition",
          "term": "Knowledge Bases query decomposition",
          "difference": "Query decomposition splits a complex question into sub-queries for retrieval; it does not write SQL."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "sql",
        "test3",
        "test4",
        "test5",
        "tests3-6"
      ]
    },
    {
      "id": "circuit-breaker-pattern",
      "term": "Circuit breaker pattern (fallback with expiring open state)",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "After repeated failures, stop calling the failing dependency for a short time and return a fallback, then retry normal calls automatically when the open period ends.",
      "examTrigger": "If the question says use a fallback for a few minutes after repeated Bedrock failures and resume automatically across executions, store the circuit status with an expiry time in DynamoDB and branch on it in Step Functions.",
      "howItWorks": "Shared state (DynamoDB item with TTL or expiry timestamp) is read before each call; Retry and Catch only handle one execution and keep hammering the dependency, and state in workflow input is not shared between executions.",
      "confusedWith": [
        {
          "termId": "sdk-retry-backoff",
          "term": "SDK retries with exponential backoff and jitter",
          "difference": "Retries with backoff repeat a single call; a circuit breaker stops calls for all callers for a period."
        },
        {
          "termId": "step-functions-task-timeout",
          "term": "Step Functions task timeout (TimeoutSeconds, States.Timeout)",
          "difference": "Task timeouts stop one slow call; a circuit breaker remembers repeated failures across executions."
        }
      ],
      "inMock": true,
      "tags": [
        "resilience",
        "pattern",
        "test3",
        "test4",
        "tests3-6"
      ]
    },
    {
      "id": "eventbridge-putevents-validation",
      "term": "EventBridge PutEvents success is not delivery (validate the bus)",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "A successful PutEvents call with FailedEntryCount 0 only means EventBridge accepted the entries; it does not prove a rule on the intended bus matched them.",
      "examTrigger": "If the question says PutEvents succeeds, FailedEntryCount is 0 but no rules run and the bus name comes from a stage variable, add a deployment or startup check that the configured bus exists and fail publishing if not.",
      "howItWorks": "Check the bus (for example DescribeEventBus) and rule wiring at deploy or start. Target DLQs and retry policies only help after a rule matched; inspecting failed entries does not catch events sent to the wrong bus.",
      "confusedWith": [
        {
          "termId": "eventbridge",
          "term": "Amazon EventBridge",
          "difference": "EventBridge is the event bus service; this card is the trap that an accepted PutEvents call can still reach no rule."
        }
      ],
      "inMock": true,
      "tags": [
        "events",
        "troubleshooting",
        "test3",
        "tests3-6"
      ]
    },
    {
      "id": "start-async-invoke",
      "term": "Bedrock StartAsyncInvoke (asynchronous model invocation)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Starts a long-running model invocation that Bedrock processes asynchronously and writes the result to an S3 output location; GetAsyncInvoke and ListAsyncInvokes track it.",
      "examTrigger": "If the question says deferred, long-running generation per request (for example video generation or bulk drafts) with results written to S3 and the least worker infrastructure, pick StartAsyncInvoke.",
      "howItWorks": "Call StartAsyncInvoke with the model input and an S3 output config, record the job (for example a conditional DynamoDB item for idempotency), then read the output from S3. Batch inference is for large JSONL datasets in one job.",
      "confusedWith": [
        {
          "termId": "batch-inference",
          "term": "Bedrock batch inference",
          "difference": "Batch inference processes a whole JSONL file of prompts as one job; StartAsyncInvoke runs one asynchronous request at a time."
        },
        {
          "termId": "invoke-model",
          "term": "InvokeModel / InvokeModelWithResponseStream",
          "difference": "InvokeModel waits for the response synchronously."
        }
      ],
      "inMock": true,
      "tags": [
        "async",
        "inference",
        "test3",
        "tests3-6"
      ]
    },
    {
      "id": "prompt-cache-checkpoints",
      "term": "Explicit prompt caching with cachePoint (vs implicit caching)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "In Converse you place cachePoint blocks after the static prefix (system prompt, tool definitions, policy text) so that prefix is cached; anything after the checkpoint is not cached.",
      "examTrigger": "If the question says reuse the repeated start of each request to cut latency and input-token cost, pick explicit cachePoint blocks after the reusable tool definitions and policy text, with the unique data and question after the checkpoint.",
      "howItWorks": "Place the checkpoint at the end of the identical prefix; a checkpoint after the full request (including unique data) never gets a hit. Relying on implicit caching or streaming does not guarantee prefix reuse.",
      "confusedWith": [
        {
          "termId": "prompt-caching",
          "term": "Prompt caching",
          "difference": "Prompt caching is the feature; this card is how to place cachePoint checkpoints correctly."
        },
        {
          "termId": "semantic-caching",
          "term": "Semantic caching",
          "difference": "Semantic caching returns stored answers for similar questions; cachePoint only caches the prompt prefix."
        }
      ],
      "inMock": true,
      "tags": [
        "cost",
        "latency",
        "test3",
        "test4",
        "tests3-6"
      ]
    },
    {
      "id": "kb-include-for-embedding",
      "term": "Knowledge Bases metadata includeForEmbedding: false",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A per-field setting in the S3 metadata file that keeps a metadata field out of the embedded text while still storing it for filtering and returning with chunks.",
      "examTrigger": "If the question says semantic ranking must depend on document content, not names or dates, but the app must filter on and display those fields, set includeForEmbedding to false and use explicit metadata filters.",
      "howItWorks": "Fields with includeForEmbedding true are added to the embedded chunk text and shift similarity; false keeps them as metadata only. S3 object tags are not knowledge base metadata.",
      "confusedWith": [
        {
          "termId": "kb-metadata-sidecar",
          "term": "Knowledge Bases S3 metadata sidecar files (.metadata.json)",
          "difference": "The sidecar .metadata.json file carries the fields; includeForEmbedding decides whether each field is also embedded."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "metadata",
        "test3",
        "tests3-6"
      ]
    },
    {
      "id": "kb-advanced-parsing",
      "term": "Knowledge Bases advanced parsing (Bedrock Data Automation or FM parser)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A data source parsing option that uses Bedrock Data Automation or a foundation model to read scanned pages, tables, charts and images before chunking.",
      "examTrigger": "If the question says scanned or visually rich documents (tables, figures, call sheets) must be ingested with Bedrock-native features and minimal custom code, choose BDA or an FM as the parser, then a chunking strategy on the parsed output.",
      "howItWorks": "Default parsing only extracts text. Advanced parsing is set when the data source is created and runs during ingestion; chunking applies after parsing.",
      "confusedWith": [
        {
          "termId": "bedrock-data-automation",
          "term": "Amazon Bedrock Data Automation (BDA)",
          "difference": "BDA by itself is a standalone extraction service with projects and blueprints; as a KB parser it feeds ingestion."
        },
        {
          "termId": "kb-custom-transformation",
          "term": "Custom transformation Lambda (chunkingStrategy NONE)",
          "difference": "A custom transformation Lambda is your own code after parsing; advanced parsing is managed."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "ingestion",
        "test3",
        "test4",
        "tests3-6"
      ]
    },
    {
      "id": "global-cross-region-inference",
      "term": "Global cross-Region inference profile (vs geographic)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "An inference profile that can route requests to any supported commercial Region worldwide for the most capacity; geographic profiles (US, EU, APAC) stay within one geography.",
      "examTrigger": "If the question says data or processing must stay in US (or EU) Regions, pick a geographic profile such as us. or eu.; pick a global profile only when there is no residency limit and maximum throughput matters.",
      "howItWorks": "Both are passed as modelId (profile ID or ARN) with no app failover code. Global routing may process data outside your geography, which breaks residency requirements.",
      "confusedWith": [
        {
          "termId": "cross-region-inference",
          "term": "Cross-Region inference (inference profiles)",
          "difference": "Geographic cross-Region inference keeps requests inside one geography; global can use any supported Region."
        }
      ],
      "inMock": true,
      "tags": [
        "resilience",
        "residency",
        "test3",
        "test4",
        "tests3-6"
      ]
    },
    {
      "id": "agentcore-batch-evaluations",
      "term": "AgentCore online vs batch evaluations",
      "systemId": "agentcore",
      "systemName": "Amazon Bedrock AgentCore",
      "shortDef": "AgentCore Evaluations can run online on sampled live traces, or in batch on curated sessions with expected trajectories and assertions for release regression checks.",
      "examTrigger": "If the question says monitor live quality with cost under control and also run release regression checks against curated sessions with expected tool sequences, pick an online evaluation configuration with filters and sampling plus batch evaluations with expected trajectories.",
      "howItWorks": "Online: attach evaluators to production traces with sampling rate and filters. Batch: run on a fixed dataset and compare actual tool trajectories to expected ones. Bedrock model evaluation jobs compare models or RAG sources, not agent tool paths.",
      "confusedWith": [
        {
          "termId": "agentcore-evaluations",
          "term": "AgentCore Evaluations",
          "difference": "Base card for AgentCore Evaluations; this card separates online sampling from batch regression runs."
        },
        {
          "termId": "agent-trace",
          "term": "Agent trace (enableTrace) and Knowledge Bases citations",
          "difference": "Agent trace shows one session's steps; it does not score quality or regressions."
        }
      ],
      "inMock": true,
      "tags": [
        "agents",
        "evaluation",
        "test3",
        "tests3-6"
      ]
    },
    {
      "id": "titan-v2-binary-embeddings",
      "term": "Titan Text Embeddings V2 dimensions and binary embeddings",
      "systemId": "rag",
      "systemName": "RAG, Search & Data Stores",
      "shortDef": "Titan Text Embeddings V2 can output 256, 512 or 1,024 dimensions and float or binary vectors (embeddingTypes), cutting vector storage cost.",
      "examTrigger": "If the question says lowest vector storage cost with the smallest supported vector size, pick Titan V2 with dimensions 256 and binary embeddingTypes, generated with Bedrock batch inference for large corpora.",
      "howItWorks": "Set dimensions and embeddingTypes in the request (or the batch modelInput). Smaller and binary vectors trade a little accuracy for much less storage. Titan G1 has fixed 1,536 dimensions.",
      "confusedWith": [
        {
          "termId": "titan-embeddings-v2",
          "term": "Titan Text Embeddings V2 (flexible dimensions, binary vectors)",
          "difference": "Base Titan V2 card; this one covers the size and binary options tested for storage cost."
        }
      ],
      "inMock": true,
      "tags": [
        "embeddings",
        "cost",
        "test3",
        "tests3-6"
      ]
    },
    {
      "id": "bedrock-service-tiers",
      "term": "Bedrock service tiers (Priority, Standard, Flex)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "On-demand inference tiers: Priority for faster, preferred processing at a higher price, Standard as the default, and Flex for cheaper, latency-tolerant work.",
      "examTrigger": "If the question says interactive calls need the fastest on-demand responses without buying capacity, Priority fits; but if it asks to cut input-token cost for a repeated prefix, prompt caching is the answer, not a tier.",
      "howItWorks": "The tier is chosen per request. Tiers change processing priority and price, not the prompt tokens billed; Provisioned Throughput reserves model units for a fixed term.",
      "confusedWith": [
        {
          "termId": "provisioned-throughput",
          "term": "Provisioned Throughput",
          "difference": "Provisioned Throughput reserves dedicated capacity; service tiers set on-demand priority per request."
        },
        {
          "termId": "prompt-caching",
          "term": "Prompt caching",
          "difference": "Prompt caching lowers input-token cost for repeated prefixes; tiers do not."
        }
      ],
      "inMock": true,
      "tags": [
        "cost",
        "latency",
        "test4",
        "tests3-6"
      ]
    },
    {
      "id": "extended-thinking-reasoning",
      "term": "Extended thinking / reasoningContent in Converse",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Supported reasoning models can return their reasoning steps as reasoningContent blocks in the Converse response when reasoning is enabled.",
      "examTrigger": "If the question offers mining reasoningContent for metrics or audit, be careful: reasoning text is model output that may contain sensitive data; for least data exposure prefer computed metrics or request metadata.",
      "howItWorks": "Enable reasoning through model-specific additionalModelRequestFields with a token budget; reasoning tokens are billed as output. It improves hard tasks but adds latency.",
      "confusedWith": [
        {
          "termId": "agent-trace",
          "term": "Agent trace (enableTrace) and Knowledge Bases citations",
          "difference": "Agent trace shows an agent's orchestration steps; reasoningContent is the model's own reasoning in a Converse reply."
        }
      ],
      "inMock": true,
      "tags": [
        "reasoning",
        "converse",
        "test4",
        "tests3-6"
      ]
    },
    {
      "id": "iam-guardrail-condition-key",
      "term": "IAM condition key bedrock:GuardrailIdentifier",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "An IAM condition key that lets a policy require (or deny without) a specific guardrail on Bedrock inference calls.",
      "examTrigger": "If the question says every direct inference call by an application role must use the approved guardrail, use a bedrock:GuardrailIdentifier condition; if a Bedrock agent's own internal calls get access denied, attach the guardrail to the agent and apply the deny only to direct inference roles.",
      "howItWorks": "Add a Deny on bedrock:InvokeModel* when the guardrail identifier does not match. Agents call models with their own service role, so a strict deny on that role can break built-in planning.",
      "confusedWith": [
        {
          "termId": "org-bedrock-policies",
          "term": "AWS Organizations Bedrock policies (org-wide guardrail enforcement)",
          "difference": "Organizations Bedrock policies enforce a guardrail across accounts centrally; the IAM key checks requests per role or policy."
        },
        {
          "termId": "bedrock-guardrails",
          "term": "Amazon Bedrock Guardrails",
          "difference": "The guardrail defines the safeguards; the condition key forces callers to use it."
        }
      ],
      "inMock": true,
      "tags": [
        "iam",
        "guardrails",
        "test5",
        "tests3-6"
      ]
    },
    {
      "id": "converse-iam-permissions",
      "term": "IAM actions for Converse (bedrock:InvokeModel*)",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Converse is authorized by bedrock:InvokeModel and ConverseStream by bedrock:InvokeModelWithResponseStream; there is no separate bedrock:Converse action to deny.",
      "examTrigger": "If the question says block disallowed models for all roles without changing code or existing allow policies, attach an explicit Deny for those model ARNs covering the inference actions the APIs actually use (InvokeModel and InvokeModelWithResponseStream).",
      "howItWorks": "Explicit deny overrides any allow. A deny on a non-existent bedrock:Converse action blocks nothing; rewriting every allow policy is more work.",
      "confusedWith": [
        {
          "termId": "iam",
          "term": "AWS IAM (roles, policies, resource-based policies)",
          "difference": "IAM is the base service; this card is the action-name trap for Converse."
        }
      ],
      "inMock": true,
      "tags": [
        "iam",
        "converse",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "iam-passrole",
      "term": "iam:PassRole for Bedrock service roles",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Permission a caller needs to hand an IAM service role to Bedrock (for example when creating a knowledge base, data source, customization job or batch job).",
      "examTrigger": "If the question says the call to create a Bedrock job or knowledge base fails with access denied about the role, grant iam:PassRole on that service role (scoped with iam:PassedToService bedrock.amazonaws.com).",
      "howItWorks": "The service role carries the S3 and model permissions; the caller only needs PassRole for that role ARN plus the Bedrock create action.",
      "confusedWith": [
        {
          "termId": "iam",
          "term": "AWS IAM (roles, policies, resource-based policies)",
          "difference": "IAM is the base service; PassRole is the specific permission to give Bedrock a role."
        }
      ],
      "inMock": true,
      "tags": [
        "iam",
        "test3",
        "test5",
        "tests3-6"
      ]
    },
    {
      "id": "audit-manager-genai-framework",
      "term": "AWS Audit Manager - Generative AI Best Practices Framework v2",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "A prebuilt Audit Manager framework that collects evidence on how Bedrock and SageMaker AI workloads meet generative AI best-practice controls.",
      "examTrigger": "If the question says produce audit-ready compliance evidence and assessments for generative AI workloads with minimal custom work, pick Audit Manager with the Generative AI Best Practices Framework v2.",
      "howItWorks": "Create an assessment from the framework scoped to accounts and services; evidence comes from Config, CloudTrail and other sources. It reports, it does not enforce guardrails.",
      "confusedWith": [
        {
          "termId": "aws-config",
          "term": "AWS Config (custom rules)",
          "difference": "AWS Config evaluates resource configuration against rules; Audit Manager gathers evidence into assessments and reports."
        },
        {
          "termId": "well-architected-genai-lens",
          "term": "AWS Well-Architected Framework Generative AI Lens",
          "difference": "The Generative AI Lens is design guidance reviewed in the Well-Architected Tool; Audit Manager collects compliance evidence."
        }
      ],
      "inMock": true,
      "tags": [
        "compliance",
        "governance",
        "test3",
        "test4",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "macie-automated-discovery",
      "term": "Macie automated sensitive data discovery",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "Macie continuously samples S3 objects across the account and builds sensitivity scores per bucket, with no jobs to schedule.",
      "examTrigger": "If the question says broad, low-effort visibility into which buckets hold sensitive data, pick automated discovery (customize identifiers if needed); if it needs targeted scans with custom patterns and ignored test values, pick a discovery job.",
      "howItWorks": "Automated discovery samples objects and uses managed identifiers by default; you can add custom identifiers and allow lists to its settings.",
      "confusedWith": [
        {
          "termId": "macie-discovery-job",
          "term": "Macie sensitive data discovery job (custom identifiers, allow lists)",
          "difference": "Discovery jobs scan specific buckets fully on a schedule; automated discovery samples the whole estate continuously."
        },
        {
          "termId": "comprehend-detect-pii",
          "term": "Comprehend DetectPiiEntities",
          "difference": "Comprehend detects PII in text you send; Macie scans S3 objects."
        }
      ],
      "inMock": true,
      "tags": [
        "pii",
        "s3",
        "test5",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "macie-discovery-job",
      "term": "Macie sensitive data discovery job (custom identifiers, allow lists)",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "A one-time or scheduled Macie job that scans chosen S3 buckets with managed data identifiers, custom data identifiers (regex) and allow lists.",
      "examTrigger": "If the question says weekly scan of one bucket for common PII plus a company-specific account number pattern, ignoring known synthetic test values, with the lowest operational overhead, pick a scheduled discovery job with a custom data identifier and an allow list.",
      "howItWorks": "Custom data identifiers add regex and keyword patterns; allow lists exclude known values. Findings go to EventBridge and Security Hub. No Lambda or Comprehend code is needed.",
      "confusedWith": [
        {
          "termId": "macie-automated-discovery",
          "term": "Macie automated sensitive data discovery",
          "difference": "Automated discovery samples all buckets continuously; a job scans the buckets you name on your schedule."
        },
        {
          "termId": "comprehend-pii-jobs",
          "term": "Amazon Comprehend asynchronous PII jobs (batch detection and redaction)",
          "difference": "Comprehend PII jobs analyze text documents you submit; Macie scans S3 objects with data identifiers."
        }
      ],
      "inMock": true,
      "tags": [
        "pii",
        "s3",
        "test5",
        "tests3-6"
      ]
    },
    {
      "id": "aws-config-custom-rule",
      "term": "AWS Config custom Lambda rule (PutEvaluations)",
      "systemId": "sec",
      "systemName": "Security, Governance & Compliance",
      "shortDef": "A Config rule backed by your Lambda function that checks a resource setting and reports COMPLIANT or NON_COMPLIANT with PutEvaluations.",
      "examTrigger": "If the question says continuously check that Bedrock or AI resources meet a company-specific setting (for example logging or guardrail configuration) with no managed rule available, use a custom Lambda rule.",
      "howItWorks": "Config invokes the Lambda on configuration changes or periodically; the function calls PutEvaluations. Results feed conformance packs, remediation and Audit Manager evidence.",
      "confusedWith": [
        {
          "termId": "aws-config",
          "term": "AWS Config (custom rules)",
          "difference": "Base AWS Config card; custom rules add your own logic when managed rules do not cover the check."
        },
        {
          "termId": "cloudtrail",
          "term": "AWS CloudTrail",
          "difference": "CloudTrail records API calls; Config rules judge resource configuration."
        }
      ],
      "inMock": true,
      "tags": [
        "compliance",
        "test4",
        "test5",
        "tests3-6"
      ]
    },
    {
      "id": "sdk-retry-backoff",
      "term": "SDK retries with exponential backoff and jitter",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "AWS SDK retry modes (standard, adaptive) and max_attempts settings retry throttling (429 ThrottlingException) and 5xx errors with exponential backoff and jitter.",
      "examTrigger": "If the question says occasional ThrottlingException or ServiceUnavailable from Bedrock with the least code, configure SDK retry mode and max attempts; do not retry ValidationException or other 4xx client errors.",
      "howItWorks": "Jitter spreads retries so clients do not retry together. Persistent throttling needs quota increases, cross-Region inference or provisioned capacity; repeated outages need a circuit breaker or fallback.",
      "confusedWith": [
        {
          "termId": "circuit-breaker-pattern",
          "term": "Circuit breaker pattern (fallback with expiring open state)",
          "difference": "Retries repeat one call; a circuit breaker stops calls for a while after repeated failures."
        },
        {
          "termId": "token-throttling",
          "term": "Token-based throttling (InvocationThrottles, EstimatedTPMQuotaUsage)",
          "difference": "Token throttling is the cause (quota limits); retries with backoff are the client response."
        }
      ],
      "inMock": true,
      "tags": [
        "resilience",
        "errors",
        "test3",
        "test4",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "sfn-bedrock-optimized-integration",
      "term": "Step Functions optimized Bedrock integration",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Step Functions can call Bedrock InvokeModel directly as a Task (arn:aws:states:::bedrock:invokeModel) without a Lambda wrapper, with Retry and Catch on the task.",
      "examTrigger": "If the question says invoke Bedrock prompt steps from a workflow with the least code and built-in retries, use the optimized Bedrock integration; use a Standard workflow with .waitForTaskToken when a step waits for a human for hours or days.",
      "howItWorks": "The task can read input from and write output to S3 for large payloads (state payload limit 256 KB). Express workflows cap at 5 minutes and do not support callback tasks.",
      "confusedWith": [
        {
          "termId": "callback-task-token",
          "term": "Callback task token (.waitForTaskToken)",
          "difference": "Callback tasks pause until SendTaskSuccess with the token; the optimized integration calls Bedrock and returns its output."
        },
        {
          "termId": "lambda",
          "term": "AWS Lambda",
          "difference": "A Lambda wrapper adds code and cost the optimized integration avoids."
        }
      ],
      "inMock": true,
      "tags": [
        "workflow",
        "test3",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "sqs-partial-batch-response",
      "term": "SQS partial batch response (ReportBatchItemFailures)",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Lambda with an SQS event source can return only the failed message IDs (batchItemFailures) so successful messages in the batch are not retried.",
      "examTrigger": "If the question says one failed record makes the whole SQS batch retry and creates duplicate writes for successful events, while keeping batch processing, enable ReportBatchItemFailures and return only failed message IDs.",
      "howItWorks": "Turn on the function response type in the event source mapping and return batchItemFailures; FIFO dedup only drops duplicate sends within 5 minutes, not re-processing of retried batches.",
      "confusedWith": [
        {
          "termId": "sqs",
          "term": "Amazon SQS",
          "difference": "SQS is the queue; partial batch response changes how Lambda reports failures for a batch."
        }
      ],
      "inMock": true,
      "tags": [
        "queues",
        "idempotency",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "codebuild-test-reports",
      "term": "CodeBuild test reports (reports: in buildspec)",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "CodeBuild reads JUnit XML (and other formats) listed under reports: in buildspec and shows test results, trends and pass rates in a report group.",
      "examTrigger": "If the question says publish prompt or API regression test results from the pipeline with the least custom tooling, add reports: entries for the JUnit XML files.",
      "howItWorks": "Report groups keep history and can be viewed in the console; no S3 site, QuickSight dashboard or HTML conversion is needed.",
      "confusedWith": [
        {
          "termId": "codepipeline-queued-rollback",
          "term": "CodePipeline V2 queued execution mode and stage rollback",
          "difference": "CodePipeline rollback restores a prior release; CodeBuild reports show test results."
        }
      ],
      "inMock": true,
      "tags": [
        "cicd",
        "testing",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "amplify-studio-figma",
      "term": "Amplify Studio Figma-to-React components",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "Amplify Studio generates accessible React components from Figma designs built on Amplify UI primitives; you extend them through overrides outside the generated files.",
      "examTrigger": "If the question says design team works in Figma, accessibility expectations, efficient handoff, and developers customize without losing changes when designs re-sync, generate components from Figma and extend or override them outside generated files.",
      "howItWorks": "Regenerating overwrites generated files, so editing or forking them loses changes or drifts from design. Hand-building components adds work.",
      "confusedWith": [
        {
          "termId": "amplify-ui",
          "term": "AWS Amplify UI",
          "difference": "Amplify UI is the component library; Amplify Studio generates components from Figma on top of it."
        }
      ],
      "inMock": true,
      "tags": [
        "frontend",
        "test5",
        "tests3-6"
      ]
    },
    {
      "id": "api-gateway-request-validation",
      "term": "API Gateway request validation (JSON Schema models)",
      "systemId": "orch",
      "systemName": "Orchestration, Integration & Compute",
      "shortDef": "REST APIs can validate request bodies against a JSON Schema model and parameters before calling the backend, returning 400 for bad requests.",
      "examTrigger": "If the question says reject malformed requests before they reach Lambda or Bedrock with no custom code, enable a request validator with a JSON Schema model on the REST API method.",
      "howItWorks": "Invalid requests never invoke the integration, saving tokens and Lambda time. It checks structure, not prompt safety; guardrails handle content.",
      "confusedWith": [
        {
          "termId": "api-gateway",
          "term": "Amazon API Gateway (REST vs HTTP APIs)",
          "difference": "Base API Gateway card; request validation is the REST API feature for schema checks."
        }
      ],
      "inMock": true,
      "tags": [
        "api",
        "validation",
        "test5",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "agent-squad",
      "term": "Agent Squad (open-source multi-agent orchestration framework)",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "An open-source AWS Labs framework (formerly Multi-Agent Orchestrator) that routes user requests between multiple agents, with storage you configure such as DynamoDB.",
      "examTrigger": "If an option says store memory in an Agent Squad DynamoDB table and make each agent implement memory logic, it is usually the high-code distractor when the question asks for managed memory; AgentCore Memory fits.",
      "howItWorks": "You run and maintain the framework and its storage yourself. Managed options (AgentCore Memory, Bedrock multi-agent collaboration) reduce custom state code.",
      "confusedWith": [
        {
          "termId": "multi-agent-collaboration",
          "term": "Multi-agent collaboration (supervisor and collaborators)",
          "difference": "Bedrock multi-agent collaboration is a managed supervisor and collaborators setup; Agent Squad is a framework you host."
        },
        {
          "termId": "agentcore-memory",
          "term": "AgentCore Memory",
          "difference": "AgentCore Memory is managed short- and long-term memory; Agent Squad leaves memory logic to you."
        }
      ],
      "inMock": true,
      "tags": [
        "agents",
        "test4",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "sagemaker-fmeval",
      "term": "FMEval (open-source foundation model evaluation library)",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "An open-source library, used by SageMaker AI, that scores models on accuracy, toxicity, semantic robustness and factual knowledge with built-in or custom datasets.",
      "examTrigger": "If the question says evaluate a model with code-level control in your own pipeline or for non-Bedrock endpoints, FMEval fits; for managed Bedrock reports with no code, pick Bedrock model evaluation jobs. It is not a live prompt-injection monitor.",
      "howItWorks": "You run it in notebooks, Processing jobs or pipelines; results are metrics you store and compare. Live safety still needs guardrails and monitoring.",
      "confusedWith": [
        {
          "termId": "eval-automatic",
          "term": "Automatic model evaluation",
          "difference": "Bedrock automatic evaluation jobs are managed with console reports; FMEval is a library you run yourself."
        }
      ],
      "inMock": true,
      "tags": [
        "evaluation",
        "test3",
        "test4",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "sagemaker-endpoint-autoscaling",
      "term": "SageMaker endpoint auto scaling (SageMakerVariantInvocationsPerInstance)",
      "systemId": "sagemaker",
      "systemName": "Amazon SageMaker AI",
      "shortDef": "Application Auto Scaling target tracking that adds or removes instances behind a real-time endpoint variant based on invocations per instance or other metrics.",
      "examTrigger": "If the question says a SageMaker AI real-time endpoint gets latency spikes during traffic peaks, configure target tracking on SageMakerVariantInvocationsPerInstance with sensible min and max capacity.",
      "howItWorks": "Register the variant as a scalable target, set the target value, and tune cooldowns. Serverless inference scales to zero but has cold starts and size limits.",
      "confusedWith": [
        {
          "termId": "sagemaker-serverless-inference",
          "term": "SageMaker Serverless Inference",
          "difference": "Serverless inference manages capacity for you with cold starts; auto scaling adds instances to a real-time endpoint."
        }
      ],
      "inMock": true,
      "tags": [
        "scaling",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "cloudwatch-logs-insights",
      "term": "CloudWatch Logs Insights queries",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "Interactive query language over CloudWatch Logs (fields, filter, stats, sort) used to analyze Bedrock invocation logs and application logs in place.",
      "examTrigger": "If the question says analyze invocation logs already in CloudWatch Logs (token counts, errors, latency by request metadata) with the least operational overhead, query them with Logs Insights instead of exporting to S3 and Athena.",
      "howItWorks": "Run queries on one or more log groups for a time window; results can go to dashboards. Export to S3 plus Athena suits long-term, large-scale analytics.",
      "confusedWith": [
        {
          "termId": "model-invocation-logging",
          "term": "Bedrock model invocation logging",
          "difference": "Invocation logging produces the logs; Logs Insights queries them."
        },
        {
          "termId": "xray",
          "term": "AWS X-Ray",
          "difference": "X-Ray traces request paths and timing; Logs Insights analyzes log records."
        }
      ],
      "inMock": true,
      "tags": [
        "logs",
        "test3",
        "test5",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "kb-ingestion-logs",
      "term": "Knowledge Bases ingestion log delivery (per-document status)",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Knowledge bases can deliver logs to CloudWatch Logs, S3 or Firehose that show the status of each document during ingestion jobs.",
      "examTrigger": "If the question says find which specific files failed or were skipped during a knowledge base sync, enable log delivery and review per-document ingestion events; job-level statistics and CloudTrail do not name each file's result.",
      "howItWorks": "GetIngestionJob only returns counts; CloudTrail shows the StartIngestionJob API call. Log delivery is configured on the knowledge base.",
      "confusedWith": [
        {
          "termId": "kb-ingestion-jobs",
          "term": "Knowledge Bases sync (StartIngestionJob, IngestKnowledgeBaseDocuments, clientToken)",
          "difference": "Ingestion jobs report job-level counts; ingestion logs show each document's result."
        },
        {
          "termId": "cloudtrail",
          "term": "AWS CloudTrail",
          "difference": "CloudTrail records the API call, not per-document processing."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "troubleshooting",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "kb-override-search-type",
      "term": "Knowledge Bases overrideSearchType HYBRID",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A retrieval setting that forces hybrid (semantic plus keyword) search instead of letting Bedrock choose, so exact IDs, codes and part numbers match.",
      "examTrigger": "If the question says semantic retrieval misses exact identifiers and wants better relevance without a custom ranking service or extra model call, set overrideSearchType to HYBRID (with metadata filters if needed).",
      "howItWorks": "Set it in vectorSearchConfiguration of Retrieve or RetrieveAndGenerate; it needs a vector store with a filterable text field (for example OpenSearch Serverless). Reranking adds a model invocation.",
      "confusedWith": [
        {
          "termId": "hybrid-search",
          "term": "Hybrid search (keyword BM25 + vector)",
          "difference": "Hybrid search is the general concept; overrideSearchType is the Knowledge Bases setting that turns it on."
        },
        {
          "termId": "kb-reranking",
          "term": "Managed Knowledge Base with hybrid retrieval and reranking",
          "difference": "Reranking reorders results with an extra model; hybrid search changes how candidates are found."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "retrieval",
        "test4",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "kb-chunking-new-data-source",
      "term": "Changing KB chunking requires a new data source or knowledge base",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "A data source's chunking and parsing settings cannot be changed after it is created; you create a new data source (or a new knowledge base) and ingest again.",
      "examTrigger": "If the question says try a revised chunking strategy and production must not see revised chunks until validated, build a separate knowledge base with the new chunking, ingest the same S3 content, test, then switch the app.",
      "howItWorks": "A new data source in the production knowledge base would mix revised chunks into live retrieval. Raising numberOfResults does not fix bad chunk boundaries.",
      "confusedWith": [
        {
          "termId": "hierarchical-chunking",
          "term": "Hierarchical chunking",
          "difference": "Hierarchical chunking is one strategy; this card is the rule for changing strategies safely."
        }
      ],
      "inMock": true,
      "tags": [
        "rag",
        "ingestion",
        "test4",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "eval-bring-your-own-responses",
      "term": "Bedrock evaluation with your own inference responses",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Bedrock evaluation jobs (LLM-as-a-judge and RAG evaluation) can score responses you already generated and stored, instead of invoking the model again.",
      "examTrigger": "If the question says responses are already stored in S3 by a regression harness, throughput is limited, and they need semantic quality scores with reasons, run LLM-as-a-judge jobs on the stored inference response data.",
      "howItWorks": "Provide a dataset with prompts and your responses; the judge model scores and explains. No re-generation, so no extra generator throughput and no custom judge code.",
      "confusedWith": [
        {
          "termId": "eval-llm-judge",
          "term": "LLM-as-a-judge evaluation",
          "difference": "LLM-as-a-judge is the evaluation method; bring-your-own-responses is the dataset option that skips re-invoking the generator."
        }
      ],
      "inMock": true,
      "tags": [
        "evaluation",
        "test5",
        "tests3-6"
      ]
    },
    {
      "id": "converse-additional-fields",
      "term": "Converse additionalModelRequestFields / additionalModelResponseFieldPaths",
      "systemId": "bedrock",
      "systemName": "Amazon Bedrock (Core Platform)",
      "shortDef": "Converse options to send provider-specific request parameters and to return provider-specific response fields (selected with JSON Pointer paths) in the normalized response.",
      "examTrigger": "If the question says a provider-native response field is visible in InvokeModel tests but missing from Converse and wants to avoid a second runtime path, add its JSON Pointer to additionalModelResponseFieldPaths.",
      "howItWorks": "additionalModelRequestFields passes extra inputs (for example reasoning settings or top_k); additionalModelResponseFieldPaths returns extra outputs in additionalModelResponseFields.",
      "confusedWith": [
        {
          "termId": "invoke-model",
          "term": "InvokeModel / InvokeModelWithResponseStream",
          "difference": "InvokeModel uses native payloads per provider; Converse plus these fields keeps one API."
        },
        {
          "termId": "converse-api",
          "term": "Converse API",
          "difference": "Base Converse card; these are its passthrough options for model-specific fields."
        }
      ],
      "inMock": true,
      "tags": [
        "converse",
        "test5",
        "tests3-6"
      ]
    },
    {
      "id": "cloudwatch-synthetics",
      "term": "CloudWatch Synthetics canaries",
      "systemId": "obs",
      "systemName": "Observability, Evaluation & Cost",
      "shortDef": "Scheduled scripts (canaries) that call your API endpoints or UI like a user and report availability, latency and response checks to CloudWatch.",
      "examTrigger": "If the question says continuously test a deployed chatbot endpoint after each deployment and alarm when it breaks or slows, pick Synthetics canaries; for answer quality regression before release, pick evaluation jobs instead.",
      "howItWorks": "Canaries run on a schedule or on demand, store screenshots, logs and metrics, and drive CloudWatch alarms. They check that the endpoint works, not whether the generated answer is good.",
      "confusedWith": [
        {
          "termId": "eval-automatic",
          "term": "Automatic model evaluation",
          "difference": "Automatic evaluation scores model answers on a dataset; canaries check endpoint availability and behavior."
        },
        {
          "termId": "xray",
          "term": "AWS X-Ray",
          "difference": "X-Ray traces real requests; canaries generate synthetic traffic."
        }
      ],
      "inMock": true,
      "tags": [
        "monitoring",
        "testing",
        "test3",
        "test4",
        "test6",
        "tests3-6"
      ]
    },
    {
      "id": "few-shot-prompting",
      "term": "Few-shot prompting (and step-by-step reasoning prompts)",
      "systemId": "genai",
      "systemName": "GenAI Concepts & Patterns",
      "shortDef": "Adding a few labeled input-output examples to the prompt so the model copies the format and decision style; a step-by-step instruction asks the model to reason before answering.",
      "examTrigger": "If the question says the model misclassifies edge cases or drifts from the expected format and wants a quick fix without training, add few-shot examples of those cases to the managed prompt and re-evaluate.",
      "howItWorks": "Examples cost input tokens on every call (cache them with prompt caching if static). Fine-tuning fits only when prompting cannot reach the quality or many examples are needed.",
      "confusedWith": [
        {
          "termId": "model-customization",
          "term": "Bedrock fine-tuning and continued pre-training",
          "difference": "Fine-tuning changes model weights with training data; few-shot examples only change the prompt."
        },
        {
          "termId": "prompt-management",
          "term": "Amazon Bedrock Prompt Management",
          "difference": "Prompt Management stores and versions the prompt that holds the examples."
        }
      ],
      "inMock": true,
      "tags": [
        "prompting",
        "test3",
        "test5",
        "test6",
        "tests3-6"
      ]
    }
  ],
  "comparisons": [
    {
      "id": "cmp-01",
      "title": "Amazon Bedrock Agents (Agents Classic) vs Amazon Bedrock AgentCore",
      "leftTerm": "bedrock-agents",
      "rightTerm": "agentcore",
      "leftSummary": "One managed agent: Bedrock runs the reasoning loop using your instructions, action groups and Knowledge Bases.",
      "rightSummary": "Modular services (Runtime, Gateway, Memory, Identity, Observability, tools, Evaluations) for agents built with any framework.",
      "whenLeft": "You want Bedrock to manage the agent loop with least code, or the question says existing Agents Classic.",
      "whenRight": "Your agent is written in Strands, LangGraph or CrewAI, or you need MCP tool gateways, long-term memory or agent traces.",
      "keyDifference": "Bedrock Agents is a managed agent; AgentCore is infrastructure and building blocks around agents you write.",
      "quizPrompt": "An advisor assistant on AgentCore must remember each client's preferences across sessions for a year. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-02",
      "title": "Amazon Bedrock Flows (Prompt Flows) vs AWS Step Functions (Standard vs Express, Distributed Map, Wait states)",
      "leftTerm": "bedrock-flows",
      "rightTerm": "step-functions",
      "leftSummary": "Visual Bedrock workflow of prompt, Knowledge Base, Lambda and Condition nodes; versions and aliases.",
      "rightSummary": "General AWS workflow with per-step retries, execution history, S3 inputs for large data, and human callbacks.",
      "whenLeft": "Analysts change a multi-step FM workflow without code, or routing with condition and Lambda scoring nodes.",
      "whenRight": "Per-step retries and execution history, inputs over 256 KiB in S3, or reviewers who take days.",
      "keyDifference": "Flows is Bedrock-native and prompt-focused; Step Functions handles long waits, large payloads and full audit history.",
      "quizPrompt": "Reviewers can take several days and upload annotated PDFs over 1 MB; the approval workflow must be traceable. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-03",
      "title": "On-Demand throughput vs Provisioned Throughput",
      "leftTerm": "on-demand-throughput",
      "rightTerm": "provisioned-throughput",
      "leftSummary": "Pay per token, no commitment.",
      "rightSummary": "Reserved capacity billed by time.",
      "whenLeft": "Idle or spiky traffic and lowest cost.",
      "whenRight": "Steady heavy traffic, or serving custom models.",
      "keyDifference": "On-demand costs nothing when idle; provisioned is paid whether used or not.",
      "quizPrompt": "Requests arrive with unpredictable peaks but most minutes have no traffic; the FM is on Bedrock on demand. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-04",
      "title": "Cross-Region Inference vs Batch Inference",
      "leftTerm": "cross-region-inference",
      "rightTerm": "batch-inference",
      "leftSummary": "Inference profile routes live requests across Regions in a geography.",
      "rightSummary": "Offline jobs over JSONL files in S3, results back in S3 with recordId.",
      "whenLeft": "Regional disruptions or demand spikes, while processing stays in the EU.",
      "whenRight": "Millions of records, no interactive response, least orchestration.",
      "keyDifference": "Cross-Region is about where live requests run; batch is about large offline jobs.",
      "quizPrompt": "18 million chunks to embed within 48 hours, no interactive responses needed. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-05",
      "title": "Converse API vs InvokeModel / InvokeModelWithResponseStream",
      "leftTerm": "converse-api",
      "rightTerm": "invoke-model",
      "leftSummary": "One chat format across models: messages, inferenceConfig, additionalModelRequestFields.",
      "rightSummary": "Provider-native request body for each model.",
      "whenLeft": "Switch models without rewriting message handling; multi-turn chat, tool use, guardrails.",
      "whenRight": "Existing native integration, or a feature only exposed in the native body.",
      "keyDifference": "Converse is model-agnostic; InvokeModel is provider-specific.",
      "quizPrompt": "Compare several supported text models without rewriting message handling, with streaming and guardrails. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-06",
      "title": "Converse API vs ConverseStream",
      "leftTerm": "converse-api",
      "rightTerm": "converse-stream",
      "leftSummary": "Returns the full answer when complete.",
      "rightSummary": "Returns tokens as events while generating.",
      "whenLeft": "The app needs the whole response at once.",
      "whenRight": "Users must see tokens appear quickly or during the same request.",
      "keyDifference": "Streaming lowers time to first visible output.",
      "quizPrompt": "The UI must begin showing an answer quickly; display streamed chunks as they arrive. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-07",
      "title": "Amazon Bedrock Knowledge Bases vs Amazon Kendra",
      "leftTerm": "bedrock-knowledge-bases",
      "rightTerm": "amazon-kendra",
      "leftSummary": "Managed RAG: parse, chunk, embed, retrieve with citations.",
      "rightSummary": "Managed enterprise search with connectors and semantic ranking.",
      "whenLeft": "RAG answers from your documents with citations.",
      "whenRight": "Search across many enterprise repositories.",
      "keyDifference": "Knowledge Bases is built for RAG with foundation models; Kendra is enterprise search.",
      "quizPrompt": "Managed parsing, chunking and embedding for a RAG assistant over S3 manuals. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-08",
      "title": "OpenSearch Serverless vector store vs Aurora PostgreSQL pgvector",
      "leftTerm": "opensearch-serverless",
      "rightTerm": "aurora-pgvector",
      "leftSummary": "Serverless vector collection; control access policies and filterable fields; hybrid search.",
      "rightSummary": "Relational database with vectors; join metadata with existing tables.",
      "whenLeft": "Control vector-store policies and fields, hybrid retrieval, no capacity planning.",
      "whenRight": "Join retrieval metadata with entitlement tables in Aurora; avoid a search cluster.",
      "keyDifference": "OpenSearch is a search engine; Aurora is relational SQL.",
      "quizPrompt": "Filter answers by tenant and join retrieval metadata with existing entitlement tables in an Aurora PostgreSQL cluster. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-09",
      "title": "OpenSearch neural search vs Bedrock Knowledge Bases",
      "leftTerm": "opensearch-neural-search",
      "rightTerm": "bedrock-knowledge-bases",
      "leftSummary": "Managed OpenSearch cluster calls Bedrock embeddings itself via an ML Commons connector.",
      "rightSummary": "Bedrock manages parsing, chunking, embeddings and the vector store.",
      "whenLeft": "Keep an existing OpenSearch cluster and topic indexes, no embedding microservice.",
      "whenRight": "Managed RAG ingestion from S3.",
      "keyDifference": "Neural search keeps your search design; Knowledge Bases manages the RAG pipeline.",
      "quizPrompt": "OpenSearch must call a Bedrock embedding model during ingestion and queries and preserve topic-based indexes. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-10",
      "title": "RAG vs Fine-Tuning / Continued Pre-Training",
      "leftTerm": "rag",
      "rightTerm": "model-customization",
      "leftSummary": "Adds your documents to the prompt at query time.",
      "rightSummary": "Trains model weights on your data: labeled pairs (fine-tuning) or unlabeled domain text (continued pre-training).",
      "whenLeft": "Knowledge changes often, citations needed, no training.",
      "whenRight": "Change style or teach domain language; fine-tuning for tasks, continued pre-training for unlabeled corpora.",
      "keyDifference": "RAG changes context; customization changes the model.",
      "quizPrompt": "Answers must reflect manuals that change throughout the day, with S3 as source of truth. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-11",
      "title": "Fine-Tuning vs Model Distillation",
      "leftTerm": "model-customization",
      "rightTerm": "model-distillation",
      "leftSummary": "Adapts a model with your labeled or unlabeled data.",
      "rightSummary": "Trains a smaller, cheaper student from a larger teacher.",
      "whenLeft": "Need domain or task adaptation.",
      "whenRight": "Keep most quality at lower cost and latency.",
      "keyDifference": "Customization adds knowledge or behavior; distillation shrinks a model.",
      "quizPrompt": "A team wants a faster, cheaper model that behaves like a large one for one use case. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-12",
      "title": "Bedrock Guardrails vs Amazon Comprehend (PII)",
      "leftTerm": "bedrock-guardrails",
      "rightTerm": "amazon-comprehend",
      "leftSummary": "Safety policies inside Bedrock: denied topics, content filters, PII masking.",
      "rightSummary": "Separate NLP service; DetectPiiEntities returns PII offsets and confidence outside Bedrock.",
      "whenLeft": "Least-code safety and masking, when there is no 'before Bedrock' rule.",
      "whenRight": "Raw PII must be removed BEFORE any request reaches Bedrock, or audit needs offsets and confidence.",
      "keyDifference": "Guardrails act inside Bedrock; Comprehend can act before Bedrock.",
      "quizPrompt": "Raw PII must be removed before any request reaches Bedrock. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-13",
      "title": "Amazon Bedrock Guardrails vs Amazon Macie",
      "leftTerm": "bedrock-guardrails",
      "rightTerm": "amazon-macie",
      "leftSummary": "Filters live prompts and responses.",
      "rightSummary": "Finds sensitive data stored in S3.",
      "whenLeft": "Block or mask content at runtime.",
      "whenRight": "Discover PII sitting in buckets.",
      "keyDifference": "Guardrails protect requests; Macie audits stored data.",
      "quizPrompt": "Find which S3 buckets contain PII. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-14",
      "title": "ApplyGuardrail vs Guardrail attached to invocation",
      "leftTerm": "apply-guardrail",
      "rightTerm": "bedrock-guardrails",
      "leftSummary": "Runs a guardrail on any text alone, no model call.",
      "rightSummary": "Guardrail attached to a model invocation checks input and final output.",
      "whenLeft": "Screen drafts, tool results, or inputs before retrieval without invoking an FM.",
      "whenRight": "Simple safety on a model call.",
      "keyDifference": "ApplyGuardrail can check text between steps; attached guardrails check the model call.",
      "quizPrompt": "Reject unsafe tool text before the model sees it, with no extra foundation model call. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-15",
      "title": "SageMaker JumpStart endpoint vs Bedrock On-Demand",
      "leftTerm": "sagemaker-jumpstart",
      "rightTerm": "on-demand-throughput",
      "leftSummary": "Deploys a model to a SageMaker endpoint that runs and bills hourly.",
      "rightSummary": "Bedrock serves ready-made models pay per token.",
      "whenLeft": "Custom model or custom container needs.",
      "whenRight": "Available on Bedrock on demand, idle or spiky traffic, lowest cost.",
      "keyDifference": "JumpStart endpoints bill when idle; Bedrock on demand does not.",
      "quizPrompt": "FM available through Bedrock on demand, no custom containers, unpredictable peaks, lowest cost. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-16",
      "title": "SageMaker Real-Time vs Serverless Inference",
      "leftTerm": "sagemaker-real-time-endpoint",
      "rightTerm": "sagemaker-serverless-inference",
      "leftSummary": "Always-on instances, low latency.",
      "rightSummary": "Scales with traffic, no instances to manage.",
      "whenLeft": "Steady traffic needing consistent low latency or large models.",
      "whenRight": "Intermittent traffic and smaller models.",
      "keyDifference": "Real-time bills continuously; serverless scales down.",
      "quizPrompt": "A smaller self-hosted model gets intermittent traffic. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-17",
      "title": "SageMaker Async Inference vs Batch Transform",
      "leftTerm": "sagemaker-async-inference",
      "rightTerm": "sagemaker-batch-transform",
      "leftSummary": "Queues individual requests with large payloads; results to S3; can scale to zero.",
      "rightSummary": "Processes a whole dataset in S3 offline, then stops.",
      "whenLeft": "Large payloads, results can come later.",
      "whenRight": "Score an entire dataset on a schedule.",
      "keyDifference": "Async handles queued requests; Batch Transform handles datasets.",
      "quizPrompt": "Run inference over all records in an S3 dataset overnight. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-18",
      "title": "Prompt caching vs Semantic caching",
      "leftTerm": "prompt-caching",
      "rightTerm": "semantic-caching",
      "leftSummary": "Bedrock reuses an identical, unchanged prompt prefix.",
      "rightSummary": "App cache returns stored answers for similar questions.",
      "whenLeft": "Large stable prefix repeats across requests.",
      "whenRight": "Many users ask similar questions; the app may keep a cache.",
      "keyDifference": "Prompt caching needs identical prefixes; semantic caching matches meaning.",
      "quizPrompt": "A large, unchanged instruction prefix repeats on every request. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-19",
      "title": "Hierarchical chunking vs Semantic chunking",
      "leftTerm": "hierarchical-chunking",
      "rightTerm": "semantic-chunking",
      "leftSummary": "Match small child chunks, return bigger parent chunk.",
      "rightSummary": "Split by topic or meaning using embeddings.",
      "whenLeft": "Small detail found but surrounding context missing.",
      "whenRight": "Chunks should follow topic boundaries.",
      "keyDifference": "Hierarchical keeps context around a match; semantic groups by meaning.",
      "quizPrompt": "Fixed chunks find the fault code, but answers omit surrounding warnings and follow-up steps. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-20",
      "title": "Return control vs Lambda action group",
      "leftTerm": "return-control",
      "rightTerm": "agent-action-groups",
      "leftSummary": "Agent picks the action; your app runs it and returns the result.",
      "rightSummary": "Lambda-backed action group runs the call for the agent.",
      "whenLeft": "Calls must go through the existing app or middleware.",
      "whenRight": "The agent should call the API itself.",
      "keyDifference": "Return control keeps the call in your app's path.",
      "quizPrompt": "All order-system calls must continue through existing middleware. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-21",
      "title": "Retrieve API vs RetrieveAndGenerate API",
      "leftTerm": "retrieve-api",
      "rightTerm": "retrieve-and-generate",
      "leftSummary": "Returns matching chunks only.",
      "rightSummary": "Retrieves and generates an answer with citations.",
      "whenLeft": "Your app or a verifier needs the source chunks.",
      "whenRight": "You want a cited answer in one call.",
      "keyDifference": "Retrieve is search only; RetrieveAndGenerate adds generation.",
      "quizPrompt": "A verification step must compare a draft with retrieved source text. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-22",
      "title": "LLM-as-a-judge vs Automatic model evaluation",
      "leftTerm": "eval-llm-judge",
      "rightTerm": "eval-automatic",
      "leftSummary": "A judge model scores responses, including saved ones.",
      "rightSummary": "Bedrock invokes the model on a dataset and computes metrics.",
      "whenLeft": "Score already generated responses without invoking the generator again.",
      "whenRight": "Gate releases on SME reference responses automatically.",
      "keyDifference": "LLM-as-a-judge can use supplied responses; automatic evaluation runs the generator.",
      "quizPrompt": "Compliance does not allow either generator to be invoked during the test run; saved outputs exist. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-23",
      "title": "Bedrock model invocation logging vs AWS CloudTrail",
      "leftTerm": "model-invocation-logging",
      "rightTerm": "cloudtrail",
      "leftSummary": "Prompt and response content, token counts, requestMetadata.",
      "rightSummary": "Who called which API, when; data events for Knowledge Base calls.",
      "whenLeft": "Investigate prompt and response issues.",
      "whenRight": "Audit caller identity, or RetrieveAndGenerate calls.",
      "keyDifference": "Logging shows content; CloudTrail shows API activity.",
      "quizPrompt": "Support must find affected requests by customer and analyze prompt and response JSON. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-24",
      "title": "Intelligent Prompt Routing (prompt routers) vs Amazon Bedrock Flows (Prompt Flows)",
      "leftTerm": "intelligent-prompt-routing",
      "rightTerm": "bedrock-flows",
      "leftSummary": "Picks one of two models in the same family by predicted quality.",
      "rightSummary": "Routes by your conditions and can call several models and combine outputs.",
      "whenLeft": "Automatic quality-based choice within a family.",
      "whenRight": "Route among model families by your rules, or call two models and combine.",
      "keyDifference": "Prompt routers choose one model; Flows orchestrate your logic.",
      "quizPrompt": "Route among three specialized FMs from different model families; for high-risk claims call two models and combine outputs. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-25",
      "title": "CountTokens vs Token-based throttling",
      "leftTerm": "count-tokens",
      "rightTerm": "token-throttling",
      "leftSummary": "Counts a request's input tokens before sending.",
      "rightSummary": "Bedrock rejects requests over token or request quotas.",
      "whenLeft": "Measure and prune tokens to cut cost or avoid throttling.",
      "whenRight": "Diagnose why requests are throttled despite few accepted requests.",
      "keyDifference": "CountTokens is the measuring tool; throttling is the limit being hit.",
      "quizPrompt": "Worst slowdowns happen with long itineraries while accepted requests are low; plan capacity before buying provisioned throughput. Which side is the tool used to measure tokens?",
      "correctSide": "left"
    },
    {
      "id": "cmp-26",
      "title": "Intelligent prompt routing vs Model cascading",
      "leftTerm": "intelligent-prompt-routing",
      "rightTerm": "model-cascading",
      "leftSummary": "Bedrock router picks one of two same-family models per request by predicted quality.",
      "rightSummary": "App calls a small model first, then escalates low-confidence or high-risk requests.",
      "whenLeft": "Two approved models in one family, one invocation target, no custom routing logic.",
      "whenRight": "The app already has confidence scores and wants to escalate only hard or risky cases.",
      "keyDifference": "Routing decides before the answer; cascading reacts to the first answer's confidence.",
      "quizPrompt": "Account-risk tickets need deeper reasoning, and confidence is computed after the first response. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-27",
      "title": "Bedrock structured outputs vs JSON rules in the prompt",
      "leftTerm": "bedrock-structured-outputs",
      "rightTerm": "prompt-management",
      "leftSummary": "Constrains the model's output to a supplied JSON Schema.",
      "rightSummary": "Stores versioned prompt text, which can ask for JSON but cannot enforce it.",
      "whenLeft": "Downstream parsers fail on extra prose or missing fields, with least custom validation.",
      "whenRight": "Reuse and version an approved template across clients.",
      "keyDifference": "Structured outputs enforce the format; prompt text only requests it.",
      "quizPrompt": "A prompt variant sometimes adds prose around JSON and breaks Step Functions parsing. Which side fixes the output format?",
      "correctSide": "left"
    },
    {
      "id": "cmp-28",
      "title": "ApplyGuardrail vs Guardrail attached to the model call",
      "leftTerm": "apply-guardrail",
      "rightTerm": "bedrock-guardrails",
      "leftSummary": "Runs the guardrail on text by itself, as an extra call before or after inference.",
      "rightSummary": "Guardrail runs inside the inference call for inputs and responses.",
      "whenLeft": "Check text without invoking a model, or screen content before retrieval.",
      "whenRight": "Runtime checks on prompts and responses with no extra model or guardrail calls and tight latency.",
      "keyDifference": "Attached guardrails avoid extra calls; ApplyGuardrail is a separate evaluation.",
      "quizPrompt": "Latency is tight and the team wants to avoid extra calls for checks on prompts and responses. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-29",
      "title": "Comprehend DetectPiiEntities vs Comprehend batch PII redaction jobs",
      "leftTerm": "comprehend-detect-pii",
      "rightTerm": "comprehend-pii-jobs",
      "leftSummary": "Synchronous API returning PII offsets for one text.",
      "rightSummary": "Asynchronous jobs that redact PII across S3 documents.",
      "whenLeft": "Near-real-time masking of each form submission before a review workflow.",
      "whenRight": "Nightly redaction of an S3 corpus before indexing, least custom text processing.",
      "keyDifference": "Real-time single texts use the API; large offline S3 corpora use jobs.",
      "quizPrompt": "Intake form submissions must be masked with placeholders in near real time. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-30",
      "title": "AWS Wavelength vs AWS Outposts",
      "leftTerm": "aws-wavelength",
      "rightTerm": "aws-outposts",
      "leftSummary": "Compute inside telecom carrier 5G networks.",
      "rightSummary": "AWS hardware installed on premises.",
      "whenLeft": "Mobile users on a carrier network need the lowest latency.",
      "whenRight": "Apps must run near on-premises systems such as a factory network.",
      "keyDifference": "Wavelength is carrier edge; Outposts is on-premises edge.",
      "quizPrompt": "Stadium visitors on a telecom carrier network need the lowest-latency assistant. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-31",
      "title": "Guardrail trace vs Model invocation logging",
      "leftTerm": "guardrail-trace",
      "rightTerm": "model-invocation-logging",
      "leftSummary": "Shows which guardrail policies acted on each interaction.",
      "rightSummary": "Stores request and response content and requestMetadata.",
      "whenLeft": "Separate PII masking events from blocked answers and gather guardrail evidence.",
      "whenRight": "Inspect actual prompt and response bodies for selected calls.",
      "keyDifference": "The trace explains guardrail decisions; invocation logs hold content.",
      "quizPrompt": "Reviewers say many flagged interactions are successful PII masking events. Which side shows what the guardrail did?",
      "correctSide": "left"
    },
    {
      "id": "cmp-32",
      "title": "Explicit vs implicit metadata filtering",
      "leftTerm": "kb-metadata-sidecar",
      "rightTerm": "kb-implicit-filtering",
      "leftSummary": "The application passes trusted filters in the retrieval request.",
      "rightSummary": "A model infers filters from the user's question.",
      "whenLeft": "Constraints come from authenticated requests and must be enforced.",
      "whenRight": "Users naturally mention filterable attributes and convenience matters more than enforcement.",
      "keyDifference": "Explicit filters are enforced by the app; implicit filters depend on the query text.",
      "quizPrompt": "Customer, team and date constraints arrive from authenticated requests and must be enforced during retrieval. Which side fits?",
      "correctSide": "left"
    },
    {
      "id": "cmp-33",
      "title": "SageMaker Data Wrangler report vs AWS Glue Data Quality rulesets",
      "leftTerm": "sagemaker-data-wrangler",
      "rightTerm": "aws-glue",
      "leftSummary": "Exploratory quality report before rules exist.",
      "rightSummary": "Ruleset evaluations on Data Catalog tables, schedulable with metrics.",
      "whenLeft": "Profile all rows for invalid values, types and outliers with least setup.",
      "whenRight": "Reusable checks and scheduled monitoring on cataloged datasets.",
      "keyDifference": "Data Wrangler explores; Glue Data Quality enforces and schedules rules.",
      "quizPrompt": "The team needs reusable checks and scheduled monitoring of Data Catalog tables before embedding. Which side fits?",
      "correctSide": "right"
    },
    {
      "id": "cmp-34",
      "title": "Organizations Bedrock policies vs SCPs",
      "leftTerm": "org-bedrock-policies",
      "rightTerm": "scp",
      "leftSummary": "Applies a chosen guardrail version to model calls in every attached account.",
      "rightSummary": "Allows or denies API actions for accounts in an OU.",
      "whenLeft": "Central, consistent guardrail safeguards on every model invocation across accounts.",
      "whenRight": "Block whole actions or services (for example deny Bedrock outside approved Regions).",
      "keyDifference": "Bedrock policies enforce content safeguards; SCPs only gate which calls are allowed.",
      "quizPrompt": "Forty workload accounts must all apply the standard guardrail on model calls with minimal app changes. Which side?",
      "correctSide": "left"
    },
    {
      "id": "cmp-35",
      "title": "Geographic vs global cross-Region inference",
      "leftTerm": "cross-region-inference",
      "rightTerm": "global-cross-region-inference",
      "leftSummary": "Routes within one geography such as US or EU.",
      "rightSummary": "Routes to any supported commercial Region for the most capacity.",
      "whenLeft": "Data residency or processing must stay in one geography.",
      "whenRight": "No residency limit and maximum throughput matters most.",
      "keyDifference": "Geographic keeps data in the geography; global may leave it.",
      "quizPrompt": "Prompts must be processed in US Regions only, with higher availability and no idle capacity. Which side?",
      "correctSide": "left"
    },
    {
      "id": "cmp-36",
      "title": "Macie automated discovery vs Macie discovery job",
      "leftTerm": "macie-automated-discovery",
      "rightTerm": "macie-discovery-job",
      "leftSummary": "Continuous sampling of all buckets with sensitivity scores.",
      "rightSummary": "Scheduled scan of named buckets with custom identifiers and allow lists.",
      "whenLeft": "Broad, low-effort visibility into where sensitive data lives.",
      "whenRight": "Targeted weekly scans with a company-specific pattern and ignored test values.",
      "keyDifference": "Automated discovery samples everywhere; jobs scan chosen buckets fully on a schedule.",
      "quizPrompt": "A weekly scan must find common PII plus a custom account number format and ignore synthetic test numbers. Which side?",
      "correctSide": "right"
    },
    {
      "id": "cmp-37",
      "title": "Structured-data KB (TEXT_TO_SQL) vs query decomposition",
      "leftTerm": "kb-structured-data",
      "rightTerm": "kb-query-decomposition",
      "leftSummary": "Generates SQL over tables for analytical questions.",
      "rightSummary": "Splits complex questions into sub-queries for vector retrieval.",
      "whenLeft": "Counts, totals and filters over a ticket or sales table.",
      "whenRight": "Multi-part questions over manuals and documents.",
      "keyDifference": "SQL generation answers table questions; decomposition improves document retrieval.",
      "quizPrompt": "Agents ask how many open tickets each region had last month from a connected table. Which side?",
      "correctSide": "left"
    },
    {
      "id": "cmp-38",
      "title": "StartAsyncInvoke vs batch inference",
      "leftTerm": "start-async-invoke",
      "rightTerm": "batch-inference",
      "leftSummary": "Runs one long request asynchronously and writes to S3.",
      "rightSummary": "Runs a whole JSONL file of prompts as one job.",
      "whenLeft": "Per-request deferred generation (for example video or bulk drafts) arriving over time.",
      "whenRight": "Large offline dataset processed together at lower cost.",
      "keyDifference": "Async invoke is per request; batch is per dataset job.",
      "quizPrompt": "Ten thousand catalog descriptions are regenerated overnight from one JSONL file. Which side?",
      "correctSide": "right"
    },
    {
      "id": "cmp-39",
      "title": "CloudWatch Synthetics canaries vs Bedrock automatic evaluation",
      "leftTerm": "cloudwatch-synthetics",
      "rightTerm": "eval-automatic",
      "leftSummary": "Scripted checks that call endpoints on a schedule to test availability and behavior.",
      "rightSummary": "Managed jobs that score model outputs on a dataset with metrics.",
      "whenLeft": "Detect a broken or slow API after deployment, continuously.",
      "whenRight": "Detect summary quality regressions before release with reference answers.",
      "keyDifference": "Canaries watch endpoints work; evaluation jobs measure answer quality.",
      "quizPrompt": "A release gate must catch summary quality regressions with minimal custom code. Which side?",
      "correctSide": "right"
    },
    {
      "id": "cmp-40",
      "title": "IAM guardrail condition key vs Organizations Bedrock policies",
      "leftTerm": "iam-guardrail-condition-key",
      "rightTerm": "org-bedrock-policies",
      "leftSummary": "Policy condition that requires callers to pass the approved guardrail.",
      "rightSummary": "Organization policy that applies the guardrail to calls automatically.",
      "whenLeft": "Per-role control inside one account; callers must include the guardrail.",
      "whenRight": "Central enforcement across many accounts without app changes.",
      "keyDifference": "The condition key rejects calls without the guardrail; Organizations policies apply it centrally.",
      "quizPrompt": "One account's application roles must be denied any model call that omits the approved guardrail. Which side?",
      "correctSide": "left"
    },
    {
      "id": "cmp-41",
      "title": "Circuit breaker vs SDK retries with backoff",
      "leftTerm": "circuit-breaker-pattern",
      "rightTerm": "sdk-retry-backoff",
      "leftSummary": "Stops calls for a period after repeated failures, then resumes.",
      "rightSummary": "Retries a failed call with growing, jittered delays.",
      "whenLeft": "Sustained outage; use a fallback for a few minutes across executions.",
      "whenRight": "Occasional throttling or transient 5xx errors.",
      "keyDifference": "Retries handle blips; circuit breakers handle sustained failure.",
      "quizPrompt": "Bedrock calls fail repeatedly for minutes and every execution keeps retrying. Which side?",
      "correctSide": "left"
    },
    {
      "id": "cmp-42",
      "title": "AgentCore batch evaluation vs online evaluation",
      "leftTerm": "agentcore-batch-evaluations",
      "rightTerm": "agentcore-evaluations",
      "leftSummary": "Runs on curated sessions with expected trajectories for regression checks.",
      "rightSummary": "Scores sampled live traces continuously.",
      "whenLeft": "Release gating against known tool sequences.",
      "whenRight": "Production quality monitoring with cost control.",
      "keyDifference": "Batch is pre-release regression; online is live monitoring.",
      "quizPrompt": "Before each release, check that the agent still calls tools in the expected order on 200 curated sessions. Which side?",
      "correctSide": "left"
    },
    {
      "id": "cmp-43",
      "title": "FMEval vs Bedrock automatic evaluation",
      "leftTerm": "sagemaker-fmeval",
      "rightTerm": "eval-automatic",
      "leftSummary": "Open-source library you run in your own code or pipeline.",
      "rightSummary": "Managed Bedrock jobs with console reports.",
      "whenLeft": "Code-level control or evaluating non-Bedrock endpoints.",
      "whenRight": "Managed reports for Bedrock models with least code.",
      "keyDifference": "FMEval is self-run; Bedrock evaluation is managed.",
      "quizPrompt": "The team wants managed reports comparing two Bedrock models with no evaluation code. Which side?",
      "correctSide": "right"
    },
    {
      "id": "cmp-44",
      "title": "Bedrock service tiers vs Provisioned Throughput",
      "leftTerm": "bedrock-service-tiers",
      "rightTerm": "provisioned-throughput",
      "leftSummary": "Per-request on-demand priority (Priority, Standard, Flex).",
      "rightSummary": "Reserved model units for a committed term.",
      "whenLeft": "Faster or cheaper on-demand processing without commitment.",
      "whenRight": "Guaranteed steady capacity or custom-model hosting.",
      "keyDifference": "Tiers set priority per call; Provisioned Throughput reserves capacity.",
      "quizPrompt": "A custom fine-tuned model must be served with guaranteed capacity. Which side?",
      "correctSide": "right"
    },
    {
      "id": "cmp-45",
      "title": "additionalModelResponseFieldPaths vs InvokeModel",
      "leftTerm": "converse-additional-fields",
      "rightTerm": "invoke-model",
      "leftSummary": "Keeps Converse and returns extra provider fields by JSON Pointer.",
      "rightSummary": "Native provider payloads, one format per model.",
      "whenLeft": "Need one provider-specific output field but keep the Converse client.",
      "whenRight": "Need the full native request and response format.",
      "keyDifference": "Converse passthrough avoids a second runtime path.",
      "quizPrompt": "One provider field is missing from Converse responses and the team wants no second code path. Which side?",
      "correctSide": "left"
    },
    {
      "id": "cmp-46",
      "title": "includeForEmbedding false vs true",
      "leftTerm": "kb-include-for-embedding",
      "rightTerm": "kb-metadata-sidecar",
      "leftSummary": "Field stays metadata only: filterable and returned, not embedded.",
      "rightSummary": "Sidecar metadata in general; fields set to true are also embedded in chunk text.",
      "whenLeft": "Ranking must depend on content, not names or dates.",
      "whenRight": "The field's words should influence semantic matching.",
      "keyDifference": "False keeps metadata out of similarity scoring.",
      "quizPrompt": "Investigator names and dates must be filterable but must not affect semantic ranking. Which side?",
      "correctSide": "left"
    },
    {
      "id": "cmp-47",
      "title": "SQS partial batch response vs FIFO deduplication",
      "leftTerm": "sqs-partial-batch-response",
      "rightTerm": "sqs",
      "leftSummary": "Lambda returns only failed message IDs so successes are not retried.",
      "rightSummary": "Queue features such as FIFO content-based deduplication of duplicate sends.",
      "whenLeft": "One bad record makes the whole batch retry and duplicate successful work.",
      "whenRight": "Producers may send the same message twice within 5 minutes.",
      "keyDifference": "Partial batch response fixes retry scope; FIFO dedup only drops duplicate sends.",
      "quizPrompt": "A failed record retries the whole batch and creates duplicate CRM notes. Which side?",
      "correctSide": "left"
    },
    {
      "id": "cmp-48",
      "title": "Standard callback task vs Express workflow",
      "leftTerm": "callback-task-token",
      "rightTerm": "step-functions",
      "leftSummary": "Standard workflow pauses on a task token until SendTaskSuccess.",
      "rightSummary": "Step Functions in general; Express runs up to 5 minutes without callbacks.",
      "whenLeft": "Waits of hours or days for a person or system.",
      "whenRight": "High-volume, short event processing.",
      "keyDifference": "Long waits need Standard callbacks; Express cannot wait days.",
      "quizPrompt": "A contractor reply can take 4 days and the same workflow must resume with no polling. Which side?",
      "correctSide": "left"
    }
  ],
  "systemQuizzes": [
    {
      "id": "sq-01",
      "prompt": "Pick all tools that are part of Amazon Bedrock (Core Platform).",
      "systemId": "bedrock",
      "correctTerms": [
        "bedrock-knowledge-bases",
        "bedrock-agents",
        "bedrock-flows",
        "bedrock-guardrails",
        "prompt-management",
        "intelligent-prompt-routing",
        "prompt-caching",
        "bedrock-data-automation",
        "model-invocation-logging",
        "batch-inference"
      ],
      "distractorTerms": [
        "agentcore-gateway",
        "agentcore-memory",
        "sagemaker-jumpstart",
        "sagemaker-clarify",
        "amazon-kendra",
        "step-functions"
      ],
      "explanation": "Knowledge Bases, Agents, Flows, Guardrails, Prompt Management, prompt routing, prompt caching, Data Automation, invocation logging and batch inference are Bedrock features. AgentCore Gateway and Memory belong to AgentCore; JumpStart and Clarify to SageMaker; Kendra is search; Step Functions is orchestration."
    },
    {
      "id": "sq-02",
      "prompt": "Pick all components of Amazon Bedrock AgentCore.",
      "systemId": "agentcore",
      "correctTerms": [
        "agentcore-runtime",
        "agentcore-gateway",
        "agentcore-memory",
        "agentcore-identity",
        "agentcore-observability",
        "agentcore-code-interpreter",
        "agentcore-browser",
        "agentcore-evaluations"
      ],
      "distractorTerms": [
        "bedrock-agents",
        "bedrock-flows",
        "bedrock-knowledge-bases",
        "prompt-management",
        "return-control",
        "sagemaker-pipelines"
      ],
      "explanation": "AgentCore parts: Runtime, Gateway, Memory, Identity, Observability, Code Interpreter, Browser and Evaluations. Bedrock Agents, Flows, Knowledge Bases, Prompt Management and Return control are Bedrock core features."
    },
    {
      "id": "sq-03",
      "prompt": "Pick all Amazon SageMaker AI tools.",
      "systemId": "sagemaker",
      "correctTerms": [
        "sagemaker-jumpstart",
        "sagemaker-real-time-endpoint",
        "sagemaker-serverless-inference",
        "sagemaker-async-inference",
        "sagemaker-batch-transform",
        "sagemaker-lmi",
        "sagemaker-clarify",
        "sagemaker-model-monitor",
        "sagemaker-pipelines",
        "sagemaker-hyperpod",
        "sagemaker-ground-truth",
        "sagemaker-feature-store",
        "sagemaker-model-registry",
        "sagemaker-guarded-deployments",
        "sagemaker-model-cards",
        "sagemaker-studio",
        "sagemaker-processing"
      ],
      "distractorTerms": [
        "bedrock-knowledge-bases",
        "bedrock-data-automation",
        "on-demand-throughput",
        "agentcore-runtime",
        "aws-glue",
        "amazon-comprehend"
      ],
      "explanation": "JumpStart, endpoint types, LMI, Clarify, Model Monitor, Pipelines, HyperPod, Ground Truth, Feature Store, Model Registry, guarded deployments, Model Cards, Studio and Processing are SageMaker AI. The distractors are Bedrock, AgentCore, Glue or Comprehend."
    },
    {
      "id": "sq-04",
      "prompt": "Pick all Bedrock Guardrails safeguards.",
      "systemId": "bedrock",
      "correctTerms": [
        "guardrail-content-filters",
        "guardrail-denied-topics",
        "guardrail-word-filters",
        "guardrail-sensitive-info",
        "guardrail-contextual-grounding",
        "guardrail-automated-reasoning"
      ],
      "distractorTerms": [
        "amazon-macie",
        "comprehend-detect-pii",
        "comprehend-toxic",
        "aws-waf",
        "lake-formation"
      ],
      "explanation": "Guardrails safeguards: content filters, denied topics, word filters, sensitive information filters, contextual grounding and Automated Reasoning checks. Macie, Comprehend, WAF and Lake Formation are separate services."
    },
    {
      "id": "sq-05",
      "prompt": "Pick all RAG vector or search stores.",
      "systemId": "rag",
      "correctTerms": [
        "opensearch-serverless",
        "amazon-kendra",
        "aurora-pgvector",
        "amazon-neptune",
        "s3-vectors"
      ],
      "distractorTerms": [
        "amazon-textract",
        "amazon-transcribe",
        "aws-glue",
        "sqs",
        "prompt-caching",
        "dynamodb"
      ],
      "explanation": "OpenSearch Serverless, Kendra, Aurora pgvector, Neptune (GraphRAG) and S3 Vectors store or search content for retrieval. Textract, Transcribe and Glue prepare data; SQS queues; prompt caching saves prefixes; plain DynamoDB tables here hold chat history."
    },
    {
      "id": "sq-06",
      "prompt": "Pick all Amazon Bedrock model evaluation types.",
      "systemId": "bedrock",
      "correctTerms": [
        "eval-automatic",
        "eval-human",
        "eval-llm-judge",
        "rag-evaluation"
      ],
      "distractorTerms": [
        "agentcore-evaluations",
        "sagemaker-clarify",
        "sagemaker-model-monitor",
        "guardrail-contextual-grounding"
      ],
      "explanation": "Bedrock model evaluation has automatic, human-based, LLM-as-a-judge and RAG evaluation jobs. AgentCore Evaluations scores agents; Clarify and Model Monitor are SageMaker; grounding checks are a runtime guardrail."
    },
    {
      "id": "sq-07",
      "prompt": "Pick all Bedrock throughput and inference options.",
      "systemId": "bedrock",
      "correctTerms": [
        "on-demand-throughput",
        "provisioned-throughput",
        "cross-region-inference",
        "batch-inference",
        "latency-optimized-inference"
      ],
      "distractorTerms": [
        "sagemaker-real-time-endpoint",
        "sagemaker-async-inference",
        "sagemaker-batch-transform",
        "sagemaker-serverless-inference"
      ],
      "explanation": "Bedrock offers on-demand, Provisioned Throughput, Cross-Region inference profiles, batch inference and latency-optimized inference. Real-time, serverless, async and batch transform are SageMaker hosting options."
    },
    {
      "id": "sq-08",
      "prompt": "Pick all services used for orchestration, integration or compute around Bedrock apps.",
      "systemId": "orch",
      "correctTerms": [
        "step-functions",
        "lambda",
        "sqs",
        "eventbridge",
        "api-gateway",
        "appsync",
        "appconfig",
        "ecs-eks",
        "fargate"
      ],
      "distractorTerms": [
        "bedrock-flows",
        "cloudwatch",
        "kms",
        "amazon-s3",
        "agentcore-gateway"
      ],
      "explanation": "Step Functions, Lambda, SQS, EventBridge, API Gateway, AppSync, AppConfig, ECS/EKS and Fargate run and connect apps. Bedrock Flows is Bedrock-native orchestration; the others are monitoring, security or storage."
    },
    {
      "id": "sq-09",
      "prompt": "Pick all security, governance and compliance services.",
      "systemId": "sec",
      "correctTerms": [
        "iam",
        "iam-identity-center",
        "scp",
        "kms",
        "privatelink-bedrock-runtime",
        "aws-waf",
        "amazon-macie",
        "cloudtrail",
        "secrets-manager",
        "amazon-cognito",
        "lake-formation"
      ],
      "distractorTerms": [
        "cloudwatch",
        "xray",
        "bedrock-guardrails",
        "amazon-comprehend"
      ],
      "explanation": "IAM, Identity Center, SCPs, KMS, PrivateLink, WAF, Macie, CloudTrail, Secrets Manager, Cognito and Lake Formation control access, encryption, network and audit. CloudWatch and X-Ray monitor; Guardrails and Comprehend filter content."
    },
    {
      "id": "sq-10",
      "prompt": "Pick all observability and cost tools.",
      "systemId": "obs",
      "correctTerms": [
        "cloudwatch",
        "cloudwatch-bedrock-metrics",
        "otps-alarm",
        "xray",
        "adot",
        "cloudwatch-transaction-search",
        "cost-anomaly-detection",
        "aws-budgets",
        "application-signals"
      ],
      "distractorTerms": [
        "cloudtrail",
        "model-invocation-logging",
        "agentcore-observability"
      ],
      "explanation": "CloudWatch metrics, alarms, X-Ray, ADOT, Transaction Search, Application Signals, Cost Anomaly Detection and Budgets monitor and control cost. CloudTrail is audit; invocation logging and AgentCore observability are Bedrock/AgentCore features built on these tools."
    },
    {
      "id": "sq-11",
      "prompt": "Pick all governance, standards, code review, and model documentation tools (excluding runtime logging or audit traces).",
      "systemId": "sec",
      "correctTerms": [
        "well-architected-genai-lens",
        "aws-config",
        "amazon-q-developer-reviews",
        "sagemaker-model-cards"
      ],
      "distractorTerms": [
        "cloudtrail",
        "guardrail-trace",
        "model-invocation-logging"
      ],
      "explanation": "The Generative AI Lens sets workload standards, AWS Config checks deployed configuration, Q Developer reviews code before pull requests, and Model Cards document models for auditors. CloudTrail records API calls; guardrail traces and invocation logging are runtime evidence."
    },
    {
      "id": "sq-12",
      "prompt": "Pick all ways to control or check the format and grounding of Bedrock answers.",
      "systemId": "bedrock",
      "correctTerms": [
        "bedrock-structured-outputs",
        "guardrail-contextual-grounding",
        "guardrail-automated-reasoning"
      ],
      "distractorTerms": [
        "prompt-caching",
        "intelligent-prompt-routing",
        "count-tokens"
      ],
      "explanation": "Structured outputs enforce a JSON Schema, contextual grounding blocks answers not supported by sources, and Automated Reasoning checks validate against policy rules. Prompt caching, routing and CountTokens affect cost, model choice and token counts, not answer format or grounding."
    },
    {
      "id": "sq-13",
      "prompt": "Pick all patterns that keep a Bedrock workflow working through throttling or outages.",
      "systemId": "orch",
      "correctTerms": [
        "circuit-breaker-pattern",
        "sdk-retry-backoff",
        "cross-region-inference",
        "sfn-bedrock-optimized-integration"
      ],
      "distractorTerms": [
        "eventbridge-putevents-validation",
        "codebuild-test-reports",
        "kb-include-for-embedding"
      ],
      "explanation": "Circuit breakers fall back during sustained failure, SDK retries absorb transient errors, geographic cross-Region inference spreads load, and the optimized Step Functions integration gives Retry and Catch with no Lambda. PutEvents validation, CodeBuild reports and includeForEmbedding solve other problems."
    },
    {
      "id": "sq-14",
      "prompt": "Pick all ways to enforce guardrails or prove governance across accounts.",
      "systemId": "sec",
      "correctTerms": [
        "org-bedrock-policies",
        "iam-guardrail-condition-key",
        "aws-config-custom-rule",
        "audit-manager-genai-framework"
      ],
      "distractorTerms": [
        "scp",
        "cloudwatch-synthetics",
        "prompt-cache-checkpoints"
      ],
      "explanation": "Organizations Bedrock policies apply the guardrail centrally, the IAM condition key rejects calls without it, Config custom rules check settings, and Audit Manager collects evidence. SCPs cannot apply guardrails, canaries test endpoints, and cachePoint is a cost feature."
    },
    {
      "id": "sq-15",
      "prompt": "Pick all Knowledge Bases settings that fix retrieval quality or ingestion problems.",
      "systemId": "bedrock",
      "correctTerms": [
        "kb-advanced-parsing",
        "kb-include-for-embedding",
        "kb-override-search-type",
        "kb-chunking-new-data-source",
        "kb-ingestion-logs"
      ],
      "distractorTerms": [
        "bedrock-service-tiers",
        "start-async-invoke",
        "extended-thinking-reasoning"
      ],
      "explanation": "Advanced parsing reads tables and scans, includeForEmbedding keeps metadata out of ranking, HYBRID search matches exact IDs, a new data source or KB is how chunking changes, and ingestion logs show per-file failures. Service tiers, async invoke and reasoning do not change retrieval."
    },
    {
      "id": "sq-16",
      "prompt": "Pick all tools for testing and evaluating GenAI releases.",
      "systemId": "obs",
      "correctTerms": [
        "cloudwatch-synthetics",
        "agentcore-batch-evaluations",
        "eval-bring-your-own-responses",
        "sagemaker-fmeval",
        "codebuild-test-reports"
      ],
      "distractorTerms": [
        "cloudtrail",
        "iam-passrole",
        "bedrock-service-tiers"
      ],
      "explanation": "Canaries test live endpoints, AgentCore batch evaluations check tool trajectories, Bedrock judges can score stored responses, FMEval runs in your pipeline, and CodeBuild reports publish test results. CloudTrail audits API calls; PassRole and service tiers are unrelated."
    }
  ]
};
