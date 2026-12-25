import type { ProfilesConfig, WheelAction, ThemeId } from "../types/profile.ts";

export const DEFAULT_CONFIG: ProfilesConfig = {
  settings: {
    theme: "signal_red",
    dial_radius: 185,
    donut_thickness: 64,
    activation_shortcut: "Super+Shift+D",
  },
  profile_order: ["default", "media_video", "code_editor", "file_manager", "browser_nav", "creative_design"],
  profiles: {
    default: {
      id: "default",
      name: "النظام",
      icon: "sliders",
      match_patterns: ["*"],
      actions: [
        { id: "media_playpause", label: "تشغيل / إيقاف", icon: "playpause", type: "key", action: "playpause" },
        { id: "brightness_mode", label: "السطوع", icon: "brightness", type: "mode" },
        { id: "volume_mode", label: "الصوت", icon: "volume", type: "mode" },
        { id: "scroll_mode", label: "تمرير", icon: "scroll", type: "mode", action: "scroll" },
        { id: "media_next", label: "التالي", icon: "next", type: "key", action: "next" },
        { id: "media_prev", label: "السابق", icon: "prev", type: "key", action: "prev" },
        { id: "mute_toggle", label: "كتم", icon: "mute", type: "mute" },
        { id: "home_dial", label: "الرئيسية", icon: "home", type: "home" },
        { id: "close_hud", label: "إغلاق", icon: "close", type: "close" },
      ],
    },
    media_video: {
      id: "media_video",
      name: "الوسائط",
      icon: "video",
      match_patterns: ["*youtube*", "*netflix*", "*spotify*", "*vlc*", "*mpv*"],
      actions: [
        { id: "media_playpause", label: "تشغيل / إيقاف", icon: "playpause", type: "key", action: "playpause" },
        { id: "seek_fwd", label: "+10 ثواني", icon: "next", type: "hotkey", keys: ["KEY_RIGHT"] },
        { id: "seek_bwd", label: "-10 ثواني", icon: "prev", type: "hotkey", keys: ["KEY_LEFT"] },
        { id: "fullscreen", label: "ملء الشاشة", icon: "monitor", type: "hotkey", keys: ["KEY_F"] },
        { id: "video_mute", label: "كتم", icon: "mute", type: "hotkey", keys: ["KEY_M"] },
        { id: "volume_mode", label: "الصوت", icon: "volume", type: "mode" },
        { id: "home_dial", label: "الرئيسية", icon: "home", type: "home" },
        { id: "close_hud", label: "إغلاق", icon: "close", type: "close" },
      ],
    },
    code_editor: {
      id: "code_editor",
      name: "البرمجة",
      icon: "terminal",
      match_patterns: ["*code*", "*cursor*", "*zed*", "*sublime*", "*nvim*"],
      actions: [
        { id: "scroll_mode", label: "تمرير", icon: "scroll", type: "mode", action: "scroll" },
        { id: "code_save", label: "حفظ الكل", icon: "save", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_S"], keys_mac: ["KEY_LEFTMETA", "KEY_S"] },
        { id: "code_format", label: "تنسيق", icon: "format", type: "hotkey", keys: ["KEY_LEFTSHIFT", "KEY_LEFTALT", "KEY_F"], keys_mac: ["KEY_LEFTSHIFT", "KEY_LEFTALT", "KEY_F"] },
        { id: "code_find", label: "بحث في الملفات", icon: "find", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_LEFTSHIFT", "KEY_F"], keys_mac: ["KEY_LEFTMETA", "KEY_LEFTSHIFT", "KEY_F"] },
        { id: "code_comment", label: "تعليق", icon: "comment", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_SLASH"], keys_mac: ["KEY_LEFTMETA", "KEY_SLASH"] },
        { id: "code_terminal", label: "الطرفية", icon: "terminal", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_GRAVE"], keys_mac: ["KEY_LEFTCTRL", "KEY_GRAVE"] },
        { id: "code_git", label: "Git Diff", icon: "git", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_LEFTSHIFT", "KEY_G"], keys_mac: ["KEY_LEFTCTRL", "KEY_LEFTSHIFT", "KEY_G"] },
        { id: "home_dial", label: "الرئيسية", icon: "home", type: "home" },
        { id: "close_hud", label: "إغلاق", icon: "close", type: "close" },
      ],
    },
    file_manager: {
      id: "file_manager",
      name: "الملفات",
      icon: "folder",
      match_patterns: ["*nautilus*", "*dolphin*", "*thunar*", "*pcmanfm*", "*filee*", "*explorer*"],
      actions: [
        { id: "scroll_mode", label: "تمرير", icon: "scroll", type: "mode", action: "scroll" },
        { id: "file_copy", label: "نسخ", icon: "copy", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_C"], keys_mac: ["KEY_LEFTMETA", "KEY_C"] },
        { id: "file_paste", label: "لصق", icon: "paste", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_V"], keys_mac: ["KEY_LEFTMETA", "KEY_V"] },
        { id: "file_trash", label: "حذف", icon: "trash", type: "hotkey", keys: ["KEY_DELETE"], keys_mac: ["KEY_LEFTMETA", "KEY_BACKSPACE"] },
        { id: "file_new_folder", label: "مجلد جديد", icon: "new_folder", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_LEFTSHIFT", "KEY_N"], keys_mac: ["KEY_LEFTMETA", "KEY_LEFTSHIFT", "KEY_N"] },
        { id: "file_rename", label: "إعادة تسمية", icon: "rename", type: "hotkey", keys: ["KEY_F2"], keys_mac: ["KEY_ENTER"] },
        { id: "file_terminal", label: "الطرفية", icon: "terminal", type: "command", cmd: "x-terminal-emulator || ptyxis || gnome-terminal || kgx || konsole || alacritty || kitty || xterm" },
        { id: "home_dial", label: "الرئيسية", icon: "home", type: "home" },
        { id: "close_hud", label: "إغلاق", icon: "close", type: "close" },
      ],
    },
    browser_nav: {
      id: "browser_nav",
      name: "المتصفح",
      icon: "globe",
      match_patterns: ["*firefox*", "*chrome*", "*zen*", "*brave*", "*edge*"],
      actions: [
        { id: "scroll_mode", label: "تمرير", icon: "scroll", type: "mode", action: "scroll" },
        { id: "nav_back", label: "رجوع", icon: "back", type: "hotkey", keys: ["KEY_LEFTALT", "KEY_LEFT"], keys_mac: ["KEY_LEFTMETA", "KEY_LEFTBRACE"] },
        { id: "nav_fwd", label: "تقدم", icon: "forward", type: "hotkey", keys: ["KEY_LEFTALT", "KEY_RIGHT"], keys_mac: ["KEY_LEFTMETA", "KEY_RIGHTBRACE"] },
        { id: "nav_reload", label: "تحديث", icon: "reload", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_R"], keys_mac: ["KEY_LEFTMETA", "KEY_R"] },
        { id: "nav_new_tab", label: "تبويب جديد", icon: "new_tab", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_T"], keys_mac: ["KEY_LEFTMETA", "KEY_T"] },
        { id: "nav_close_tab", label: "إغلاق التبويب", icon: "close_tab", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_W"], keys_mac: ["KEY_LEFTMETA", "KEY_W"] },
        { id: "nav_reopen_tab", label: "استرجاع تبويب", icon: "reopen_tab", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_LEFTSHIFT", "KEY_T"], keys_mac: ["KEY_LEFTMETA", "KEY_LEFTSHIFT", "KEY_T"] },
        { id: "home_dial", label: "الرئيسية", icon: "home", type: "home" },
        { id: "close_hud", label: "إغلاق", icon: "close", type: "close" },
      ],
    },
    creative_design: {
      id: "creative_design",
      name: "التصميم",
      icon: "palette",
      match_patterns: ["*figma*", "*blender*", "*resolve*", "*photoshop*", "*inkscape*"],
      actions: [
        { id: "draw_undo", label: "تراجع", icon: "undo", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_Z"], keys_mac: ["KEY_LEFTMETA", "KEY_Z"] },
        { id: "draw_redo", label: "إعادة", icon: "redo", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_Y"], keys_mac: ["KEY_LEFTMETA", "KEY_LEFTSHIFT", "KEY_Z"] },
        { id: "draw_zoom_in", label: "تكبير", icon: "zoom_in", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_EQUAL"], keys_mac: ["KEY_LEFTMETA", "KEY_EQUAL"] },
        { id: "draw_zoom_out", label: "تصغير", icon: "zoom_out", type: "hotkey", keys: ["KEY_LEFTCTRL", "KEY_MINUS"], keys_mac: ["KEY_LEFTMETA", "KEY_MINUS"] },
        { id: "draw_hand", label: "تحريك", icon: "pan", type: "hotkey", keys: ["KEY_H"] },
        { id: "draw_select", label: "تحديد", icon: "select", type: "hotkey", keys: ["KEY_V"] },
        { id: "home_dial", label: "الرئيسية", icon: "home", type: "home" },
        { id: "close_hud", label: "إغلاق", icon: "close", type: "close" },
      ],
    },
  },
};

export const SYSTEM_ACTION_TEMPLATES: { action: WheelAction; sourceName: string }[] = [
  {
    action: {
      id: "scroll_mode",
      label: "تمرير",
      icon: "scroll",
      type: "mode",
      action: "scroll",
    },
    sourceName: "System Template",
  },
  {
    action: {
      id: "volume_mode",
      label: "الصوت",
      icon: "volume",
      type: "mode",
      action: "volume",
    },
    sourceName: "System Template",
  },
  {
    action: {
      id: "brightness_mode",
      label: "السطوع",
      icon: "brightness",
      type: "mode",
      action: "brightness",
    },
    sourceName: "System Template",
  },
  {
    action: {
      id: "media_playpause",
      label: "تشغيل / إيقاف",
      icon: "playpause",
      type: "key",
      action: "playpause",
    },
    sourceName: "System Template",
  },
  {
    action: {
      id: "media_next",
      label: "التالي",
      icon: "next",
      type: "key",
      action: "next",
    },
    sourceName: "System Template",
  },
  {
    action: {
      id: "media_prev",
      label: "السابق",
      icon: "prev",
      type: "key",
      action: "prev",
    },
    sourceName: "System Template",
  },
  {
    action: {
      id: "mute_toggle",
      label: "كتم",
      icon: "mute",
      type: "mute",
    },
    sourceName: "System Template",
  },
];

export function sanitizeAndMigrateConfig(cfg: ProfilesConfig): ProfilesConfig {
  if (!cfg || !cfg.profiles) return DEFAULT_CONFIG;

  const updatedProfiles = { ...cfg.profiles };

  // 1. Ensure 'default' (System) dial has Scroll Mode
  if (updatedProfiles.default) {
    const prof = { ...updatedProfiles.default };
    const hasScroll = prof.actions.some(
      (a) =>
        a.action === "scroll" ||
        a.id === "scroll_mode" ||
        a.id?.includes("scroll") ||
        a.label?.toUpperCase() === "SCROLL"
    );
    if (!hasScroll) {
      const scrollAction: WheelAction = {
        id: "scroll_mode",
        label: "تمرير",
        icon: "scroll",
        type: "mode",
        action: "scroll",
      };
      const volIdx = prof.actions.findIndex(
        (a) => a.id === "volume_mode" || a.action === "volume"
      );
      const insertIdx = volIdx !== -1 ? volIdx + 1 : 3;
      const newActions = [...prof.actions];
      newActions.splice(insertIdx, 0, scrollAction);
      prof.actions = newActions;
      updatedProfiles.default = prof;
    }
  }

  // 2. Ensure 'browser_nav' (Browser) dial has Scroll Mode
  if (updatedProfiles.browser_nav) {
    const prof = { ...updatedProfiles.browser_nav };
    const hasScroll = prof.actions.some(
      (a) =>
        a.action === "scroll" ||
        a.id === "scroll_mode" ||
        a.id?.includes("scroll") ||
        a.label?.toUpperCase() === "SCROLL"
    );
    if (!hasScroll) {
      const scrollAction: WheelAction = {
        id: "scroll_mode",
        label: "تمرير",
        icon: "scroll",
        type: "mode",
        action: "scroll",
      };
      prof.actions = [scrollAction, ...prof.actions];
      updatedProfiles.browser_nav = prof;
    }
  }

  // 3. Ensure 'code_editor' (Code) dial has Scroll Mode
  if (updatedProfiles.code_editor) {
    const prof = { ...updatedProfiles.code_editor };
    const hasScroll = prof.actions.some(
      (a) =>
        a.action === "scroll" ||
        a.id === "scroll_mode" ||
        a.id?.includes("scroll") ||
        a.label?.toUpperCase() === "SCROLL"
    );
    if (!hasScroll) {
      const scrollAction: WheelAction = {
        id: "scroll_mode",
        label: "تمرير",
        icon: "scroll",
        type: "mode",
        action: "scroll",
      };
      prof.actions = [scrollAction, ...prof.actions];
      updatedProfiles.code_editor = prof;
    }
  }

  // 4. Ensure 'file_manager' (Files) dial has Scroll Mode
  if (updatedProfiles.file_manager) {
    const prof = { ...updatedProfiles.file_manager };
    const hasScroll = prof.actions.some(
      (a) =>
        a.action === "scroll" ||
        a.id === "scroll_mode" ||
        a.id?.includes("scroll") ||
        a.label?.toUpperCase() === "SCROLL"
    );
    if (!hasScroll) {
      const scrollAction: WheelAction = {
        id: "scroll_mode",
        label: "تمرير",
        icon: "scroll",
        type: "mode",
        action: "scroll",
      };
      prof.actions = [scrollAction, ...prof.actions];
      updatedProfiles.file_manager = prof;
    }
  }

  // 4b. Give built-in shortcut slices their macOS form. Only when the user has not changed the
  // PC shortcut: a customized slice has no known Mac equivalent (macOS falls back to Ctrl->Command).
  for (const [profileId, prof] of Object.entries(updatedProfiles)) {
    const defaults = DEFAULT_CONFIG.profiles[profileId];
    if (!defaults) continue;
    prof.actions = prof.actions.map((a) => {
      const def = defaults.actions.find((d) => d.id === a.id);
      const unchanged = def?.keys && a.keys && def.keys.join() === a.keys.join();
      if (unchanged && def.keys_mac) return { ...a, keys_mac: def.keys_mac };
      if (!unchanged && a.keys_mac) {
        const { keys_mac: _drop, ...rest } = a;
        return rest;
      }
      return a;
    });
  }

  // 5. Ensure every profile has HOME and CLOSE dial slices
  for (const prof of Object.values(updatedProfiles)) {
    if (!prof.actions.some((a) => a.id === "home_dial" || a.type === "home")) {
      prof.actions.push({
        id: "home_dial",
        label: "الرئيسية",
        icon: "home",
        type: "home",
      });
    }
    if (!prof.actions.some((a) => a.id === "close_hud" || a.type === "close")) {
      prof.actions.push({
        id: "close_hud",
        label: "إغلاق",
        icon: "close",
        type: "close",
      });
    }
  }

  // Themes renamed in 1.0.0; keep saved configs working.
  const legacyThemes: Record<string, ThemeId> = { nothing_red: "signal_red", cmf_orange: "amber" };
  const savedTheme = cfg.settings?.theme as string | undefined;
  const settings: Record<string, unknown> = { ...cfg.settings };
  if (savedTheme && savedTheme in legacyThemes) settings.theme = legacyThemes[savedTheme];
  // Settings and slice fields that older versions saved but nothing ever read.
  for (const key of ["sensitivity", "haptic_beep", "start_in_tray", "auto_close_seconds", "animation_speed"]) delete settings[key];
  for (const id of Object.keys(updatedProfiles)) {
    const prof = updatedProfiles[id];
    updatedProfiles[id] = {
      ...prof,
      actions: prof.actions.map((a) => {
        const { desc: _legacyHint, ...rest } = a as WheelAction & { desc?: string };
        return rest;
      }),
    };
  }

  return {
    ...cfg,
    settings: settings as unknown as ProfilesConfig["settings"],
    profiles: updatedProfiles,
  };
}
