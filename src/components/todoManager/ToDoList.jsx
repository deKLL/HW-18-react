import ToDoItem from "./ToDoItem";
import { List } from "./ToDo.styled";

function ToDoList({ taskList }) {
    return (
        <List>
            {taskList.map((task) => (
                <ToDoItem
                    key={task.id}
                    title={task.title}
                    id={task.id}
                    isCompleted={task.isCompleted} // Передаємо цей пропс!
                />
            ))}
        </List>
    );
}

export default ToDoList;