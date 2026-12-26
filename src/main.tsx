import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root')!;
const prerenderedPath = root.dataset.prerenderedPath;
const hashPath = window.location.hash.replace(/^#/, '');
const currentPath = hashPath || window.location.pathname;

if (prerenderedPath === currentPath) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
