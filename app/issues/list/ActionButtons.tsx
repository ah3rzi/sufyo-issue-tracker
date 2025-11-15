import { Button, Flex } from "@radix-ui/themes";
import Link from "next/link";
import React from "react";
import FilterStatus from "./FilterStatus";

const ActionButtons = () => {
  return (
    <Flex mb="3" justify="between">
      <FilterStatus />
      <Button>
        <Link href="/issues/new">New Issue</Link>
      </Button>
    </Flex>
  );
};

export default ActionButtons;
