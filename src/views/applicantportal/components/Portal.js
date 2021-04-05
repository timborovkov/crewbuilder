import React, { useState } from "react";
import { Grid, Button } from "@material-ui/core";

import EditProfile from "./EditProfile";
import Chat from "./Chat";

const Portal = (props) => {
  const {
    applicantId,
    password,
    applicant,
    portfolio,
    experience,
    education,
    company,
  } = props;

  const [activeView, setActiveView] = useState("home");

  const PortalContent = (portalContentProps) => {
    switch (portalContentProps.theActiveView) {
      case "home":
        return (
          <div>
            <h1>Welcome, {applicant.name}!</h1>
            <p>
              <b>Application stage:</b> {applicant.stage}
              <br />
              <b>Company:</b> {company.name}
            </p>
          </div>
        );
      case "edit":
        return (
          <div>
            <h1>Edit profile</h1>
            <EditProfile
              password={password}
              applicantId={applicantId}
              applicant={applicant}
              portfolio={portfolio}
              experience={experience}
              education={education}
            />
          </div>
        );
      case "chat":
        return (
          <div>
            <h1>Chat</h1>
            <Chat
              password={password}
              applicantId={applicantId}
              companyId={applicant.company}
              company={company}
              applicant={applicant}
            />
          </div>
        );
      case "contracts":
        return <h1>Contracts</h1>;
      default:
        return;
    }
  };

  return (
    <div>
      <Grid
        container
        spacing={3}
        style={{
          maxWidth: 1200,
          marginLeft: "auto",
          marginRight: "auto",
          paddingTop: 100,
        }}
      >
        <Grid item xs={12}>
          <Button variant="contained" onClick={() => setActiveView("home")}>
            Home
          </Button>
          <Button
            variant="contained"
            onClick={() => setActiveView("edit")}
            style={{ marginLeft: 10 }}
          >
            Edit
          </Button>
          <Button
            variant="contained"
            onClick={() => setActiveView("chat")}
            style={{ marginLeft: 10 }}
          >
            Chat
          </Button>
          <Button
            variant="contained"
            onClick={() => setActiveView("contracts")}
            style={{ marginLeft: 10 }}
          >
            Contracts
          </Button>
          <Button
            variant="contained"
            href={applicant.cv_url}
            target="_blank"
            style={{ marginLeft: 10 }}
          >
            View CV
          </Button>
        </Grid>
        <Grid item xs={12}>
          <PortalContent theActiveView={activeView} />
        </Grid>
      </Grid>
    </div>
  );
};

export default Portal;
