import axios, { AxiosResponse } from "axios";
import { Activity } from "../layout/models/Activity";

axios.defaults.baseURL = "https://localhost:7260/api";

const ResponseBody = <T,>(response: AxiosResponse<T>): T => response.data;

const Requests = {
  get: <T,>(url: string) => axios.get<T>(url).then(ResponseBody),
  post: <T,>(url: string, body: {}) =>
    axios.post<T>(url, body).then(ResponseBody),
  put: <T,>(url: string, body: {}) =>
    axios.put<T>(url, body).then(ResponseBody),
  del: <T,>(url: string) => axios.delete<T>(url).then(ResponseBody),
};

const Activities = {
  List:()=>  Requests.get<Activity[]>(`/Activities`),
  Details:(id:string) => Requests.get<void>(`/Activities/GetById?id=${id}`),
  Create: (Activity:Activity) => Requests.post<void>(`/Activities`,Activity),
  Update: (Activity:Activity) => Requests.put<void>(`/Activities/${Activity.id}`,Activity),
  Delete: (id:string) => Requests.del<void>(`/Activities/Delete?id=${id}`)
};

const agent = {
  Activities,
};

export default agent;