import React, { useRef } from 'react';  
import { Button, Card, Image } from "semantic-ui-react";
import { useStore } from "../../../stores/Store";

 
export default function ActivityDetails() {

    const { ActivityStore } = useStore();

  // if (ActivityStore.SelectedActivity===undefined) {
  //   return;
  // }

  return (
    <Card>
      <Image src={`/assets/CategoryImages/${ActivityStore.SelectedActivity?.category}.jpg`} />
      <Card.Group divided>
        <Card key={ActivityStore.SelectedActivity?.id}>
          <Card.Content>
            <Card.Header>{ActivityStore.SelectedActivity?.title}</Card.Header>
            <Card.Meta>
              <span>{ActivityStore.SelectedActivity?.date}</span>
            </Card.Meta>
            <Card.Description>
              <div> {ActivityStore.SelectedActivity?.description}</div>
            </Card.Description>
            <Card.Meta>{ActivityStore.SelectedActivity?.city}</Card.Meta>
            <Card.Meta>{ActivityStore.SelectedActivity?.venue}</Card.Meta>
          </Card.Content>
          <Card.Content extra>
            <Button.Group widths="2">
              <Button basic content="edit" onClick={()=>{ActivityStore.OpenForm(ActivityStore.SelectedActivity?.id)}} color="blue" />
              <Button basic content="cancell" onClick={ActivityStore.CancellSelectedActivity} color="blue" />
            </Button.Group>
          </Card.Content>
        </Card>
      </Card.Group>
    </Card>
  );
}
