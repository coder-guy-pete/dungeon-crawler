import { useEffect, useRef, useState } from 'react';
import type { Roll } from '../game/types';
import { playSound } from '../game/sound';
import { calm } from '../game/motion';

interface Props {
    roll: Roll;
    luck: number;
    /** The roll failed, but Luck could still change it. */
    awaitingLuck: boolean;
    busy: boolean;
    onLuck: (spend: boolean) => void;
    onContinue: () => void;
}

/** Mount with a new key for each roll. */
export default function DiceRoll({ roll, luck, awaitingLuck, busy, onLuck, onContinue }: Props) {
    const [face, setFace] = useState<number | null>(null);
    const landed = face === roll.die;
    const first = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        let spins = calm() ? 0 : 10;
        playSound('roll');
        const timer = setInterval(() => {
            if (spins-- > 0) {
                // Never show the real result early.
                setFace(((roll.die + spins * 7) % 20) + 1 === roll.die ? null : ((roll.die + spins * 7) % 20) + 1);
                return;
            }
            clearInterval(timer);
            setFace(roll.die);
            playSound(roll.success ? 'success' : 'fail');
        }, 80);
        return () => clearInterval(timer);
    }, [roll]);

    useEffect(() => { if (landed) first.current?.focus(); }, [landed]);

    const verdict = roll.die === 20 ? 'Perfect!' : roll.die === 1 ? 'Disaster!' : roll.success ? 'Success' : 'Failure';

    return (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={`${roll.approach} roll`}>
            <div className="box dice">
                <h2>{roll.lucky ? 'Luck!' : roll.approach}</h2>
                <div className={`d20 ${landed ? (roll.success ? 'good' : 'bad') : 'rolling'}`} aria-hidden>
                    <span>{face ?? '?'}</span>
                </div>
                <div aria-live="polite" className="result">
                    {landed && (
                        <>
                            <p>{roll.die} {roll.bonus < 0 ? '−' : '+'} {Math.abs(roll.bonus)} = {roll.total} against {roll.dc}</p>
                            <p className={`verdict ${roll.success ? 'good' : 'bad'}`}>{verdict}</p>
                            {roll.broke && <p>Your {roll.broke} breaks.</p>}
                        </>
                    )}
                </div>
                {landed && (awaitingLuck ? (
                    <div className="row">
                        <button ref={first} disabled={busy} onClick={() => onLuck(true)}>Spend 1 Luck, roll again ({luck} left)</button>
                        <button disabled={busy} onClick={() => onLuck(false)}>Accept it</button>
                    </div>
                ) : (
                    <button ref={first} onClick={onContinue}>Continue</button>
                ))}
            </div>
        </div>
    );
}
