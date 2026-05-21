import styled from 'styled-components';

export const ManagerContainer = styled.div`
    width: 400px;
    margin: 50px auto;
    padding: 20px;
    border: 2px solid #e83e8c;  
    text-align: center;
    border-radius: 15px;
`;

export const InputWrapper = styled.div`
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
`;

export const StyledInput = styled.input`
    flex: 1;
    padding: 5px;
`;

export const AddButton = styled.button`
    background: blue;
    color: white;
    cursor: pointer;
`;

export const List = styled.ul`
    list-style: none;
    padding: 0;
`;

export const ItemContainer = styled.li`
    display: flex;
    justify-content: space-between;
    border: 1px solid #ccc;
    padding: 10px;
    margin-bottom: 10px;
`;

export const TaskTitle = styled.h3`
    margin: 0;
    text-decoration: ${props => props.$isDone ? 'line-through' : 'none'};
`;

export const ButtonGroup = styled.div`
    display: flex;
    gap: 5px;
`;

export const ActionButton = styled.button`
    cursor: pointer;
    color: white;
    background: ${props => props.$variant === 'delete' ? 'DarkRed' : 'DarkGreen'};
`;