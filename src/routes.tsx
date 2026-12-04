import { Navigate, Route, Routes, useSearchParams } from 'react-router-dom'
import App from './App'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import SkillsPage from './pages/SkillsPage'
import ProjectsPage from './pages/ProjectsPage'
import ContactPage from './pages/ContactPage'
import ProjectDetailsPage from './pages/ProjectDetailsPage'
import NotFound from './pages/NotFound'

/** old links: project-details.html?id=foo → /projects/foo */
function LegacyDetails() {
  const [q] = useSearchParams()
  const id = q.get('id')
  return <Navigate to={id ? `/projects/${encodeURIComponent(id)}` : '/projects'} replace />
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<App />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="skills" element={<SkillsPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:id" element={<ProjectDetailsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="index.html" element={<Navigate to="/" replace />} />
        <Route path="about.html" element={<Navigate to="/about" replace />} />
        <Route path="skills.html" element={<Navigate to="/skills" replace />} />
        <Route path="projects.html" element={<Navigate to="/projects" replace />} />
        <Route path="contact.html" element={<Navigate to="/contact" replace />} />
        <Route path="project-details.html" element={<LegacyDetails />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
