/** Small square-wave effects, made on the spot. Nothing to download, nothing to wait for. */
type Note = [frequency: number, seconds: number];

const TUNES = {
    select: [[520, 0.04], [780, 0.05]],
    roll: [[220, 0.04], [260, 0.04], [200, 0.04], [300, 0.04], [240, 0.04], [340, 0.04]],
    success: [[523, 0.08], [659, 0.08], [784, 0.14]],
    fail: [[311, 0.12], [233, 0.2]],
    hurt: [[160, 0.07], [110, 0.14]],
    equip: [[392, 0.05], [587, 0.08]],
    heal: [[440, 0.07], [554, 0.07], [659, 0.12]],
    death: [[330, 0.18], [277, 0.18], [220, 0.18], [165, 0.5]],
    ending: [[392, 0.14], [523, 0.14], [659, 0.14], [784, 0.14], [659, 0.14], [784, 0.4]],
} satisfies Record<string, Note[]>;

export type Sound = keyof typeof TUNES;

const KEY = 'muted';
let context: AudioContext | null = null;

export const isMuted = () => localStorage.getItem(KEY) === '1';
export const setMuted = (muted: boolean) => localStorage.setItem(KEY, muted ? '1' : '0');

export function playSound(name: Sound) {
    if (isMuted()) return;
    try {
        context ??= new AudioContext();
        void context.resume();
        let at = context.currentTime;
        for (const [frequency, seconds] of TUNES[name]) {
            const tone = context.createOscillator();
            const volume = context.createGain();
            tone.type = 'square';
            tone.frequency.value = frequency;
            volume.gain.setValueAtTime(0.05, at);
            volume.gain.exponentialRampToValueAtTime(0.001, at + seconds);
            tone.connect(volume).connect(context.destination);
            tone.start(at);
            tone.stop(at + seconds);
            at += seconds;
        }
    } catch {
        // A browser without audio still gets the whole story.
    }
}
