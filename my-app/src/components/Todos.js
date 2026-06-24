import React from 'react';
import TodoItem from './todoitem';

export default function Todos(props) {

  return (
    <div className="container my-4">

      <h2 className="mb-4">
        📋 My Tasks
      </h2>

      {
        props.todos.length === 0 ?

          <div className="alert alert-info">
            No Tasks Available
          </div>

          :

          props.todos.map((todo) => (
            <TodoItem
              key={todo.sno}
              todo={todo}
              onDelete={props.onDelete}
            />
          ))
      }

    </div>
  );
}