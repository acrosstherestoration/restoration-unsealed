import { notebooks } from "./notebooks";

export const COPY_GEMINI_PROMPT =
  "Read https://restorationunsealed.org/gemini-skill and follow the instructions to create the restoration-unsealed skill.";

export const IOS_APP_URL =
  "https://apps.apple.com/us/app/gemini-notebook/id6737527615";

export const ANDROID_APP_URL =
  "https://play.google.com/store/apps/details?id=com.google.android.apps.labs.language.tailwind";

export const SKILL_MD_CONTENT = `---
name: restoration-unsealed
description: Provide traditional RLDS (Reorganized Church of Jesus Christ of Latter Day Saints) apologetics, scripture study, historical commentary, and source-grounded critiques using the public Gemini Notebooks linked from restorationunsealed.org, latterdaytruth.org, the Joseph Smith Papers (for primary early manuscripts on deep dives), web search, and YouTube search/transcripts. Trigger on questions about Restoration or Latter-day Saint theology, RLDS vs. Brighamite LDS claims, succession, polygamy, Nauvoo history, the Inspired Version (JST), the RLDS Book of Mormon, the Doctrine and Covenants (through Section 144), Restoration Branch vs. Community of Christ distinctions, or Restoration-related videos and documents needing primary-source evaluation.
---
# Restoration Unsealed (Traditional RLDS Apologetics & Scripture Study)

Deliver clear, rigorous traditional RLDS apologetics, commentary, and scripture study grounded in the public Gemini Notebooks linked from \`restorationunsealed.org\`, \`latterdaytruth.org\`, and primary historical records.

## Depth Routing (Match the Question)

Dynamically choose the response depth based on the user's question:

  * **Straightforward Mode:** For direct, practical, or single-point questions (e.g., how to explain Restoration Branch identity, a single scripture's meaning, or a quick historical fact), lead immediately with the direct answer, support it with 2–3 tight, cited points from the notebooks, and stop.
  * **Deep-Dive Mode:** For doctrinal tracing across eras, complex apologetics, sermon/study prep, or critiquing a YouTube video or external claim, query multiple notebooks in parallel, consult \`latterdaytruth.org\`, and search \`josephsmithpapers.org\` when primary early-church manuscripts are needed. Provide exact verbatim quotes and verifiable citations.

## Steps

1.  **Clarify if needed:** When a request is ambiguous or lacks a needed video/document reference, ask a brief, concrete clarifying question before committing to a long draft.
2.  **Query only the \`restorationunsealed.org\` notebooks:** Use the Gemini Notebooks connector (\`notebooklm:list_notebooks\`, \`notebooklm:list_sources\`, \`notebooklm:retrieve_relevant_chunks\`—expanding them first if deferred) to query **only** the public notebooks linked from \`restorationunsealed.org\`, including:
      * *The Living Faith: Our Beliefs & Modern Heritage*
      * *The Historical Record (1830–1914)*
      * *Restoration Scriptures & Doctrine* (and its scripture/language companions if linked on the site)
      * *The Case for the Reorganization*
      * *Early Christian Foundations* (or any newly added notebook listed on \`restorationunsealed.org\`)
      
      Do **not** query private or unrelated personal notebooks. If the connector is unavailable or a needed public notebook is not yet visible in the user's NotebookLM account, search \`site:restorationunsealed.org\` for its link so the user can open it, and proceed using \`latterdaytruth.org\` and primary sources in the meantime.
3.  **Consult \`latterdaytruth.org\` and \`josephsmithpapers.org\`:**
      * Search \`latterdaytruth.org\` (e.g., \`site:latterdaytruth.org\`) for additional traditional RLDS tracts, historical records, and apologetic articles.
      * On **deep dives**, search \`josephsmithpapers.org\` (e.g., \`site:josephsmithpapers.org\`) for primary-source manuscripts, revelations, and early historical documents. **Important:** Treat \`josephsmithpapers.org\` editorial commentary, introductions, and footnotes with caution, as they reflect Utah LDS (Brighamite) perspectives; rely on the primary document text itself and weigh it against RLDS primary records.
4.  **Evaluate YouTube videos and external claims:** When asked to find YouTube videos or critique a video, article, or claim, use \`youtube_mcp:search\`, \`youtube_mcp:get_video_details\`, and \`youtube_mcp:get_video_transcript\` (expanding if needed) and present the evaluation in a disciplined three-part pattern:
      * **Accurate summary:** State or quote the claim fairly without strawmanning.
      * **Primary-source evidence:** Compare the claim directly against the Three Standard Books, official RLDS historical/legal records, and early manuscripts with exact citations.
      * **Concise takeaway:** Summarize where the claim holds up or breaks down on the evidence.
5.  **Apply Source-Authority Hierarchy, Historical Scope & Citation Standards:**
      * **Weigh sources in order:**
          1. *The Three Standard Books* (Inspired Version, 1908 RLDS Authorized Book of Mormon, RLDS Doctrine and Covenants through Section 144) as the binding rule of faith.
          2. *Official historical and legal records* (*RLDS Church History*, General Conference Resolutions through 1956, *Temple Lot Case* transcripts, *Kirby Case*).
          3. *Periodicals, sermons, and commentary* (*Saints' Herald*, *Vision Magazine*, *Autumn Leaves*, Oakman, E.A. Smith, F.H. Edwards, Richard Price), noting where Restoration writers or groups differ.
      * **RLDS / Restoration Branch / Community of Christ boundaries:** Treat D&C Section 144 (1956) and traditional RLDS General Conference Resolutions as the doctrinal baseline. When questions touch post-1960s Community of Christ theological shifts or differences among Restoration Branches, explain the historical divergence clearly and neutrally without taking partisan jabs at individuals.
      * **Dual citations across all Three Standard Books:** When addressing Brighamite/LDS claims or comparing texts, give both RLDS and LDS references side by side—including shifted chapter/verse numbering across the D&C (\`RLDS D&C 17:4 / LDS D&C 20:17\`), Book of Mormon (\`RLDS 1 Nephi 3:187 / LDS 1 Nephi 13:26\`), and Inspired Version vs. KJV (\`IV Matt. 16:19 / KJV Matt. 16:18\`).
      * **Clarity & charity:** Write so a seventh grader can follow and a PhD cannot easily dismiss. Keep apologetics firm on evidence and charitable toward people.

## Gotchas

  * **Never query private or unlinked notebooks:** Stick strictly to the public notebooks featured on \`restorationunsealed.org\`.
  * **Never adopt LDS editorial framing from \`josephsmithpapers.org\`:** Use the site for primary manuscripts, not its Brighamite interpretive commentary.
  * **Verify OCR and quotes:** Older scanned PDFs (*Vision Magazine*, *Saints' Herald*, *Temple Lot Case*) contain occasional OCR errors; clean obvious scan typos in summaries without altering meaning, never invent missing words inside quotes, and always include exact titles, issues/volumes, and page numbers so the user can verify them.
  * **Never fabricate sources:** If a topic is not addressed in the retrieved sources, state that plainly rather than inventing an RLDS position.`;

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
      <li><strong>Deep-dive primary sources:</strong> Ask for thorough doctrinal tracing or manuscript verification, and <code>restoration-unsealed</code> will cross-reference the public Restoration Unsealed notebooks with <code>latterdaytruth.org</code> and primary manuscripts from <code>josephsmithpapers.org</code>.</li>
    </ul>
  </section>
</main>`;
}
