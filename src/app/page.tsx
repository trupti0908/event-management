import { AuthForm } from "@/components/auth-form";
import { Icons } from "@/components/icons";

export default function AuthenticationPage() {
  return (
    <main className="container relative grid h-screen flex-col items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=2070&auto=format&fit=crop')",
          }}
        />
        <div className="relative z-20 flex items-center text-5xl font-headline font-bold text-primary-foreground drop-shadow-lg">
          <Icons.logo className="mr-4 h-12 w-12 fill-accent" />
          Eventastic
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              &ldquo;The perfect event begins with the perfect plan. Let us handle the details while you create the memories.&rdquo;
            </p>
            <footer className="text-sm">From the Eventastic Team</footer>
          </blockquote>
        </div>
      </div>
      <div className="lg:p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <AuthForm />
        </div>
      </div>
    </main>
  );
}
