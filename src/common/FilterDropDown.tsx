import React, { useState, MouseEvent } from "react";
import { Popover, MenuItem, MenuList } from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import { ReusableButton } from "./Button";
import { formatText } from "../features/dashboard/types";

interface FilterDropDownProps {
  onFilterSelect?: (filter: string | null) => void;
  onGenderSelect: (gender: string | null) => void;
  onCategorySelect?: (category: { [key: string]: string }) => void;
  nationalSubCategories?: any[];
  ifscSubCategories?: any[];
  showPoint?: boolean;
  showMaxFilter?: boolean;
  showCategory?: boolean;
}

interface MenuItemData {
  label: string;
  text?: string;
  action: (event: MouseEvent<HTMLElement>, value?: string) => void;
}

const FilterDropDown: React.FC<FilterDropDownProps> = ({
  onFilterSelect,
  onGenderSelect,
  onCategorySelect,
  nationalSubCategories = [],
  ifscSubCategories = [],
  showPoint = false,
  showMaxFilter = false,
  showCategory = false,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(
    null
  );
  const [genderAnchorEl, setGenderAnchorEl] = useState<null | HTMLElement>(
    null
  );
  const [categoryAnchorEl, setCategoryAnchorEl] = useState<null | HTMLElement>(
    null
  );
  const [selectedItem, setSelectedItem] = useState("Default");
  const [_, setSelectedFilterItem] = useState("");
  const [subCategoryAnchorEl, setSubCategoryAnchorEl] =
    useState<null | HTMLElement>(null);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setFilterAnchorEl(null);
    setGenderAnchorEl(null);
    setCategoryAnchorEl(null);
    setSubCategoryAnchorEl(null);
  };

  const handleFilterClick = (event: MouseEvent<HTMLElement>) => {
    setFilterAnchorEl(event.currentTarget);
    setSelectedItem(event.currentTarget.innerText);
  };

  const handleGenderClick = (event: MouseEvent<HTMLElement>) => {
    setGenderAnchorEl(event.currentTarget);
    setSelectedItem(event.currentTarget.innerText);
  };
  const handleCategoryClick = (event: MouseEvent<HTMLElement>) => {
    setCategoryAnchorEl(event.currentTarget);
    setSelectedItem(event.currentTarget.innerText);
  };

  const handleSubCategoryClick = (event: any) => {
    setSelectedItem(event.currentTarget.innerText);
    setSubCategoryAnchorEl(event.currentTarget);
  };

  const handleSubCategoryTypeClick = (_event: any, value: string = "") => {
    onCategorySelect &&
      onCategorySelect({ [String(selectedItem).toLowerCase()]: value });
    handleClose();
  };

  const handleFilterSelect = (filter: string) => {
    if (filter === "") {
      setSelectedItem("Default");
      setSelectedFilterItem(filter);
    } else {
      setSelectedItem("Filter By Max");
      setSelectedFilterItem(filter);
    }

    if (onFilterSelect) {
      onFilterSelect(filter);
    }

    handleClose();
  };

  const handleGenderSelect = (gender: string) => {
    onGenderSelect(gender);
    setSelectedItem(gender);
    handleClose();
  };

  const renderMenuItems = (items: MenuItemData[]) =>
    items.map((item, index) => (
      <MenuItem
        key={index}
        onClick={(event) => item.action(event, item.text)}
        sx={{
          bgcolor:
            selectedItem === item.label
              ? "rgba(41, 169, 162, 1)"
              : "transparent",
          color: selectedItem === item.label ? "white" : "black",
          ":hover": {
            bgcolor: "rgba(41, 169, 162, 1)",
            color: "white",
          },
        }}
      >
        {item.label}
      </MenuItem>
    ));

  const menuItems: MenuItemData[] = [
    {
      label: "Default",
      text: "",
      action: () => handleFilterSelect(""),
    },
    ...(showMaxFilter
      ? [
          {
            label: "Filter By Max",
            action: handleFilterClick,
          },
        ]
      : []),
    {
      label: "By Gender",
      action: handleGenderClick,
    },
    ...(showCategory
      ? [{ label: "By Category", action: handleCategoryClick }]
      : []),
  ];
  const filterItems: MenuItemData[] = [
    {
      label: "Bouldering",
      text: "bouldering",
      action: () => handleFilterSelect("bouldering"),
    },
    {
      label: "Speed - Time",
      text: "speed",
      action: () => handleFilterSelect("speed"),
    },
    {
      label: "Lead - Time",
      text: "leadTime",
      action: () => handleFilterSelect("leadTime"),
    },
    {
      label: "Lead Hold",
      text: "leadHold",
      action: () => handleFilterSelect("leadHold"),
    },
  ];

  const filterItemsPoints: MenuItemData[] = [
    { label: "Point", action: () => handleFilterSelect("point") },
  ];

  const genderItems: MenuItemData[] = [
    {
      label: "Male",
      text: "male",
      action: () => handleGenderSelect("male"),
    },
    {
      label: "Female",
      text: "female",
      action: () => handleGenderSelect("female"),
    },
  ];
  const categoryItems: MenuItemData[] = [
    {
      label: "National",
      action: handleSubCategoryClick,
    },
    { label: "IFSC", action: handleSubCategoryClick },
  ];
  const subCategoryItems: MenuItemData[] =
    String(selectedItem).toLowerCase() === "national"
      ? nationalSubCategories.flatMap((val: any) => {
          return {
            label: String(formatText(val)),
            text: val,
            action: handleSubCategoryTypeClick,
          };
        })
      : ifscSubCategories.flatMap((val: any) => {
          return {
            label: String(formatText(val)),
            text: val,
            action: handleSubCategoryTypeClick,
          };
        });

  return (
    <div>
      <ReusableButton
        icon={<FilterListIcon sx={{ marginLeft: "10px" }} />}
        onClick={handleClick}
        sx={{
          background: anchorEl ? "#29A9A2" : "#3F3F3F",
          color: "white",
          height: "50px",
          width: "50px",
          borderRadius: "50px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          "&:hover": {
            backgroundColor: "#3F3F3F",
          },
        }}
      />

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        sx={{ marginTop: "10px", padding: "0" }}
      >
        <MenuList sx={{ padding: 0 }}>{renderMenuItems(menuItems)}</MenuList>
      </Popover>

      <Popover
        open={Boolean(filterAnchorEl)}
        anchorEl={filterAnchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        sx={{ marginLeft: "2px" }}
      >
        {showPoint ? (
          <MenuList sx={{ padding: 0 }}>
            {renderMenuItems(filterItemsPoints)}
          </MenuList>
        ) : (
          <MenuList sx={{ padding: 0 }}>
            {renderMenuItems(filterItems)}
          </MenuList>
        )}
      </Popover>

      <Popover
        open={Boolean(genderAnchorEl)}
        anchorEl={genderAnchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        sx={{ marginLeft: "2px" }}
      >
        <MenuList sx={{ padding: 0 }}>{renderMenuItems(genderItems)}</MenuList>
      </Popover>
      <Popover
        open={Boolean(categoryAnchorEl)}
        anchorEl={categoryAnchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        sx={{ marginLeft: "2px" }}
      >
        <MenuList sx={{ padding: 0 }}>
          {renderMenuItems(categoryItems)}
        </MenuList>
      </Popover>
      <Popover
        open={Boolean(subCategoryAnchorEl)}
        anchorEl={subCategoryAnchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        sx={{ marginLeft: "2px" }}
      >
        <MenuList sx={{ padding: 0 }}>
          {renderMenuItems(subCategoryItems)}
        </MenuList>
      </Popover>
    </div>
  );
};

export default FilterDropDown;
