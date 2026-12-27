import { ApolloProvider } from '@apollo/client';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './utils/auth';
import client from './utils/apolloClient';
import Home from './pages/Home';
import Game from './pages/Game';
import Login from './pages/Login';
import Signup from './pages/Signup';

export default function App() {
    const { loggedIn } = useAuth();
    return (
        <ApolloProvider client={client}>
            <Router>
                <Routes>
                    <Route path="/" element={loggedIn ? <Game /> : <Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Router>
        </ApolloProvider>
    );
}
