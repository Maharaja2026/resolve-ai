"use client";

import { ArrowUpRight, MessageSquare, Package, Sparkles, Ticket } from "lucide-react";
import Link from "next/link";
import { api } from "@/services/api";
import { useApiQuery } from "@/hooks/useApiQuery";
import StatGrid from "@/components/dashboard/StatGrid";
import { Card, CardBody, CardHeader } from "@/components/shared/Card";
import EmptyState from "@/components/shared/EmptyState";
import Badge from "@/components/shared/Badge";
import Skeleton from "@/components/shared/Skeleton";
import Button from "@/components/shared/Button";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function CustomerDashboard() {
  const ordersQuery = useApiQuery(() => api.listOrders());
  const ticketsQuery = useApiQuery(() => api.listTickets());
  const conversationsQuery = useApiQuery(() => api.listConversations());

  const loading =
    ordersQuery.loading || ticketsQuery.loading || conversationsQuery.loading;

  const orders = ordersQuery.data?.items || [];
  const tickets = ticketsQuery.data || [];
  const conversations = conversationsQuery.data || [];

  const openTickets = tickets.filter((t) =>
    ["open", "in_progress", "escalated"].includes(t.status),
  ).length;

  const stats = [
    {
      label: "Orders",
      value: ordersQuery.data?.total ?? orders.length,
      icon: Package,
      hint: "Linked to your customer profile",
    },
    {
      label: "Open tickets",
      value: openTickets,
      icon: Ticket,
      hint: `${tickets.length} total support tickets`,
    },
    {
      label: "Conversations",
      value: conversations.length,
      icon: MessageSquare,
      hint: "AI-assisted threads",
    },
    {
      label: "Recent order value",
      value: orders[0]
        ? formatCurrency(orders[0].total_amount, orders[0].currency)
        : "—",
      icon: Package,
      hint: orders[0]?.order_reference || "No orders yet",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Quick-action banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-teal-200/80 bg-gradient-to-r from-teal-50/90 via-white to-white p-5 shadow-2xs sm:flex-row sm:items-center animate-fade-up">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm shadow-teal-600/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Need help with an order, return, or refund?
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Chat with the ResolveAI LangGraph agent for instant tracking, policy citations, and guided resolutions.
            </p>
          </div>
        </div>
        <Link href="/customer/chat" className="shrink-0">
          <Button>
            Open AI Support Chat
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      <StatGrid stats={stats} loading={loading} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-2xl border-slate-200/90">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Recent orders</h2>
                <p className="text-xs text-slate-500">Latest activity on your account</p>
              </div>
              <Link href="/customer/orders">
                <Button variant="ghost" className="py-1 text-xs text-teal-700">
                  View all
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardBody className="space-y-2.5">
            {ordersQuery.error ? (
              <p className="text-sm text-rose-600">{ordersQuery.error.message}</p>
            ) : null}
            {loading && orders.length === 0 ? (
              <div className="space-y-2.5">
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
              </div>
            ) : null}
            {!loading && orders.length === 0 ? (
              <EmptyState
                title="No orders yet"
                description="Demo orders appear after your customer profile is seeded and linked."
              />
            ) : null}
            {orders.slice(0, 5).map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/50 px-3.5 py-2.5 transition-colors hover:border-slate-200 hover:bg-white"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {order.order_reference}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatDate(order.ordered_at)}
                  </p>
                </div>
                <div className="text-right">
                  <Badge tone="info">{order.order_status}</Badge>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {formatCurrency(order.total_amount, order.currency)}
                  </p>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>

        <Card className="rounded-2xl border-slate-200/90">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Support tickets</h2>
                <p className="text-xs text-slate-500">Escalations and active resolutions</p>
              </div>
              <Link href="/customer/tickets">
                <Button variant="ghost" className="py-1 text-xs text-teal-700">
                  View all
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardBody className="space-y-2.5">
            {ticketsQuery.error ? (
              <p className="text-sm text-rose-600">{ticketsQuery.error.message}</p>
            ) : null}
            {loading && tickets.length === 0 ? (
              <div className="space-y-2.5">
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
              </div>
            ) : null}
            {!loading && tickets.length === 0 ? (
              <EmptyState
                title="No tickets"
                description="Open a conversation with ResolveAI to create support tickets automatically."
                action={
                  <Link href="/customer/chat">
                    <Button>Start chat</Button>
                  </Link>
                }
              />
            ) : null}
            {tickets.slice(0, 5).map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/50 px-3.5 py-2.5 transition-colors hover:border-slate-200 hover:bg-white"
              >
                <div className="min-w-0 pr-3">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {ticket.subject || `Ticket ${ticket.id.slice(0, 8)}`}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatDate(ticket.created_at)}
                  </p>
                </div>
                <Badge
                  tone={
                    ticket.status === "resolved"
                      ? "success"
                      : ticket.priority === "high"
                        ? "danger"
                        : "warning"
                  }
                >
                  {ticket.status}
                </Badge>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
