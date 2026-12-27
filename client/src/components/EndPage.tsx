import type { Game } from '../game/types';

interface Props { game: Game; busy: boolean; onTurnBack: () => void; onNewRun: () => void }

/** What follows the last line of a tale, whether it was finished or cut short. */
export default function EndPage({ game, busy, onTurnBack, onNewRun }: Props) {
    if (game.status === 'dead') {
        return (
            <section className="box end">
                <h2>You are dead.</h2>
                <p>But a book can be paged backward.</p>
                <div className="row">
                    <button disabled={busy} onClick={onTurnBack}>Turn back to the start of this chapter</button>
                    <button disabled={busy} onClick={onNewRun}>Begin a new tale</button>
                </div>
            </section>
        );
    }
    if (!game.ending) return null;
    const { endingsFound, totalEndings } = game.record;
    return (
        <section className="box end">
            <h2>The End: {game.ending.title}</h2>
            {game.ending.recap.length > 0 && (
                <>
                    <h3>How you came here</h3>
                    <ol>{game.ending.recap.map((line) => <li key={line}>{line}</li>)}</ol>
                </>
            )}
            <p>Endings found: {endingsFound.length} of {totalEndings}. Memories recovered: {game.hero.memories} of 5.</p>
            <button disabled={busy} onClick={onNewRun}>Begin a new tale</button>
        </section>
    );
}
