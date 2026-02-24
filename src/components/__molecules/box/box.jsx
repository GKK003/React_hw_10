import Image from "../../__atoms/image/image";
import Plus from "../../../assets/plus.png";
import Check from "../../../assets/check.png";
import Delete from "../../../assets/trashcan.png";
import { useState } from "react";

function Box() {
  const time = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const [value, setValue] = useState("");
  const [notes, setNotes] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (value.trim() === "") return;

    setNotes([...notes, { text: value, checked: false }]);
    setValue("");
  };

  const toggleCheck = (index) => {
    const newNotes = [...notes];
    newNotes[index].checked = !newNotes[index].checked;
    setNotes(newNotes);
  };

  const handleDelete = (indexToDelete) => {
    setNotes(notes.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="box">
      <Image />
      <div className="sec_box">
        <form className="input_div" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Note"
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
          <button type="submit">
            <img src={Plus} alt="PlusSign" />
          </button>
        </form>

        <div className="scroll">
          {notes.map((note, key) => (
            <div key={key} className="fortodo">
              <div className="column">
                <p className="p3">{note.text}</p>
                <p className="p4">Today at {time}</p>
              </div>
              <div className="flex">
                <div
                  className="green"
                  style={{
                    backgroundColor: note.checked ? "#20eeb0" : "transparent",
                  }}
                  onClick={() => toggleCheck(key)}
                >
                  <img
                    style={{
                      display: note.checked ? "flex" : "none",
                    }}
                    src={Check}
                    alt="check"
                  />
                </div>
                <img
                  className="trash"
                  src={Delete}
                  alt="delete"
                  onClick={() => handleDelete(key)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Box;
