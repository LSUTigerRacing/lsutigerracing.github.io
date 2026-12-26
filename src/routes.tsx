import { lazy, Suspense, useEffect } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { Navbar } from "./components/Navbar.tsx"
import Footer from "./components/Footer"
// Home ships with the main bundle because most visits start there. Every other page is its own file.
import Home from './pages/Home'

type LoadPage = () => Promise<{ default: React.ComponentType }>;
const pageLoaders: LoadPage[] = [];

const page = (load: LoadPage) => {
    pageLoaders.push(load);
    return lazy(() => load().catch((error) => {
        // A deploy renames the page files, so a tab left open from before it can't find them.
        // Reloading picks up the new names. At most once per 10s, so it can't get stuck reloading.
        if (Date.now() - Number(sessionStorage.getItem('reloadedAt')) < 10000) throw error;
        sessionStorage.setItem('reloadedAt', String(Date.now()));
        window.location.reload();
        return new Promise<never>(() => {}); // show nothing new while the reload happens
    }));
};

// Public pages
const Team = page(() => import('./pages/Team'))
const Join = page(() => import('./pages/Join'))
const Sponsor = page(() => import('./pages/Sponsor'))
const Cars = page(() => import('./pages/Cars'))
const CarPage = page(() => import('./pages/CarPage'))

const Chassis = page(() => import('./pages/System-Pages/Chassis'))
const Powertrain = page(() => import('./pages/System-Pages/Powertrain'))
const Business = page(() => import('./pages/System-Pages/Business'))
const PublicRelations = page(() => import('./pages/System-Pages/PublicRelations'))
const Software = page(() => import('./pages/System-Pages/Software'))

export const AppRoutes = () => {    
    // Once the first page has settled, fetch the code for the others (about 35 KB) so links open instantly.
    useEffect(() => {
        const timer = setTimeout(() => pageLoaders.forEach((load) => load().catch(() => {})), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <Navbar />
            {/* the footer waits with the page, so it never shows on its own at the top */}
            <Suspense>
                <Routes>
                    {/* public pages */}
                    <Route path="/" element={<Home />} />
                    <Route path="/team" element={<Team />} />
                    <Route path="/cars" element={<Cars />}/> 
                    <Route path="/cars/:year" element={<CarPage />}/> 

                    <Route path="/sponsor" element={<Sponsor />} />
                    <Route path="/join" element={<Join />}/> 

                    {/* subpages */}
                    <Route path="/join/chassis" element={<Chassis />}/>
                    <Route path="/join/powertrain" element={<Powertrain />}/>
                    <Route path="/join/business" element={<Business />}/>
                    <Route path="/join/public-relations" element={<PublicRelations />}/>
                    <Route path="/join/software" element={<Software />}/>

                    {/* the else statement (wow) */}
                    <Route path="*" element={<Navigate to="/" replace/>}/>
                </Routes>
                <Footer/>
            </Suspense>
        </>
    )
}
