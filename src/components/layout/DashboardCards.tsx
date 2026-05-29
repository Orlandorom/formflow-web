"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LucideIcon, Plus } from "lucide-react";
import Link from "next/link";

interface DashboardCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  buttonText: string;
  variant?: "create" | "manage";
}

export function DashboardCard({
  title,
  description,
  icon: Icon,
  href,
  buttonText,
  variant = "manage",
}: DashboardCardProps) {
  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-xl">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <Icon className="h-6 w-6 text-gray-400 mt-1" />
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex items-end">
        <Link href={href} className="w-full">
          <Button
            className="w-full"
            variant={variant === "create" ? "default" : "outline"}
          >
            {variant === "create" && <Plus className="mr-2 h-4 w-4" />}
            {buttonText}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

interface DashboardCardsProps {
  cards: DashboardCardProps[];
}

export function DashboardCards({ cards }: DashboardCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {cards.map((card, index) => (
        <DashboardCard key={index} {...card} />
      ))}
    </div>
  );
}
