"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import {
  onAuthStateChanged,
  signOut,
  User,
} from "firebase/auth";
import { auth, db } from "@/lib/firebase";

type Lead = {
  id: string;
  name?: string;
  email?: string;
  business?: string;
  service?: string;
  goal?: string;
  budget?: string;
  message?: string;
  status?: string;
  createdAt?: {
    toDate?: () => Date;
  } | null;
};

const statuses = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal",
  "Won",
  "Lost",
];

function formatDate(createdAt: Lead["createdAt"]) {
  if (!createdAt?.toDate) return "Recently";

  return createdAt.toDate().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function LeadsPage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setChecking(false);

      if (!currentUser) {
        router.replace("/admin");
      }
    });

    return unsubscribe;
  }, [router]);

  useEffect(() => {
    if (!user) return;

    const leadsQuery = query(
      collection(db, "leads"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      leadsQuery,
      (snapshot) => {
        const data = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        })) as Lead[];

        setLeads(data);
        setLoading(false);

        if (selectedLead) {
          const updated = data.find(
            (lead) => lead.id === selectedLead.id
          );

          if (updated) {
            setSelectedLead(updated);
          }
        }
      },
      (error) => {
        console.error("Lead listener error:", error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user, selectedLead]);

  const stats = useMemo(() => {
    return {
      total: leads.length,
      new: leads.filter((lead) => (lead.status || "New") === "New").length,
      contacted: leads.filter(
        (lead) => (lead.status || "New") === "Contacted"
      ).length,
      won: leads.filter(
        (lead) => (lead.status || "New") === "Won"
      ).length,
    };
  }, [leads]);

  async function updateStatus(id: string, status: string) {
    try {
      await updateDoc(doc(db, "leads", id), {
        status,
      });
    } catch (error) {
      console.error("Status update failed:", error);
    }
  }

  async function handleLogout() {
    await signOut(auth);
    router.replace("/admin");
  }

  if (checking || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-sm text-white/40">Loading dashboard...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="flex flex-col justify-between gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/25">
              DRONEX / ADMIN
            </p>

            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              Lead management
            </h1>

            <p className="mt-2 text-sm text-white/35">
              Monitor and manage incoming project inquiries.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-fit rounded-full border border-white/10 px-4 py-2.5 text-sm text-white/60 transition hover:border-white/20 hover:text-white"
          >
            Sign out
          </button>
        </header>

        {/* Stats */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Total", stats.total],
            ["New", stats.new],
            ["Contacted", stats.contacted],
            ["Won", stats.won],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-white/25">
                {label}
              </p>

              <p className="mt-3 text-3xl font-semibold">
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          {/* Leads */}
          <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02]">
            <div className="border-b border-white/10 px-6 py-5">
              <h2 className="text-lg font-medium">Inquiries</h2>
            </div>

            {loading ? (
              <div className="p-6 text-sm text-white/35">
                Loading leads...
              </div>
            ) : leads.length === 0 ? (
              <div className="p-8 text-sm text-white/35">
                No inquiries yet.
              </div>
            ) : (
              <div className="divide-y divide-white/10">
                {leads.map((lead) => {
                  const status = lead.status || "New";
                  const active = selectedLead?.id === lead.id;

                  return (
                    <button
                      key={lead.id}
                      type="button"
                      onClick={() => setSelectedLead(lead)}
                      className={`w-full px-6 py-5 text-left transition ${
                        active
                          ? "bg-white/[0.055]"
                          : "hover:bg-white/[0.025]"
                      }`}
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-white">
                            {lead.name || "Unnamed"}
                          </p>

                          <p className="mt-1 truncate text-xs text-white/35">
                            {lead.business || "No business provided"}
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="hidden text-xs text-white/25 md:inline">
                            {lead.service || "Unknown service"}
                          </span>

                          <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-white/50">
                            {status}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Detail */}
          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.02] p-6">
            {!selectedLead ? (
              <div className="flex min-h-[360px] items-center justify-center text-center">
                <div>
                  <p className="text-sm text-white/35">
                    Select an inquiry
                  </p>

                  <p className="mt-2 text-xs text-white/20">
                    Lead details will appear here.
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-white/25">
                      Lead
                    </p>

                    <h2 className="mt-2 text-2xl font-semibold">
                      {selectedLead.name || "Unnamed"}
                    </h2>
                  </div>

                  <select
                    value={selectedLead.status || "New"}
                    onChange={(event) =>
                      updateStatus(
                        selectedLead.id,
                        event.target.value
                      )
                    }
                    className="rounded-xl border border-white/10 bg-black px-3 py-2 text-xs outline-none"
                  >
                    {statuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-8 space-y-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/25">
                      Email
                    </p>

                    <a
                      href={`mailto:${selectedLead.email || ""}`}
                      className="mt-2 block text-sm text-white/70 hover:text-white"
                    >
                      {selectedLead.email || "Not provided"}
                    </a>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/25">
                      Business
                    </p>

                    <p className="mt-2 text-sm text-white/60">
                      {selectedLead.business || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/25">
                      Service
                    </p>

                    <p className="mt-2 text-sm text-white/60">
                      {selectedLead.service || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/25">
                      Goal
                    </p>

                    <p className="mt-2 text-sm leading-6 text-white/60">
                      {selectedLead.goal || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/25">
                      Budget
                    </p>

                    <p className="mt-2 text-sm text-white/60">
                      {selectedLead.budget || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/25">
                      Message
                    </p>

                    <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-white/55">
                      {selectedLead.message || "No message"}
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/25">
                      Received
                    </p>

                    <p className="mt-2 text-xs text-white/35">
                      {formatDate(selectedLead.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}