"use client";

import Link from "next/link";
import { ArrowLeft, User } from "lucide-react";

import { useUser } from "~/hooks/api/auth";
import { Button } from "~/components/ui/button";

function formatDate(dateString?: string | null) {
    if (!dateString) return "Unknown";
    return new Date(dateString).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

export default function DashboardProfile() {
    const { user, isLoading, error } = useUser();

    return (
        <main className="text-white">
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
                <div className="flex flex-col items-start justify-between gap-5 rounded-[1.75rem] border border-white/[0.09] bg-gradient-to-br from-[#1a2327] to-[#14161d] p-7 sm:flex-row sm:items-center sm:p-8">
                    <div className="space-y-2">
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-emerald-100/65">
                            Account
                        </p>
                        <h1 className="text-3xl font-semibold tracking-tight">Your profile</h1>
                        <p className="text-sm text-white/50">
                            View your account details and membership information.
                        </p>
                    </div>
                    <Button
                        asChild
                        variant="outline"
                        className="rounded-xl border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08]"
                    >
                        <Link href="/dashboard">
                            <ArrowLeft className="mr-2 size-4" />
                            Overview
                        </Link>
                    </Button>
                </div>

                <section className="rounded-[1.75rem] border border-white/[0.08] bg-[#14191f]/80 p-6 sm:p-8">
                    {isLoading ? (
                        <div className="text-sm text-white/60">Loading profile…</div>
                    ) : error ? (
                        <div className="text-sm text-red-400">Unable to load profile.</div>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-[260px_minmax(0,1fr)]">
                            <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-emerald-200/[0.08] to-white/[0.02] p-6">
                                <div className="flex items-center gap-4">
                                    <div className="grid size-14 place-items-center rounded-2xl bg-emerald-200/10 text-emerald-100">
                                        <User className="size-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/45">SIGNED IN AS</p>
                                        <p className="mt-1 text-lg font-semibold text-white">
                                            {user?.fullName ?? "Owner"}
                                        </p>
                                    </div>
                                </div>
                                <p className="mt-7 text-sm leading-6 text-white/45">
                                    Your profile details help keep your forms and responses
                                    connected to you.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="rounded-2xl border border-white/[0.08] bg-black/15 p-6">
                                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/40">
                                        Email address
                                    </p>
                                    <p className="mt-2 break-all text-base text-white">
                                        {user?.email ?? "No email available"}
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-white/[0.08] bg-black/15 p-6">
                                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/40">
                                        Member since
                                    </p>
                                    <p className="mt-2 text-base text-white">
                                        {formatDate(user?.createdAt)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}
