import { Outlet } from "react-router-dom";
import { useEffect } from "react";
const App = () => {
  useEffect(() => {
    // Ask for permission when the app loads
    if ("Notification" in window) {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          console.log("🔔 Notification permission granted.");

          // Wait 1 minute (60000 ms)
          setTimeout(() => {
            showNotification();
          }, 60000);
        } else {
          console.log("🚫 Notification permission denied.");
        }
      });
    }
  }, []);

  const showNotification = async () => {
    const registration = await navigator.serviceWorker.getRegistration();

    if (registration) {
      registration.showNotification("Hello from PWA!", {
        body: "This notification appeared after 1 minute.",
        icon: "/192icon.png",
        badge: "/192icon.png",
      });
    } else {
      console.log("No service worker registration found.");
    }
  };

  return (
    <>
    <Outlet/>
    </>
  )
}

export default App