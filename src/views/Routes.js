import React from 'react'
import { Switch, Route } from 'react-router-dom'

import Home from './home/Home'

import MyCompany from './company/MyCompany'
import EditEmailtemplates from './company/emailtemplates/EditEmailtemplates'

import Projects from './projects/Projects'
import ViewProject from './projects/ViewProject'
import CreateProject from './projects/CreateProject'
import EditProject from './projects/EditProject'

import Account from './account/Account'

import OpenPositions from './openpositions/OpenPositions'
import CreateOpenPositions from './openpositions/CreateOpenPositions'
import ViewOpenPositions from './openpositions/ViewOpenPositions'
import EditOpenPositions from './openpositions/EditOpenPositions'

import Applicants from './applicants/Applicants'
import ViewApplicant from './applicants/ViewApplicant'
import EditApplicant from './applicants/EditApplicant'
import AddApplicant from './applicants/AddApplicant'
import GenerateCV from './applicants/generateCV/GenerateCV'
import Chat from './applicants/Chat'

import LandingPage from './landingpage/LandingPage'

import ComingSoon from './comingsoon/ComingSoon'

import Error from './misc/Error'

const Routes = () => (
  <Switch>

    <Route exact path="/" component={Home} />

    <Route exact path="/projects" component={Projects} />
    <Route exact path="/projects/new" component={CreateProject} />
    <Route exact path="/projects/:projectId"component={ViewProject} />
    <Route exact path="/projects/:projectId/edit"component={EditProject} />

    <Route exact path="/mycompany" component={MyCompany} />
    <Route exact path="/mycompany/emailtemplates" component={EditEmailtemplates} />

    <Route exact path="/openpositions"component={OpenPositions} />
    <Route exact path="/openpositions/new" component={CreateOpenPositions} />
    <Route exact path="/openpositions/:positionId"component={ViewOpenPositions} />
    <Route exact path="/openpositions/:positionId/edit"component={EditOpenPositions} />

    <Route exact path="/applicants" component={Applicants} />
    <Route exact path="/applicants/new" component={AddApplicant} />
    <Route exact path="/applicants/:applicantId"component={ViewApplicant} />
    <Route exact path="/applicants/:applicantId/edit"component={EditApplicant} />
    <Route exact path="/applicants/:applicantId/cv"component={GenerateCV} />
    <Route exact path="/applicants/:applicantId/chat"component={Chat} />

    <Route exact path="/landingpage" component={LandingPage} />

    <Route exact path="/promote" component={ComingSoon} />
    <Route path="/account" component={Account} />

    <Route component={Error} />

  </Switch>
)

export default Routes
