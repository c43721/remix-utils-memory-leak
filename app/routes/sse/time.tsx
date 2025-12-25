import { eventStream } from "remix-utils/sse/server";
import type { Route } from "../+types/sse/time";

export async function loader({ request }: Route.LoaderArgs) {
  return eventStream(request.signal, function setup(send) {
    let intervalId = setInterval(() => {
      send({ event: "time", data: new Date().toISOString() });
    }, 20);

    return () => {
      console.log('cleanup');
      void clearInterval(intervalId); // Cleanup function} 
      intervalId = null!;
    }
  });
}

