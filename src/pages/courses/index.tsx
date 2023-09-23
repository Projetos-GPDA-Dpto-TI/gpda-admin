import { useRouter } from "next/router";
import CourseTable from "modules/courses/screens/Courses";
import Container from "@global-components/Container";

export default function Courses() {
  const history = useRouter();

  return (
    <Container
      title="Cursos"
      labelButton="Adicionar Curso"
      handleButton={() => {
        history.push(`/courses/0/edicao`);
      }}
    >
      <CourseTable />
    </Container>
  );
}
