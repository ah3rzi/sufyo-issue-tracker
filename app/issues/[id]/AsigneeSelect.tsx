"use client";
import { Select } from "@radix-ui/themes";
import React from "react";

const AsigneeSelect = () => {
  return (
    <Select.Root>
      <Select.Trigger placeholder="Asigee..." />
      <Select.Content>
        <Select.Group>
          <Select.Label>Sugestations</Select.Label>
          <Select.Item value="1">Arahman Herzi</Select.Item>
          <Select.Item value="2">Muuse Jama</Select.Item>
        </Select.Group>
      </Select.Content>
    </Select.Root>
  );
};

export default AsigneeSelect;
