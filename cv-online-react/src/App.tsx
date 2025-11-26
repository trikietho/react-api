import { BrowserRouter, Route, Routes } from 'react-router-dom';
import '../public/scss/style.scss';
import MainLayouts from './layouts/MainLayout';
import PersonalInfo from './pages/personalinfo';
import Skill from './pages/skills';
import Projects from './pages/projects';

function App() {
    return (
        <>
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayouts />}>
                    <Route path="/" element={<PersonalInfo />}></Route>
                    <Route path="/skills" element={<Skill />}></Route>
                    <Route path="/projects" element={<Projects />}></Route>
                </Route>
            </Routes>
        </BrowserRouter>
        </>
    );
}
export default App;