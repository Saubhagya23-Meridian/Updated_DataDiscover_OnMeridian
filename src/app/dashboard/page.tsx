import { currentUser } from "@clerk/nextjs/server";

export default async function DashboardPage() {
  const user = await currentUser();
  const industry = user?.unsafeMetadata?.industry as string | undefined;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50">
      <h1 className="text-4xl font-bold">Welcome to DataDiscover</h1>
      {industry ? (
        <p className="mt-4 text-lg">Your selected industry is: <strong>{industry}</strong></p>
      ) : (
        <p className="mt-4 text-lg">No industry selected.</p>
      )}
    </div>
  );
}
