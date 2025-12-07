import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <h1>Home page</h1>
      <Link to="events">Go to event</Link>
    </>
  );
}
export default Home;
