# langchain-workflow-orchestrator

<p align="left">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white" />
</p>

TypeScript & Node.js **Agentic AI DAG workflow orchestrator** with topological dependency resolution, retry policies, structured tool-calling adapters, and step-level latency tracing.

## Capabilities
- **Topological DAG Execution:** Resolves multi-agent task graphs and detects cycles before execution.
- **Resilient Retries:** Per-node retry budgets for flaky LLM API calls.
- **Structured Trace Logs:** Captures duration, status, and output payloads per agent step.

## Quick Start
```bash
npm test
```
