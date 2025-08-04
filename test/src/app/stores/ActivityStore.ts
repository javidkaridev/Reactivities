// کتابخانه مدیریت state
import {
  makeAutoObservable,
  runInAction,
} from "mobx";
import { Activity } from "../layout/models/Activity";
import agent from "../Api/agent";



export default class ActivityStore {
  activities: Activity[] = [];
  SelectedActivity: Activity | undefined = undefined;
  editmode: boolean = false;
  constructor() {
    makeAutoObservable(this);
  }

  Loadactivities = async () => {
    try {
      const activities = await agent.Activities.List();
      runInAction(() => {
        activities.forEach((activity: Activity) => {
          activity.date = activity.date.split("T")[0];
          this.activities.push(activity);
        });
      });
    } catch (error) {
      console.log(error);
    }
  };

  SelectActivity = (id?: string) => {
          this.SelectedActivity=this.activities.find((ac) => ac.id === id);
  };
  CancellSelectedActivity = () => {
    this.SelectedActivity=(undefined);
  };
  OpenForm = (id?: string) => {
    id ? this.SelectActivity(id) : this.CancellSelectedActivity();
    this.editmode=(true);
  };
  CloseForm = () => {
    this.editmode=(false);
  };
}
