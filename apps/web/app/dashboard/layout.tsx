"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useUser, useSignOut } from "~/hooks/api/auth";

import { Button } from "~/components/ui/button";
import { FileText, LayoutDashboard, LogOut, UserRound } from "lucide-react";

const navItems = [
    {
        label: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "Forms",
        href: "/dashboard/forms",
        icon: FileText,
    },
    {
        label: "Profile",
        href: "/dashboard/profile",
        icon: UserRound,
    },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const { user } = useUser();
    const { signOutAsync, isPending } = useSignOut();
    const [signOutError, setSignOutError] = useState<string | null>(null);

    const handleSignOut = async () => {
        try {
            await signOutAsync({});
            router.push("/");
        } catch (error) {
            setSignOutError(error instanceof Error ? error.message : "Unable to sign out.");
        }
    };

    return (
        <div className="min-h-screen text-white">
            <div className="mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)]">
                <aside className="flex flex-col border-b border-white/[0.08] bg-[#11161b]/90 px-5 py-5 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
                    <div className="mb-6 flex items-center justify-between lg:mb-12 lg:block">
                        <Link
                            href="/dashboard"
                            className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight"
                        >
                            <span className="grid size-9 place-items-center rounded-xl bg-emerald-200 text-slate-950">
                                <FileText className="size-5" />
                            </span>
                            IuForms
                        </Link>
                        <p className="mt-2 hidden text-xs leading-5 text-white/40 lg:block">
                            Your forms, responses, all in one place.
                        </p>
                    </div>

                    <nav className="flex gap-2 overflow-x-auto lg:block lg:space-y-1.5">
                        {navItems.map((item) => {
                            const active =
                                pathname === item.href ||
                                (item.href !== "/dashboard" &&
                                    pathname?.startsWith(`${item.href}/`));
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition lg:w-full ${
                                        active
                                            ? "bg-emerald-200/[0.11] text-emerald-100 ring-1 ring-inset ring-emerald-200/10"
                                            : "text-white/55 hover:bg-white/[0.05] hover:text-white"
                                    }`}
                                >
                                    <item.icon className="size-4" />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4 lg:mt-auto lg:block lg:pt-5">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-sm font-semibold text-emerald-100">
                                {(user?.fullName ?? "U").slice(0, 1).toUpperCase()}
                            </div>
                            <div className="min-w-0 text-sm">
                                <div className="truncate font-medium text-white">
                                    {user?.fullName ?? "Your account"}
                                </div>
                                <div className="truncate text-xs text-white/40">
                                    {user?.email ?? "Loading profile..."}
                                </div>
                            </div>
                        </div>
                        <div className="mt-0 flex gap-2 lg:mt-4 lg:block">
                            <Link
                                href="/dashboard/profile"
                                className="hidden rounded-xl bg-white/[0.04] px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/[0.08] hover:text-white lg:flex lg:items-center lg:gap-2"
                            >
                                <UserRound className="size-4" /> Account settings
                            </Link>
                            <Button
                                onClick={handleSignOut}
                                variant="outline"
                                className="h-10 border-white/10 bg-transparent text-white/70 hover:bg-white/[0.06] hover:text-white lg:mt-2 lg:w-full"
                                disabled={isPending}
                            >
                                <LogOut className="mr-2 size-4" />{" "}
                                {isPending ? "Signing out..." : "Sign out"}
                            </Button>
                        </div>
                        {signOutError ? (
                            <p role="alert" className="mt-2 text-xs text-red-300">
                                {signOutError}
                            </p>
                        ) : null}
                    </div>
                </aside>

                <main className="min-w-0 px-4 py-7 sm:px-7 lg:px-10 lg:py-9">{children}</main>
            </div>
        </div>
    );
}
