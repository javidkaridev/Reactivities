import React from 'react';  
import { observer } from 'mobx-react-lite';

import { Grid, List } from "semantic-ui-react";
import { Activity } from "../../../layout/models/Activity";
import ActivityList from "./ActivityList";
import ActivityDetails from "./ActivityDetails";
import ActivityForm from "../form/ActivityForm";
import { useStore } from "../../../stores/Store";
 
interface props {
  Activities: Activity[];
  CreateOrEditActivity: (activity: Activity) => void;
  DeleteActivity: (id: string) => void;
  submitting: boolean;
}

export default observer(function ActivityDashboard(prop: props) {
  const { ActivityStore } = useStore();

  return (
    <Grid>
      <Grid.Column width={10}>
        <List>
          <ActivityList
            Activities={prop.Activities}
            DeleteActivity={prop.DeleteActivity}
            submitting={prop.submitting}
          />
        </List>
      </Grid.Column>

      <Grid.Column width={6}>
        <List>
          {ActivityStore.SelectedActivity && !ActivityStore.editmode && (
            <ActivityDetails />
          )}
        </List>
        {ActivityStore.editmode && (
          <ActivityForm
            CreateOrEditActivity={prop.CreateOrEditActivity}
            submitting={prop.submitting}
          />
        )}
      </Grid.Column>
    </Grid>
  );
});
