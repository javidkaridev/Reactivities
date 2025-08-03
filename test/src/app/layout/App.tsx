import React, { useEffect, useState } from "react";
import "./Styles.css";
import "semantic-ui-css/semantic.min.css";
import { Activity } from "./models/Activity";
import Navbar from "./Navbar";
import { Container } from "semantic-ui-react";
import ActivityDashboard from "../futures/activity/dashboard/ActivityDashboard";
import agent from "../Api/agent";
import { UseStore } from "../stores/Store";

function App() {
  const { ActivityStore } = UseStore();

  const [activities, setactivities] = useState<Activity[]>([]);
  const [SelectedActivity, setSelectedActivity] = useState<
    Activity | undefined
  >(undefined);
  const [editmode, seteditmode] = useState<boolean>(false);
  const [Submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    // axios.get("https://localhost:7260/api/Activities").then((response) => {
    //   console.log(response.data);
    //   setactivities(response.data);
    // });

    // agent.Activities.List.then((response) => {
    //   response.forEach((activity) => {
    //     activity.date = activity.date.split("T")[0];
    //     activities.push(activity);
    //   });

     // setactivities(response);
     ActivityStore.Loadactivities();
     setactivities(ActivityStore.activities);
   // });
  }, [ActivityStore]);

  function HandleSelectedActivity(id: string) {
    setSelectedActivity(activities.find((ac) => ac.id === id));
  }
  function HandleCancellSelectedActivity() {
    setSelectedActivity(undefined);
  }
  function HandleOpenForm(id: string) {
    id ? HandleSelectedActivity(id) : HandleCancellSelectedActivity();

    seteditmode(true);
  }
  function HandleCloseForm() {
    seteditmode(false);
  }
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
      <Navbar OpenForm={HandleOpenForm} />

      {/* <h2>{ActivityStore.Title}</h2> */}
      
      <Container style={{ marginTop: "7em" }}>
        <ActivityDashboard
          Activities={ActivityStore.activities}
          SelectedActivity={SelectedActivity}
          SelectActivity={HandleSelectedActivity}
          CancellActivity={HandleCancellSelectedActivity}
          OpenForm={HandleOpenForm}
          CloseForm={HandleCloseForm}
          editmode={editmode}
          CreateOrEditActivity={HandleCreateOrEditActivity}
          DeleteActivity={HandleDeleteActivity}
          submitting={Submitting}
        />
      </Container>
    </div>
  );
}

export default App;
function uuid(): string {
  throw new Error("Function not implemented.");
}
