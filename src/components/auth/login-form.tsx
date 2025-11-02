"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>
          Enter your credentials to access your account.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="user@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-3">
          <Button onClick={() => router.push("/admin/dashboard")}>
            Admin Login
          </Button>
          <Button onClick={() => router.push("/doctor/dashboard")} variant="secondary">
            Doctor Login
          </Button>
          <Button onClick={() => router.push("/patient/dashboard")} variant="outline">
            Patient Login
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          For demonstration purposes, click a role to log in.
        </p>
      </CardFooter>
    </Card>
  );
}
