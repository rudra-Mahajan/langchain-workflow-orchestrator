const assert = require("assert");
const { WorkflowOrchestrator } = require("../src/orchestrator");

(async () => {
  let flakyCount = 0;
  const wf = new WorkflowOrchestrator()
    .addNode("research", {
      handler: async ({ input }) => ({ topic: input.topic, facts: ["RAG", "Agents"] }),
    })
    .addNode("draft", {
      deps: ["research"],
      maxRetries: 2,
      handler: async ({ deps }) => {
        flakyCount += 1;
        if (flakyCount === 1) throw new Error("Transient rate limit");
        return `Summary for ${deps.research.topic}: ${deps.research.facts.join(", ")}`;
      },
    });

  const out = await wf.run({ topic: "LangChain" });
  assert.strictEqual(out.results.draft, "Summary for LangChain: RAG, Agents");
  assert.strictEqual(out.trace[1].attempts, 2);

  const cyclic = new WorkflowOrchestrator()
    .addNode("a", { deps: ["b"], handler: async () => 1 })
    .addNode("b", { deps: ["a"], handler: async () => 2 });
  await assert.rejects(() => cyclic.run({}), /Cycle detected/);
  console.log("langchain-workflow-orchestrator tests passed!");
})();
