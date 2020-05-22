// the main routes of our app are defined here using react-router
// https://reacttraining.com/react-router/web/example/basic

import React from 'react'
import { Switch, Route } from 'react-router-dom'

import Home from './home/Home'
import MyCompany from './company/MyCompany'
import Projects from './projects/Projects'
import ViewProject from './projects/ViewProject'
import CreateProject from './projects/CreateProject'

import ComingSoon from './comingsoon/ComingSoon'

import PostNew from './posts/PostNew'
import Account from './account/Account'
import PostEdit from './posts/PostEdit'
import Post from './posts/Post'
import Error from './misc/Error'

const Routes = () => (
  <Switch>
    <Route exact path="/" component={Home} />
    <Route exact path="/projects"component={Projects} />
    <Route exact path="/projects/new"component={CreateProject} />
    <Route exact path="/projects/:projectId"component={ViewProject} />
    <Route exact path="/mycompany"component={MyCompany} />

    <Route exact path="/applicants"component={ComingSoon} />
    <Route exact path="/landingpages"component={ComingSoon} />
    <Route exact path="/openpositions"component={ComingSoon} />
    <Route exact path="/promote"component={ComingSoon} />

    <Route path="/new" component={PostNew} />
    <Route path="/account" component={Account} />
    <Route path="/:slug/edit" component={PostEdit} />
    <Route path="/:slug" component={Post} />
    <Route component={Error} />
  </Switch>
)

export default Routes
