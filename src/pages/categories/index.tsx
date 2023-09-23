import React from "react";
import { useRouter } from "next/router";
import CategoryTable from "modules/categories/screens/Categorias";
import Container from "@global-components/Container";

export default function Categories() {
  const router = useRouter();

  return (
    <Container
      title="Categorias"
      labelButton="Adicionar categoria"
      handleButton={() => router.push(`/categories/0/edicao`)}
    >
      <CategoryTable />
    </Container>
  );
}
