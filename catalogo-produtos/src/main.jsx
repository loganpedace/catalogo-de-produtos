// Arquivo principal
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/index.scss'

// Cria uma "raiz" (root) na página, onde vai ser renderizado o React
const root = document.getElementById('root')

createRoot(root).render(<App />)
