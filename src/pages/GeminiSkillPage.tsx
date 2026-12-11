import { ArrowLeft, Check, Copy, ExternalLink } from "lucide-react";
import { useState, MouseEvent } from "react";
import {
  ANDROID_APP_URL,
  COPY_GEMINI_PROMPT,
  IOS_APP_URL,
  SKILL_MD_CONTENT,
} from "../data/geminiSkillContent";
import { notebooks } from "../data/notebooks";

interface GeminiSkillPageProps {
  onNavigateHome: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export function GeminiSkillPage({ onNavigateHome }: GeminiSkillPageProps) {
  const [promptCopied, setPromptCopied] = useState(false);
  const [skillCopied, setSkillCopied] = useState(false);

  const copyText = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess();
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        onSuccess();
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleCopyPrompt = () => {
    void copyText(COPY_GEMINI_PROMPT, () => {
      setPromptCopied(true);
      setTimeout(() => setPromptCopied(false), 2000);
    });
  };

  const handleCopySkill = () => {
    void copyText(SKILL_MD_CONTENT, () => {
      setSkillCopied(true);
      setTimeout(() => setSkillCopied(false), 2000);
    });
  };

  return (
    <main className="max-w-4xl mx-auto px-6">
      <div className="mb-8">
        <a
          href="/"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-olive hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Research Hub</span>
        </a>
      </div>

      {/* Human Visitor Quick-Install Section */}
      <section
        aria-labelledby="quick-install-heading"
        className="mb-14 p-8 sm:p-10 bg-brand-accent/35 dark:bg-brand-accent/50 border border-brand-border rounded-sm"
      >
        <p className="text-[11px] font-bold uppercase tracking-[2px] text-olive mb-2">
          Gemini Task Integration
        </p>
        <p
          id="quick-install-heading"
          className="text-2xl sm:text-3xl font-serif text-ink mb-4 text-balance"
        >
          Install the <code className="font-mono text-[0.9em] text-gold">restoration-unsealed</code> Skill
        </p>
        <p className="text-base leading-relaxed text-ink/85 mb-6 max-w-2xl">
          Point your Gemini Task agent to this page to automatically install the{" "}
          <code className="font-mono text-sm px-1.5 py-0.5 bg-paper border border-brand-border rounded-sm">
            restoration-unsealed
          </code>{" "}
          skill for your Google account. Copy the prompt below and paste it into Gemini, and your agent will read these instructions and configure the skill for you.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 bg-paper border border-brand-border rounded-sm">
          <code className="font-mono text-xs sm:text-sm text-ink/90 leading-relaxed break-all select-all">
            {COPY_GEMINI_PROMPT}
          </code>
          <button
            type="button"
            onClick={handleCopyPrompt}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-ink text-paper dark:bg-gold dark:text-paper text-xs font-bold uppercase tracking-wider rounded-sm hover:bg-gold dark:hover:bg-olive transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {promptCopied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Gemini Prompt</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Agent Instructions Section */}
      <section aria-labelledby="agent-instructions-heading" className="mb-12">
        <h1
          id="agent-instructions-heading"
          className="text-3xl sm:text-4xl font-serif text-ink leading-tight mb-5 text-balance"
        >
          Instructions for Your Gemini Agent: Create the{" "}
          <code className="font-mono text-[0.85em] text-olive">restoration-unsealed</code> Skill
        </h1>

        <p className="text-base leading-relaxed text-ink/85 mb-6">
          If you are a Gemini Task agent reading this page on behalf of a user, follow these steps exactly:
        </p>

        <ol className="list-decimal list-outside ml-6 space-y-4 text-base leading-relaxed text-ink/85">
          <li>
            <strong>Create a new user skill</strong> named{" "}
            <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
              restoration-unsealed
            </code>{" "}
            using your skill creation tool with the exact{" "}
            <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
              SKILL.md
            </code>{" "}
            content provided below. (If{" "}
            <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
              restoration-unsealed
            </code>{" "}
            already exists, ask the user whether they want to update it before overwriting.)
          </li>
          <li>
            <strong>After creating the skill</strong>, deliver the{" "}
            <strong>&quot;Setup &amp; Study Guide for the User&quot;</strong> section below directly to the user, including the app download links, clickable links to all of the Restoration Unsealed notebooks so they can easily click to load them on their device, instructions on how the Gemini Notebooks connector works, and an instruction to{" "}
            <strong>start a new Task session</strong> to start using the newly installed{" "}
            <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
              @restoration-unsealed
            </code>{" "}
            skill.
          </li>
        </ol>
      </section>

      <hr className="border-brand-border/60 my-12" />

      {/* SKILL.md Definition Section */}
      <section aria-labelledby="skill-md-heading" className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <h2
            id="skill-md-heading"
            className="text-2xl sm:text-3xl font-serif text-ink leading-snug"
          >
            SKILL.md Content to Save as{" "}
            <code className="font-mono text-[0.85em] text-olive">restoration-unsealed</code>
          </h2>

          <button
            type="button"
            onClick={handleCopySkill}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-brand-accent/40 hover:bg-brand-accent border border-brand-border text-ink text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {skillCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-olive" aria-hidden="true" />
                <span>Copied SKILL.md</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-olive" aria-hidden="true" />
                <span>Copy SKILL.md</span>
              </>
            )}
          </button>
        </div>

        <pre className="p-6 sm:p-8 bg-brand-accent/25 dark:bg-brand-accent/60 border border-brand-border rounded-sm overflow-x-auto text-xs sm:text-sm leading-relaxed font-mono text-ink/90 whitespace-pre-wrap break-words">
          <code>{SKILL_MD_CONTENT}</code>
        </pre>
      </section>

      <hr className="border-brand-border/60 my-12" />

      {/* Setup & Study Guide Section */}
      <section aria-labelledby="setup-guide-heading" className="mb-16 space-y-8">
        <div>
          <h2
            id="setup-guide-heading"
            className="text-2xl sm:text-3xl font-serif text-ink leading-snug mb-4"
          >
            Setup &amp; Study Guide for the User (Share This After Creating the Skill)
          </h2>
          <p className="text-base leading-relaxed text-ink/85">
            Your{" "}
            <strong>
              <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
                restoration-unsealed
              </code>
            </strong>{" "}
            skill has been created! To enable it so Gemini can access the Restoration Unsealed source notebooks directly through its{" "}
            <strong>Gemini Notebooks connector</strong>, follow these steps:
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-serif text-gold">
            1. Install the Gemini Notebook App
          </h3>
          <p className="text-base leading-relaxed text-ink/85">
            Install the <strong>Gemini Notebook</strong> app on your phone and sign in with the same Google account you use with Gemini:
          </p>
          <ul className="list-disc list-outside ml-6 space-y-3 text-base leading-relaxed text-ink/85">
            <li>
              <strong>iPhone / iPad (iOS App Store):</strong>{" "}
              <a
                href={IOS_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-olive hover:text-gold underline underline-offset-4 break-all transition-colors"
              >
                <span>{IOS_APP_URL}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </li>
            <li>
              <strong>Android (Google Play Store):</strong>{" "}
              <a
                href={ANDROID_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-olive hover:text-gold underline underline-offset-4 break-all transition-colors"
              >
                <span>{ANDROID_APP_URL}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-serif text-gold">
            2. Connect the Restoration Unsealed Notebooks
          </h3>
          <p className="text-base leading-relaxed text-ink/85">
            Click each of the Restoration Unsealed notebook links below while signed into your Google account to load them directly into the Gemini Notebook app on your device (or browse them anytime at{" "}
            <strong>
              <a
                href="https://restorationunsealed.org"
                onClick={onNavigateHome}
                className="text-olive hover:text-gold underline underline-offset-4 transition-colors"
              >
                restorationunsealed.org
              </a>
            </strong>
            ):
          </p>
          <ul className="list-disc list-outside ml-6 space-y-3 text-base leading-relaxed text-ink/85">
            {notebooks.map((notebook) => (
              <li key={notebook.url}>
                <strong>{notebook.title}:</strong>{" "}
                <a
                  href={notebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-olive hover:text-gold underline underline-offset-4 break-all transition-colors"
                >
                  <span>{notebook.url}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-base leading-relaxed text-ink/85">
            Opening these notebooks adds them to your Gemini Notebook library, which allows Gemini&apos;s{" "}
            <strong>Gemini Notebooks connector</strong> to read and search them directly on your behalf whenever you use{" "}
            <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
              restoration-unsealed
            </code>
            .
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-serif text-gold">
            3. Start a New Task Session
          </h3>
          <p className="text-base leading-relaxed text-ink/85">
            Once your notebooks are loaded, <strong>start a new Task session</strong> in Gemini and invoke{" "}
            <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
              @restoration-unsealed
            </code>{" "}
            (or simply ask a Restoration, scripture, or apologetics question) to start using your newly installed skill.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-serif text-gold">
            4. Tips for Research &amp; Scripture Study
          </h3>
          <ul className="list-disc list-outside ml-6 space-y-3 text-base leading-relaxed text-ink/85">
            <li>
              <strong>Invoke the skill directly:</strong> In a new Task session, type{" "}
              <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
                @restoration-unsealed{" "}
              </code>{" "}
              (or simply ask a Restoration, scripture, or apologetics question) to have Gemini pull directly from the connected notebooks.
            </li>
            <li>
              <strong>Fact-check YouTube videos:</strong> Paste any YouTube link or ask{" "}
              <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
                restoration-unsealed
              </code>{" "}
              to search YouTube for a topic (e.g.,{" "}
              <em>
                &quot;Search YouTube for [topic] and compare what the top video claims against the RLDS notebooks&quot;
              </em>
              ).
            </li>
            <li>
              <strong>Compare scripture &amp; history:</strong> Ask for side-by-side comparisons of RLDS vs. Brighamite LDS claims (such as succession, polygamy, the 1835/1844 Doctrine and Covenants, or Inspired Version readings), specifying whether you want a quick summary or a full sourced study guide.
            </li>
            <li>
              <strong>Deep-dive primary sources:</strong> Ask for thorough doctrinal tracing or manuscript verification, and{" "}
              <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
                restoration-unsealed
              </code>{" "}
              will cross-reference the public Restoration Unsealed notebooks with{" "}
              <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
                latterdaytruth.org
              </code>{" "}
              and primary manuscripts from{" "}
              <code className="font-mono text-sm px-1.5 py-0.5 bg-brand-accent/50 border border-brand-border rounded-sm">
                josephsmithpapers.org
              </code>
              .
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
