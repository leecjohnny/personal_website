---
title: "How to even keep up with explosive AI progress?"
pubDate: 2026-01-19
sourceUrl: "https://johnnyclee.com/i/how-to-even-keep-up-with-explosive-ai-progress-WaulowYqAlN/"
---
One year ago, DeepSeek’s R1 [release](https://github.com/deepseek-ai/DeepSeek-R1) crashed US equity markets. NVIDIA shed [~$600B](https://www.cnbc.com/2025/01/27/nvidia-sheds-almost-600-billion-in-market-cap-biggest-drop-ever.html) in a single day.

Investors were suddenly [questioning](https://johnnyclee.com/i/deepseek-compounding-progress-delayed-market-rea-q6bGDu4MqPr/): had Chinese AI labs caught up, were moats were illusory, and all that CapEX might be wasted?

A year later, AI adoption is exploding, costs are dropping as all labs push the Pareto frontier (best efficiency for best performance).

And if you’re building with AI, your expectations from three months ago (in November 2025) are probably already outdated.

### AI Adoption Explodes

Back in June 2025, I [wrote](/i/ai-usage-surging-across-america-6nnVUcKl_eY/) that ~1 in 10 (~10%) U.S. businesses used AI. Last month in December 2025, the US Census Bureau measured AI usage at ~18% of businesses. Modest improvement?

Ramp’s credit card [data](https://ramp.com/data/ai-index) tells a different story: ~**47% of businesses** are now actively spending on AI tools.

<iframe class="article-chart" src="https://datawrapper.dwcdn.net/sLNTL/23/" title="Interactive chart" loading="lazy" width="730" height="624" style="max-width:100%;border:0"></iframe>

But the real signal is from AI lab’s revenues. Epoch AI [surveyed](https://epoch.ai/gradient-updates/how-well-did-forecasters-predict-2025-ai-progress) 421 forecasters at the start of 2025. For 2025, they predicted $16B in combined annualized revenue for OpenAI, Anthropic, and xAI.

The actual number? [$30.4B](https://epoch.ai/gradient-updates/how-well-did-forecasters-predict-2025-ai-progress#:~:text=Frontier%20lab%20revenues,$30.4%20billion)**.**

Compared to the end of 2024, OpenAI and Anthropic had about ~$6.4M annual revenue run rate, **$30.4B is a ~4.8x annual revenue in 1 year**!

### It keeps getting cheaper too: open and closed source models

Now the supply side. Every lab is pushing the Pareto frontier, better models at lower cost, faster than anyone expected.

Near the end of 2025, Google’s Gemini 3 model series has retaken the Pareto frontier.

> We’re back in a Flash ⚡
> Gemini 3 Flash is our latest model with frontier intelligence built for lightning speed, and pushing the Pareto Frontier of performance and efficiency. It outperforms 2.5 Pro while being 3x faster at a fraction of the cost.
> With this release, Gemini 3’s

![Photo from Sundar Pichai’s post](/assets/archive/image-46692eb4b0f10a0b352f557a79c83e29.jpg)
>
> — [Sundar Pichai (@sundarpichai)](https://x.com/sundarpichai/status/2001326061787942957), 2025-12-17

How did it happen?

DeepSeek showed the way. When I analyzed their inference economics last March, frontier AI labs were running [80%+ gross margins on their API business](https://johnnyclee.com/i/are-frontier-labs-making-80percent-gross-margins-on-llm-tTD9fwOZmuc/). DeepSeek’s pricing was near break-even, everyone else was (or is still) printing money.

But DeepSeek did something else: they open-sourced their inference infra [techniques](https://github.com/deepseek-ai/open-infra-index) and concepts.

Now, open source inference software (like [vLLM](https://blog.vllm.ai/2025/12/17/large-scale-serving.html)) are integrating these learnings directly, diffusing the learnings to anyone with access to GPUs (not solely to labs with billions of capital).

HackerNews folks ran some back of the napkin math on the cost economics (of the vLLM [release](https://blog.vllm.ai/2025/12/17/large-scale-serving.html)) coming with [~$0.30/1M output tokens](https://news.ycombinator.com/item?id=46613887) at ~2k tokens/second (very very fast) running DeepSeek’s latest model.

Compared to DeepSeek’s [public](https://api-docs.deepseek.com/quick_start/pricing) API price of $0.42/1M output token and Gemini 3 Flash’s [$3/1M output token](https://ai.google.dev/gemini-api/docs/pricing#gemini-3-flash-preview), it is possible for even **small and medium sized enterprises can in-source their own LLM inference and beat 1st party pricing.**

DeepSeek’s innovations didn’t just help DeepSeek. They raised the floor for everyone.

### Claude Code psychosis… just keep building

Demand doubled versus forecasts. Costs continue to plummet. The Pareto frontier moves measurably in 3-6 months.

For builders, you have to reset your expectations every few weeks. Claude Code’s Opus 4.5 integration took the AI world by [storm](https://www.interconnects.ai/p/claude-code-hits-different) in December.

> If I have ai induced psychosis because I like claude this much, so be it!
>
> — [Nathan Lambert (@natolambert)](https://x.com/natolambert/status/2009689802766159923?s=20), 2026-01-09

The model you’re building on will be obsolete in ~6 months, it is a feature. Not a bug.

I’ll leave others to debate whether there’s a valuation [bubble](https://www.oaktreecapital.com/insights/memo/is-it-a-bubble) or the [benefits](https://stratechery.com/2025/the-benefits-of-bubbles/) of one.

Today’s goal isn’t value capture, it’s value creation. The labs are competing on who can make intelligence cheaper, faster, more accessible.

For founders, this is the best possible environment. The tools get better every month. The costs keep dropping. The adoption keeps accelerating.

My tip is to follow smol.ai’s [AINews email newsletter](https://news.smol.ai), aggregates signal from the noise every day.

Embrace the Claude Code psychosis?
