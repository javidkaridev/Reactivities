import React, { SyntheticEvent, useRef, useState } from 'react';  
import {
  Button,
  Grid,
  GridColumn,
  Item,
  ItemExtra,
  ItemHeader,
  Label,
  List,
  Segment,
} from "semantic-ui-react";
import { Activity } from "../../../layout/models/Activity";
import { useStore } from "../../../stores/Store";

interface props {
  Activities: Activity[];
  DeleteActivity: (id: string) => void;
  submitting: boolean;
}

export default function ActivityList(prop: props) {
  const [target, setTarget] = useState("");
  const { ActivityStore } = useStore();

  function HandleDeleteActivity(
    e: SyntheticEvent<HTMLButtonElement>,
    id: string
  ) {
    setTarget(e.currentTarget.name);
    prop.DeleteActivity(id);
  }
  return (
    <Segment>
      <Item.Group divided>
        {prop.Activities.map((activity) => (
          <Item key={activity.id}>
            <Item.Content>
              <Item.Header as="a">{activity.title}</Item.Header>
              <Item.Meta>{activity.date}</Item.Meta>
              <Item.Description>
                <div> {activity.description}</div>
                <div>
                  {" "}
                  {activity.city}, {activity.venue}
                </div>
              </Item.Description>
              <ItemExtra>
                <Button
                  content="view"
                  onClick={() => {
                    ActivityStore.SelectActivity(activity.id);
                  }}
                  floated="right"
                  color="blue"
                />
                <Button
                  name={activity.id}
                  content="Delete"
                  loading={prop.submitting && target === activity.id}
                  onClick={(e) => {
                    HandleDeleteActivity(e, activity.id);
                  }}
                  floated="right"
                  color="red"
                />
                <Label basic content={activity.category} />
              </ItemExtra>
            </Item.Content>
          </Item>
        ))}
      </Item.Group>
    </Segment>
  );
}
 

