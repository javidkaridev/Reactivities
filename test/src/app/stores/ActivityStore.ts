// کتابخانه مدیریت state
import {
  makeAutoObservable,
  makeObservable,
  observable,
  runInAction,
} from "mobx";
import { Activity } from "../layout/models/Activity";
import agent from "../Api/agent";

export default class ActivityStore {
  //   Title = "hello form mobx";
  activities: Activity[] = [];
  SelectedActivity: Activity | null = null;
  editmode: boolean = false;
  constructor() {
    // makeObservable(this, {
    //   Title: observable,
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
}
