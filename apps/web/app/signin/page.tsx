"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";

import { useSignin } from "~/hooks/api/auth";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";

export default function SigninPage() {
    const router = useRouter();
    const { signInUserWithEmailAndPasswordAsync, isPending, isSuccess, error } = useSignin();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        await signInUserWithEmailAndPasswordAsync({
            email,
            password,
        });

        router.push("/dashboard/forms");
    };

    return (
        <main className="relative flex min-h-screen items-center justify-center px-4 py-12 text-white">
            <Link
                href="/"
                className="absolute left-6 top-6 inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white"
            >
                <ArrowLeft className="size-4" /> Back to home
            </Link>
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md space-y-6 rounded-[1.75rem] border border-white/10 bg-[#151a20]/90 p-7 shadow-2xl shadow-black/30 sm:p-9"
            >
                <div className="space-y-5">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2.5 text-sm font-semibold"
                    >
                        <span className="grid size-9 place-items-center rounded-xl bg-emerald-200 text-slate-950">
                            <FileText className="size-5" />
                        </span>
                        IuForms
                    </Link>
                    <div className="space-y-2 pt-2">
                        <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-100/70">
                            Welcome back
                        </p>
                        <h1 className="text-3xl font-semibold tracking-tight">
                            Sign in to your account
                        </h1>
                        <p className="text-sm leading-6 text-white/50">
                            Pick up where you left off and get back to creating.
                        </p>
                    </div>
                </div>

                <div className="space-y-2.5">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="jane@example.com"
                        className="h-11 border-white/10 bg-black/20 text-white placeholder:text-white/30"
                    />
                </div>

                <div className="space-y-2.5">
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="••••••••"
                        className="h-11 border-white/10 bg-black/20 text-white placeholder:text-white/30"
                    />
                </div>

                {error ? <p className="text-sm text-red-400">{error.message}</p> : null}
                {isSuccess ? <p className="text-sm text-emerald-400">Signed in.</p> : null}

                <Button
                    type="submit"
                    className="h-11 w-full rounded-xl bg-emerald-200 text-slate-950 hover:bg-emerald-100"
                    disabled={isPending}
                >
                    {isPending ? (
                        "Signing in..."
                    ) : (
                        <>
                            Sign in <ArrowRight className="ml-2 size-4" />
                        </>
                    )}
                </Button>
                <p className="text-center text-sm text-white/45">
                    New to IuForms?{" "}
                    <Link href="/signup" className="font-medium text-emerald-100 hover:text-white">
                        Create an account
                    </Link>
                </p>
            </form>
        </main>
    );
}
