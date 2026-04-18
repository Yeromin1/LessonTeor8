import { useDispatch, useSelector } from "react-redux";
import { selectLoading } from "../../redux/tasks/selectors";
import { useEffect } from "react";
import { fetchTasks } from "../../redux/tasks/operations";
import { TaskEditor } from "../../components/TaskEditor/TaskEditor";
import { TaskList } from "../../components/TaskList/TaskList";

export default function TasksPage() {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectLoading);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <>
      <title>Your tasks</title>
      <TaskEditor />
      <div>{isLoading && "Request in progress..."}</div>
      <TaskList />
    </>
  );
}
