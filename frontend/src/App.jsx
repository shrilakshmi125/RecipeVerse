import { useEffect, useState } from 'react';
import { BookOpen, ChevronDown, CircleUserRound, Menu, Plus, UtensilsCrossed, X } from 'lucide-react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { api } from './api.js';
import AuthModal from './components/AuthModal.jsx';
import Home from './pages/Home.jsx';
import RecipeDetail from './pages/RecipeDetail.jsx';
import RecipeForm from './pages/RecipeForm.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Profile from './pages/Profile.jsx';
import IndianKitchen from './pages/IndianKitchen.jsx';
import DessertKitchen from './pages/DessertKitchen.jsx';

function clearLegacyAuthToken() {
  try {
    window.localStorage.removeItem('recipeverse-token');
  } catch (error) {
    console.warn('Could not clear the legacy RecipeVerse token from local storage.', error);
  }
}

function Header({ user, onSignIn, onSignOut }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setMenuOpen(false), [location.pathname]);

  function privateLink(event) {
    if (!user) {
      event.preventDefault();
      onSignIn();
    }
  }

  return <header className="site-header">
    <div className="header-inner">
      <Link to="/" className="brand" aria-label="RecipeVerse home"><span className="brand-mark"><UtensilsCrossed size={19} /></span><span>recipe<span className="brand-accent">verse</span><small>GOOD FOOD, GOOD COMPANY</small></span></Link>
      <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`}>
        <NavLink to="/" end>Discover</NavLink>
        <NavLink to="/indian">Indian food</NavLink>
        <NavLink to="/desserts">Desserts</NavLink>
        <Link to="/submit" onClick={(event) => privateLink(event)}>Share a recipe <Plus size={14} /></Link>
        {user ? <>
          <Link to="/dashboard" className="nav-dashboard"><BookOpen size={15} /> My kitchen</Link>
          <div className="account-menu"><button type="button" className="account-trigger"><span className="avatar avatar-small">{user.name.charAt(0)}</span><ChevronDown size={14} /></button><div className="account-popover"><Link to="/dashboard"><BookOpen size={15} /> My kitchen</Link><Link to={`/people/${user.id}`}><CircleUserRound size={15} /> My profile</Link><button type="button" onClick={onSignOut}>Sign out</button></div></div>
        </> : <button className="button button-dark nav-signin" onClick={onSignIn}>Sign in <span>↗</span></button>}
      </nav>
    </div>
  </header>;
}

function SignInPrompt({ onSignIn }) {
  return <div className="signin-prompt"><span className="eyebrow">A PLACE AT THE TABLE</span><h2>Sign in to make it yours.</h2><p>Create an account to share recipes, save favorites and keep your kitchen close.</p><button className="button button-primary" onClick={onSignIn}>Sign in or join <span>↗</span></button></div>;
}

function AppLayout() {
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [isChecking, setIsChecking] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    clearLegacyAuthToken();
    api('/auth/me').then(({ user: current }) => { if (active) setUser(current); })
      .catch((error) => {
        if (!active) return;
        setUser(null);
        if (error.status !== 401) setToast({ message: error.message, type: 'error' });
      })
      .finally(() => { if (active) setIsChecking(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  function notify(message, type = 'success') { setToast({ message, type }); }
  function requireSignIn() { setAuthOpen(true); }
  async function signOut() {
    try {
      await api('/auth/logout', { method: 'POST' });
      setUser(null);
      notify('You have signed out.');
      navigate('/');
    } catch (error) {
      notify(error.message, 'error');
    }
  }
  const protectedPage = (page) => user ? page : <SignInPrompt onSignIn={requireSignIn} />;

  if (isChecking) return <div className="app-loading">RecipeVerse<span>Setting the table…</span></div>;
  return <>
    <Header user={user} onSignIn={requireSignIn} onSignOut={signOut} />
    <Routes>
      <Route path="/" element={<Home user={user} requireSignIn={requireSignIn} notify={notify} />} />
      <Route path="/indian" element={<IndianKitchen user={user} requireSignIn={requireSignIn} notify={notify} />} />
      <Route path="/desserts" element={<DessertKitchen user={user} requireSignIn={requireSignIn} notify={notify} />} />
      <Route path="/recipes/:id" element={<RecipeDetail key={location.pathname} user={user} requireSignIn={requireSignIn} notify={notify} />} />
      <Route path="/submit" element={protectedPage(<RecipeForm key="new" notify={notify} />)} />
      <Route path="/recipes/:id/edit" element={protectedPage(<RecipeForm key={location.pathname} notify={notify} />)} />
      <Route path="/dashboard" element={protectedPage(<Dashboard user={user} requireSignIn={requireSignIn} notify={notify} />)} />
      <Route path="/people/:id" element={<Profile key={location.pathname} />} />
      <Route path="*" element={<main className="empty-state page-wrap"><span>🍽️</span><h2>This table is still being set.</h2><Link to="/" className="text-link">Back to the recipes</Link></main>} />
    </Routes>
    <footer className="site-footer"><Link to="/" className="footer-brand">recipe<span>verse</span></Link><p>Recipes worth gathering for.</p><span>Made for good food & good company <span className="footer-flower">✳</span></span></footer>
    {authOpen && <AuthModal onClose={() => setAuthOpen(false)} onSuccess={(currentUser) => { setUser(currentUser); setAuthOpen(false); notify(`Welcome to the table, ${currentUser.name.split(' ')[0]}!`); }} />}
    {toast && <div className={`toast toast-${toast.type}`} role="status">{toast.message}</div>}
  </>;
}

export default function App() {
  return <BrowserRouter><AppLayout /></BrowserRouter>;
}
