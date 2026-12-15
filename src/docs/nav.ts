// The sidebar, in reading order. Pagination and the overview grid read it too,
// so a page is placed once, here.
export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; items: NavLink[] };

const page = (label: string, slug: string): NavLink => ({ label, href: slug ? `/docs/${slug}/` : "/docs/" });

export const NAV: NavGroup[] = [
  {
    label: "Getting started",
    items: [page("Overview", ""), page("Install", "install"), page("First run", "first-run"), page("Updates and crash reports", "updates"), page("Quitting and the daemon", "daemon")],
  },
  {
    label: "Workspace",
    items: [
      page("Spaces, projects and branches", "workspace/spaces"),
      page("Arranging the sidebar", "workspace/sidebar"),
      page("The Home space", "workspace/home"),
      page("Project settings", "workspace/project-settings"),
      page("Topics", "workspace/topics"),
      page("Panes, tabs and layout", "workspace/panes-and-tabs"),
      page("Search and the omnibox", "workspace/search-and-shortcuts"),
      page("Go to anything", "workspace/go-to-anything"),
      page("Keyboard shortcuts", "workspace/keyboard-shortcuts"),
      page("The menu bar", "workspace/menu-bar"),
    ],
  },
  {
    label: "Agents and chat",
    items: [
      page("Chat", "agents/chat"),
      page("Starting a chat", "agents/starting-a-chat"),
      page("The composer", "agents/composer"),
      page("Slash commands", "agents/slash-commands"),
      page("Steering and the queue", "agents/steering-and-the-queue"),
      page("Models, effort and modes", "agents/models-and-modes"),
      page("Permissions and questions", "agents/permissions-and-questions"),
      page("When nobody is watching", "agents/unattended"),
      page("Reading the transcript", "agents/transcript"),
      page("Subagents and background work", "agents/subagents"),
      page("Chats that work together", "agents/related-chats"),
      page("Rewind and fork", "agents/rewind-and-fork"),
      page("Side chats", "agents/side-chats"),
      page("Artifacts", "agents/artifacts"),
      page("Limits and spending", "agents/limits-and-spending"),
      page("What work costs", "agents/what-work-costs"),
      page("Accounts and usage", "agents/accounts-and-usage"),
      page("Agents in Settings", "agents/agent-settings"),
      page("Supported agents and adapters", "agents/adapters"),
    ],
  },
  {
    label: "Git and review",
    items: [
      page("Worktrees and branches", "git/worktrees-and-branches"),
      page("Shared in worktrees", "git/shared-files"),
      page("Submodules", "git/submodules"),
      page("Ports and dev servers", "git/ports"),
      page("Commands from the repository", "git/project-config"),
      page("The Changes panel", "git/changes-panel"),
      page("Diffs", "git/diffs"),
      page("Who wrote a hunk", "git/who-wrote-this"),
      page("Checkpoints", "git/checkpoints"),
      page("The Inbox", "git/inbox"),
      page("Second opinion", "git/second-opinion"),
      page("Conflict radar", "git/conflict-radar"),
      page("Merge conflicts", "git/merge-conflicts"),
      page("Pull requests and issues", "git/pull-requests-and-issues"),
      page("Git accounts", "git/git-accounts"),
    ],
  },
  {
    label: "Editor and tools",
    items: [
      page("Editor", "editor/editor"),
      page("Files and the explorer", "editor/files"),
      page("Language tooling", "editor/tooling"),
      page("Language servers", "editor/language-servers"),
      page("Linters", "editor/linters"),
      page("Formatters", "editor/formatters"),
      page("Debuggers", "editor/debuggers"),
      page("Terminal", "editor/terminal"),
      page("Themes and fonts", "editor/themes-and-fonts"),
    ],
  },
  {
    label: "Packs",
    items: [
      { label: "Browse the catalog", href: "/packs/" },
      page("Installing a pack", "packs/installing"),
      page("Contributing a pack", "packs/contributing"),
      page("The bundled set", "packs/bundled"),
      page("Custom packs on your machine", "packs/custom"),
    ],
  },
  {
    label: "Automation",
    items: [page("Autopilot", "automation/autopilot"), page("Tori's own MCP server", "automation/mcp-server"), page("The tori CLI", "automation/cli")],
  },
  {
    label: "Phone app",
    items: [page("Pairing and remote access", "phone/pairing"), page("Using the phone app", "phone/using-the-phone-app")],
  },
  {
    label: "Browser extension",
    items: [
      page("The browser extension", "browser/extension"),
      page("Pick and comment", "browser/pick-and-comment"),
      page("The DevTools panel", "browser/devtools-panel"),
    ],
  },
  {
    label: "Reference",
    items: [
      page("Every setting", "reference/settings"),
      page("Security model", "reference/security"),
      page("Files on disk and privacy", "reference/files-and-privacy"),
    ],
  },
  { label: "Changelog", items: [{ label: "Changelog", href: "/changelog/" }] },
];

const FLAT = NAV.flatMap((g) => g.items.map((item) => ({ ...item, group: g.label })));

const same = (a: string, b: string) => a.replace(/\/?$/, "/") === b.replace(/\/?$/, "/");

export function groupOf(path: string): string | undefined {
  return FLAT.find((l) => same(l.href, path))?.group;
}

export function neighbours(path: string): { prev?: NavLink; next?: NavLink } {
  const at = FLAT.findIndex((l) => same(l.href, path));
  if (at < 0) return {};
  return { prev: FLAT[at - 1], next: FLAT[at + 1] };
}
