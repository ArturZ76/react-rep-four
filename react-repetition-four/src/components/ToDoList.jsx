import { useState } from "react";

export const ToDoList = () => {
  const [items, setItems] = useState([
    { id: 1, text: "Repeat React!", done: false },
    { id: 2, text: "Get a new job!", done: false },
  ]);

  console.log("Rendering with items: ", items);

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      text: "Secure boys future",
      done: false,
    };
    setItems([...items, newItem]);
    // or
    // setItems(items.concat(newItem));
  };

  const deteleItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const toggleDone = (id) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            done: !item.done,
          };
        }
        return item;
      }),
    );
  };

  return (
    <div>
      <h2>ToDo list</h2>
      <ul>
        {items.map((item) => {
          return (
            <li key={item.id}>
              <span
                style={{ textDecoration: item.done ? "line-through" : "none" }}
              >
                {item.text}
              </span>
              <button onClick={() => toggleDone(item.id)}>
                {item.done ? "Undo" : "Done"}
              </button>
              <button onClick={() => deteleItem(item.id)}>Detele item</button>
            </li>
          );
        })}
      </ul>
      <button onClick={addItem}>Add Item </button>
    </div>
  );
};
