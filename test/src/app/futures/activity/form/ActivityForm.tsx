import {
  Button,
  Card,
  Form,
  FormInput,
  FormTextArea,
  Segment,
} from "semantic-ui-react";
import { ChangeEvent, useState } from "react";
import { Activity } from "../../../layout/models/Activity";

interface props {
  SelectedActivity: Activity | undefined;
  CloseForm: () => void;
  CreateOrEditActivity: (activity: Activity) => void;
  submitting: boolean;
}
export default function ActivityForm(props: props) {
  const InitActivity = props.SelectedActivity ?? {
    id: "",
    title: "",
    date: "",
    category: "",
    city: "",
    venue: "",
    description: "",
  };
  const [Activity, setActivity] = useState<Activity>(InitActivity);

  function HandleSubmitForm() {
    console.log(Activity);
    props.CreateOrEditActivity(Activity);
  }

  function HandleInputChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setActivity({ ...Activity, [name]: value });
  }

  return (
    <Segment clearing>
      <Form onSubmit={HandleSubmitForm} autoComplete="off">
        <FormInput
          placeholder="title"
          name="title"
          value={Activity.title}
          onChange={HandleInputChange}
        ></FormInput>
        <FormTextArea
          placeholder="description"
          name="description"
          value={Activity.description}
          onChange={HandleInputChange}
        ></FormTextArea>
        <FormInput
          type="date"
          placeholder="date"
          name="date"
          value={Activity.date}
          onChange={HandleInputChange}
        ></FormInput>
        <FormInput
          placeholder="category"
          name="category"
          value={Activity.category}
          onChange={HandleInputChange}
        ></FormInput>
        <FormInput
          placeholder="city"
          name="city"
          value={Activity.city}
          onChange={HandleInputChange}
        ></FormInput>
        <FormInput
          placeholder="venue"
          name="venue"
          value={Activity.venue}
          onChange={HandleInputChange}
        ></FormInput>
        <Button
          loading={props.submitting}
          floated="right"
          type="submit"
          content="submit"
          positive
        ></Button>
        <Button
          floated="right"
          type="button"
          content="cancell"
          onClick={props.CloseForm}
          negative
        ></Button>
      </Form>
    </Segment>
  );
}
