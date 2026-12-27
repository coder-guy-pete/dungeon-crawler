import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <main className="page title-page">
            <div className="title-card">
                <h1>Dungeon Crawler</h1>
                <p>You wake in a cell under Castle Mythrodor with the taste of pennies in your mouth and no name. You hang at dawn.</p>
                <p>Choose your path. Choose what you carry. Try to remember who you were.</p>
                <nav className="row">
                    <Link className="button" to="/signup">New reader</Link>
                    <Link className="button" to="/login">Continue your tale</Link>
                </nav>
            </div>
        </main>
    );
}
