import { prisma } from "@/prisma/client";
import IssueSummery from "./IssueSummery";
import LatestIssue from "./LatestIssue";
import IssueCharts from "./IssueCharts";

export default async function Home() {
  const open = await prisma.issue.count({
    where: { status: "OPEN" },
  });
  const inProgress = await prisma.issue.count({
    where: { status: "IN_PROGRESS" },
  });
  const closed = await prisma.issue.count({
    where: { status: "CLOSED" },
  });

  return <IssueCharts open={open} inProgress={inProgress} closed={closed} />;
}
