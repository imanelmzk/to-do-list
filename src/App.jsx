import { useState, useRef} from "react";
import "./App.css";

function App() {
  const[todos, setTodos] = useState([]);
  const inputRef = useRef();

  // ************************************ AJOUTER UNE TACHE :
  const handleAddTodo = () => {
    // on récupère la valeur actuelle de l'input:
    const text = inputRef.current.value;

    // on crée le nouvel objet tache (non complété par défaut)
    const newItem = {completed : false, text : text};

    // on met à jour le state en gardant les anciens (...todos) + le nouveau
    setTodos([...todos, newItem]);
    
    // et après on vide l'input pour la prochaine fois:
    inputRef.current.value = "";
  }

  // ************************************* COCHER UNE TACHE:
  const handleItemDone = (index) => {
    // on crée une copie de la liste pour ne pas toucher l'originale
    const newTodos = [...todos];

    // on inverse l'état 'completed" de l'élément spécifique (index)
    newTodos[index].completed =! newTodos[index].completed;

    // on sauvegarde la liste modifié,
    setTodos(newTodos);
  }

  // ************************************* SUPPRIMER UNE TACHE:
  const handleDeleteItem = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  }

  return(
    <div className="App">
      <h1 className="todolist" style={{
        fontFamily: "cursive"
      }}> ⭐ To Do List ⭐</h1>
      <div className="to-do-container">
        <ul>
          {/* ON PARCOURT LE TABLEAU TO-DOS*/}
          {todos.map(({text, completed}, index) => {
              return(
                <div className="item">
                <li key={index}
                  className= {completed ? "done" : ""}
                  onClick={ () => handleItemDone(index)}
                >
                  {text}
                
                </li>
                {/* Bouton poubelle, on passe l'index pour savoir quoi supprimer*/}
                  <span onClick={() => handleDeleteItem(index)} className="trash"> ✔️ </span>
                </div>
              );
            })}
        </ul>
            {/* l'input est lié à inputRef pour qu'on puisse lire sa valeur*/}
            <input ref={inputRef} placeholder="Please Enter you Missions..."/>

            <button onClick={handleAddTodo}>Add To My List</button>


      </div>
    </div>
  );

}
export default App;