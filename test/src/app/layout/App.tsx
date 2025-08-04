import React, { useEffect, useState } from "react";
import "./Styles.css";
import "semantic-ui-css/semantic.min.css";
import { Activity } from "./models/Activity";
import Navbar from "./Navbar";
import { Container } from "semantic-ui-react";
import ActivityDashboard from "../futures/activity/dashboard/ActivityDashboard";
import agent from "../Api/agent";
import { useStore } from "../stores/Store";
import { v4 as uuid } from "uuid";
 
function App() {
  const { ActivityStore } = useStore();

  const [activities, setactivities] = useState<Activity[]>([]);
  const [SelectedActivity, setSelectedActivity] = useState<
    Activity | undefined
  >(undefined);
  const [editmode, seteditmode] = useState<boolean>(false);
  const [Submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    ActivityStore.Loadactivities();
   }, [ActivityStore]);

  function HandleCreateOrEditActivity(activity: Activity) {
    setSubmitting(true);
    if (activity.id) {
      // edit
      agent.Activities.Update(activity).then(() => {
        setactivities([
          ...activities.filter((a) => a.id !== activity.id),
          activity,
        ]);
        seteditmode(false);
        setSelectedActivity(activity);
        setSubmitting(false);
      });
    } else {
      // create
      activity.id = uuid();
      agent.Activities.Create(activity).then(() => {
        setactivities([...activities, activity]);
        setSelectedActivity(activity);
        seteditmode(false);
        setSubmitting(false);
      });
    }
  }
  function HandleDeleteActivity(id: string) {
      agent.Activities.Delete(id).then(() => {
        setactivities([...activities.filter((a) => a.id !== id)]);

        setSubmitting(false);
      });
  }
  return (
    <div>
      {/* <Navbar OpenForm={HandleOpenForm} /> */}
      <Navbar />

      {/* <h2>{ActivityStore.Title}</h2> */}

      <Container style={{ marginTop: "7em" }}>
        <ActivityDashboard
          Activities={ActivityStore.activities}
          CreateOrEditActivity={HandleCreateOrEditActivity}
          DeleteActivity={HandleDeleteActivity}
          submitting={Submitting}
        />
      </Container>
    </div>
  );
}

export default App;
 

 
