import React, { useState, useEffect } from 'react';

import logo from './logo.svg';
import './App.css';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import Login from './Components/Login/Login';
import Pagedacceuille from './Components/Login/Pagedacceuille';
import ResetPasswordConfirm from './Components/Login/ResetPassword';
import ForgotPassword from './Components/Login/ForgotPassword';

import { AdminLayout } from './Layouts/AdminLayout';
import { VicePresidentLayout } from './Layouts/VicePresidentLayout';
import { DirecteurCentraleLayout } from './Layouts/DirecteurCentraleLayout';
import { AssistantDirecteurCentraleLayout } from './Layouts/AssistantDirecteurCentraleLayout';
import { DirecteurDirectionLayout } from './Layouts/DirecteurDirectionLayout';
import { ResponsableDepartementLayout } from './Layouts/ResponsableDepartementLayout';
import { DirecteurDirectionActiviteLayout } from './Layouts/DirecteurDirectionActiviteLayout';
import { DirecteurDivisionActiviteLayout } from './Layouts/DirecteurDivisionActiviteLayout';
import { ResponsableDirectionDivisionLayout } from './Layouts/ResponsableDirectionDivisionLayout';
import { ResponsableDepartementDivisionLayout } from './Layouts/ResponsableDepartementDivisionLayout';
import { AgentLayout } from './Layouts/AgentLayout';

// Import your page components (create these files)
import DirectionsCentrales from './pages/admin/DirectionsCentrales';
import Activites from './pages/admin/Activites';
import UsersListe from "./Components/admin/Components/utilisateurs/UsersListe";
import Affectations from './Components/admin/Components/Affectation';
import DepartementAffectations from './Components/directeurdirection/DepartementAffectations';
import AffectationVicePresident from './Components/admin/Components/VicePresident/AffectationVicePresident';

// Add other page imports as needed


const router = createBrowserRouter([
  // {
  //   path: '/',
  //   element: <Navigate to="/login" replace />
  // },
   {
    path: '/',
    element: <Navigate to="/accueil" replace />
  },
  {
    path: '/accueil',
    element: <Pagedacceuille />
  },
   {
    path: '/mot-de-passe-oublie',
    element: <ForgotPassword />
  },
  {
    path: '/reset-password/:uid/:token',
    element: <ResetPasswordConfirm />
  },
  
  {
    path: '/login',
    element: <Login />
  },
 
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <div></div>},
      { path: "directions-centrales", element: <DirectionsCentrales /> },
      { path: "activites", element: <Activites /> },
      { path: "utilisateurs", element: <UsersListe /> },
      { path: "affectation", element: <Affectations /> },


    
    ]
  },
  {
    path: "/vice-president",
    element: <VicePresidentLayout />,
    children: [
      { index: true, element: <div>dashboard</div> },
      { path: "directions-centrales", element: <DirectionsCentrales /> },
      { path: "activites", element: <Activites /> },
            { path: "affectation", element: <AffectationVicePresident /> },


    ]
  },
  {
    path: "/directeur-centrale",
    element: <DirecteurCentraleLayout />,
    children: [
      { index: true, element: <div>dashboard</div> },
      { path: "directions-centrales", element: <DirectionsCentrales /> },
      { path: "activites", element: <Activites /> },

    ]
  },
  {
    path: "/assistant-directeur-centrale",
    element: <AssistantDirecteurCentraleLayout />,
    children: [
      { index: true, element: <div>dashboard</div> },
      { path: "directions-centrales", element: <DirectionsCentrales /> },
      { path: "activites", element: <Activites /> },
    ]
  },
  {
    path: "/directeur-direction",
    element: <DirecteurDirectionLayout />,
    children: [
      { index: true, element: <div>dashboard</div>},
      { path: "affectationdep", element: <DepartementAffectations /> },

    ]
  },
  {
    path: "/responsable-departement",
    element: <ResponsableDepartementLayout />,
    children: [
      { index: true, element: <div>dashboard</div>},
      { path: "activites", element: <Activites /> },
    ]
  },
  {
    path: "/directeur-direction-activite",
    element: <DirecteurDirectionActiviteLayout />,
    children: [
      { index: true, element:<div>dashboard</div>},
      { path: "activites", element: <Activites /> },
    ]
  },
  {
    path: "/directeur-division-activite",
    element: <DirecteurDivisionActiviteLayout />,
    children: [
      { index: true, element: <div>dashboard</div> },
    ]
  },
  {
    path: "/responsable-direction-division",
    element: <ResponsableDirectionDivisionLayout />,
    children: [
      { index: true, element: <div>dashboard</div> },
    ]
  },
  {
    path: "/responsable-departement-division",
    element: <ResponsableDepartementDivisionLayout />,
    children: [
      { index: true, element: <div>dashboard</div> },
    ]
  },
  {
    path: "/agent",
    element: <AgentLayout />,
    children: [
      { index: true, element: <div>dashboard</div> },
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;