import { useEffect, useState } from 'react';
import { calm } from '../game/motion';

interface Props { note: string | null; text: string[]; onDone: () => void }

/** Types the page out. Mount with a new key for each page. */
export default function TextBox({ note, text, onDone }: Props) {
    const total = text.join('').length;
    const [shown, setShown] = useState(() => (calm() ? total : 0));
    const done = shown >= total;

    useEffect(() => {
        if (done) {
            onDone();
            return;
        }
        const timer = setInterval(() => setShown((n) => Math.min(total, n + 3)), 20);
        return () => clearInterval(timer);
        // onDone is only a signal; a new function should not restart the typing.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [done, total]);

    useEffect(() => {
        const skip = (e: KeyboardEvent) => {
            if (done || (e.key !== 'Enter' && e.key !== ' ')) return;
            if ((e.target as HTMLElement).closest('button')) return;
            e.preventDefault();
            setShown(total);
        };
        window.addEventListener('keydown', skip);
        return () => window.removeEventListener('keydown', skip);
    }, [done, total]);

    let before = 0;
    return (
        <section className="box text" onClick={() => setShown(total)}>
            <div className="sr-only" aria-live="polite">{[note, ...text].filter(Boolean).join(' ')}</div>
            <div aria-hidden>
                {note && <p className="note">{note}</p>}
                {text.map((paragraph) => {
                    const visible = Math.max(0, Math.min(paragraph.length, shown - before));
                    before += paragraph.length;
                    return (
                        <p key={paragraph}>
                            {paragraph.slice(0, visible)}
                            <span className="unwritten">{paragraph.slice(visible)}</span>
                        </p>
                    );
                })}
                {!done && <span className="skip">click to skip</span>}
            </div>
        </section>
    );
}
