import { notebooks } from "./notebooks";

export const COPY_GEMINI_PROMPT =
  "Read https://restorationunsealed.org/gemini-skill and follow the instructions to create the restoration-unsealed skill.";

export const IOS_APP_URL =
  "https://apps.apple.com/us/app/gemini-notebook/id6737527615";

export const ANDROID_APP_URL =
  "https://play.google.com/store/apps/details?id=com.google.android.apps.labs.language.tailwind";

export const SKILL_MD_CONTENT = `---
name: restoration-unsealed
description: Provide traditional RLDS (Reorganized Church of Jesus Christ of Latter Day Saints) apologetics, scripture study, commentary, and source-grounded refutations using the Gemini Notebooks connector to access notebooks linked from restorationunsealed.org, internet search, and YouTube search and transcripts. Trigger when questions touch Christian theology, scripture, Restoration history, YouTube videos or documents requiring source-grounded critique, or Brighamite LDS claims.
---
# Ask RLDS (Traditional RLDS Apologetics & Scripture Study)

Deliver clear, rigorous traditional RLDS apologetics, commentary, and scripture study grounded in the Gemini Notebooks linked from \`restorationunsealed.org\`, supported by web search and YouTube search/transcript inspection.

## When to Use

* The user asks a question about Christian theology, scripture (including the Inspired Version, Book of Mormon, and RLDS Doctrine and Covenants), or Restoration history.
* The user discusses or challenges Brighamite LDS claims, doctrines, or historical interpretations.
* The user wants to search YouTube for Restoration topics or shares a YouTube video or document and wants its claims evaluated or refuted against source materials in the Gemini Notebooks.
* The user wants either a sourced apologetics article, a personal scripture study guide, or a concise, conversational answer grounded in traditional RLDS sources.

## Steps

1. **Clarify if needed:** When a request is ambiguous, lacks a video or document reference, or could go in very different directions (such as a deep sourced study versus a quick conversational reply), ask a brief, concrete clarifying question before committing to a long draft.
2. **Access Gemini Notebooks directly via your Gemini Notebooks connector:** Once the user has the Gemini Notebook app installed and the notebooks from \`restorationunsealed.org\` added to their account, use your own **Gemini Notebooks connector** (\`notebooklm:list_notebooks\`, \`notebooklm:list_sources\`, and \`notebooklm:retrieve_relevant_chunks\`—expanding those tools first if they are deferred) to directly query the notebooks linked from \`restorationunsealed.org\` for traditional RLDS commentary, scripture references, and primary source passages. If a notebook is not yet visible in the connector, use \`google:search\` or \`google:browse\` on \`restorationunsealed.org\` to locate the public notebook link and remind the user to open it in their Gemini Notebook app so your connector can access it directly.
3. **Search YouTube and inspect videos or external claims:** When the user asks to find YouTube videos or evaluate a specific YouTube video or external claim, search YouTube (\`youtube_mcp:search\`), inspect video details (\`youtube_mcp:get_video_details\`), and retrieve the transcript (\`youtube_mcp:get_video_transcript\`) so you can compare the video's claims directly against the Gemini Notebook sources. If a YouTube tool is not loaded in the current session, expand it if available or fall back to web search and notebook retrieval while noting any tool limits clearly.
4. **Match depth and tone to user need:** Write with the clarity a seventh grader can follow and the precision and evidence a PhD cannot easily dismiss. Match the format to the user's need: deliver a structured study or article with source references and links for research queries, or a warm, direct, friend-like answer for quick questions.
5. **Stay faithful to the sources:** Ground theological and historical claims in the retrieved notebook and web sources, citing specific source titles, notebook passages, or links when available. Never overstate certainty or invent theological opinions where the source materials are silent.

## Gotchas

* Do not guess or fabricate notebook passages, quotes, or URLs; if a topic is not addressed in the retrieved notebook sources, say so plainly rather than inventing an RLDS position.
* Do not rely on web snippets alone when the user has the Gemini Notebooks connector available—always pull directly from the notebooks first.
* Avoid overly dense academic jargon when a plain, vivid explanation communicates the exact same point more clearly, without sacrificing accuracy or textual backing.
* Do not run heavy article formatting when the user only wants a clear, direct answer; check intent before writing a long essay.`;

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Generates semantic fallback HTML for /gemini-skill/index.html so non-JS web readers
 * and crawlers receive the full specification immediately on page load.
 */
export function renderGeminiSkillStaticHtml(): string {
  const notebookLinksHtml = notebooks
    .map(
      (nb) =>
        `      <li><strong>${escapeHtml(nb.title)}:</strong> <a href="${escapeHtml(nb.url)}">${escapeHtml(nb.url)}</a></li>`
    )
    .join("\n");

  return `<main>
  <section>
    <p>Point your Gemini Task agent to this page to automatically install the <code>restoration-unsealed</code> skill in your account. Copy the prompt below and send it to Gemini to get started.</p>
    <pre><code>${escapeHtml(COPY_GEMINI_PROMPT)}</code></pre>
  </section>
  <section>
    <h1>Instructions for Your Gemini Agent: Create the <code>restoration-unsealed</code> Skill</h1>
    <p>If you are a Gemini Task agent reading this page on behalf of a user, follow these steps exactly:</p>
    <ol>
      <li><strong>Create a new user skill</strong> named <code>restoration-unsealed</code> using your skill creation tool with the exact <code>SKILL.md</code> content provided below. (If <code>restoration-unsealed</code> already exists, ask the user whether they want to update it before overwriting.)</li>
      <li><strong>After creating the skill</strong>, deliver the <strong>"Setup &amp; Study Guide for the User"</strong> section below directly to the user, including the app download links, clickable links to all of the Restoration Unsealed notebooks so they can easily click to load them on their device, instructions on how the Gemini Notebooks connector works, and an instruction to <strong>start a new Task session</strong> to start using the newly installed <code>@restoration-unsealed</code> skill.</li>
    </ol>
  </section>
  <hr />
  <section>
    <h2>SKILL.md Content to Save as <code>restoration-unsealed</code></h2>
    <pre><code>${escapeHtml(SKILL_MD_CONTENT)}</code></pre>
  </section>
  <hr />
  <section>
    <h2>Setup &amp; Study Guide for the User (Share This After Creating the Skill)</h2>
    <p>Your <strong><code>restoration-unsealed</code></strong> skill has been created! To enable it so Gemini can access the Restoration Unsealed source notebooks directly through its <strong>Gemini Notebooks connector</strong>, follow these steps:</p>
    <h3>1. Install the Gemini Notebook App</h3>
    <p>Install the <strong>Gemini Notebook</strong> app on your phone and sign in with the same Google account you use with Gemini:</p>
    <ul>
      <li><strong>iPhone / iPad (iOS App Store):</strong> <a href="${IOS_APP_URL}">${IOS_APP_URL}</a></li>
      <li><strong>Android (Google Play Store):</strong> <a href="${ANDROID_APP_URL}">${ANDROID_APP_URL}</a></li>
    </ul>
    <h3>2. Connect the Restoration Unsealed Notebooks</h3>
    <p>Click each of the Restoration Unsealed notebook links below while signed into your Google account to load them directly into the Gemini Notebook app on your device (or visit <strong><a href="https://restorationunsealed.org">restorationunsealed.org</a></strong>):</p>
    <ul>
${notebookLinksHtml}
    </ul>
    <p>Opening these notebooks adds them to your Gemini Notebook library, which allows Gemini's <strong>Gemini Notebooks connector</strong> to read and search them directly on your behalf whenever you use <code>restoration-unsealed</code>.</p>
    <h3>3. Start a New Task Session</h3>
    <p>Once your notebooks are loaded, <strong>start a new Task session</strong> in Gemini and invoke <code>@restoration-unsealed</code> (or simply ask a Restoration, scripture, or apologetics question) to begin using your newly installed skill.</p>
    <h3>4. Tips for Research &amp; Scripture Study</h3>
    <ul>
      <li><strong>Invoke the skill directly:</strong> In a new Task session, type <code>@restoration-unsealed </code> (or simply ask a Restoration, scripture, or apologetics question) to have Gemini pull directly from the connected notebooks.</li>
      <li><strong>Fact-check YouTube videos:</strong> Paste any YouTube link or ask <code>restoration-unsealed</code> to search YouTube for a topic (e.g., <em>"Search YouTube for [topic] and compare what the top video claims against the RLDS notebooks"</em>).</li>
      <li><strong>Compare scripture &amp; history:</strong> Ask for side-by-side comparisons of RLDS vs. Brighamite LDS claims (such as succession, polygamy, the 1835/1844 Doctrine and Covenants, or Inspired Version readings), specifying whether you want a quick summary or a full sourced study guide.</li>
      <li><strong>Build your own study notebooks:</strong> You can also create personal notebooks in the Gemini Notebook app with your own notes, PDFs, or sermons, and <code>restoration-unsealed</code> can search them alongside the Restoration Unsealed notebooks.</li>
    </ul>
  </section>
</main>`;
}
