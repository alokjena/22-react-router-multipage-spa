import { useLoaderData, defer, Await } from "react-router-dom";

import EventsList from "../components/EventsList";
import { Suspense } from "react";

function EventsPage() {
  const { events } = useLoaderData();
  return (
    <Suspense fallback={<p style={{ textAlign: "center" }}>Loading..</p>}>
      <Await resolve={events}>
        {(loadedEvents) => <EventsList events={loadedEvents} />}
      </Await>
    </Suspense>
  );
}

export default EventsPage;

async function loadEvents() {
  const response = await fetch("http://localhost:8080/events");
  //you can access any code like cookies, storage. other than react hooks, as they are available only in components
  if (!response.ok) {
    //...
    // return { isError: true, message: "could not fetch events" };
    throw new Response(JSON.stringify({ message: "could not fetch events" }), {
      status: 500,
    });
  } else {
    const resData = await response.json();
    return resData.events;
    // const resData = await response.json();
    // return resData.events;

    // //
    // const res = new Response('any data', {});
    // return res;
  }
}

export function loader() {
  // defer({
  //   events: loadEvents(),
  // });
  return {
    events: loadEvents(),
  };
}
