export type TerminalIntroCopy = {
  /** The command typed at the prompt, e.g. "whoami". */
  command: string;
  invitation: string;
};

const CHARACTER_MS = 40;
export const INTRO_FADE_MS = 220;
export const INTRO_BUTTON_STAGGER_MS = 90;
/** Download CV, Contact me, GitHub and LinkedIn appear one after another. */
export const INTRO_ACTION_COUNT = 4;

export function createTerminalIntro(copy: TerminalIntroCopy) {
  const command = Array.from(copy.command);
  const invitation = Array.from(copy.invitation);
  const commandStart = 700;
  // The shell "answers" a beat after the command is typed: the name, then the tagline.
  const nameStart = commandStart + command.length * CHARACTER_MS + 260;
  const taglineStart = nameStart + INTRO_FADE_MS + 60;
  const controlsStart = taglineStart + INTRO_FADE_MS + 80;
  const invitationStart = controlsStart + (INTRO_ACTION_COUNT - 1) * INTRO_BUTTON_STAGGER_MS + INTRO_FADE_MS + 100;
  const duration = invitationStart + invitation.length * CHARACTER_MS;
  return { command, invitation, commandStart, nameStart, taglineStart, controlsStart, invitationStart, duration };
}

export function terminalIntroFrame(intro: ReturnType<typeof createTerminalIntro>, elapsed: number) {
  const count = (start: number) => Math.max(0, Math.floor((elapsed - start) / CHARACTER_MS) + 1);
  return {
    command: intro.command.slice(0, count(intro.commandStart)).join(""),
    nameVisible: elapsed >= intro.nameStart,
    taglineVisible: elapsed >= intro.taglineStart,
    controlsVisible: elapsed >= intro.controlsStart,
    invitation: intro.invitation.slice(0, count(intro.invitationStart)).join(""),
  };
}
