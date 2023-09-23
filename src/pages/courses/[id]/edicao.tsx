import React, { useState } from "react";
import { styled } from "@stitches/react";
import { Pane } from "evergreen-ui";
import { useRouter } from "next/router";
import CourseDetail from "modules/courses/screens/CourseDetail";
import CourseGridVideos from "modules/courses/screens/CourseGrid";
import CustomTab from "@global-components/CustomTab";

const ManageCourseDetail = () => {
  const router = useRouter();
  const id = parseInt(router?.query?.id as string, 10);
  const queryTab = parseInt(router?.query?.tab as string) || 0;
  const [tab, setTab] = useState(queryTab);

  return (
    <Container>
      <CustomTab
        tabs={id > 0 ? [`Informações do curso`, `Conteúdo`] : []}
        selectedTab={tab}
        setSelectedTab={(e) => setTab(e)}
        tabWidth={`200px`}
        id={id}
      />

      {tab === 0 && <CourseDetail />}
      {tab === 1 && <CourseGridVideos />}
      {/* {tab === 1 && course?.type === 2 && <CourseEbookContent />} */}
    </Container>
  );
};

export default ManageCourseDetail;

const Container = styled(Pane, {
  padding: `1rem`,
  margin: ` 0 2rem`,
  length: `100%`,
});
