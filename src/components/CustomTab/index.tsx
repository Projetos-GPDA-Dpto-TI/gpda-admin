import { useRouter } from "next/router";
import { NewTab, NewTabList } from "./styles";

const CustomTab = (props) => {
  const router = useRouter();

  return (
    <NewTabList marginBottom={props.mBottom || `2rem`}>
      {props.tabs &&
        props.tabs.map((item, idx) => (
          <NewTab
            key={idx}
            id={idx}
            onSelect={() => {
              props.setSelectedTab(idx);
              router.push(`/courses/${props.id}/edicao?tab=${idx}`);
            }}
            isSelected={props.selectedTab === idx}
            aria-controls={`panel-${idx}`}
          >
            {item}
          </NewTab>
        ))}
    </NewTabList>
  );
};

export default CustomTab;
