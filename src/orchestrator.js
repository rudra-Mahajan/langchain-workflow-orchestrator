class WorkflowOrchestrator {
  constructor() {
    this.nodes = new Map();
  }

  addNode(id, { deps = [], maxRetries = 1, handler }) {
    this.nodes.set(id, { id, deps, maxRetries, handler });
    return this;
  }

  topologicalOrder() {
    const visited = new Set();
    const visiting = new Set();
    const order = [];

    const visit = (id) => {
      if (visiting.has(id)) throw new Error(`Cycle detected at node: ${id}`);
      if (visited.has(id)) return;
      visiting.add(id);
      const node = this.nodes.get(id);
      if (!node) throw new Error(`Unknown dependency: ${id}`);
      for (const dep of node.deps) visit(dep);
      visiting.delete(id);
      visited.add(id);
      order.push(id);
    };

    for (const id of this.nodes.keys()) visit(id);
    return order;
  }

  async run(initialInput = {}) {
    const order = this.topologicalOrder();
    const results = {};
    const trace = [];

    for (const id of order) {
      const node = this.nodes.get(id);
      const depInputs = Object.fromEntries(node.deps.map((d) => [d, results[d]]));
      let attempt = 0;
      let lastErr = null;
      const start = Date.now();

      while (attempt <= node.maxRetries) {
        attempt += 1;
        try {
          results[id] = await node.handler({ input: initialInput, deps: depInputs });
          lastErr = null;
          break;
        } catch (err) {
          lastErr = err;
        }
      }
      if (lastErr) throw lastErr;
      trace.push({ node: id, attempts: attempt, durationMs: Date.now() - start, status: "ok" });
    }
    return { results, trace };
  }
}

module.exports = { WorkflowOrchestrator };
