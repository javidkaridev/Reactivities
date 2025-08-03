import React from "react";
import { Grid, GridColumn, List } from "semantic-ui-react";
import { Activity } from "../../../layout/models/Activity";
import ActivityList from "./ActivityList";
import ActivityDetails from "./ActivityDetails";
import ActivityForm from "../form/ActivityForm";

interface props {
  Activities: Activity[];
  SelectedActivity: Activity | undefined;
  SelectActivity: (id: string) => void;
  CancellActivity: () => void;
  editmode: boolean;
  OpenForm: (id: string) => void;
  CloseForm: () => void;
  CreateOrEditActivity: (activity: Activity) => void;
  DeleteActivity: (id: string) => void;
  submitting: boolean;
}
export default function ActivityDashboard(prop: props) {
  return (
    <Grid>
      <Grid.Column width={10}>
        <List>
          <ActivityList
            Activities={prop.Activities}
            SelectActivity={prop.SelectActivity}
            DeleteActivity={prop.DeleteActivity}
           submitting={prop.submitting}

          />
        </List>
      </Grid.Column>

      <Grid.Column width={6}>
        <List>
          {prop.SelectedActivity && (
            <ActivityDetails
              activity={prop.SelectedActivity}
              SelectActivity={prop.SelectActivity}
              CancellActivity={prop.CancellActivity}
              OpenForm={prop.OpenForm}
              CloseForm={prop.CloseForm}
            />
          )}
        </List>
        {prop.editmode &&
         <ActivityForm 
        SelectedActivity={ prop.SelectedActivity}
         CloseForm={prop.CloseForm}
         CreateOrEditActivity={prop.CreateOrEditActivity}
         submitting={prop.submitting}
         />
         }
      </Grid.Column>
    </Grid>
  );
}
