import { Button, Card, Image } from "semantic-ui-react";
import { Activity } from "../../../layout/models/Activity";

interface props {
  activity: Activity;
  SelectActivity:(id:string)=>void;
    CancellActivity: () => void;
  OpenForm: (id:string) =>void;
  CloseForm: () => void;

}
export default function ActivityDetails(prop: props) {
  return (
    <Card>
      {/* <Image src={`/assets/CategoryImages/${prop.activity.category}.jpg`} /> */}
      <Card.Group divided>
        <Card key={prop.activity.id}>
          <Card.Content>
            <Card.Header>{prop.activity.title}</Card.Header>
            <Card.Meta>
              <span>{prop.activity.date}</span>
            </Card.Meta>
            <Card.Description>
              <div> {prop.activity.description}</div>
            </Card.Description>
            <Card.Meta>{prop.activity.city}</Card.Meta>
            <Card.Meta>{prop.activity.venue}</Card.Meta>
          </Card.Content>
          <Card.Content extra>
            <Button.Group widths="2">
              <Button basic content="edit" onClick={()=>{prop.OpenForm(prop.activity.id)}} color="blue" />
              <Button basic content="cancell" onClick={prop.CancellActivity} color="blue" />
            </Button.Group>
          </Card.Content>
        </Card>
      </Card.Group>
    </Card>
  );
}
