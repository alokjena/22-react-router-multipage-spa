import classes from "./EventItem.module.css";
import { Link, useSubmit } from "react-router-dom";
function EventItem({ event }) {
  const submit = useSubmit();

  function startDeleteHandler() {
    // ...
    const proceed = window.confirm("are you sure?");

    if (proceed) {
      //1 arg, data you want to submit,, {formData} if no data set to null
      //2 arg method
      //3 arg, action, we can set it to different path, if defined on different path
      submit(null, { method: "delete" });
    }
  }

  return (
    <article className={classes.event}>
      <img src={event.image} alt={event.title} />
      <h1>{event.title}</h1>
      <time>{event.date}</time>
      <p>{event.description}</p>
      <menu className={classes.actions}>
        <Link to="edit">Edit</Link>
        <button onClick={startDeleteHandler}>Delete</button>
      </menu>
    </article>
  );
}

export default EventItem;
