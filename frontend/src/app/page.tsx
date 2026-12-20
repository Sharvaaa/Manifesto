import { LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Journal } from "./journal";

export default function Home() {
  return (
    <main className="grid min-h-svh place-items-center px-gutter py-8 sm:py-12">
      <div className="grid w-full max-w-6xl grid-cols-1 justify-items-center gap-y-4 text-center sm:gap-y-7 lg:grid-cols-2 lg:justify-items-start lg:gap-x-8 lg:text-left">
        <p className="font-handwriting text-5xl font-semibold sm:text-6xl">
          Manifesto
        </p>
        <div className="w-full max-w-64 sm:max-w-80 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center">
          <Journal />
        </div>
        <div className="flex w-full flex-col items-center lg:items-start">
          <h1 className="text-[clamp(2rem,10vw,3.75rem)] leading-[1.05] tracking-tight lg:text-[clamp(3rem,5.3vw,4.25rem)]">
            Your future,<br />
            in your own words.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-balance text-muted-foreground sm:mt-6 sm:text-lg">
            Welcome to your journal. Take a quiet moment to imagine a day you’d love to live.
          </p>
          <div className="mt-7 w-full max-w-52 text-center sm:mt-8">
            <Button
              disabled
              size="lg"
              aria-describedby="availability"
              className="w-full rounded-full"
            >
              <LockKeyhole aria-hidden="true" />
              Get Started
            </Button>
            <p id="availability" className="mt-3 text-sm text-muted-foreground">
              Coming soon
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
