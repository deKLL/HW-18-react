import { useState } from "react";
import ToDoList from "./ToDoList";
import { ButtonActionContext } from "./buttonActionContext.js";
import { ManagerContainer, InputWrapper, StyledInput, AddButton } from "./ToDo.styled.js";

function ToDoManager() {
    const [inputValue, setInputValue] = useState("");
    const [tasksList, setTasksList] = useState([]);

    const addTask = () => {
        if (!inputValue.trim()) return;
        const newTask = {
            id: Date.now(),
            title: inputValue,
            isCompleted: false,
        };
        setTasksList((prev) => [...prev, newTask]);
        setInputValue("");
    };

    const completeTask = (id) => {
        setTasksList((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, isCompleted: true } : task
            )
        );
    };

    const deleteTask = (id) => {
        setTasksList((prev) => prev.filter((task) => task.id !== id));
    };

    return (
        <ManagerContainer>
            <h1>To Do Manager</h1>
            <InputWrapper>
                <StyledInput
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
                <AddButton onClick={addTask}>Add</AddButton>
            </InputWrapper>

            <ButtonActionContext.Provider value={{ completeTask, deleteTask }}>
                <ToDoList taskList={tasksList} />
            </ButtonActionContext.Provider>
        </ManagerContainer>
    );
}

export default ToDoManager;