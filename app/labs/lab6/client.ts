import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const LAB6_API = `${HTTP_SERVER}/lab6`;
const USERS_API = `${HTTP_SERVER}/api/users`;
const axiosWithCredentials = axios.create({ withCredentials: true });
export type LabStatus = {
  mongo: boolean;
  connected: boolean;
  database: string | null;
  connectionString: string;
  note?: string;
};
export type Todo = {
  _id: string;
  title: string;
  completed: boolean;
};
export type LabUser = {
  _id: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  role?: string;
  email?: string;
};
export const fetchStatus = async () => {
  const { data } = await axios.get<LabStatus>(`${LAB6_API}/status`);
  return data;
};
export const findAllTodos = async () => {
  const { data } = await axios.get<Todo[]>(`${LAB6_API}/todos`);
  return data;
};
export const findCompletedTodos = async () => {
  const { data } = await axios.get<Todo[]>(`${LAB6_API}/todos?completed=true`);
  return data;
};
export const createTodo = async (title: string) => {
  const { data } = await axios.post<Todo>(`${LAB6_API}/todos`, {
    title,
    completed: false,
  });
  return data;
};
export const updateTodo = async (todo: Todo) => {
  const { data } = await axios.put<Todo>(`${LAB6_API}/todos/${todo._id}`, todo);
  return data;
};
export const deleteTodo = async (todoId: string) => {
  await axios.delete(`${LAB6_API}/todos/${todoId}`);
};
export const findUsers = async (role: string, name: string) => {
  const params = role ? { role } : name ? { name } : {};
  const { data } = await axiosWithCredentials.get<LabUser[]>(USERS_API, {
    params,
  });
  return data;
};
export const createUser = async (user: Omit<LabUser, "_id"> & { password: string }) => {
  const { data } = await axiosWithCredentials.post<LabUser>(USERS_API, user);
  return data;
};