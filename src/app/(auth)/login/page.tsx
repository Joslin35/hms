import { LoginForm } from "@/components/auth/login-form";
import { Logo } from "@/components/icons/logo";

export default function LoginPage() {
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-2 text-center">
        <Logo className="h-12 w-12 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">
          Hospital Management System
        </h1>
        <p className="text-muted-foreground">
          Welcome back! Please sign in to continue.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
