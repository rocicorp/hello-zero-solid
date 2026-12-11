import { useConnectionState } from "@rocicorp/zero/solid";

export function Status() {
  const state = useConnectionState();

  return (
    <>
      {(() => {
        const s = state();
        switch (s.name) {
          case "initializing":
            return <div>⏳ Initializing...</div>;
          case "connecting":
            return <div title={s.reason}>🔄 Connecting...</div>;
          case "connected":
            return <div>✅ Connected</div>;
          case "disconnected":
            return <div title={s.reason}>🔴 Offline</div>;
          case "error":
            return <div title={s.reason}>❌ Error</div>;
          case "needs-auth":
            return <div>🔐 Session expired</div>;
          case "closed":
            return <div title={s.reason}>⏹️ Closed</div>;
          default: {
            const unexpected: never = s;
            throw new Error(
              `Unexpected connection state: ${JSON.stringify(unexpected)}`,
            );
          }
        }
      })()}
    </>
  );
}
