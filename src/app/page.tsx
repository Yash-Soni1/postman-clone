import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <h1 className="text-2xl font-bold text-red-400">Welcome to My Next.js App</h1>
      <Button variant={"destructive"} className="mt-4">Click Me</Button>
    </div>
  );
}
