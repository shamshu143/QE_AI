export const testerLens: Record<string, { title: string; points: string[]; checklist: string[] }> = {
  "what-is-ai": {
    title: "How to test AI vs Traditional Software?",
    points: ["Traditional code has deterministic rules — test with exact expected outputs. AI is probabilistic — test with tolerance ranges and confidence thresholds.", "For AI features, test the data pipeline first: garbage in = garbage out. Validate training data quality before model accuracy.", "Create a 'golden dataset' of 50-100 hand-verified examples to regression-test every model update."],
    checklist: ["Golden dataset created", "Confidence threshold defined", "Data quality checks in CI"]
  },
  "what-is-ml": {
    title: "Testing ML Pipelines",
    points: ["Test each pipeline stage in isolation: data validation → feature engineering → training → evaluation → deployment.", "Use schema validation (e.g., Great Expectations) to catch data drift before it poisons training.", "Version your datasets with DVC — a model is only as reproducible as its data."],
    checklist: ["Pipeline stage tests", "Schema validation", "Dataset versioning"]
  },
  "what-is-dl": {
    title: "Testing Deep Learning Models",
    points: ["Test for overfitting: training accuracy 99% but validation 70% = memorization, not learning. Use holdout sets.", "Validate activation choices: ReLU for hidden, Sigmoid for binary output, Softmax for multi-class — wrong activation = silent failure.", "Profile GPU memory and latency — a model that OOMs in production is a failed test."],
    checklist: ["Overfitting check", "Activation audit", "Latency budget"]
  },
  "what-is-gen-ai-ai-agents-agentic-ai": {
    title: "Testing GenAI vs Agents",
    points: ["GenAI: test output quality with human eval + automated metrics (BLEU, ROUGE, LLM-as-judge). Agents: test tool calls, not just text.", "For agents, mock every tool (Gmail, Docs, Browser) and assert the call sequence, not just final answer.", "Test agentic loops for infinite loops and cost explosions — set max iterations and token budgets."],
    checklist: ["Output eval suite", "Tool call mocks", "Iteration limits"]
  },
  "supervised-unsupervised-reinforcement-learning": {
    title: "Testing Supervised vs Unsupervised vs RL",
    points: ["Supervised: test label quality — 5% wrong labels can drop accuracy 10%. Audit labels with inter-annotator agreement.", "Unsupervised: test cluster stability — run K-Means 10 times, check if clusters are consistent. Use silhouette score.", "RL: test reward hacking — agent may exploit reward loopholes. Test with adversarial environments."],
    checklist: ["Label audit", "Cluster stability", "Reward hacking test"]
  },
  "training-vs-inference": {
    title: "Testing Training vs Inference",
    points: ["Test training reproducibility — same data + seed should give same weights. Log everything with MLflow.", "Test inference latency — p95 < 200ms for real-time. Profile with and without batching.", "Test training-serving skew — features computed differently in training vs serving = silent bug. Use same feature pipeline."],
    checklist: ["Reproducibility", "Latency p95", "Feature parity"]
  },
  "overfitting-and-underfitting": {
    title: "Testing Overfitting & Underfitting",
    points: ["Plot learning curves — training loss ↓ but validation loss ↑ = overfitting. Both high = underfitting.", "Test with cross-validation — single train-test split can lie. Use 5-fold CV for reliable estimate.", "Test regularization impact — add dropout/L2 and measure validation gain. No gain = data issue, not model."],
    checklist: ["Learning curves", "5-fold CV", "Regularization test"]
  },
  "bias-variance-noise": {
    title: "Testing Bias-Variance Tradeoff",
    points: ["Test bias — high training error = underfit. Add features or complexity. Test variance — high gap between train/val = overfit.", "Use bias-variance decomposition on bootstrapped datasets to quantify each component.", "Test ensemble — bagging reduces variance, boosting reduces bias. Measure which helps your data."],
    checklist: ["Bias check", "Variance check", "Ensemble test"]
  },
  "train-test-split-cross-validation": {
    title: "Testing Train-Test Splits",
    points: ["Test data leakage — scaling before split leaks test info. Always split first, then fit scaler on train only.", "Test stratification — imbalanced data needs stratified split, else test set may have zero minority samples.", "Test time-series splits — random split leaks future info. Use TimeSeriesSplit with expanding window."],
    checklist: ["No leakage", "Stratified split", "Time-aware split"]
  },
  "accuracy-precision-recall-f1-roc-auc": {
    title: "Testing Metrics — Choose the Right One",
    points: ["Test metric choice — accuracy lies on imbalanced data (99% not-spam = 99% accuracy but 0% spam caught). Use F1 or PR-AUC.", "Test threshold tuning — precision vs recall tradeoff. Plot PR curve and pick threshold for your cost (FP vs FN).", "Test ROC-AUC vs PR-AUC — ROC optimistic on rare positives. Use PR-AUC when positive < 10%."],
    checklist: ["Metric audit", "Threshold tuning", "PR curve"]
  },
  "discriminative-vs-generative-models": {
    title: "Testing Discriminative vs Generative",
    points: ["Discriminative: test decision boundary — adversarial examples near boundary should be flagged, not confidently wrong.", "Generative: test sample quality — FID score for images, perplexity for text. Human eval for realism.", "Test OOD detection — generative models should assign low likelihood to out-of-distribution inputs."],
    checklist: ["Boundary test", "Sample quality", "OOD detection"]
  },
  "neurons": {
    title: "Testing Neurons & Weights",
    points: ["Test weight initialization — bad init (all zeros) = no learning. Use He/Xavier and verify gradient flow.", "Test neuron saturation — sigmoid/tanh saturate at extremes, gradients vanish. Monitor activation histograms.", "Test dead ReLU — many zeros = dying neurons. Use Leaky ReLU or check learning rate."],
    checklist: ["Init check", "Activation histogram", "Dead neuron check"]
  },
  "layers": {
    title: "Testing Layers",
    points: ["Test layer shapes — mismatched dimensions = runtime error. Assert input/output shapes in unit tests.", "Test BatchNorm vs LayerNorm — BatchNorm fails on small batches, LayerNorm stable. Test both.", "Test dropout at inference — dropout should be off during inference. Assert model.eval() disables it."],
    checklist: ["Shape asserts", "Norm test", "Dropout mode"]
  },
  "activation": {
    title: "Testing Activations",
    points: ["Test ReLU vs Sigmoid — hidden layers with sigmoid = vanishing gradients. Assert ReLU in hidden, Sigmoid only at binary output.", "Test Softmax sum — outputs must sum to 1. Assert with tolerance 1e-5.", "Test Swish vs ReLU — Swish better on deep nets but slower. Benchmark both on your data."],
    checklist: ["Activation audit", "Softmax sum", "Benchmark"]
  },
  "backprop-conceptual": {
    title: "Testing Backprop & Gradients",
    points: ["Test gradient correctness — use gradient checking (numerical vs analytical) on small nets. Error < 1e-7.", "Test vanishing gradients — deep nets with sigmoid = early layers learn nothing. Monitor gradient norms per layer.", "Test exploding gradients — loss = NaN = exploding. Use gradient clipping and assert loss is finite."],
    checklist: ["Grad check", "Grad norms", "Loss finite"]
  },
  "embeddings": {
    title: "Testing Embeddings",
    points: ["Test embedding similarity — 'king' and 'queen' should be close, 'king' and 'apple' far. Assert cosine similarity.", "Test OOV handling — unknown words should not crash. Test with FastText subwords or UNK token.", "Test embedding drift — retrained embeddings should not break downstream. Version and test similarity."],
    checklist: ["Similarity test", "OOV test", "Drift check"]
  },
  "tokenization-bpe-wordpiece": {
    title: "Testing Tokenization",
    points: ["Test BPE merges — 'tokenization' should split to 'token' + 'ization', not random. Assert vocab coverage.", "Test OOV rate — < 1% UNK tokens. If high, increase vocab or use byte-level BPE.", "Test round-trip — encode then decode should give original text. Assert for Telugu and English."],
    checklist: ["Merge test", "OOV rate", "Round-trip"]
  },
  "tokens-vs-embeddings": {
    title: "Testing Tokens vs Embeddings",
    points: ["Test token IDs are deterministic — same text should give same IDs. Assert idempotence.", "Test embedding lookup — token ID 234 should always map to same vector. Test embedding matrix shape.", "Test pipeline — raw text → tokens → embeddings → model should be end-to-end differentiable."],
    checklist: ["Deterministic IDs", "Lookup test", "E2E pipeline"]
  },
  "attention": {
    title: "Testing Attention",
    points: ["Test attention weights sum to 1 — softmax should normalize. Assert row sums = 1.", "Test 'it' resolves to 'cat' — attention should focus on correct antecedent. Visualize heatmap.", "Test long-range — attention should connect distant tokens, not just neighbors. Test with 100+ token sentences."],
    checklist: ["Softmax sum", "Coreference", "Long-range"]
  },
  "transformers": {
    title: "Testing Transformers",
    points: ["Test positional encoding — 'cat ate rat' vs 'rat ate cat' should give different outputs. Assert order sensitivity.", "Test masking — decoder should not see future tokens. Assert masked attention is causal.", "Test scaling — bigger model should not degrade. Test with 1, 2, 4 layers and measure gain."],
    checklist: ["Order test", "Causal mask", "Scaling"]
  },
  "pandas": {
    title: "Testing Pandas Pipelines",
    points: ["Test DataFrame shapes — after each transform, assert shape and dtypes. Use pandera or great_expectations.", "Test missing data handling — fillna should not leak test info. Test with and without imputation.", "Test groupby correctness — groupby + agg should match manual calculation on sample."],
    checklist: ["Shape asserts", "No leakage", "Groupby test"]
  },
  "numpy-essentials": {
    title: "Testing NumPy Operations",
    points: ["Test vectorization — loop vs vectorized should give same result but 10x faster. Benchmark.", "Test broadcasting — shapes (3,1) and (1,4) should broadcast to (3,4). Assert shapes.", "Test numerical stability — large numbers should not overflow. Use float64 for critical calcs."],
    checklist: ["Vectorization", "Broadcasting", "Stability"]
  },
  "numpy-vs-pandas": {
    title: "Testing NumPy vs Pandas Choice",
    points: ["Test performance — NumPy for pure math (10M ops), Pandas for labeled data. Benchmark both.", "Test memory — Pandas overhead 2-3x NumPy. Profile with large DataFrames.", "Test conversion — df.to_numpy() should preserve values. Assert round-trip."],
    checklist: ["Benchmark", "Memory profile", "Conversion"]
  },
  "basic-eda": {
    title: "Testing EDA Pipelines",
    points: ["Test EDA automation — missing values, outliers, distributions should be auto-detected. Use ydata-profiling.", "Test visualization correctness — histogram bins should match data range. Assert min/max.", "Test feature insights — correlation matrix should be symmetric. Assert and check for data leakage features."],
    checklist: ["Auto EDA", "Viz correctness", "Leakage check"]
  },
  "data-train-validate-test-deploy": {
    title: "Testing ML Lifecycle",
    points: ["Test each phase — data validation, training, validation, test, deploy. Use CI/CD for each.", "Test deployment — model serialization (pickle/ONNX) should load and predict same. Assert.", "Test monitoring — latency, drift, performance should be tracked. Use Evidently + Prometheus."],
    checklist: ["Phase tests", "Serialization", "Monitoring"]
  },
  "data-drift": {
    title: "Testing Data Drift",
    points: ["Test drift detection — KS test p-value < 0.05 = drift. Run daily on production vs training.", "Test covariate shift — P(X) changes but P(y|X) same. Monitor feature histograms.", "Test retraining trigger — drift > threshold should auto-trigger retrain pipeline."],
    checklist: ["KS test", "Histogram monitor", "Auto-retrain"]
  },
  "model-drift": {
    title: "Testing Model Drift",
    points: ["Test performance decay — accuracy drop > 5% over 30 days = drift. Track with NannyML.", "Test prediction distribution — sudden shift in predicted probabilities = drift. Use PSI.", "Test champion-challenger — new model should beat old on recent data before promotion."],
    checklist: ["Decay monitor", "PSI check", "Challenger test"]
  },
  "concept-drift": {
    title: "Testing Concept Drift",
    points: ["Test P(y|X) change — same features but different outcome. Need ground truth labels.", "Test DDM/ADWIN — error rate increase beyond threshold = drift. Use drift detectors.", "Test adaptation — sliding window or online learning should recover. Measure recovery time."],
    checklist: ["P(y|X) monitor", "DDM detector", "Recovery time"]
  },
  "bias": {
    title: "Testing Bias — Statistical & Ethical",
    points: ["Test statistical bias — high training error = underfit. Add features or complexity.", "Test ethical bias — demographic parity, equal opportunity. Use Fairlearn/AIF360.", "Test Amazon hiring case — historical bias in data = model penalizes 'women's'. Audit with SHAP."],
    checklist: ["Statistical bias", "Fairness metrics", "SHAP audit"]
  },
  "explainability": {
    title: "Testing Explainability",
    points: ["Test SHAP values — sum of SHAP should equal prediction - baseline. Assert.", "Test LIME stability — same input should give similar explanations. Run 10 times, check variance.", "Test counterfactuals — 'income +10K = approve' should be actionable and minimal."],
    checklist: ["SHAP sum", "LIME stability", "Counterfactual"]
  },
  "fairness": {
    title: "Testing Fairness",
    points: ["Test demographic parity — P(ŷ=1|male) ≈ P(ŷ=1|female). Difference < 0.1.", "Test equalized odds — TPR and FPR equal across groups. Use Fairlearn dashboard.", "Test disparate impact — ratio > 0.8 (80% rule). If < 0.8, potential discrimination."],
    checklist: ["Parity check", "Equalized odds", "80% rule"]
  },
  "how-llms-actually-work": {
    title: "Testing How LLMs Work",
    points: ["Test next-token prediction — 'The sun rises in the' should predict 'east' with high prob. Test with greedy decoding.", "Test autoregressive loop — generated tokens should be coherent. Test with long generation (100 tokens).", "Test attention — 'it' should attend to correct antecedent. Visualize attention heatmap."],
    checklist: ["Next-token", "Coherence", "Attention viz"]
  },
  "pretraining-post-training-and-fine-tuning": {
    title: "Testing Pretraining vs Fine-Tuning",
    points: ["Test base model — should complete text, not chat. Prompt 'The capital of France is' → 'Paris', not Q&A.", "Test SFT — after fine-tuning, model should follow instructions. Test with 'Summarize this'.", "Test fine-tuning data — domain data should improve domain tasks but not degrade general. Measure both."],
    checklist: ["Base behavior", "Instruction follow", "No regression"]
  },
  "sft-rlhf-dpo-and-lora": {
    title: "Testing SFT vs RLHF vs DPO",
    points: ["Test SFT — instruction-response pairs should be followed. Test with held-out instructions.", "Test RLHF — reward model should rank helpful > harmful. Test with preference pairs.", "Test DPO — simpler than RLHF, no reward model. Test with chosen vs rejected. LoRA should match full fine-tune with 1% params."],
    checklist: ["SFT eval", "Reward ranking", "LoRA parity"]
  },
  "temperature-top-p-top-k-frequency-and-presence-penalty-max-tokens-stop-sequences": {
    title: "Testing Inference Parameters",
    points: ["Test temperature — 0.1 = focused, 1.5 = creative. Test same prompt at 0.2 and 1.0, compare variance.", "Test max_tokens — limit should truncate. Assert output length ≤ max_tokens.", "Test stop sequences — '###' should halt generation. Test with and without."],
    checklist: ["Temp variance", "Max tokens", "Stop seq"]
  },
  "tokenizers-tiktoken": {
    title: "Testing Tiktoken",
    points: ["Test token count — 'Hello, how are you?' should be 6 tokens with cl100k_base. Assert.", "Test Telugu — 'నమస్తే' should be multiple byte tokens but decode exactly. Test round-trip.", "Test cost — token count × rate should match API usage. Log and compare."],
    checklist: ["Count assert", "Telugu round-trip", "Cost match"]
  },
  "cost-math-llms": {
    title: "Testing LLM Cost",
    points: ["Test per-request cost — (input + output) × rate. Assert with known rates (GPT-4o: / per 1M).", "Test caching — repeated prompt should hit cache, cost = 0. Test with Redis/GPTCache.", "Test optimization — prompt compression should reduce tokens 30% without quality loss. A/B test."],
    checklist: ["Cost calc", "Cache hit", "Compression"]
  },
  "top-k-sampling": {
    title: "Testing Top-k Sampling",
    points: ["Test top-k filtering — k=10 should only consider top 10 tokens. Assert low-prob tokens excluded.", "Test k=1 = greedy — should be deterministic. Run 5 times, assert same output.", "Test top-k + top-p combo — both filters should apply. Test with k=50, p=0.9."],
    checklist: ["Filtering", "Deterministic", "Combo"]
  },
  "context-window-and-limits-context-stuffing-pitfalls": {
    title: "Testing Context Windows",
    points: ["Test truncation — input + output > window should error or trim. Test with 128K window.", "Test lost-in-middle — relevant info in middle should still be found. Test with long context.", "Test RAG vs stuffing — RAG should beat stuffing on long docs. Compare accuracy."],
    checklist: ["Truncation", "Lost-in-middle", "RAG win"]
  },
  "open-source-vs-closed-ai-llms-agents-the-ai-stack": {
    title: "Testing Open vs Closed AI",
    points: ["Test open model locally — LLaMA 3 8B should run on 16GB RAM with Q4. Test with Ollama.", "Test closed API — GPT-4 should beat open on reasoning. Benchmark on MMLU.", "Test switching — same prompt should work on both via OpenAI-compatible API. Test base_url swap."],
    checklist: ["Local run", "Benchmark", "API swap"]
  },
  "openai-compatible-api-standard": {
    title: "Testing OpenAI-Compatible APIs",
    points: ["Test chat/completions — same JSON should work on Ollama, vLLM, Groq. Test with base_url change.", "Test streaming — stream=true should give chunks. Assert chunks assemble to full.", "Test error handling — invalid model should return 404, not crash. Test with bad model name."],
    checklist: ["Compat", "Streaming", "Error handling"]
  },
  "sdks": {
    title: "Testing LLM SDKs",
    points: ["Test OpenAI SDK — client.chat.completions.create should work with base_url override.", "Test LiteLLM — same code should route to multiple providers. Test with 3 providers.", "Test retry logic — transient 500 should retry, 400 should not. Mock and assert."],
    checklist: ["SDK compat", "Multi-provider", "Retry"]
  },
  "should-you-use-open-source-large-language-models": {
    title: "Testing Open Source Decision",
    points: ["Test cost — open (infra) vs closed (per-token) at your scale. Calculate break-even.", "Test privacy — open keeps data local, closed sends to vendor. Audit data flow.", "Test customization — fine-tune open on your data vs closed limited fine-tune. Compare."],
    checklist: ["Cost model", "Privacy audit", "Fine-tune test"]
  },
  "understand-base-vs-instruct-vs-coder-vs-reasoning-models": {
    title: "Testing Base vs Instruct vs Coder",
    points: ["Test base — should complete, not chat. 'The capital of France is' → 'Paris', not Q&A.", "Test instruct — should follow instructions. 'Summarize this' should summarize.", "Test coder — should generate correct code. Test with HumanEval. Reasoning model should show CoT."],
    checklist: ["Base complete", "Instruct follow", "Coder eval"]
  },
  "running-llms-locally": {
    title: "Testing Local LLM Running",
    points: ["Test Ollama — 'ollama run llama3' should work in 2 mins. Test API at localhost:11434.", "Test llama.cpp — GGUF should run on CPU only. Test with Q4_K_M.", "Test vLLM — should handle 100 concurrent requests. Load test with PagedAttention."],
    checklist: ["Ollama", "llama.cpp", "vLLM load"]
  },
  "quantization-q4-k-m-q5-q8-gguf-vs-safetensors": {
    title: "Testing Quantization",
    points: ["Test Q4 vs Q8 — Q4 4GB, Q8 8GB for 7B model. Q8 quality better, Q4 smaller. Benchmark.", "Test GGUF vs safetensors — GGUF single file for inference, safetensors for training. Test both.", "Test quality loss — quantized model should be within 2% of FP16 on MMLU. Assert."],
    checklist: ["Size vs quality", "Format test", "MMLU delta"]
  },
  "hallucination-patterns-causes": {
    title: "Testing Hallucinations",
    points: ["Test factual — 'India capital Mumbai' should be flagged as wrong. Use fact-checking.", "Test fabricated sources — fake papers/URLs should be detected. Test with citation check.", "Test RAG mitigation — with RAG, hallucination rate should drop 50%+. A/B test."],
    checklist: ["Fact check", "Citation check", "RAG A/B"]
  },
  "json-mode": {
    title: "Testing JSON Mode",
    points: ["Test JSON validity — output should be parseable JSON. Assert JSON.parse succeeds.", "Test schema — required fields (name, age, city) should always be present. Validate with Zod.", "Test with Ollama — format='json' should work same as OpenAI response_format."],
    checklist: ["Valid JSON", "Schema", "Ollama compat"]
  },
  "instructor": {
    title: "Testing Instructor Library",
    points: ["Test Pydantic parsing — raw JSON should become typed Python object. Assert types.", "Test retries — invalid output should auto-retry with error feedback. Mock invalid and assert retry.", "Test multi-provider — same Pydantic model should work on OpenAI, Anthropic, Ollama."],
    checklist: ["Typed parse", "Auto-retry", "Multi-provider"]
  },
  "prompt-sensitivity-output-variance": {
    title: "Testing Prompt Sensitivity",
    points: ["Test wording — 'Summarize' vs 'Explain in simple words' should give different styles. Assert.", "Test variance — same prompt 5 times with temp 0.7 should give 5 different outputs. Measure.", "Test determinism — temp 0 should give same output 5 times. Assert with seed."],
    checklist: ["Wording", "Variance", "Determinism"]
  },
  "outlines": {
    title: "Testing Outlines",
    points: ["Test constrained generation — output should match regex/grammar. Assert with JSON schema.", "Test vs JSON mode — Outlines should be stricter than JSON mode. Compare.", "Test performance — constrained decoding should not be 10x slower. Benchmark."],
    checklist: ["Regex match", "Strictness", "Perf"]
  },
  "reasoning-failures-cot-breakdown": {
    title: "Testing Reasoning & CoT",
    points: ["Test CoT — 'think step by step' should improve accuracy 20%+ on math. A/B test.", "Test CoT breakdown — early wrong step should cascade. Inject wrong step and assert failure.", "Test tool use — math should use calculator, not LLM arithmetic. Assert tool call."],
    checklist: ["CoT gain", "Breakdown", "Tool use"]
  },
  "context-rot-in-long-inputs": {
    title: "Testing Context Rot",
    points: ["Test lost-in-middle — info in middle of 100K context should still be found. Test with needle-in-haystack.", "Test recency bias — model should not only use last 10% of context. Test with info at 10%, 50%, 90%.", "Test summarization — long history summarized should retain key facts. Compare."],
    checklist: ["Needle test", "Position bias", "Summary"]
  },
  "pydantic-guided-generation": {
    title: "Testing Pydantic-Guided Generation",
    points: ["Test schema enforcement — output should match Pydantic model exactly. Validate.", "Test nested models — User with Address should generate both. Test with nested.", "Test validation — invalid age (e.g., -5) should be rejected and retried."],
    checklist: ["Schema", "Nested", "Validation"]
  },
}

export function getTesterLens(slug: string) {
  return testerLens[slug] || {
    title: "Tester Lens — How to Test This?",
    points: [
      "Ask: what would a 10th-class student misunderstand here? Test your docs for that gap.",
      "Create 3 test cases: happy path, edge case, adversarial input — and automate them.",
      "Measure, don't guess: add a metric (accuracy, latency, cost) and track it in CI.",
    ],
    checklist: ["Docs clarity check", "3 test cases", "Metric in CI"]
  }
}