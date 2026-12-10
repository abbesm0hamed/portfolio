export interface SetupItem {
  category: string;
  cmd: string;
  desc: string;
  id: string;
  title: string;
}

export const setupItems: SetupItem[] = [
  {
    category: "Operating System",
    cmd: "cat /etc/fedora-release",
    desc: "I run Fedora Workstation on my daily driver.",
    id: "setup-os",
    title: "Fedora",
  },
  {
    category: "Wayland Compositor",
    cmd: "niri --version",
    desc: "Niri — a scrollable-tiling Wayland based Wayland Compositor. Every workspace is an infinite vertical strip.",
    id: "setup-wm",
    title: "Niri",
  },
  {
    category: "Desktop Shell",
    cmd: "qs -c dofs list",
    desc: "Quickshell runs my app launcher, menus, and status bar across monitors. It also keeps my notification history.",
    id: "setup-desktop-shell",
    title: "Quickshell",
  },
  {
    category: "Terminal",
    cmd: "ghostty --version",
    desc: "I use Ghostty for terminal sessions, with Fish as my shell.",
    id: "setup-terminal",
    title: "Ghostty",
  },
  {
    category: "Shell",
    cmd: "fish --version",
    desc: "Fish with Hydro prompt. Sane defaults, autosuggestions out of the box, and a prompt that shows just enough.",
    id: "setup-shell",
    title: "Fish + Hydro",
  },
  {
    category: "Editor",
    cmd: "nvim --version | head -1",
    desc: "Neovim. Configured from scratch with Lua. The editor is part of the craft — I treat it that way.",
    id: "setup-editor",
    title: "Neovim",
  },
  {
    category: "Dotfiles",
    cmd: "dofs doctor",
    desc: "Managed with chezmoi + Ansible under ~/dofs. One command bootstraps an entire workstation.",
    id: "setup-dotfiles",
    title: "dofs",
  },
];
