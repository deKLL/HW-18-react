import { useContext } from "react";
import { ButtonActionContext } from "./buttonActionContext";
import { ItemContainer, TaskTitle, ButtonGroup, ActionButton } from "./ToDo.styled";

function ToDoItem({ title, id, isCompleted }) {
    const { completeTask, deleteTask } = useContext(ButtonActionContext);

    return (
        <ItemContainer>
            <TaskTitle $isDone={isCompleted}>{title}</TaskTitle>
            <ButtonGroup>
                <ActionButton onClick={() => completeTask(id)}>
                    Complete
                </ActionButton>
                <ActionButton $variant="delete" onClick={() => deleteTask(id)}>
                    Delete
                </ActionButton>
            </ButtonGroup>
        </ItemContainer>
    );
}

export default ToDoItem;