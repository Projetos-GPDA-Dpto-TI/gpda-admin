import { useMemo, useState, useRef } from "react";
import { ChevronSmallDown } from "@styled-icons/entypo";
import { Checkmark } from "@styled-icons/evaicons-solid";
import { useOnClickOutside } from "usehooks-ts";
import {
  DropDownContainer,
  DropDownHeader,
  DropDownList,
  ListItem,
} from "./styles";
import { OptionProps, SelectProps } from "./type";

const Select = ({ options, title, isMultiple }: SelectProps) => {
  const dropDownRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedItemsState, setSelectedItems] = useState<OptionProps[]>([]);

  const onSelect = (item: OptionProps) => {
    if (isMultiple) {
      setSelectedItems([...selectedItemsState, item]);
    } else {
      setSelectedItems([item]);
    }

    setIsOpen(false);
  };

  const onRemoveSelection = (item) => {
    const itemIndex = selectedItemsState.indexOf(item);

    const selectedItems = selectedItemsState.filter(
      (_item, i) => i !== itemIndex
    );
    setSelectedItems(selectedItems);
  };

  const toggling = () => setIsOpen(!isOpen);

  useOnClickOutside(dropDownRef, () => setIsOpen(false));

  const handleClick = (option) => {
    if (isMultiple && selectedItemsState.includes(option)) {
      return onRemoveSelection(option);
    }

    return onSelect(option);
  };

  const dropDownHeaderContent = useMemo(() => {
    if (selectedItemsState?.toString() === ``) {
      return <span>Select your {title}</span>;
    }

    if (selectedItemsState.length === 1) {
      return <span>{selectedItemsState[0].label}</span>;
    }

    return <span>{selectedItemsState.length + ` options selected...`}</span>;
  }, [selectedItemsState, title]);

  return (
    <DropDownContainer ref={dropDownRef}>
      <div className="mb-1 text-sm font-semibold text-white">{title}</div>
      <DropDownHeader onClick={toggling}>
        <button className="bg-card text-sm border-[#444c56] cursor-default focus:outline-none focus:ring-1 focus:ring-slate-500 focus:border-slate-500 shadow-sm shadow-slate-900 pr-5 pl-5 relative flex border items-center justify-between hover:bg-[#242a30] rounded-md min-w-full py-[8px] hover:opacity-90">
          {dropDownHeaderContent}
          <div className="absolute right-4">
            <ChevronSmallDown size={20} />
          </div>
        </button>
      </DropDownHeader>
      {isOpen && (
        <DropDownList>
          {options?.map((option, idx) => (
            <div
              onClick={() => handleClick(option)}
              className="flex items-center text-sm justify-between gap-2 px-[20px] pl-[30px] hover:bg-[#242a30]"
              key={idx}
            >
              <div>
                <ListItem>{option.label}</ListItem>
              </div>
              {selectedItemsState.includes(option) && <Checkmark size={16} />}
            </div>
          ))}
        </DropDownList>
      )}
    </DropDownContainer>
  );
};

export default Select;
