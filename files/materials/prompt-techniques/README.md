# Selected Prompt Techniques

![prompt](https://github.com/clydeatmcm/clydeatmcm.github.io/blob/main/files/materials/prompt-techniques/5_prompts.png)

Below is a comprehensive comparative matrix of five of the most effective prompt engineering techniques for Generative AI. It is designed for educators, trainers, and professionals who need to decide which prompting technique to use based on the task.

| Criteria                     | **PARTS**                                                    | **RTCC**                                              | **Few-Shot Prompting**                               | **Chain-of-Thought (CoT)**                          | **Iterative Prompting**                              |
| ---------------------------- | ------------------------------------------------------------ | ----------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------- |
| **Primary Purpose**          | Produce structured, high-quality outputs                     | Provide clear task instructions with context          | Teach the AI through examples                        | Improve logical reasoning and problem solving       | Gradually improve outputs through multiple revisions |
| **Core Principle**           | Give the AI everything it needs before generating            | Clarify Role, Task, Context, and Constraints          | Show examples before asking for a new task           | Break complex reasoning into sequential steps       | Refine responses through continuous feedback         |
| **Typical Structure**        | Persona → Audience → Request → Task Details → Specifications | Role → Task → Context → Constraints                   | Instructions → Examples → New Input                  | Problem → Think through steps → Final Answer        | Prompt → Response → Feedback → Improved Response     |
| **Prompt Complexity**        | Medium                                                       | Low-Medium                                            | Medium-High                                          | Medium                                              | Low (but multiple rounds)                            |
| **Learning Curve**           | Easy                                                         | Very Easy                                             | Moderate                                             | Moderate                                            | Very Easy                                            |
| **Best For**                 | Lesson plans, reports, content creation, presentations       | Everyday prompts, quick instructions, workplace tasks | Consistent formatting, classification, writing style | Mathematics, programming, analysis, decision making | Editing, brainstorming, polishing, research          |
| **Requires Examples?**       | No                                                           | No                                                    | **Yes**                                              | No                                                  | No                                                   |
| **Requires Multiple Turns?** | Usually No                                                   | No                                                    | No                                                   | Usually No                                          | **Yes**                                              |
| **Output Consistency**       | ⭐⭐⭐⭐⭐                                                        | ⭐⭐⭐⭐☆                                                 | ⭐⭐⭐⭐⭐                                                | ⭐⭐⭐⭐☆                                               | ⭐⭐⭐⭐⭐ (after refinement)                             |
| **Creativity**               | ⭐⭐⭐⭐⭐                                                        | ⭐⭐⭐☆☆                                                 | ⭐⭐⭐⭐☆                                                | ⭐⭐⭐☆☆                                               | ⭐⭐⭐⭐⭐                                                |
| **Reasoning Quality**        | ⭐⭐⭐⭐☆                                                        | ⭐⭐⭐☆☆                                                 | ⭐⭐⭐⭐☆                                                | ⭐⭐⭐⭐⭐                                               | ⭐⭐⭐⭐☆                                                |
| **Control over Output**      | Very High                                                    | High                                                  | Very High                                            | High                                                | Very High                                            |
| **Flexibility**              | Very High                                                    | High                                                  | Medium                                               | Medium                                              | Very High                                            |
| **Token Usage**              | Medium                                                       | Low                                                   | High                                                 | Medium-High                                         | Medium (distributed across turns)                    |
| **Speed**                    | Fast                                                         | Fastest                                               | Moderate                                             | Moderate                                            | Slowest                                              |
| **Ideal AI Models**          | All LLMs                                                     | All LLMs                                              | Larger LLMs                                          | Larger reasoning models                             | All conversational LLMs                              |
| **Difficulty for Beginners** | ⭐⭐☆☆☆                                                        | ⭐☆☆☆☆                                                 | ⭐⭐⭐☆☆                                                | ⭐⭐⭐☆☆                                               | ⭐☆☆☆☆                                                |

## Strengths and Weaknesses
| Technique               | Strengths                                                                                      | Weaknesses                                                                                                         |
| ----------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **PARTS**               | Highly structured, reusable, produces complete and professional outputs, minimizes ambiguity   | Requires more preparation and detailed prompts                                                                     |
| **RTCC**                | Simple, quick, easy to remember, excellent for everyday use                                    | Less detailed guidance may lead to inconsistent outputs for complex tasks                                          |
| **Few-Shot Prompting**  | Produces highly consistent formatting and style, excellent for teaching patterns               | Requires high-quality examples and consumes more prompt tokens                                                     |
| **Chain-of-Thought**    | Improves reasoning, planning, debugging, and complex problem solving                           | Can generate unnecessary intermediate reasoning for simple tasks; not ideal for straightforward content generation |
| **Iterative Prompting** | Produces the highest-quality final output through refinement, encourages collaboration with AI | Requires multiple interactions and takes longer                                                                    |

## Best Use Cases

| Task                        | Recommended Technique | Why                                                     |
| --------------------------- | --------------------- | ------------------------------------------------------- |
| Lesson Plan Creation        | **PARTS**             | Provides complete structure and detailed specifications |
| Email Writing               | RTCC                  | Fast and simple                                         |
| Student Feedback            | RTCC                  | Clear role and concise instructions                     |
| Rubric Generation           | PARTS                 | Produces comprehensive outputs                          |
| Programming                 | Chain-of-Thought      | Better logical reasoning and debugging                  |
| Mathematical Problems       | Chain-of-Thought      | Encourages stepwise analysis                            |
| Data Analysis               | Chain-of-Thought      | Improves systematic reasoning                           |
| Writing in a Specific Style | Few-Shot              | Learns from provided examples                           |
| Essay Scoring               | Few-Shot              | Consistent evaluation across samples                    |
| Image Captioning Style      | Few-Shot              | Mimics example outputs                                  |
| Brainstorming Ideas         | Iterative Prompting   | Expands and refines ideas over several rounds           |
| Research Writing            | Iterative Prompting   | Allows progressive refinement and improvement           |
| Presentation Creation       | PARTS + Iterative     | Structured first draft followed by iterative refinement |

## Overall Comparison

| Technique           | Ease of Use | Output Quality | Consistency | Reasoning | Best for Beginners | Best for Professionals |
| ------------------- | ----------- | -------------- | ----------- | --------- | ------------------ | ---------------------- |
| PARTS               | ⭐⭐⭐⭐☆       | ⭐⭐⭐⭐⭐          | ⭐⭐⭐⭐⭐       | ⭐⭐⭐⭐☆     | ✅                  | ✅                      |
| RTCC                | ⭐⭐⭐⭐⭐       | ⭐⭐⭐⭐☆          | ⭐⭐⭐⭐☆       | ⭐⭐⭐☆☆     | ✅✅                 | ✅                      |
| Few-Shot            | ⭐⭐⭐☆☆       | ⭐⭐⭐⭐⭐          | ⭐⭐⭐⭐⭐       | ⭐⭐⭐⭐☆     | ❌                  | ✅✅                     |
| Chain-of-Thought    | ⭐⭐⭐☆☆       | ⭐⭐⭐⭐☆          | ⭐⭐⭐⭐☆       | ⭐⭐⭐⭐⭐     | ❌                  | ✅✅                     |
| Iterative Prompting | ⭐⭐⭐⭐⭐       | ⭐⭐⭐⭐⭐          | ⭐⭐⭐⭐⭐       | ⭐⭐⭐⭐☆     | ✅                  | ✅✅                     |

## Summary Recommendations

| If your goal is...                                            | Use...                                                                                     |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| The easiest prompting method                                  | **RTCC**                                                                                   |
| The most complete, structured outputs                         | **PARTS**                                                                                  |
| Consistent formatting or style                                | **Few-Shot Prompting**                                                                     |
| Solving complex reasoning or analytical problems              | **Chain-of-Thought**                                                                       |
| Producing the highest-quality final result through refinement | **Iterative Prompting**                                                                    |
| Teaching educators to become effective AI users               | **PARTS → RTCC → Few-Shot → Chain-of-Thought → Iterative Prompting** (in this progression) |
