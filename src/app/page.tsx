"use client";
import { useUsername } from "@/hooks/use-username";
import { client } from "@/lib/client";
import { useMutation } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import DecryptedText from "@/components/DecryptedText";

const Page = () => {
  return (
    <Suspense>
      <Lobby />
    </Suspense>
  );
};

export default Page;

function Lobby() {
  const router = useRouter();

  const { username } = useUsername();

  const { mutate: createRoom } = useMutation({
    mutationFn: async () => {
      const res = await client.room.create.post();

      if (res.status === 200) {
        router.push(`/room/${res.data?.roomId}`);
      }
    },
  });

  const searchParams = useSearchParams();

  const wasDestroyed = searchParams.get("destroyed") === "true";
  const error = searchParams.get("error");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {wasDestroyed && (
          <div className="bg-red-950/50 border border-red-900 p-4 text-center">
            <p className="text-red-500 text-sm font-bold">
              <DecryptedText text="Session terminated." animateOn="view" />
            </p>
            <p className="text-zinc-500 text-xs mt-1">
              <DecryptedText
                text="Residual data scrubbed from existence."
                animateOn="view"
              />
            </p>
          </div>
        )}

        {error === "room-not-found" && (
          <div className="bg-red-950/50 border border-red-900 p-4 text-center">
            <p className="text-red-500 text-sm font-bold">
              <DecryptedText text="Target not recognized." animateOn="view" />
            </p>
            <p className="text-zinc-500 text-xs mt-1">
              <DecryptedText
                text="No traces detected — this channel never existed."
                animateOn="view"
              />
            </p>
          </div>
        )}

        {error === "room-full" && (
          <div className="bg-red-950/50 border border-red-900 p-4 text-center">
            <p className="text-red-500 text-sm font-bold">
              <DecryptedText text="Access denied." animateOn="view" />
            </p>
            <p className="text-zinc-500 text-xs mt-1">
              <DecryptedText
                text="Maximum operatives already connected."
                animateOn="view"
              />
            </p>
          </div>
        )}

        <div className="text-center  space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-green-500">
            <DecryptedText text={`${">"}x-it`} animateOn="view" speed={80} />
          </h1>
          <p className="text-zinc-500 text-sm">
            <DecryptedText
              text=" Handle assigned. Do not share. Do not rename."
              animateOn="view"
              speed={80}
            />
          </p>
        </div>
        <div className="border border-zinc-800 bg-zin-900/50 p-6 backdrop-blur-md">
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="flex items-center text-zinc-500">
                {" "}
                <DecryptedText text="Your Identity" animateOn="view" />
              </label>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-zinc-950 border border-zinc-800 p-3 text-sm text-zinc-400 font-mono">
                  <DecryptedText text={username} animateOn="view" />
                </div>
              </div>
            </div>
            <button
              onClick={() => createRoom()}
              className="w-full bg-zinc-100 text-black p-3 text-sm hover-bg-zinc/50 hover:text-black transition-colors mt-2 cursor-pointer font-bold disabled:opacity-50"
            >
              <DecryptedText text="ENTER" animateOn="hover" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
