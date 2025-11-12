import { prisma } from "@/prisma/client";
import { Table } from "@radix-ui/themes";
import Link from "@/app/components/Link";
import React from "react";
import IssueStatusBadge from "../components/IssueStatusBadge";
import delay from "delay";
import ActionButtons from "./ActionButtons";

const IssuePage = async () => {
  const issues = await prisma.issue.findMany();
  // await delay(2000);
  return (
    <div>
      <ActionButtons />
      <Table.Root variant="surface">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell>Issue</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="hidden md:table-cell">
              Status
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="hidden md:table-cell">
              Created At
            </Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {issues.map((i) => (
            <Table.Row>
              <Table.RowHeaderCell>
                <Link href={`/issues/${i.id}`}>{i.title}</Link>
                <div className="block md:hidden">
                  <IssueStatusBadge status={i.status} />
                </div>
              </Table.RowHeaderCell>
              <Table.Cell className="hidden md:table-cell">
                <IssueStatusBadge status={i.status} />
              </Table.Cell>
              <Table.Cell className="hidden md:table-cell">
                {i.createdAt.toDateString()}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </div>
  );
};

export default IssuePage;
