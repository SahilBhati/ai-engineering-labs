# Glossary

Plain definitions of the terms used in the lessons. Each entry: the term, a definition in two sentences or less, an everyday comparison, and the lesson step (or source) that explains it.

For coding interviews, see [Data structures](../data-structures/index.md).

## Lesson 1 · Tokens, embeddings, attention

### Token

A piece of text (a word, part of a word, or a single byte) that the model reads and writes as a number, its token ID. Prices, speed and context limits are all counted in tokens.

Like: Lego bricks: every sentence is built from one fixed set of brick shapes.

Taught in: [Lesson 1 · 1.1 · Models read numbers, not text](../lessons/llm-foundations-1/index.md#ch-1-1)

### Tokenizer and vocabulary

The tokenizer cuts text into pieces from a fixed list, the vocabulary, and swaps each piece for its ID. Text the vocabulary covers poorly, like many non-English languages, needs more tokens.

Like: A phrasebook: common phrases have one entry, rare words get spelled out letter by letter.

Taught in: [Lesson 1 · 1.1 · Choose the size of the pieces](../lessons/llm-foundations-1/index.md#ch-1-1)

### Embedding

The vector (a list of numbers) stored in the embedding table for each token ID. Training moves tokens used in similar sentences close together, so close means similar.

Like: Map coordinates: places that are alike sit near each other on the map.

Taught in: [Lesson 1 · 1.2 · Each ID picks a row](../lessons/llm-foundations-1/index.md#ch-1-2)

### Position embedding

A learned vector for each position, added to the token's embedding so that order changes the input. Without it, “river bank” and “bank river” look the same to the model.

Like: Seat numbers on concert tickets: same person, different seat, different view.

Taught in: [Lesson 1 · 1.2 · Position: order changes meaning](../lessons/llm-foundations-1/index.md#ch-1-2)

### Parameter (weight)

A number the model learned in training and stores in its tables; a “7B” model has about 7 billion. Serving only reads the weights; per-request results (activations) are thrown away.

Like: A printed recipe book: every cook reads it, nobody writes in it while cooking.

Taught in: [Lesson 1 · 1.2 · Training writes. Using only reads.](../lessons/llm-foundations-1/index.md#ch-1-2)

### Dot product

Multiply two lists position by position, then add. Same direction scores high, a right angle scores 0, opposite directions score negative.

Like: Two friends' movie ratings: the more they love and hate the same films, the higher the match.

Taught in: [Lesson 1 · 1.3 · Dot product: how well two lists match](../lessons/llm-foundations-1/index.md#ch-1-3)

### Softmax

Turns any list of scores into positive shares that add up to 100%. A bigger score takes a much bigger share, because each score is exponentiated first.

Like: Splitting a prize pool where each extra point of score multiplies your cut, not adds to it.

Taught in: [Lesson 1 · 1.3 · Softmax: turn scores into percentages](../lessons/llm-foundations-1/index.md#ch-1-3)

### Gradient

For every number in the model, which way and how much to nudge it to reduce the error. Training applies these nudges over and over.

Like: Feeling the slope under your feet to walk downhill in fog.

Taught in: [Lesson 1 · 1.3 · Gradient: how training nudges each number](../lessons/llm-foundations-1/index.md#ch-1-3)

### Attention

Each token scores the tokens it can see (a dot product), turns the scores into shares (softmax), and blends their values by those shares. Every token scores every visible token, so doubling the context roughly quadruples this work.

Like: In a meeting you weigh each colleague's input by how relevant it is to your question.

Taught in: [Lesson 1 · 1.4 · The three basics, running together](../lessons/llm-foundations-1/index.md#ch-1-4)

### Query, key, value (Q, K, V)

Three vectors computed from each token. The query is what it looks for, the key is what it offers to be matched on, and the value is what it hands over when chosen.

Like: A search: what you type (query), the page titles (keys), the page content (values).

Taught in: [Lesson 1 · 1.4 · The three basics, running together](../lessons/llm-foundations-1/index.md#ch-1-4)

### Attention head

One copy of attention with its own weights and its own softmax. Several heads let a token focus on several things at once, for example meaning and grammar.

Like: Several reviewers on one document, each checking for one thing.

Taught in: [Lesson 1 · 1.4 · Several heads: one blend per need](../lessons/llm-foundations-1/index.md#ch-1-4)

## Lesson 2 · The block, sampling, the KV cache

### Transformer block

One layer of the model: attention lets the tokens share information, then the MLP works on each token alone. A model stacks dozens of these, each with its own weights.

Like: A team meeting followed by desk work, repeated every day.

Taught in: [Lesson 2 · 2.1 · Two kinds of work: talk, then think](../lessons/llm-foundations-2/index.md#ch-2-1)

### MLP (multilayer perceptron)

The per-token half of a block: thousands of neurons each ask one yes/no question about the token's vector, and every “yes” adds a note back to it.

Like: A specialist running a checklist on each case, one case at a time.

Taught in: [Lesson 2 · 2.1 · The MLP: thousands of questions, then add the answers](../lessons/llm-foundations-2/index.md#ch-2-1)

### Residual stream

The single vector each token carries through every layer. Each attention and MLP step reads it and adds to it instead of replacing it.

Like: A notepad passed down a line; everyone adds a note, nobody erases.

Taught in: [Lesson 2 · 2.1 · The residual stream: a notepad every layer adds to](../lessons/llm-foundations-2/index.md#ch-2-1)

### Logits

The raw scores the final vector gives every token in the vocabulary, by dot product. Softmax turns them into next-token probabilities.

Like: Judges' raw scores before they become a ranking.

Taught in: [Lesson 2 · 2.2 · The last vector scores every token in the vocabulary](../lessons/llm-foundations-2/index.md#ch-2-2)

### Temperature

The logits are divided by the temperature before softmax. Low temperature sharpens the choice toward the top token; high temperature flattens it.

Like: A dial on adventurousness: low orders the usual, high tries anything on the menu.

Taught in: [Lesson 2 · 2.2 · Temperature: how sharp the choice is](../lessons/llm-foundations-2/index.md#ch-2-2)

### Top-p (nucleus sampling)

Keep only the most likely tokens whose probabilities together reach p, then draw the next token at random among them. Unlikely tokens can't be picked.

Like: Choosing a restaurant at random, but only from the few places you go to 90% of the time.

Taught in: [Lesson 2 · 2.2 · Sampling: roll the dice, but cut the tail](../lessons/llm-foundations-2/index.md#ch-2-2)

### Generation loop (autoregressive decoding)

The model predicts exactly one next token per pass, appends it, and runs again. Without a cache, every pass recomputes all earlier tokens.

Like: Phone keyboard suggestions: tap the suggested word, get a new suggestion, repeat.

Taught in: [Lesson 2 · 2.3 · Generation is a loop: one token per pass](../lessons/llm-foundations-2/index.md#ch-2-3)

### KV cache (key-value cache)

Earlier tokens' keys and values never change, so the server stores them, and each new token computes only its own. Its size grows with layers × KV heads × tokens × users; GQA (grouped-query attention) shrinks it by letting query heads share key/value heads.

Like: Keeping notes on chapters you've read instead of re-reading the book for every new page.

Taught in: [Lesson 2 · 2.3 · The KV cache: compute keys and values once, keep them](../lessons/llm-foundations-2/index.md#ch-2-3)

### Prefill and decode

Prefill processes the whole prompt in one parallel pass and sets the time to first token. Decode then produces tokens one at a time, each step reading all the weights.

Like: Reading the whole question at once, then writing the answer word by word.

Taught in: [Lesson 2 · 2.3 · Prefill and decode are two different jobs](../lessons/llm-foundations-2/index.md#ch-2-3)

### Context window

The most tokens a model can handle at once: prompt plus output so far. It is limited by KV cache memory, prefill work that grows with the square of the length, and the lengths seen in training.

Like: A desk: only so many pages fit open on it at once.

Taught in: [Lesson 2 · 2.3 · Why context windows have a limit](../lessons/llm-foundations-2/index.md#ch-2-3)

## Lesson 3 · Training and inference economics

### Loss

Minus the log of the probability the model gave the correct next token. Near 0 when confident and right, large when surprised; training lowers it.

Like: A golf score: lower is better, and a bad miss costs a lot.

Taught in: [Lesson 3 · 3.1 · Loss: how surprised the model was by the right answer](../lessons/llm-foundations-3/index.md#ch-3-1)

### Causal mask

Blocks every token from looking at later positions, so the model can't copy the answer during training. It is why each token only looks backward.

Like: Covering the answer key while you take the test.

Taught in: [Lesson 3 · 3.1 · The causal mask: no peeking at the answer](../lessons/llm-foundations-3/index.md#ch-3-1)

### FLOPs (floating-point operations)

A count of arithmetic operations. Training costs about 6 × parameters × training tokens; generating costs about 2 × parameters per token. FLOP/s is how many a chip does per second.

Like: Counting every addition and multiplication on a worksheet.

Taught in: [Lesson 3 · 3.1 · Scale: about 6 operations per parameter per token](../lessons/llm-foundations-3/index.md#ch-3-1)

### Pre-training and base model

Pre-training is next-token training on a huge amount of text. The result, a base model, continues text the way the internet would rather than answering.

Like: Someone who has read the whole library but has never been asked a question.

Taught in: [Lesson 3 · 3.2 · A base model only continues text](../lessons/llm-foundations-3/index.md#ch-3-2)

### SFT (supervised fine-tuning)

The same next-token loss, trained on example conversations written by people, scoring only the answer tokens. The model learns to answer, not to write questions.

Like: Training a new hire with a binder of model answers.

Taught in: [Lesson 3 · 3.2 · Supervised fine-tuning: same loss, curated answers](../lessons/llm-foundations-3/index.md#ch-3-2)

### Preference tuning

Train on pairs of answers: raise the probability of the one people preferred, lower the rejected one. Picking the better of two is easier for people than writing a perfect answer.

Like: A taste test: you can't write the recipe, but you know which cup is better.

Taught in: [Lesson 3 · 3.2 · Preference tuning: learn from a better and a worse answer](../lessons/llm-foundations-3/index.md#ch-3-2)

### Inference

Running a trained model to answer requests, also called serving. The weights are only read; the costs are GPU time and memory per token.

Like: Cooking from a finished recipe, as opposed to developing it.

Taught in: [Lesson 3 · 3.3 · Two latencies you can feel: TTFT and TPOT](../lessons/llm-foundations-3/index.md#ch-3-3)

### TTFT and TPOT (time to first token, time per output token)

The two waits a user feels: TTFT before the first token appears (prefill), then TPOT between each later token (decode). End-to-end time = TTFT + (output tokens − 1) × TPOT.

Like: A restaurant: how long until the first dish arrives, then how fast the next ones follow.

Taught in: [Lesson 3 · 3.3 · Two latencies you can feel: TTFT and TPOT](../lessons/llm-foundations-3/index.md#ch-3-3)

### Batching and throughput (tokens/s)

Batching lets many users share each read of the weights, so throughput (total tokens per second) climbs fast. Each user gets slightly slower, until KV cache memory runs out.

Like: A bus instead of a taxi: far more riders per hour, each trip a little longer.

Taught in: [Lesson 3 · 3.3 · Batching: more tokens per second, each user a bit slower](../lessons/llm-foundations-3/index.md#ch-3-3)

### Cost per token

GPU dollars per hour ÷ tokens produced per hour, so a busy GPU makes cheaper tokens. Output tokens cost more than input tokens because decode makes them one step at a time.

Like: A hotel's cost per guest night falls as occupancy rises.

Taught in: [Lesson 3 · 3.3 · Cost per million tokens: the GPU bill divided by tokens](../lessons/llm-foundations-3/index.md#ch-3-3)

### Prompt caching

When many requests start with the same tokens, the server keeps that prefix's KV cache, and only the new part needs prefill. Changing the shared prefix breaks the cache.

Like: A café pre-brewing the order most people ask for.

Taught in: [Lesson 3 · 3.3 · Prompt caching: reuse the stored KV prefix](../lessons/llm-foundations-3/index.md#ch-3-3)

### Quantization

Storing each weight in fewer bits, for example 8 instead of 16. Each decode step reads fewer bytes, and the freed memory holds more users' caches, at some risk to quality.

Like: A compressed photo: smaller file, nearly the same picture.

Taught in: [Lesson 3 · 3.3 · Quantization: fewer bytes per weight](../lessons/llm-foundations-3/index.md#ch-3-3)

## Lesson 4 · Give the model knowledge

### Cosine similarity

The dot product divided by both vectors' lengths: how alike two directions are, from −1 to 1, ignoring length. Retrieval uses it to rank passages.

Like: Two people pointing: what matters is whether they point the same way, not how long their arms are.

Taught in: [Lesson 4 · recap · Where Lessons 1–3 left off](../lessons/llm-foundations-4/index.md#ch-r)

### RAG (retrieval-augmented generation)

Find the passages most like the question, paste the top k into the prompt, and ask the model to answer only from them. It gives the model knowledge its frozen weights never had.

Like: An open-book exam instead of answering from memory.

Taught in: [Lesson 4 · 4.1 · RAG: retrieve, then generate](../lessons/llm-foundations-4/index.md#ch-4-1)

### Chunking

Cutting documents into passages before indexing them, because retrieval returns whole chunks. Too small and a fact loses its subject; too big and a chunk mixes topics and costs more tokens.

Like: Index cards: one idea per card is easy to find and still makes sense alone.

Taught in: [Lesson 4 · 4.1 · Chunking: cut the docs into passages](../lessons/llm-foundations-4/index.md#ch-4-1)

### Vector search

An embedding model turns each chunk into a vector once, ahead of time (the index). At ask time the question is embedded the same way and the nearest vectors win; a score floor drops matches too weak to count.

Like: A library shelved by topic: walk to your topic and browse what's nearby.

Taught in: [Lesson 4 · 4.2 · Embed every chunk once, the question at ask time](../lessons/llm-foundations-4/index.md#ch-4-2)

### Keyword and hybrid search

Keyword search matches exact words, like an error code, but misses synonyms; vector search matches meaning but blurs exact strings. Hybrid search merges both rankings.

Like: Ctrl+F and asking a librarian, with both answers combined.

Taught in: [Lesson 4 · 4.2 · Keyword search, vector search, and both together](../lessons/llm-foundations-4/index.md#ch-4-2)

### Approximate nearest-neighbor search (ANN)

Instead of comparing the question with every vector, the index groups vectors into regions and checks only the regions nearest the question. Much faster, at the risk of missing a match.

Like: Searching only the neighborhoods closest to you instead of every street in the city.

Taught in: [Lesson 4 · 4.2 · Approximate search: check a few regions, not every vector](../lessons/llm-foundations-4/index.md#ch-4-2)

### Golden set and recall@k

A golden set is real questions paired with the passage that answers each. Recall@k is the share of those questions whose right passage lands in the top k results.

Like: An answer key for your search engine.

Taught in: [Lesson 4 · 4.3 · A golden set: questions with known right passages](../lessons/llm-foundations-4/index.md#ch-4-3)

### Retrieval miss vs answer miss

A wrong answer has two causes: the right passage never reached the prompt (fix retrieval), or it arrived and the model didn't use it (fix the prompt or model). Check the trace to tell which.

Like: The package was never delivered, or it was delivered and never opened.

Taught in: [Lesson 4 · 4.3 · Retrieval miss or answer miss? Score them separately](../lessons/llm-foundations-4/index.md#ch-4-3)

### LLM-as-judge

A model grades free-text answers by reading the question, a reference answer and the response. Check the judge against human labels before trusting it.

Like: A teaching assistant grading with the professor's rubric, spot-checked by the professor.

Taught in: [Lesson 4 · 4.3 · LLM-as-judge: grade free-text answers at scale](../lessons/llm-foundations-4/index.md#ch-4-3)

## Lesson 5 · Give the model hands

### Tool call

Text the model writes in an agreed format: a tool name plus arguments in JSON. The model never runs anything; the harness (the program around it) runs the tool and sends the result back as input.

Like: An order slip: the waiter writes it, the kitchen cooks.

Taught in: [Lesson 5 · 5.1 · A tool call is text in an agreed format](../lessons/llm-foundations-5/index.md#ch-5-1)

### Agent loop

Call the model; if it asks for a tool, run it, append the result, and call again. The loop ends when the model answers in plain text.

Like: A manager who sends someone to check, reads the report, then decides the next step.

Taught in: [Lesson 5 · 5.1 · The agent loop: call, run, append, repeat](../lessons/llm-foundations-5/index.md#ch-5-1)

### Context cost

Each turn re-sends the whole conversation, so every tool result is billed again on every later turn and holds KV cache memory. More turns and bigger results grow input fast.

Like: Replying-all to an email thread that carries every earlier attachment.

Taught in: [Lesson 5 · 5.1 · Every tool result is paid for as tokens](../lessons/llm-foundations-5/index.md#ch-5-1)

### MCP (Model Context Protocol)

A shared protocol: an MCP server offers tools, and the harness's MCP client lists them for the model and forwards its calls. N apps and M tools need N + M implementations, not N × M adapters.

Like: USB: any device works with any computer.

Taught in: [Lesson 5 · 5.2 · MCP: list the tools, then call one](../lessons/llm-foundations-5/index.md#ch-5-2)

## Hardware and serving

Terms the lessons assume. The chips aren't taught in a lesson yet, so they link to a source.

### CPU (central processing unit)

A processor built to run a few tens of threads, each as fast as possible, with lots of branching logic. Around an LLM it runs the harness, the tokenizer and the gateway, not the model math.

Like: A handful of professors: each one fast and versatile.

Source: [NVIDIA, CUDA Programming Guide · The Benefits of Using GPUs](https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html#the-benefits-of-using-gpus)

### GPU (graphics processing unit)

A processor built to run thousands of threads in parallel, each slower, for far more total throughput. It runs the model's matrix math.

Like: 10,000 students who only add and multiply, all at once.

Source: [NVIDIA, CUDA Programming Guide · The Benefits of Using GPUs](https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html#the-benefits-of-using-gpus)

### TPU (tensor processing unit)

Google's chip built only for matrix math; the first one centered on a grid of 65,536 multiply-accumulate units (a systolic array). Available to rent on Google Cloud.

Like: An assembly line: numbers flow through the grid, each station multiplies and passes them on.

Source: [Jouppi et al., In-Datacenter Performance Analysis of a Tensor Processing Unit, ISCA 2017](https://arxiv.org/abs/1704.04760)

### HBM (high-bandwidth memory)

Memory chips stacked on top of each other right beside the GPU, giving far higher bandwidth than ordinary RAM. An NVIDIA H100 SXM has 80 GB of it at 3.35 TB/s.

Like: A pantry next to the stove instead of a store across town.

Source: [NVIDIA, H100 specifications](https://www.nvidia.com/en-us/data-center/h100/)

### Memory bandwidth

Bytes per second a chip can read from its memory. Decoding a 7B model at 2 bytes per weight reads ~14 GB per token: ~140–280 ms on desktop RAM (50–100 GB/s), ~4 ms on H100 HBM (3.35 TB/s).

Like: The width of the pipe, which sets how fast the tank empties.

Taught in: [Lesson 2 · 2.3 · Prefill and decode are two different jobs](../lessons/llm-foundations-2/index.md#ch-2-3)

### Memory-bound vs compute-bound

Memory-bound: the chip waits for bytes to arrive, as in decode, which does little math per weight read. Compute-bound: the math units are the limit, as in prefill, which pushes many tokens through each read.

Like: A cook waiting on deliveries vs a cook with a full pantry and only two hands.

Taught in: [Lesson 3 · 3.3 · Why output tokens cost more than input tokens](../lessons/llm-foundations-3/index.md#ch-3-3)
