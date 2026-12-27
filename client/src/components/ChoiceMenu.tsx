import { useEffect, useRef } from 'react';
import type { Choice } from '../game/types';

const signed = (n: number) => (n < 0 ? `${n}` : `+${n}`);
const risk = (odds: number) => (odds >= 70 ? 'good' : odds >= 45 ? 'even' : 'bad');

interface Props { choices: Choice[]; busy: boolean; onChoose: (id: string) => void }

export default function ChoiceMenu({ choices, busy, onChoose }: Props) {
    const list = useRef<HTMLOListElement>(null);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.metaKey || e.ctrlKey || e.altKey) return;
            const buttons = [...(list.current?.querySelectorAll<HTMLButtonElement>('button:not([aria-disabled=true])') ?? [])];
            const number = Number(e.key);
            if (number >= 1 && number <= choices.length) {
                const choice = choices[number - 1];
                if (!choice.locked && !busy) onChoose(choice.id);
            } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                if (!buttons.length) return;
                e.preventDefault();
                const now = buttons.indexOf(document.activeElement as HTMLButtonElement);
                const step = e.key === 'ArrowDown' ? 1 : -1;
                buttons[now < 0 ? 0 : (now + step + buttons.length) % buttons.length].focus();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [choices, busy, onChoose]);

    return (
        <ol className="choices" ref={list} aria-label="What do you do?">
            {choices.map((choice, i) => (
                <li key={choice.id}>
                    <button
                        className="choice"
                        aria-disabled={choice.locked !== null || busy}
                        onClick={() => { if (!choice.locked && !busy) onChoose(choice.id); }}
                    >
                        <span className="number" aria-hidden>{i + 1}</span>
                        <span className="words">
                            {choice.text}
                            {choice.locked && <small className="locked">{choice.locked}</small>}
                            {choice.check && (
                                <small>
                                    {choice.check.approach}: d20{' '}
                                    {choice.check.parts.map((p) => `${signed(p.value)} ${p.label}`).join(', ')}
                                    {' '}vs {choice.check.dc}
                                </small>
                            )}
                        </span>
                        {choice.check && <span className={`odds ${risk(choice.check.odds)}`}>{choice.check.odds}%</span>}
                    </button>
                </li>
            ))}
        </ol>
    );
}
